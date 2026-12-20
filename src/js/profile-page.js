/* js/profile-page.js */
'use strict';
/* =========================================================
   Öğrenci Profil & İlerleme Sayfası (#/profile)
   Okul, sınıf, şube, öğrenci no düzenleme, rozetler ve sıralama
   ========================================================= */
const ProfilePage = (() => {
  const AVATARS = ['🧑‍🔬','👩‍🔬','👨‍🔬','🧑‍🎓','👩‍🎓','🧪','📐','🦊','🐼','🐱','🦉','🤖','🚀','🦄','🏆','🧬'];
  const ACTIVITY_NAMES = {
    groupfinding: 'Grup Bulma',
    groupfamilies: '1A, 2A, 3A, 7A ve 8A Grupları',
    atomnumber: 'Atom Numarası Bulma',
    molworkshop: 'Atomdan Mole, Molden Taneciğe',
    molpackages: 'Büyük Sayılar, Mol Kutuları',
    countingshop: 'Say, Grupla, Mole Ulaş',
    molvisual: 'Molü Gör, Soruyu Çöz',
    molquiz: 'Mol Kavramı Soru Kartları',
    chemicalcalculations: 'Kimyasal Hesaplamalar',
    periodicproperties: 'Periyodik Özellikler',
    chemicalbonds: 'Kimyasal Bağlar',
    bondenergy: 'Atomlarda Bağ Enerjisi',
    exam9d1y2: '9. Sınıf 1. Dönem 2. Yazılı (20 Soru)',
    exam9d2y2: '9. Sınıf 2. Dönem 2. Yazılı (20 Soru)',
    balance: 'Denkleştirme Lab.',
    atom: 'Atom Kurucu',
    orbital: 'Orbital Yerleşimi',
    orbitalenergy: 'Atom Orbitallerinin Bağıl Enerjileri',
    simetri: 'Küresel Simetri',
    grup: 'Periyodik Tablo Yer Bulma',
    acidbase: 'Asitler ve Bazlar',
    ph: 'pH Laboratuvarı',
    gas: 'Gaz Simülatörü',
    gasquiz: 'Gazlar ve Gaz Yasaları Soru Kartları',
    idealgas: 'İdeal Gaz Denklemi (PV = nRT)',
    quiz: 'Soru Arenası',
    mbalon: 'Balon Patlat',
    mpizza: 'Kesir Pizzacısı',
    msaat: 'Saat Ustası',
    mgrafik: 'Grafik Nişancısı',
    mdenklem: 'Denklem Terazisi',
  };

  let root = null;
  let selectedAvatar = '🧑‍🔬';

  function render() {
    if (!root) return;
    const p = Store.profile();
    selectedAvatar = p.avatar || '🧑‍🔬';
    const cs = Cloud.getState();
    const li = Game.levelInfo(p.xp || 0);
    const acc = p.stats.answered ? Math.round((p.stats.correct / p.stats.answered) * 100) : 0;
    const actEntries = Object.entries(p.activities || {});
    const knownSchools = cs.knownSchools || [];

    const accountSection = cs.authenticated
      ? `<div class="panel" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px">
          <div style="display:flex;align-items:center;gap:14px">
            <div style="font-size:44px;line-height:1">${esc(p.avatar || '🧑‍🔬')}</div>
            <div>
              <h2 style="margin:0">${esc(p.name || cs.user.name || 'Öğrenci')}
                <span class="cloud-role-pill ${cs.user.isTeacher ? 'teacher' : ''}">${cs.user.isTeacher ? '👩‍🏫 Öğretmen' : '🎓 Öğrenci'}</span>
              </h2>
              <p class="muted" style="margin:4px 0 0">${esc(cs.user.email)} · Bulut senkronizasyonu aktif ☁️</p>
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px">
            ${cs.user.isTeacher ? '<a class="btn btn-primary" href="#/teacher">📊 Öğretmen Takip Paneli</a>' : ''}
            <button type="button" class="btn btn-ghost" id="pf-signout">Çıkış Yap</button>
          </div>
        </div>`
      : `<div class="panel" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px">
          <div>
            <h2 style="margin:0 0 6px">☁️ İlerlemeni Bulutta Sakla</h2>
            <p class="muted" style="margin:0">Google hesabınla giriş yaparak puanlarını, rozetlerini ve serini tüm cihazlarında koru; öğretmenin gelişimini görsün.</p>
          </div>
          ${cs.available
            ? `<button type="button" class="cloud-google-btn" id="pf-google-btn">${Cloud.googleIconSVG()}<span>Google ile Giriş Yap</span></button>`
            : '<span class="muted">Çevrimdışı / yerel modda çalışıyorsun.</span>'}
        </div>`;

    const roomsHtml = cs.classrooms && cs.classrooms.length
      ? `<div style="margin-top:10px"><b>Bağlı olduğun sınıflar:</b> ${cs.classrooms.map((c) => `<span class="cloud-role-pill" style="margin:4px 6px 0 0">🏫 ${esc(c.name)} (${esc(c.join_code)})</span>`).join('')}</div>`
      : '';

    const lbHtml = cs.leaderboard && cs.leaderboard.entries && cs.leaderboard.entries.length
      ? `<div class="panel">
          <h3>🏆 Haftalık Sınıf Sıralaması · ${esc(cs.leaderboard.classroomName)}</h3>
          <p class="muted" style="margin-top:0">Son 7 günde kazanılan XP’ye göre güncellenir.</p>
          <div class="lb-list">
            ${cs.leaderboard.entries.map((e) => `<div class="lb-row ${e.isMe ? 'me' : ''}">
              <div style="display:flex;align-items:center;gap:10px">
                <span class="lb-rank">#${e.rank}</span>
                <span>${esc(e.avatar)} ${esc(e.label)}${e.isMe ? ' (Sen)' : ''}</span>
              </div>
              <div><b>+${e.weeklyXp} XP</b> ${e.streakDays >= 2 ? `<span class="cloud-streak-pill">🔥 ${e.streakDays}g</span>` : ''}</div>
            </div>`).join('')}
          </div>
        </div>`
      : '';

    root.innerHTML = `<section class="screen">
      <a class="btn btn-ghost" href="#/menu">← Ders menüsüne dön</a>
      <h1 class="screen-title">👤 Öğrenci Profili ve İlerleme</h1>

      ${accountSection}

      <div class="pf-stat-row">
        <div class="pf-stat-card"><b>Seviye ${li.L}</b><span>${esc(li.title)}</span></div>
        <div class="pf-stat-card"><b>${p.xp || 0} XP</b><span>Sonraki seviyeye ${li.toNext} XP</span></div>
        <div class="pf-stat-card"><b>🔥 ${p.streakDays || 0}</b><span>Günlük çalışma serisi</span></div>
        <div class="pf-stat-card"><b>%${acc}</b><span>Doğruluk (${p.stats.correct}/${p.stats.answered})</span></div>
        <div class="pf-stat-card"><b>${(p.badges || []).length}/${BADGES.length}</b><span>Kazanılan rozet</span></div>
      </div>

      <form class="panel" id="pf-form">
        <h2 style="margin-top:0">✏️ Profil Bilgilerim</h2>
        <div class="pf-form-grid">
          <label>Ad Soyad
            <input class="inp" id="pf-name" maxlength="60" required placeholder="Örn: Elif Kaya" value="${esc(p.name || (cs.user && cs.user.name) || '')}">
          </label>
          <label>Okul Adı *
            <input class="inp" id="pf-school" list="pf-school-list" maxlength="100" required placeholder="Örn: Atatürk Anadolu Lisesi" value="${esc(p.schoolName || '')}">
            <datalist id="pf-school-list">${knownSchools.map((s) => `<option value="${esc(s)}"></option>`).join('')}</datalist>
          </label>
          <label>Sınıf *
            <select class="inp" id="pf-grade" required>
              <option value="">Seçiniz</option>
              ${['9','10','11','12','5','6','7','8','1','2','3','4'].map((g) => `<option value="${g}" ${String(p.grade) === g ? 'selected' : ''}>${g}. sınıf</option>`).join('')}
            </select>
          </label>
          <label>Şube *
            <input class="inp" id="pf-section" maxlength="6" required placeholder="Örn: A, B, K" value="${esc(p.section || '')}">
          </label>
          <label>Öğrenci Numarası *
            <input class="inp" id="pf-number" type="text" inputmode="numeric" pattern="[0-9]+" maxlength="20" required placeholder="Örn: 1042" value="${esc(p.studentNumber || '')}">
          </label>
          ${cs.authenticated ? `<label>Sınıf Katılım Kodu (isteğe bağlı)
            <input class="inp" id="pf-join-code" maxlength="20" placeholder="Öğretmeninin verdiği kod (örn: D9-AB12)">
          </label>` : ''}
        </div>
        <div style="margin:12px 0">
          <div style="font-weight:700;font-size:14px;margin-bottom:6px">Avatar Seç</div>
          <div class="avatar-pick" id="pf-avatars">${AVATARS.map((a) => `<button type="button" class="${a === selectedAvatar ? 'active' : ''}" data-av="${a}">${a}</button>`).join('')}</div>
        </div>
        ${roomsHtml}
        <p id="pf-msg" role="status" style="min-height:22px;margin:10px 0 4px"></p>
        <button type="submit" class="btn btn-good" id="pf-save">💾 Profili Kaydet</button>
      </form>

      ${lbHtml}

      <div class="pf-grid">
        <div class="panel">
          <h3>🏅 Rozet Vitrini (${(p.badges || []).length}/${BADGES.length})</h3>
          <div class="badges">
            ${BADGES.map((b) => `<div class="badge ${(p.badges || []).includes(b.id) ? '' : 'locked'}" title="${esc(b.desc)}"><div class="bi">${b.icon}</div>${esc(b.name)}</div>`).join('')}
          </div>
        </div>

        <div class="panel">
          <h3>📈 Tamamlanan Etkinlikler</h3>
          ${actEntries.length
            ? `<div class="td-timeline">${actEntries.map(([k, v]) => {
                const [aid, mode] = k.split(':');
                const label = (ACTIVITY_NAMES[aid] || aid) + (mode ? ` (${mode})` : '');
                const pct = v.total ? Math.round((v.bestCorrect / v.total) * 100) : 100;
                return `<div class="td-timeline-item"><span><b>${esc(label)}</b></span><span>En iyi: ${v.bestCorrect}/${v.total || v.bestCorrect} (%${pct}) · ${v.attempts || 1} kez</span></div>`;
              }).join('')}</div>`
            : '<p class="muted">Henüz tamamlanan etkinlik kaydı yok. Bir etkinlik çözerek ilk XP’ni kazan!</p>'}
        </div>
      </div>
    </section>`;

    const gBtn = root.querySelector('#pf-google-btn');
    if (gBtn) gBtn.onclick = () => Cloud.signInWithGoogle();
    const outBtn = root.querySelector('#pf-signout');
    if (outBtn) outBtn.onclick = () => Cloud.signOut();

    root.querySelectorAll('#pf-avatars button').forEach((b) => {
      b.onclick = () => {
        selectedAvatar = b.dataset.av;
        root.querySelectorAll('#pf-avatars button').forEach((x) => x.classList.toggle('active', x === b));
        if (typeof FX !== 'undefined') FX.sfx.pop();
      };
    });

    root.querySelector('#pf-form').onsubmit = async (e) => {
      e.preventDefault();
      const saveBtn = root.querySelector('#pf-save');
      const msg = root.querySelector('#pf-msg');
      const payload = {
        name: root.querySelector('#pf-name').value.trim(),
        schoolName: root.querySelector('#pf-school').value.trim(),
        grade: root.querySelector('#pf-grade').value,
        section: root.querySelector('#pf-section').value.trim().toLocaleUpperCase('tr-TR'),
        studentNumber: root.querySelector('#pf-number').value.trim(),
        avatar: selectedAvatar,
        joinCode: root.querySelector('#pf-join-code') ? root.querySelector('#pf-join-code').value.trim() : '',
      };
      if (payload.studentNumber && !/^[0-9]+$/.test(payload.studentNumber)) {
        msg.style.color = '#dc2626';
        msg.textContent = 'Öğrenci numarası yalnızca rakamlardan oluşmalıdır.';
        return;
      }
      saveBtn.disabled = true;
      saveBtn.textContent = 'Kaydediliyor...';
      const res = await Cloud.saveProfile(payload);
      saveBtn.disabled = false;
      saveBtn.textContent = '💾 Profili Kaydet';
      if (!res.ok) {
        msg.style.color = '#dc2626';
        msg.textContent = res.error || 'Bir hata oluştu.';
        return;
      }
      if (payload.grade === '9' || payload.grade === '10') {
        Menu.chemGrade = Number(payload.grade);
      }
      UI.toast(
        res.joinedClassroom
          ? `✅ Profil kaydedildi ve "${res.joinedClassroom.name}" sınıfına katıldın!`
          : '✅ Profil bilgilerin kaydedildi!',
        'good',
        3500
      );
      render();
    };
  }

  return {
    mount(app) {
      root = app;
      render();
    },
    unmount() {
      root = null;
    },
  };
})();
