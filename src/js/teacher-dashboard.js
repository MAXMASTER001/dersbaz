/* js/teacher-dashboard.js */
'use strict';
/* =========================================================
   Öğretmen Takip ve Analiz Paneli (#/teacher)
   Sınıf kodları, öğrenci puan/rozet/doğruluk tablosu, konu
   analizi, tek öğrenci detayı ve Excel (CSV) dışa aktarma.
   ========================================================= */
const TeacherDashboard = (() => {
  const ACTIVITY_LABELS = {
    groupfinding: 'Grup Bulma',
    groupfamilies: '1A, 2A, 3A, 7A ve 8A Grupları',
    atomnumber: 'Atom Numarası Bulma',
    molworkshop: 'Atomdan Mole, Molden Taneciğe',
    molpackages: 'Mol Kutuları',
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
    grup: 'Periyodik Tablo',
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
  let data = { students: [], classrooms: [], schools: [], topicStats: [] };
  let filters = { classroomId: '', school: '', grade: '', section: '', q: '' };
  let loading = false;
  let errorMsg = '';

  function buildQuery(extra = {}) {
    const p = new URLSearchParams();
    Object.entries({ ...filters, ...extra }).forEach(([k, v]) => {
      if (v) p.set(k, v);
    });
    return p.toString();
  }

  async function load() {
    loading = true;
    errorMsg = '';
    render();
    try {
      const res = await fetch('/api/teacher?' + buildQuery({ view: 'overview' }), { credentials: 'include' });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        errorMsg = json.error || 'Veriler yüklenemedi.';
      } else {
        data = json;
      }
    } catch (_) {
      errorMsg = 'Sunucuya bağlanılamadı.';
    }
    loading = false;
    render();
  }

  async function openStudentDetail(userId) {
    UI.modal({
      title: '📋 Öğrenci Detayı',
      html: '<p class="muted">Yükleniyor...</p>',
      buttons: [{ label: 'Kapat', cls: 'btn-ghost' }],
      onOpen: async (el) => {
        const bodyEl = el.querySelector('.modal-body') || el;
        try {
          const res = await fetch('/api/teacher?view=student&userId=' + encodeURIComponent(userId), { credentials: 'include' });
          const d = await res.json();
          if (!res.ok) {
            bodyEl.innerHTML = `<p style="color:#dc2626">${esc(d.error || 'Yüklenemedi.')}</p>`;
            return;
          }
          const s = d.student;
          const li = Game.levelInfo(s.xp || 0);
          bodyEl.innerHTML = `
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
              <div style="font-size:40px">${esc(s.avatar || '🧑‍🔬')}</div>
              <div>
                <b style="font-size:19px">${esc(s.display_name || 'Öğrenci')}</b>
                <div class="muted">${esc(s.school_name || 'Okul belirtilmedi')} · ${s.grade ? esc(s.grade + (s.section ? '-' + s.section : '') + '. sınıf') : 'Sınıf yok'} · No: ${esc(s.student_number || '—')}</div>
                <div class="muted">${esc(s.email || '')}</div>
              </div>
            </div>
            <div class="pf-stat-row">
              <div class="pf-stat-card"><b>Seviye ${li.L}</b><span>${s.xp || 0} XP</span></div>
              <div class="pf-stat-card"><b>🔥 ${s.streak_days || 0}</b><span>Günlük Seri</span></div>
              <div class="pf-stat-card"><b>${d.badges.length}</b><span>Rozet</span></div>
              <div class="pf-stat-card"><b>${d.attempts.length}</b><span>Kayıtlı Etkinlik</span></div>
            </div>
            <h3 style="margin:12px 0 6px">Son Etkinlik Geçmişi</h3>
            ${d.attempts.length
              ? `<div class="td-timeline">${d.attempts.map((a) => {
                  const pct = a.total_count > 0 ? Math.round((a.correct_count / a.total_count) * 100) : 100;
                  const dt = new Date(a.created_at).toLocaleString('tr-TR', { dateStyle: 'short', timeStyle: 'short' });
                  const title = (ACTIVITY_LABELS[a.activity_id] || a.activity_id) + (a.mode ? ` (${a.mode})` : '');
                  return `<div class="td-timeline-item">
                    <div><b>${esc(title)}</b><br><span class="muted">${esc(dt)}</span></div>
                    <div style="text-align:right"><b>${a.correct_count}/${a.total_count} (%${pct})</b><br><span style="color:#16a34a">+${a.xp_awarded} XP</span></div>
                  </div>`;
                }).join('')}</div>`
              : '<p class="muted">Henüz kaydedilmiş etkinlik yok.</p>'}`;
        } catch (_) {
          bodyEl.innerHTML = '<p style="color:#dc2626">Bağlantı hatası.</p>';
        }
      },
    });
  }

  function render() {
    if (!root) return;
    const cs = Cloud.getState();

    if (!cs.authenticated) {
      root.innerHTML = `<section class="screen">
        <a class="btn btn-ghost" href="#/menu">← Menüye dön</a>
        <h1 class="screen-title">📊 Öğretmen Takip Paneli</h1>
        <div class="panel">
          <p>Öğrenci ilerlemelerini görüntülemek için yetkili öğretmen Google hesabınızla giriş yapın.</p>
          <button type="button" class="cloud-google-btn" id="td-login">${Cloud.googleIconSVG()}<span>Google ile Giriş Yap</span></button>
        </div>
      </section>`;
      root.querySelector('#td-login').onclick = () => Cloud.signInWithGoogle();
      return;
    }

    if (!cs.user.isTeacher) {
      root.innerHTML = `<section class="screen">
        <a class="btn btn-ghost" href="#/menu">← Menüye dön</a>
        <h1 class="screen-title">📊 Öğretmen Takip Paneli</h1>
        <div class="panel">
          <p>Bu panel yalnızca yetkili öğretmen hesaplarına açıktır. Giriş yapılan hesap: <b>${esc(cs.user.email)}</b></p>
        </div>
      </section>`;
      return;
    }

    const students = data.students || [];
    const totalAttempts = students.reduce((t, s) => t + (s.attempt_count || 0), 0);
    const totalCorrect = students.reduce((t, s) => t + (s.total_correct || 0), 0);
    const totalQuestions = students.reduce((t, s) => t + (s.total_questions || 0), 0);
    const avgAcc = totalQuestions ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
    const activeWeek = students.filter((s) => (s.weekly_xp || 0) > 0).length;

    root.innerHTML = `<section class="screen">
      <nav class="topic-back">
        <a class="btn btn-ghost" href="#/menu">← Ders menüsüne dön</a>
        <a class="btn btn-ghost" href="#/admin">🛠️ Soru & İçerik Paneli</a>
        <a class="btn btn-good" href="/api/teacher?${buildQuery({ view: 'csv' })}" download="dersbaz-ogrenciler.csv">📥 Excel (CSV) İndir</a>
      </nav>

      <h1 class="screen-title">📊 Öğretmen Takip ve Analiz Paneli</h1>
      <p class="sub">Öğrencilerinizin okul, sınıf, puan (XP), rozet, günlük seri ve konu bazlı başarılarını anlık izleyin.</p>

      ${errorMsg ? `<div class="panel" style="border-color:#dc2626;color:#dc2626"><b>Hata:</b> ${esc(errorMsg)}</div>` : ''}

      <div class="pf-stat-row">
        <div class="pf-stat-card"><b>${students.length}</b><span>Kayıtlı Öğrenci</span></div>
        <div class="pf-stat-card"><b>${activeWeek}</b><span>Son 7 Günde Aktif</span></div>
        <div class="pf-stat-card"><b>%${avgAcc}</b><span>Genel Doğruluk</span></div>
        <div class="pf-stat-card"><b>${totalAttempts}</b><span>Tamamlanan Etkinlik</span></div>
      </div>

      <div class="panel">
        <h2 style="margin-top:0">🏫 Sınıflarım ve Katılım Kodları</h2>
        <p class="muted" style="margin-top:0">Bir sınıf oluşturup katılım kodunu öğrencilerinle paylaş. Öğrenciler profil sayfasına bu kodu girerek sınıfına bağlanır.</p>
        <form id="td-new-room" class="pf-form-grid">
          <label>Sınıf Adı <input class="inp" id="td-room-name" required maxlength="80" placeholder="Örn: 9-A Kimya"></label>
          <label>Okul Adı <input class="inp" id="td-room-school" maxlength="100" placeholder="Örn: Atatürk Anadolu Lisesi"></label>
          <label>Sınıf Düzeyi
            <select class="inp" id="td-room-grade">
              <option value="">Tümü</option>
              ${['9','10','11','12'].map((g) => `<option value="${g}">${g}. sınıf</option>`).join('')}
            </select>
          </label>
          <div style="display:flex;align-items:flex-end">
            <button type="submit" class="btn btn-primary" style="width:100%">＋ Sınıf Oluştur</button>
          </div>
        </form>
        ${(data.classrooms || []).map((c) => `<div class="td-room-card">
          <div>
            <b>${esc(c.name)}</b> ${c.school_name ? `<span class="muted">· ${esc(c.school_name)}</span>` : ''}
            <div class="muted">${c.member_count || 0} öğrenci</div>
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px">
            <span class="td-code-chip">${esc(c.join_code)}</span>
            <button type="button" class="btn btn-sm btn-ghost" data-copy="${esc(c.join_code)}">Kopyala</button>
            <button type="button" class="btn btn-sm btn-ghost" data-toggle-lb="${esc(c.id)}" data-lb-val="${c.leaderboard_enabled ? '1' : '0'}">${c.leaderboard_enabled ? '🏆 Sıralama Açık' : '🔒 Sıralama Kapalı'}</button>
            <button type="button" class="btn btn-sm btn-ghost" data-del-room="${esc(c.id)}" style="color:#dc2626">Sil</button>
          </div>
        </div>`).join('')}
      </div>

      ${(data.topicStats || []).length ? `<div class="panel">
        <h2 style="margin-top:0">🎯 Konu Bazlı Sınıf Başarısı</h2>
        <p class="muted" style="margin-top:0">Kırmızı ve turuncu konular sınıfın en çok zorlandığı alanları gösterir.</p>
        <div class="pf-grid">
          ${data.topicStats.map((t) => {
            const pct = t.total_questions > 0 ? Math.round((t.total_correct / t.total_questions) * 100) : 100;
            const cls = pct >= 75 ? '' : pct >= 55 ? 'mid' : 'low';
            return `<div class="pf-stat-card" style="text-align:left">
              <b>${esc(ACTIVITY_LABELS[t.activity_id] || t.activity_id)}</b>
              <div class="muted">${t.unique_students} öğrenci · ${t.attempts} deneme · <b>%${pct}</b> başarı</div>
              <div class="td-bar-track"><div class="td-bar-fill ${cls}" style="width:${pct}%"></div></div>
            </div>`;
          }).join('')}
        </div>
      </div>` : ''}

      <div class="panel">
        <h2 style="margin-top:0">👩‍🎓 Öğrenci Listesi ${loading ? '<span class="muted">(Yükleniyor...)</span>' : ''}</h2>
        <div class="td-filters">
          <select class="inp" id="f-room">
            <option value="">Tüm sınıflar</option>
            ${(data.classrooms || []).map((c) => `<option value="${esc(c.id)}" ${filters.classroomId === c.id ? 'selected' : ''}>${esc(c.name)} (${esc(c.join_code)})</option>`).join('')}
          </select>
          <select class="inp" id="f-school">
            <option value="">Tüm okullar</option>
            ${(data.schools || []).map((s) => `<option value="${esc(s)}" ${filters.school === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}
          </select>
          <select class="inp" id="f-grade">
            <option value="">Tüm sınıf düzeyleri</option>
            ${['9','10','11','12'].map((g) => `<option value="${g}" ${filters.grade === g ? 'selected' : ''}>${g}. sınıf</option>`).join('')}
          </select>
          <input class="inp" id="f-section" maxlength="6" placeholder="Şube (A, B...)" value="${esc(filters.section)}">
          <input class="inp" id="f-q" maxlength="60" placeholder="Ad, no veya e-posta ara..." value="${esc(filters.q)}">
          <button type="button" class="btn btn-primary" id="f-apply">Filtrele</button>
        </div>

        <div class="td-table-wrap">
          <table class="td-table">
            <thead>
              <tr>
                <th>No</th><th>Öğrenci</th><th>Okul</th><th>Sınıf</th><th>Seviye / XP</th><th>7 Gün XP</th><th>Doğruluk</th><th>Etkinlik</th><th>Rozet</th><th>Seri</th><th>Son Aktiflik</th>
              </tr>
            </thead>
            <tbody>
              ${students.length ? students.map((s) => {
                const li = Game.levelInfo(s.xp || 0);
                const acc = s.total_questions > 0 ? Math.round((s.total_correct / s.total_questions) * 100) : 0;
                return `<tr data-student-id="${esc(s.user_id)}">
                  <td>${esc(s.student_number || '—')}</td>
                  <td><b>${esc(s.avatar || '🧑‍🔬')} ${esc(s.display_name || 'İsimsiz')}</b></td>
                  <td>${esc(s.school_name || '—')}</td>
                  <td>${s.grade ? esc(s.grade + (s.section ? '-' + s.section : '')) : '—'}</td>
                  <td><b>Sv.${li.L}</b> · ${s.xp || 0} XP</td>
                  <td>+${s.weekly_xp || 0}</td>
                  <td>%${acc}</td>
                  <td>${s.attempt_count || 0}</td>
                  <td>🏅 ${s.badge_count || 0}</td>
                  <td>🔥 ${s.streak_days || 0}g</td>
                  <td>${esc(s.last_active_date || '—')}</td>
                </tr>`;
              }).join('') : '<tr><td colspan="11" class="muted" style="text-align:center;padding:24px">Kriterlere uygun öğrenci bulunamadı.</td></tr>'}
            </tbody>
          </table>
        </div>
        <p class="help">Ayrıntılı etkinlik geçmişini görmek için tablodan herhangi bir öğrenciye tıklayın.</p>
      </div>
    </section>`;

    // Bind classroom creation
    root.querySelector('#td-new-room').onsubmit = async (e) => {
      e.preventDefault();
      const res = await fetch('/api/teacher', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: root.querySelector('#td-room-name').value.trim(),
          schoolName: root.querySelector('#td-room-school').value.trim(),
          grade: root.querySelector('#td-room-grade').value,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        UI.toast(json.error || 'Sınıf oluşturulamadı.', 'bad');
        return;
      }
      UI.toast(`✅ "${json.classroom.name}" oluşturuldu! Kod: ${json.classroom.join_code}`, 'good', 4500);
      load();
    };

    root.querySelectorAll('[data-copy]').forEach((b) => {
      b.onclick = () => {
        navigator.clipboard?.writeText(b.dataset.copy).then(() => UI.toast(`Kod kopyalandı: ${b.dataset.copy}`, 'good', 2000));
      };
    });

    root.querySelectorAll('[data-toggle-lb]').forEach((b) => {
      b.onclick = async () => {
        const nextVal = b.dataset.lbVal !== '1';
        await fetch('/api/teacher', {
          method: 'PATCH',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ classroomId: b.dataset.toggleLb, leaderboardEnabled: nextVal }),
        });
        load();
      };
    });

    root.querySelectorAll('[data-del-room]').forEach((b) => {
      b.onclick = async () => {
        if (!confirm('Bu sınıfı silmek istediğinize emin misiniz? Öğrenci hesapları silinmez.')) return;
        await fetch('/api/teacher?classroomId=' + encodeURIComponent(b.dataset.delRoom), {
          method: 'DELETE',
          credentials: 'include',
        });
        load();
      };
    });

    const applyFilters = () => {
      filters = {
        classroomId: root.querySelector('#f-room').value,
        school: root.querySelector('#f-school').value,
        grade: root.querySelector('#f-grade').value,
        section: root.querySelector('#f-section').value.trim(),
        q: root.querySelector('#f-q').value.trim(),
      };
      load();
    };
    root.querySelector('#f-apply').onclick = applyFilters;
    ['#f-room', '#f-school', '#f-grade'].forEach((s) => {
      root.querySelector(s).onchange = applyFilters;
    });
    root.querySelector('#f-q').onkeydown = (e) => { if (e.key === 'Enter') applyFilters(); };

    root.querySelectorAll('tr[data-student-id]').forEach((tr) => {
      tr.onclick = () => openStudentDetail(tr.dataset.studentId);
    });
  }

  return {
    mount(app) {
      root = app;
      if (Cloud.isTeacher()) load();
      else render();
    },
    unmount() {
      root = null;
    },
  };
})();
