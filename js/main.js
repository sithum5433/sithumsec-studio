/* ==========================================================================
   Main Entry Point
   ========================================================================== */

import { initMatrixCanvas } from './matrix.js';
import { initServicesDock } from './dock.js';
import { initProjects } from './projects.js';

function initNavbar() {
  const header = document.getElementById('site-header');
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');

  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    links.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        links.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

function initReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (elements.length === 0) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

function initQuoteForm() {
  const form = document.getElementById('quote-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('q-name')?.value.trim() || '';
    const service = document.getElementById('q-service')?.value || '';
    const details = document.getElementById('q-details')?.value.trim() || '';

    const subject = encodeURIComponent(`[SithumSec Quote] ${service} — ${name}`);
    const body = encodeURIComponent(
      `Hi Sithum,\n\nName: ${name}\nService: ${service}\n\nProject Details:\n${details}\n`
    );

    window.location.href = `mailto:sithumsanjana5433@gmail.com?subject=${subject}&body=${body}`;
  });
}

function initHeroTilt() {
  const mockup = document.querySelector('.hero-mockup');
  if (!mockup) return;

  mockup.addEventListener('mousemove', (e) => {
    if (window.innerWidth <= 1024) return;
    const rect = mockup.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotY = (-5 + x * 12).toFixed(2);
    const rotX = (2 - y * 10).toFixed(2);
    mockup.style.transform = `perspective(1000px) rotateY(${rotY}deg) rotateX(${rotX}deg) translateY(-4px)`;
  });

  mockup.addEventListener('mouseleave', () => {
    mockup.style.transform = '';
  });
}

function initYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMatrixCanvas('hero-matrix');
  initServicesDock();
  initProjects();
  initReveal();
  initHeroTilt();
  initQuoteForm();
  initYear();
});
