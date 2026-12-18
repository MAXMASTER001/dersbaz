/* js/cloud.js */
'use strict';
/* =========================================================
   Bulut senkronizasyonu + Zorunlu Google Girişi & Profil Formu
   Çevrimdışı / file:// ortamında yerel modda çalışır.
   ========================================================= */
const Cloud = (() => {
  const isHttp = location.protocol === 'http:' || location.protocol === 'https:';
  const AVATARS = ['🧑‍🔬','👩‍🔬','👨‍🔬','🧑‍🎓','👩‍🎓','🧪','📐','🦊','🐼','🐱','🦉','🤖','🚀','🦄','🏆','🧬'];

  let state = {
    available: false,
    loaded: false,
    authenticated: false,
    user: null,
    classrooms: [],
    leaderboard: null,
    knownSchools: [],
    teacherSkippedOnboarding: false,
  };

  function googleIconSVG() {
    return '<svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.6 32.6 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.5-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.4-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.1 5.6l6.2 5.2C41 35.4 44 30.1 44 24c0-1.3-.1-2.5-.4-3.5z"/></svg>';
  }

  function applyCloudProfile(cloudProfile) {
    if (!cloudProfile) return;
    const merged = Object.assign(Store.profile(), cloudProfile);
    Store.saveProfile(merged);
    if (typeof Game !== 'undefined' && Game.refreshHUD) Game.refreshHUD();
  }

  function isProfileComplete() {
    const p = Store.profile();
    return !!(p.name && p.schoolName && p.grade && p.section && p.studentNumber);
  }

  function mustLogin() {
    return state.available && !state.authenticated;
  }

  function needsOnboarding() {
    if (!state.available || !state.authenticated) return false;
    if (state.user && state.user.isTeacher && state.teacherSkippedOnboarding) return false;
    return !isProfileComplete();
  }

  function updateHUDButtons() {
    const authBtn = document.getElementById('btn-cloud-auth');
    const teacherBtn = document.getElementById('btn-teacher-dash');
    const playerChip = document.getElementById('player-chip');
    const blocked = mustLogin() || needsOnboarding();

    if (playerChip) playerChip.style.visibility = mustLogin() ? 'hidden' : '';

    if (authBtn) {
      if (!state.available || mustLogin()) {
        authBtn.hidden = true;
      } else if (state.authenticated) {
        authBtn.hidden = false;
        authBtn.innerHTML = '👤 Profilim';
        authBtn.onclick = () => Router.nav('profile');
      }
    }
    if (teacherBtn) {
      teacherBtn.hidden = !(state.authenticated && state.user && state.user.isTeacher && !blocked);
    }
  }

  function showLoadingScreen(app) {
    app.innerHTML = `<section class="screen"><div class="panel auth-gate-wrap">
      <img class="auth-gate-logo" src="assets/dersbaz-logo.png" alt="Dersbaz" onerror="this.style.display='none'">
      <h1>Dersbaz</h1>
      <p class="muted">Oturum kontrol ediliyor...</p>
    </div></section>`;
  }

  function showLoginScreen(app) {
    updateHUDButtons();
    app.innerHTML = `<section class="screen"><div class="panel auth-gate-wrap">
      <img class="auth-gate-logo" src="assets/dersbaz-logo.png" alt="Dersbaz" onerror="this.style.display='none'">
      <h1>Dersbaz’a Hoş Geldin!</h1>
      <p class="muted">Etkinlikleri çözmek, puan (XP) ve rozet kazanmak için Google hesabınla giriş yap.</p>
      <button type="button" class="cloud-google-btn" id="gate-google-btn" style="width:100%">
        ${googleIconSVG()}
        <span>Google ile Giriş Yap</span>
      </button>
      <p class="help" style="margin-top:16px">Giriş yaptıktan sonra okul adı, ad soyad, sınıf, şube ve öğrenci numaranı kaydederek hemen başlayabilirsin.</p>
    </div></section>`;
    const btn = app.querySelector('#gate-google-btn');
    if (btn) btn.onclick = () => signInWithGoogle();
  }

  function showOnboardingForm(app) {
    updateHUDButtons();
    const p = Store.profile();
    let av = p.avatar || '🧑‍🔬';
    const knownSchools = state.knownSchools || [];
    const isTeacher = !!(state.user && state.user.isTeacher);

    app.innerHTML = `<section class="screen"><form class="panel onboard-wrap" id="onboard-form">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
        <div>
          <h1>👋 Bilgilerini Tamamla</h1>
          <p class="muted" style="margin:0 0 14px">${esc(state.user && state.user.email || '')} ile giriş yaptın. Başlamadan önce bilgilerini doldur.</p>
        </div>
        <button type="button" class="btn btn-sm btn-ghost" id="ob-signout">Farklı hesapla gir</button>
      </div>

      <div class="pf-form-grid">
        <label>Okul Adı *
          <input class="inp" id="ob-school" list="ob-school-list" maxlength="100" required placeholder="Örn: Atatürk Anadolu Lisesi" value="${esc(p.schoolName || '')}">
          <datalist id="ob-school-list">${knownSchools.map((s) => `<option value="${esc(s)}"></option>`).join('')}</datalist>
        </label>
        <label>Ad Soyad *
          <input class="inp" id="ob-name" maxlength="60" required placeholder="Örn: Elif Kaya" value="${esc(p.name || (state.user && state.user.name) || '')}">
        </label>
        <label>Sınıf *
          <select class="inp" id="ob-grade" required>
            <option value="">Sınıf seç</option>
            ${['9','10','11','12','5','6','7','8','1','2','3','4'].map((g) => `<option value="${g}" ${String(p.grade) === g ? 'selected' : ''}>${g}. sınıf</option>`).join('')}
          </select>
        </label>
        <label>Şube *
          <input class="inp" id="ob-section" maxlength="6" required placeholder="Örn: A, B, C, K" value="${esc(p.section || '')}">
        </label>
        <label>Öğrenci Numarası *
          <input class="inp" id="ob-number" type="text" inputmode="numeric" pattern="[0-9]+" maxlength="20" required placeholder="Örn: 1042" value="${esc(p.studentNumber || '')}">
        </label>
        <label>Sınıf Katılım Kodu (isteğe bağlı)
          <input class="inp" id="ob-code" maxlength="20" placeholder="Öğretmeninin verdiği kod">
        </label>
      </div>

      <div style="margin:12px 0">
        <div style="font-weight:700;font-size:14px;margin-bottom:6px">Avatar Seç</div>
        <div class="avatar-pick" id="ob-avatars">${AVATARS.map((a) => `<button type="button" class="${a === av ? 'active' : ''}" data-av="${a}">${a}</button>`).join('')}</div>
      </div>

      <p id="ob-error" role="alert" style="color:#dc2626;font-weight:700;min-height:20px;margin:8px 0"></p>

      <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center">
        <button type="submit" class="btn btn-good" id="ob-submit">🚀 Kaydet ve Başla</button>
        ${isTeacher ? '<button type="button" class="btn btn-ghost" id="ob-teacher-skip">📊 Öğretmen Paneline Geç →</button>' : ''}
      </div>
    </form></section>`;

    app.querySelector('#ob-signout').onclick = () => signOut();
    const skipBtn = app.querySelector('#ob-teacher-skip');
    if (skipBtn) {
      skipBtn.onclick = () => {
        state.teacherSkippedOnboarding = true;
        updateHUDButtons();
        Router.nav('teacher');
      };
    }

    app.querySelectorAll('#ob-avatars button').forEach((b) => {
      b.onclick = () => {
        av = b.dataset.av;
        app.querySelectorAll('#ob-avatars button').forEach((x) => x.classList.toggle('active', x === b));
        if (typeof FX !== 'undefined') FX.sfx.pop();
      };
    });

    app.querySelector('#onboard-form').onsubmit = async (e) => {
      e.preventDefault();
      const errEl = app.querySelector('#ob-error');
      const submitBtn = app.querySelector('#ob-submit');
      const payload = {
        schoolName: app.querySelector('#ob-school').value.trim(),
        name: app.querySelector('#ob-name').value.trim(),
        grade: app.querySelector('#ob-grade').value,
        section: app.querySelector('#ob-section').value.trim().toLocaleUpperCase('tr-TR'),
        studentNumber: app.querySelector('#ob-number').value.trim(),
        joinCode: app.querySelector('#ob-code').value.trim(),
        avatar: av,
      };
      if (!payload.schoolName || !payload.name || !payload.grade || !payload.section || !payload.studentNumber) {
        errEl.textContent = 'Lütfen okul adı, ad soyad, sınıf, şube ve öğrenci numarası alanlarının tamamını doldur.';
        return;
      }
      if (!/^[0-9]{1,20}$/.test(payload.studentNumber)) {
        errEl.textContent = 'Öğrenci numarası yalnızca rakamlardan oluşmalıdır.';
        return;
      }
      errEl.textContent = '';
      submitBtn.disabled = true;
      submitBtn.textContent = 'Kaydediliyor...';
      const res = await saveProfile(payload);
      submitBtn.disabled = false;
      submitBtn.textContent = '🚀 Kaydet ve Başla';
      if (!res.ok) {
        errEl.textContent = res.error || 'Bilgiler kaydedilemedi.';
        return;
      }
      if (payload.grade === '9' || payload.grade === '10') {
        Menu.chemGrade = Number(payload.grade);
      }
      UI.toast(
        res.joinedClassroom
          ? `🎉 Hoş geldin ${payload.name}! "${res.joinedClassroom.name}" sınıfına katıldın.`
          : `🎉 Hoş geldin ${payload.name}! Bilgilerin kaydedildi.`,
        'good',
        4000
      );
      updateHUDButtons();
      Router.nav('menu');
    };
  }

  async function init() {
    if (!isHttp) {
      state.loaded = true;
      updateHUDButtons();
      return state;
    }
    try {
      const res = await fetch('/api/me', { credentials: 'include' });
      if (!res.ok) {
        state.loaded = true;
        state.available = false;
        updateHUDButtons();
        return state;
      }
      const data = await res.json();
      state.available = true;
      state.loaded = true;
      state.authenticated = !!data.authenticated;
      state.user = data.user || null;
      state.classrooms = data.classrooms || [];
      state.leaderboard = data.leaderboard || null;
      state.knownSchools = data.knownSchools || [];

      if (data.authenticated && data.profile) {
        applyCloudProfile(data.profile);
        if (data.profile.grade === '9' || data.profile.grade === '10') {
          Menu.chemGrade = Number(data.profile.grade);
        }
      }
    } catch (_) {
      state.available = false;
      state.loaded = true;
    }
    updateHUDButtons();
    return state;
  }

  async function signInWithGoogle() {
    if (!state.available) {
      UI.toast('Google ile giriş yalnızca canlı web sitesinde (dersbaz.vercel.app) çalışır.', 'gold', 4000);
      return;
    }
    try {
      const res = await fetch('/api/auth/sign-in/social', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          provider: 'google',
          callbackURL: location.origin + '/#/menu',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (data && data.url) {
        location.href = data.url;
        return;
      }
      UI.toast(data.message || data.error || 'Google girişi başlatılamadı.', 'bad', 4500);
    } catch (_) {
      UI.toast('Giriş sırasında bağlantı hatası oluştu.', 'bad', 4500);
    }
  }

  async function signOut() {
    try {
      await fetch('/api/auth/sign-out', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      });
    } catch (_) {}
    state.authenticated = false;
    state.user = null;
    state.classrooms = [];
    state.leaderboard = null;
    state.teacherSkippedOnboarding = false;
    updateHUDButtons();
    if (typeof UI !== 'undefined') UI.toast('Çıkış yapıldı.', 'good', 2500);
    Router.go();
  }

  async function saveProfile(payload) {
    if (!state.authenticated) {
      if (state.available) return { ok: false, error: 'Önce Google ile giriş yapmalısın.' };
      const p = Store.profile();
      Object.assign(p, {
        name: payload.name || p.name,
        schoolName: payload.schoolName || '',
        grade: payload.grade || '',
        section: (payload.section || '').toLocaleUpperCase('tr-TR'),
        studentNumber: payload.studentNumber || '',
        studentCode: payload.grade && payload.section && payload.studentNumber
          ? `${payload.grade}${(payload.section || '').toLocaleUpperCase('tr-TR')}${payload.studentNumber}`
          : (payload.studentNumber || ''),
        avatar: payload.avatar || p.avatar || '🧑‍🔬',
      });
      Store.saveProfile(p);
      Game.refreshHUD();
      return { ok: true, localOnly: true, profile: p };
    }

    const res = await fetch('/api/me', {
      method: 'PATCH',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return { ok: false, error: data.error || 'Kaydedilemedi.' };
    if (data.profile) applyCloudProfile(data.profile);
    if (data.classrooms) state.classrooms = data.classrooms;
    if ('leaderboard' in data) state.leaderboard = data.leaderboard;
    updateHUDButtons();
    return { ok: true, joinedClassroom: data.joinedClassroom || null, profile: data.profile };
  }

  async function recordActivity(evt) {
    if (!state.authenticated) return null;
    try {
      const p = Store.profile();
      const res = await fetch('/api/progress', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          activityId: evt.activityId,
          mode: evt.mode || '',
          correct: evt.correct || 0,
          total: evt.total || 0,
          score: evt.score || 0,
          durationSec: evt.durationSec || 0,
          xpEarned: evt.xpEarned || 0,
          badges: p.badges || [],
          stateSnapshot: {
            best: p.best,
            balance: p.balance,
            atomDone: p.atomDone,
            phDone: p.phDone,
            gasDone: p.gasDone,
            orbital: p.orbital,
            levels: p.levels,
            games: p.games,
            bestBy: p.bestBy,
            stats: p.stats,
          },
        }),
      });
      if (!res.ok) return null;
      const data = await res.json();
      const cur = Store.profile();
      if (typeof data.xp === 'number') cur.xp = data.xp;
      if (typeof data.streakDays === 'number') cur.streakDays = data.streakDays;
      if (Array.isArray(data.badges)) cur.badges = data.badges;
      if (data.activities) cur.activities = data.activities;
      Store.saveProfile(cur);
      Game.refreshHUD();
      return data;
    } catch (_) {
      return null;
    }
  }

  return {
    init,
    signInWithGoogle,
    signOut,
    saveProfile,
    recordActivity,
    googleIconSVG,
    showLoadingScreen,
    showLoginScreen,
    showOnboardingForm,
    mustLogin,
    needsOnboarding,
    isLoaded: () => state.loaded,
    isHttp: () => isHttp,
    getState: () => state,
    isAuthenticated: () => state.authenticated,
    isTeacher: () => !!(state.authenticated && state.user && state.user.isTeacher),
    isAvailable: () => state.available,
  };
})();
