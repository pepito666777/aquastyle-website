'use strict';

/* ── DOM refs ── */
const nav = document.getElementById('nav');
const progressBar = document.getElementById('scrollProgress');
const fabCall = document.getElementById('fabCall');

/* ── Scroll: progress + nav + FAB ── */
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const total = document.documentElement.scrollHeight - window.innerHeight;
  if (progressBar) progressBar.style.width = `${(scrolled / total) * 100}%`;

  nav.classList.toggle('scrolled', scrolled > 40);

  if (fabCall) {
    fabCall.style.opacity = scrolled > 300 ? '1' : '0';
    fabCall.style.pointerEvents = scrolled > 300 ? 'auto' : 'none';
  }
}, { passive: true });

/* ── Burger menu ── */
const burger = document.getElementById('burger');
const navLinks = document.querySelector('.nav__links');
burger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const open = navLinks.classList.contains('open');
  burger.setAttribute('aria-expanded', open);
});
document.querySelectorAll('.nav__links a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ── Scroll reveal ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── Animated counters ── */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1600;
  const step = 16;
  const increment = target / (duration / step);
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + increment, target);
    el.textContent = Math.round(current);
    if (current >= target) clearInterval(timer);
  }, step);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.stat__num').forEach(animateCounter);
      counterObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });

const statsEl = document.querySelector('.hero__stats');
if (statsEl) counterObserver.observe(statsEl);

/* ── Smooth active nav link ── */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav__links a[href^="#"]');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navAnchors.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav__links a[href="#${e.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));

/* ── Contact form ── */
const form = document.getElementById('contactForm');
const toast = document.getElementById('toast');

function showToast(msg, type = 'success') {
  toast.textContent = msg;
  toast.className = `toast toast--${type} show`;
  setTimeout(() => { toast.className = 'toast'; }, 4000);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name    = form.name.value.trim();
  const phone   = form.phone.value.trim();
  const email   = form.email.value.trim();
  const service = form.service.value;
  const message = form.message.value.trim();

  if (!name || !phone || !email || !service || !message) {
    showToast('Veuillez remplir tous les champs.', 'error');
    return;
  }

  const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRx.test(email)) {
    showToast('Adresse email invalide.', 'error');
    return;
  }

  const btn = document.getElementById('submitBtn');
  btn.disabled = true;
  btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation:spin 1s linear infinite;width:18px;height:18px"><path d="M21 12a9 9 0 11-6.219-8.56"/></svg> Envoi en cours…`;

  const subject = encodeURIComponent(`[AquaStyle] Demande de devis – ${service}`);
  const body = encodeURIComponent(
    `Nom : ${name}\nTéléphone : ${phone}\nEmail : ${email}\nService : ${service}\n\nMessage :\n${message}`
  );
  const mailto = `mailto:leo.pro.boulland@gmail.com?subject=${subject}&body=${body}`;

  setTimeout(() => {
    window.location.href = mailto;
    btn.disabled = false;
    btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Envoyer ma demande`;
    showToast('Votre client mail va s\'ouvrir — merci !', 'success');
    form.reset();
  }, 900);
});

/* ── Parallax bubbles on mouse move ── */
document.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  document.querySelectorAll('.bubble').forEach((b, i) => {
    const f = (i + 1) * 0.4;
    b.style.transform = `translate(${x * f}px, ${y * f}px)`;
  });
});
