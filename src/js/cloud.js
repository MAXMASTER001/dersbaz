/* js/cloud.js */
'use strict';
/* =========================================================
   Bulut senkronizasyonu + Google ile Giriş (Better Auth + Neon)
   Çevrimdışı / file:// ortamında sessizce yerel moda geçer.
   ========================================================= */
const Cloud = (() => {
  const isHttp = location.protocol === 'http:' || location.protocol === 'https:';
  let state = {
    available: false,
    loaded: false,
    authenticated: false,
    user: null,
    classrooms: [],
    leaderboard: null,
    knownSchools: [],
  };

  function googleIconSVG() {
    return '<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.6 32.6 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.5-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.4-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.1 5.6l6.2 5.2C41 35.4 44 30.1 44 24c0-1.3-.1-2.5-.4-3.5z"/></svg>';
  }

  function applyCloudProfile(cloudProfile) {
    if (!cloudProfile) return;
    const merged = Object.assign(Store.profile(), cloudProfile);
    Store.saveProfile(merged);
    if (typeof Game !== 'undefined' && Game.refreshHUD) Game.refreshHUD();
  }

  function updateHUDButtons() {
    const authBtn = document.getElementById('btn-cloud-auth');
    const teacherBtn = document.getElementById('btn-teacher-dash');
    if (authBtn) {
      if (!state.available) {
        authBtn.hidden = true;
      } else if (state.authenticated) {
        authBtn.hidden = false;
        authBtn.innerHTML = '👤 Profilim';
        authBtn.onclick = () => Router.nav('profile');
      } else {
        authBtn.hidden = false;
        authBtn.innerHTML = `${googleIconSVG()}<span>Giriş Yap</span>`;
        authBtn.onclick = () => signInWithGoogle();
      }
    }
    if (teacherBtn) {
      teacherBtn.hidden = !(state.authenticated && state.user && state.user.isTeacher);
    }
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
        const localBefore = Store.profile();
        // If user earned XP as guest before signing in and cloud has 0 XP, merge once
        if ((localBefore.xp || 0) > 0 && (data.profile.xp || 0) === 0) {
          try {
            const mRes = await fetch('/api/me', {
              method: 'POST',
              credentials: 'include',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ localProfile: localBefore }),
            });
            if (mRes.ok) {
              const mData = await mRes.json();
              if (mData.profile) data.profile = mData.profile;
              if (mData.merged && typeof UI !== 'undefined') {
                UI.toast('🎉 Misafir ilerlemen Google hesabına aktarıldı!', 'good', 4500);
              }
            }
          } catch (_) {}
        }
        applyCloudProfile(data.profile);

        // If logged in student hasn't filled school/grade/number yet, guide to profile page
        const p = Store.profile();
        if (!data.user.isTeacher && (!p.schoolName || !p.grade || !p.studentNumber)) {
          if (Router.current() !== 'profile') {
            setTimeout(() => {
              UI.toast('👋 Hoş geldin! Okul, sınıf ve öğrenci numaranı tamamla.', 'gold', 5000);
              Router.nav('profile');
            }, 300);
          }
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
          callbackURL: location.origin + '/#/profile',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (data && data.url) {
        location.href = data.url;
        return;
      }
      UI.toast(data.message || data.error || 'Google girişi başlatılamadı.', 'bad', 4500);
    } catch (err) {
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
    updateHUDButtons();
    if (typeof UI !== 'undefined') UI.toast('Çıkış yapıldı.', 'good', 2500);
    Router.nav('menu');
  }

  async function saveProfile(payload) {
    if (!state.authenticated) {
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
    getState: () => state,
    isAuthenticated: () => state.authenticated,
    isTeacher: () => !!(state.authenticated && state.user && state.user.isTeacher),
    isAvailable: () => state.available,
  };
})();
