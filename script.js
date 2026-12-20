const EVENT = {
  name: 'GDA CUSAT Teen Game Jam',
  tagline: 'Build a playable game around the Tiny Worlds theme in one day at CUSAT campus — no coding experience required.',
  date: '6 December 2026',
  time: '10 AM to 6 PM',
  startIso: '2026-12-06T10:00:00+05:30',
  endIso: '2026-12-06T18:00:00+05:30',
  venue: 'CUSAT campus',
  organiser: 'GDA CUSAT',
  theme: 'Tiny Worlds',
  teamSize: '2-3 participants',
  capacity: '40 teenagers',
  ageRange: '13-19 years',
  ageNumbers: '13-19',
  entry: 'Free',
  activities: 'Team formation, theme briefing, game building, showcase',
  tools: 'Bring a laptop — beginner engines like Scratch, MakeCode Arcade, Godot, and PICO-8 are welcome.',
  prizes: 'Prizes: to be announced',
  registrationNote: 'Register through the link in bio',
  email: 'hello@gdacusat.org',
  year: '2026',
};

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function applyEventConfig() {
  document.title = `${EVENT.name} ${EVENT.year} — ${EVENT.theme}`;

  document.querySelectorAll('[data-event]').forEach((el) => {
    const key = el.dataset.event;
    if (key === 'emailLink') {
      el.setAttribute('href', `mailto:${EVENT.email}`);
      return;
    }
    if (Object.prototype.hasOwnProperty.call(EVENT, key)) {
      el.textContent = EVENT[key];
    }
  });
}

const navToggle = document.getElementById('nav-toggle');
const siteNav = document.getElementById('site-nav');
const navLinks = Array.from(document.querySelectorAll('.nav-link'));

function setNavOpen(isOpen) {
  siteNav.classList.toggle('is-open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
  navToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
}

navToggle.addEventListener('click', () => {
  const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
  setNavOpen(!isOpen);
});

document.addEventListener('click', (event) => {
  if (!siteNav.classList.contains('is-open')) return;
  if (!event.target.closest('.site-header')) {
    setNavOpen(false);
  }
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (event) => {
    const targetId = anchor.getAttribute('href');
    if (!targetId || targetId === '#' || anchor.hasAttribute('data-social')) return;

    const targetEl = document.querySelector(targetId);
    if (!targetEl) return;

    event.preventDefault();
    if (siteNav.classList.contains('is-open')) {
      setNavOpen(false);
    }

    targetEl.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });

    if (history.replaceState) {
      history.replaceState(null, '', targetId);
    }
  });
});

const trackedSections = navLinks
  .map((link) => {
    const id = link.getAttribute('href').slice(1);
    return { link, section: document.getElementById(id) };
  })
  .filter((item) => item.section);

function updateActiveNav() {
  const headerHeight = document.querySelector('.site-header').offsetHeight;
  const scrollPos = window.scrollY + headerHeight + 110;
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;

  let activeId = null;

  if (atBottom && trackedSections.length > 0) {
    activeId = trackedSections[trackedSections.length - 1].section.id;
  } else {
    for (const item of trackedSections) {
      if (item.section.offsetTop <= scrollPos) {
        activeId = item.section.id;
      }
    }
  }

  trackedSections.forEach(({ link, section }) => {
    const isMatch = section.id === activeId;
    link.classList.toggle('is-active', isMatch);
    if (isMatch) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

let scrollTicking = false;
window.addEventListener(
  'scroll',
  () => {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(() => {
      updateActiveNav();
      scrollTicking = false;
    });
  },
  { passive: true }
);

function startCountdown() {
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minsEl = document.getElementById('cd-mins');
  const secsEl = document.getElementById('cd-secs');
  const headingEl = document.getElementById('countdown-heading');
  const statusEl = document.getElementById('countdown-status');

  const startMs = new Date(EVENT.startIso).getTime();
  const endMs = new Date(EVENT.endIso).getTime();

  function pad(value) {
    return String(Math.max(0, value)).padStart(2, '0');
  }

  function render() {
    const nowMs = Date.now();
    const diff = startMs - nowMs;

    if (Number.isNaN(startMs) || diff <= 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minsEl.textContent = '00';
      secsEl.textContent = '00';

      const isEventDay = !Number.isNaN(endMs) && nowMs <= endMs;
      if (isEventDay) {
        headingEl.textContent = 'EVENT DAY';
        statusEl.textContent = `Event day! Happening live (${EVENT.time}) at ${EVENT.venue}.`;
      } else {
        headingEl.textContent = 'THIS JAM HAS HAPPENED';
        statusEl.textContent = `This jam has happened (${EVENT.date} at ${EVENT.venue}). Follow ${EVENT.organiser} for upcoming jams!`;
      }
      return false;
    }

    headingEl.textContent = 'TIME UNTIL KICKOFF';
    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minsEl.textContent = pad(mins);
    secsEl.textContent = pad(secs);
    statusEl.textContent = `${EVENT.capacity} · ${EVENT.teamSize} · ${EVENT.entry} entry at ${EVENT.venue}`;
    return true;
  }

  if (render()) {
    const timer = window.setInterval(() => {
      if (!render()) {
        window.clearInterval(timer);
      }
    }, 1000);
  }
}

function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
}

const registerForm = document.getElementById('register-form');
const successPanel = document.getElementById('register-success');
const successSummary = document.getElementById('success-summary');
const successReceipt = document.getElementById('success-receipt');
const resetBtn = document.getElementById('reset-register');

const fields = {
  name: document.getElementById('reg-name'),
  age: document.getElementById('reg-age'),
  email: document.getElementById('reg-email'),
  experience: document.getElementById('reg-experience'),
  shirt: document.getElementById('reg-shirt'),
};

const errors = {
  name: document.getElementById('err-name'),
  age: document.getElementById('err-age'),
  email: document.getElementById('err-email'),
  experience: document.getElementById('err-experience'),
};

function setFieldError(key, message) {
  const input = fields[key];
  const errorEl = errors[key];
  if (!input || !errorEl) return;

  errorEl.textContent = message;
  if (message) {
    input.setAttribute('aria-invalid', 'true');
  } else {
    input.removeAttribute('aria-invalid');
  }
}

function validateField(key) {
  const value = fields[key].value.trim();

  if (key === 'name') {
    if (value.length < 2) {
      setFieldError(key, 'Enter your name (at least 2 characters).');
      return false;
    }
    setFieldError(key, '');
    return true;
  }

  if (key === 'age') {
    const parsedAge = Number(value);
    if (!value || !Number.isInteger(parsedAge)) {
      setFieldError(key, 'Enter your age as a whole number.');
      return false;
    }
    if (parsedAge < 13 || parsedAge > 19) {
      setFieldError(key, `This event is strictly for ages ${EVENT.ageRange}.`);
      return false;
    }
    setFieldError(key, '');
    return true;
  }

  if (key === 'email') {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(value)) {
      setFieldError(key, 'Enter a valid email address so we can send your pass.');
      return false;
    }
    setFieldError(key, '');
    return true;
  }

  if (key === 'experience') {
    if (!value) {
      setFieldError(key, 'Pick the option that sounds closest to you.');
      return false;
    }
    setFieldError(key, '');
    return true;
  }

  return true;
}

Object.keys(errors).forEach((key) => {
  const input = fields[key];
  const eventName = input.tagName === 'SELECT' ? 'change' : 'input';
  input.addEventListener(eventName, () => {
    if (input.hasAttribute('aria-invalid')) {
      validateField(key);
    }
  });
});

function buildReceiptRow(label, value) {
  const dt = document.createElement('dt');
  dt.textContent = label;
  const dd = document.createElement('dd');
  dd.textContent = value;
  successReceipt.append(dt, dd);
}

registerForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const requiredKeys = ['name', 'age', 'email', 'experience'];
  let firstInvalid = null;

  requiredKeys.forEach((key) => {
    const isValid = validateField(key);
    if (!isValid && !firstInvalid) {
      firstInvalid = fields[key];
    }
  });

  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  const name = fields.name.value.trim();
  const age = fields.age.value.trim();
  const email = fields.email.value.trim();
  const experience = fields.experience.value;
  const shirt = fields.shirt.value || 'Skipped';

  successSummary.textContent = `Nice, ${name}! Preview pass saved for ${EVENT.name} (${EVENT.date}, ${EVENT.time} at ${EVENT.venue}). Reminder: ${EVENT.registrationNote}.`;

  successReceipt.textContent = '';
  buildReceiptRow('EVENT', `${EVENT.name} (${EVENT.theme})`);
  buildReceiptRow('PLAYER', `${name} (Age ${age})`);
  buildReceiptRow('EMAIL', email);
  buildReceiptRow('LEVEL', experience);
  buildReceiptRow('SHIRT', shirt);
  buildReceiptRow('VENUE', EVENT.venue);

  registerForm.hidden = true;
  successPanel.hidden = false;
  successPanel.setAttribute('tabindex', '-1');
  successPanel.focus();
});

resetBtn.addEventListener('click', () => {
  registerForm.reset();
  Object.keys(errors).forEach((key) => setFieldError(key, ''));
  successPanel.hidden = true;
  registerForm.hidden = false;
  fields.name.focus();
});

const socialNote = document.getElementById('social-note');
document.querySelectorAll('[data-social]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const platform = link.dataset.social;
    socialNote.textContent = `${platform} (@gdacusat) — check ${EVENT.organiser}'s profile for the link in bio.`;
  });
});

const KONAMI_SEQ = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];
let konamiIndex = 0;
let lastFocusedBeforeModal = null;

const konamiModal = document.getElementById('konami-modal');
const konamiClose = document.getElementById('konami-close');

function playChiptuneBeep() {
  if (prefersReducedMotion) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.06, ctx.currentTime + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.08 + 0.09);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.08);
      osc.stop(ctx.currentTime + i * 0.08 + 0.1);
    });
  } catch {
  }
}

function openKonamiModal() {
  lastFocusedBeforeModal = document.activeElement;
  document.body.classList.add('arcade-unlocked');
  konamiModal.hidden = false;
  playChiptuneBeep();
  konamiClose.focus();
}

function closeKonamiModal() {
  konamiModal.hidden = true;
  if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
    lastFocusedBeforeModal.focus();
  }
}

konamiClose.addEventListener('click', closeKonamiModal);

konamiModal.addEventListener('click', (event) => {
  if (event.target === konamiModal) {
    closeKonamiModal();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (!konamiModal.hidden) {
      closeKonamiModal();
      return;
    }
    if (siteNav.classList.contains('is-open')) {
      setNavOpen(false);
      navToggle.focus();
      return;
    }
  }

  const tag = document.activeElement ? document.activeElement.tagName : '';
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  if (key === KONAMI_SEQ[konamiIndex]) {
    konamiIndex += 1;
    if (konamiIndex === KONAMI_SEQ.length) {
      konamiIndex = 0;
      openKonamiModal();
    }
  } else {
    konamiIndex = key === KONAMI_SEQ[0] ? 1 : 0;
  }
});

applyEventConfig();
updateActiveNav();
startCountdown();
initScrollReveal();
