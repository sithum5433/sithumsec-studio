/* ==========================================================================
   macOS-Style 3D Services Dock
   - Mouse movement across the dock smoothly scrolls horizontally
   - Mouse wheel over the dock also scrolls horizontally
   - 3D CoverFlow tilt + proximity magnification near the cursor
   - Click / Enter / Space opens service deliverables
   ========================================================================== */

import { SERVICES } from './data.js';

const ICON_PATHS = {
  pos: '<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
  app: '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>',
  web: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  server: '<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>',
  terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>'
};

function createIconSvg(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '22');
  svg.setAttribute('height', '22');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.innerHTML = ICON_PATHS[name] || ICON_PATHS.shield;
  return svg;
}

export function initServicesDock() {
  const viewport = document.getElementById('dock-viewport');
  const track = document.getElementById('dock-track');
  const detail = document.getElementById('dock-detail');
  if (!viewport || !track || !detail) return;

  let activeId = SERVICES[0].id;
  const cardEls = [];

  function renderDetail(service) {
    detail.textContent = '';

    const info = document.createElement('div');
    info.className = 'dock-detail-info';

    const title = document.createElement('h4');
    title.textContent = `${service.title} — ${service.tag}`;

    const desc = document.createElement('p');
    desc.textContent = service.short;

    const list = document.createElement('div');
    list.className = 'dock-deliverables';
    service.deliverables.forEach((item) => {
      const chip = document.createElement('span');
      chip.className = 'tag';
      chip.textContent = item;
      list.appendChild(chip);
    });

    info.append(title, desc, list);

    const cta = document.createElement('a');
    cta.className = 'btn btn-primary';
    cta.href = '#contact';
    cta.textContent = 'Request Quote';
    cta.addEventListener('click', () => {
      const select = document.getElementById('q-service');
      if (select) {
        const match = Array.from(select.options).find((opt) =>
          opt.textContent.toLowerCase().includes(service.tag.toLowerCase().split(' ')[0])
        );
        if (match) select.value = match.value;
      }
    });

    detail.append(info, cta);
  }

  function setActive(id) {
    activeId = id;
    cardEls.forEach((card) => {
      const isMatch = card.dataset.id === id;
      card.classList.toggle('is-active', isMatch);
      card.setAttribute('aria-pressed', String(isMatch));
    });
    const service = SERVICES.find((s) => s.id === id) || SERVICES[0];
    renderDetail(service);
  }

  SERVICES.forEach((service) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'dock-card';
    card.dataset.id = service.id;

    const head = document.createElement('div');
    head.className = 'dock-card-head';

    const iconWrap = document.createElement('div');
    iconWrap.className = 'dock-icon';
    iconWrap.setAttribute('aria-hidden', 'true');
    iconWrap.appendChild(createIconSvg(service.icon));

    const tag = document.createElement('span');
    tag.className = 'dock-tag';
    tag.textContent = service.tag;

    head.append(iconWrap, tag);

    const title = document.createElement('h3');
    title.textContent = service.title;

    const short = document.createElement('p');
    short.textContent = service.short;

    const meta = document.createElement('div');
    meta.className = 'dock-meta';
    const metaLeft = document.createElement('span');
    metaLeft.textContent = service.meta;
    const metaRight = document.createElement('span');
    metaRight.textContent = 'Inspect →';
    meta.append(metaLeft, metaRight);

    card.append(head, title, short, meta);
    card.addEventListener('click', () => setActive(service.id));

    track.appendChild(card);
    cardEls.push(card);
  });

  setActive(activeId);

  // Start centered so cards on both sides are visible
  requestAnimationFrame(() => {
    const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
    viewport.scrollLeft = maxScroll * 0.35;
    currentScroll = viewport.scrollLeft;
    targetScroll = viewport.scrollLeft;
  });

  // Keyboard navigation inside dock
  viewport.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const idx = SERVICES.findIndex((s) => s.id === activeId);
    const nextIdx = e.key === 'ArrowRight'
      ? Math.min(SERVICES.length - 1, idx + 1)
      : Math.max(0, idx - 1);
    setActive(SERVICES[nextIdx].id);
    cardEls[nextIdx].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  });

  // Mouse-driven horizontal scroll + 3D macOS proximity magnification
  let pointerActive = false;
  let pointerClientX = 0;
  let targetScroll = 0;
  let currentScroll = 0;
  let rafRunning = false;

  function updateMagnification() {
    if (!pointerActive || window.innerWidth <= 768) {
      cardEls.forEach((card) => {
        card.style.transform = '';
      });
      return;
    }

    const maxDist = 340;
    cardEls.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const center = rect.left + rect.width / 2;
      const delta = pointerClientX - center;
      const dist = Math.abs(delta);
      const influence = Math.max(0, 1 - dist / maxDist);
      const scale = 1 + influence * 0.15;
      const lift = influence * -12;
      const rotY = Math.max(-10, Math.min(10, (delta / maxDist) * 10));
      card.style.transform = `translateY(${lift.toFixed(2)}px) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
    });
  }

  function tick() {
    const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
    if (pointerActive && maxScroll > 0 && window.innerWidth > 768) {
      const vpRect = viewport.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (pointerClientX - vpRect.left) / vpRect.width));
      const mapped = Math.max(0, Math.min(1, (ratio - 0.1) / 0.8));
      targetScroll = mapped * maxScroll;
    }

    currentScroll += (targetScroll - currentScroll) * 0.12;
    viewport.scrollLeft = currentScroll;

    updateMagnification();

    if (pointerActive || Math.abs(targetScroll - currentScroll) > 0.4) {
      requestAnimationFrame(tick);
    } else {
      rafRunning = false;
    }
  }

  function startTick() {
    if (!rafRunning) {
      rafRunning = true;
      requestAnimationFrame(tick);
    }
  }

  viewport.addEventListener('mousemove', (e) => {
    pointerActive = true;
    pointerClientX = e.clientX;
    startTick();
  });

  viewport.addEventListener('mouseleave', () => {
    pointerActive = false;
    cardEls.forEach((card) => {
      card.style.transform = '';
    });
  });

  // Also allow mouse wheel vertical scroll to glide the dock horizontally
  viewport.addEventListener('wheel', (e) => {
    const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
    if (maxScroll <= 0) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      pointerActive = false;
      targetScroll = Math.max(0, Math.min(maxScroll, targetScroll + e.deltaY * 1.4));
      startTick();
    }
  }, { passive: false });

  viewport.addEventListener('scroll', () => {
    if (!pointerActive && !rafRunning) {
      currentScroll = viewport.scrollLeft;
      targetScroll = viewport.scrollLeft;
    }
  }, { passive: true });
}
