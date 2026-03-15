/* ═══════════════════════════════════════════════════════════
   LUXURY AUTO — SHARED APPLICATION JS
   ═══════════════════════════════════════════════════════════ */

/* ─────────────────────────────────────────
   CUSTOM CURSOR
───────────────────────────────────────── */
function initCursor() {
  const cur  = document.getElementById('cursor');
  const ring = document.getElementById('cursor-ring');
  if (!cur || !ring) return;

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cur.style.left = mx + 'px';
    cur.style.top  = my + 'px';
  });

  (function loop() {
    rx += (mx - rx) * 0.095;
    ry += (my - ry) * 0.095;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(loop);
  })();

  function addHover(el) {
    el.addEventListener('mouseenter', () => { cur.classList.add('hov'); ring.classList.add('hov'); });
    el.addEventListener('mouseleave', () => { cur.classList.remove('hov'); ring.classList.remove('hov'); });
  }

  document.querySelectorAll('a, button, .vcard, .scard, .testi-nav-item, [data-cursor-hover]')
    .forEach(addHover);

  // Watch for dynamically added elements
  const mo = new MutationObserver(() => {
    document.querySelectorAll('a, button, .vcard, .scard, [data-cursor-hover]')
      .forEach(addHover);
  });
  mo.observe(document.body, { childList: true, subtree: true });
}

/* ─────────────────────────────────────────
   NAVBAR
───────────────────────────────────────── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  // Scroll stuck state
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('stuck', window.scrollY > 60);
  }, { passive: true });

  // Active link detection
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a:not(.nav-cta)').forEach(a => {
    const href = a.getAttribute('href') || '';
    if (href && href !== '#' && path.includes(href.replace('./', ''))) {
      a.classList.add('active');
    }
  });

  // Mobile burger
  const mobileNav = document.getElementById('mobileNav');
  const navBurger = document.getElementById('navBurger');
  const mobileClose = document.getElementById('mobileClose');

  if (navBurger && mobileNav) {
    navBurger.addEventListener('click', () => mobileNav.classList.add('open'));
  }
  if (mobileClose && mobileNav) {
    mobileClose.addEventListener('click', () => mobileNav.classList.remove('open'));
    mobileNav.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => mobileNav.classList.remove('open'))
    );
  }

  // Auth badge
  updateNavAuth();
}

/* ─────────────────────────────────────────
   SCROLL REVEAL
───────────────────────────────────────── */
function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('[data-reveal]').forEach(el => obs.observe(el));
}

/* ─────────────────────────────────────────
   COUNTER ANIMATION
───────────────────────────────────────── */
function initCounters() {
  function runCounter(el) {
    const target = +el.dataset.count;
    const dur = 2000;
    const start = performance.now();
    (function step(now) {
      const p = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      const val = Math.round(ease * target);
      if (target >= 10000) {
        el.textContent = (val / 1000).toFixed(val >= 10000 ? 0 : 1) + 'k+';
      } else {
        el.textContent = val + (target > 10 ? '+' : '');
      }
      if (p < 1) requestAnimationFrame(step);
    })(start);
  }

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { runCounter(e.target); obs.unobserve(e.target); }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-count]').forEach(el => obs.observe(el));
}

/* ─────────────────────────────────────────
   AUTH — localStorage keys
───────────────────────────────────────── */
const LA_USERS        = 'la_users';
const LA_SESSION      = 'la_session';
const LA_RESERVATIONS = 'la_reservations';

function getCurrentUser() {
  try {
    const sid = localStorage.getItem(LA_SESSION);
    if (!sid) return null;
    const users = JSON.parse(localStorage.getItem(LA_USERS) || '[]');
    return users.find(u => u.id === sid) || null;
  } catch { return null; }
}

function register({ firstName, lastName, email, phone, password }) {
  try {
    const users = JSON.parse(localStorage.getItem(LA_USERS) || '[]');
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
      return { error: 'Un compte existe déjà avec cet email.' };
    }
    const user = {
      id: 'u' + Date.now(),
      firstName, lastName, email, phone,
      password, // NOTE: plain text for demo — never do this in production
      createdAt: new Date().toISOString(),
      loyaltyPoints: 0
    };
    users.push(user);
    localStorage.setItem(LA_USERS, JSON.stringify(users));
    localStorage.setItem(LA_SESSION, user.id);
    return { user };
  } catch (err) {
    return { error: 'Erreur lors de la création du compte.' };
  }
}

function loginUser(email, password) {
  try {
    const users = JSON.parse(localStorage.getItem(LA_USERS) || '[]');
    const user = users.find(u =>
      u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!user) return { error: 'Email ou mot de passe incorrect.' };
    localStorage.setItem(LA_SESSION, user.id);
    return { user };
  } catch {
    return { error: 'Erreur de connexion.' };
  }
}

function logoutUser() {
  localStorage.removeItem(LA_SESSION);
  window.location.href = 'index.html';
}

function updateUserData(updates) {
  try {
    const user = getCurrentUser();
    if (!user) return { error: 'Non connecté.' };
    const users = JSON.parse(localStorage.getItem(LA_USERS) || '[]');
    const idx = users.findIndex(u => u.id === user.id);
    if (idx === -1) return { error: 'Utilisateur introuvable.' };
    users[idx] = { ...users[idx], ...updates };
    localStorage.setItem(LA_USERS, JSON.stringify(users));
    return { user: users[idx] };
  } catch {
    return { error: 'Erreur lors de la mise à jour.' };
  }
}

/* ─────────────────────────────────────────
   NAV AUTH BADGE
───────────────────────────────────────── */
function updateNavAuth() {
  const badge = document.getElementById('navAuthBadge');
  if (!badge) return;

  const user = getCurrentUser();
  if (user) {
    badge.innerHTML = `
      <a href="account.html" class="nav-user-badge">
        <span class="nav-user-dot"></span>
        ${user.firstName}
      </a>`;
  } else {
    badge.innerHTML = `<a href="auth.html">Connexion</a>`;
  }
}

/* ─────────────────────────────────────────
   RESERVATIONS
───────────────────────────────────────── */
function getReservations() {
  try {
    return JSON.parse(localStorage.getItem(LA_RESERVATIONS) || '[]');
  } catch { return []; }
}

function saveReservation(data) {
  const reservations = getReservations();
  const res = {
    ...data,
    id: 'r' + Date.now(),
    createdAt: new Date().toISOString()
  };
  reservations.push(res);
  localStorage.setItem(LA_RESERVATIONS, JSON.stringify(reservations));
  return res;
}

function getUserReservations() {
  const user = getCurrentUser();
  if (!user) return [];
  return getReservations().filter(r => r.userId === user.id);
}

function cancelReservation(id) {
  const reservations = getReservations();
  const idx = reservations.findIndex(r => r.id === id);
  if (idx !== -1) {
    reservations[idx].status = 'Annulée';
    localStorage.setItem(LA_RESERVATIONS, JSON.stringify(reservations));
    return true;
  }
  return false;
}

/* ─────────────────────────────────────────
   TOAST NOTIFICATIONS
───────────────────────────────────────── */
function showToast(msg, type = 'success') {
  // Remove existing
  document.querySelectorAll('.toast').forEach(t => t.remove());

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = msg;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.add('visible'));
  });

  setTimeout(() => {
    toast.classList.remove('visible');
    setTimeout(() => toast.remove(), 500);
  }, 3500);
}

/* ─────────────────────────────────────────
   INIT ON DOM READY
───────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initNavbar();
  initReveal();
  initCounters();
});
