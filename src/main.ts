import './styles/main.css';
import {
  ARTISTS,
  CROSS_PATH,
  FAQ_ITEMS,
  HALL_MILESTONES,
  TIMETABLE,
  type ArtistEntry,
} from './data/festival';
import { FalseSaintAudioEngine } from './audio/engine';
import { SaintStage } from './visuals/saintStage';
import type { CrossStage } from './visuals/crossStage';
import type { MarkStage } from './visuals/markStage';
import type { StageFilm } from './visuals/stageFilm';
import type { HallWireframe, HallArea } from './visuals/hallWireframe';
import { createSealMarkup, createSprayArc, drawSprayOval } from './visuals/sprayMarks';

/* ----------------------------------------------------------------------------
   1. Cycling Brand Badge (gate + header)
   -------------------------------------------------------------------------- */
function mountCyclingBadge(container: HTMLElement | null): number | null {
  if (!container) return null;
  const items = [
    `<span class="cycle-item ci-word on"><svg class="cx" viewBox="-34 -52 68 104"><path d="${CROSS_PATH}"/></svg><span>False Saint</span></span>`,
    `<span class="cycle-item ci-hall">Cinder Hall</span>`,
    `<span class="cycle-item ci-date">20/21 Aug 2027</span>`,
    `<span class="cycle-item ci-tag"><img src="./assets/img/tag-600cac.webp" alt="pray louder" /></span>`,
  ];
  container.innerHTML = items.join('');
  const nodes = [...container.querySelectorAll<HTMLElement>('.cycle-item')];
  let idx = 0;

  return window.setInterval(() => {
    nodes[idx]?.classList.remove('on');
    idx = (idx + 1) % nodes.length;
    nodes[idx]?.classList.add('on');
    container.classList.toggle('is-tag', idx === 3);
  }, 2600);
}

/* ----------------------------------------------------------------------------
   2. Split Words for Scroll Illumination
   -------------------------------------------------------------------------- */
interface WordGroup {
  el: HTMLElement;
  words: HTMLSpanElement[];
  stickySection: HTMLElement | null;
  stickyStart: number;
  stickyEnd: number;
  lastLitCount: number;
}

const STICKY_REVEAL_RANGES: Record<string, { sectionId: string; start: number; end: number }> = {
  creedh: { sectionId: 'creed', start: 0.0, end: 0.78 },
  turnCrossText: { sectionId: 'turn', start: 0.36, end: 0.90 },
  stageTitle: { sectionId: 'stage', start: -0.25, end: 0.05 },
};

function splitRevealWords(): WordGroup[] {
  const groups: WordGroup[] = [];
  document.querySelectorAll<HTMLElement>('.reveal-words').forEach((el) => {
    const raw = el.textContent?.trim() ?? '';
    if (!raw) return;
    const parts = raw.split(/\s+/);
    el.innerHTML = '';
    const words: HTMLSpanElement[] = [];
    parts.forEach((word, i) => {
      const span = document.createElement('span');
      span.className = 'rw';
      span.textContent = word;
      el.appendChild(span);
      if (i < parts.length - 1) el.appendChild(document.createTextNode(' '));
      words.push(span);
    });
    const stickyCfg = STICKY_REVEAL_RANGES[el.id];
    const stickySection = stickyCfg ? document.getElementById(stickyCfg.sectionId) : null;
    groups.push({
      el,
      words,
      stickySection,
      stickyStart: stickyCfg?.start ?? 0,
      stickyEnd: stickyCfg?.end ?? 1,
      lastLitCount: -1,
    });
  });
  return groups;
}

function measureRevealWordCounts(groups: WordGroup[]): number[] {
  const vh = window.innerHeight || 900;
  const pendingCounts = new Array<number>(groups.length);
  for (let gi = 0; gi < groups.length; gi++) {
    const g = groups[gi];
    let progress = 0;
    if (g.stickySection) {
      const sr = g.stickySection.getBoundingClientRect();
      if (sr.bottom <= 0) {
        progress = 1;
      } else if (sr.top >= vh) {
        progress = 0;
      } else {
        const total = Math.max(1, g.stickySection.offsetHeight - vh);
        const sp = Math.max(0, Math.min(1, -sr.top / total));
        const span = Math.max(0.01, g.stickyEnd - g.stickyStart);
        progress = Math.max(0, Math.min(1, (sp - g.stickyStart) / span));
      }
    } else {
      const r = g.el.getBoundingClientRect();
      if (r.top < vh * 0.42) {
        progress = 1;
      } else {
        const start = vh * 1.0;
        const end = vh * 0.42;
        progress = Math.max(0, Math.min(1, (start - r.top) / Math.max(1, start - end)));
      }
    }
    pendingCounts[gi] = Math.round(progress * g.words.length);
  }
  return pendingCounts;
}

function applyRevealWordCounts(groups: WordGroup[], pendingCounts: number[]): void {
  for (let gi = 0; gi < groups.length; gi++) {
    const g = groups[gi];
    const litCount = pendingCounts[gi];
    if (litCount === g.lastLitCount) continue;
    g.lastLitCount = litCount;
    for (let i = 0; i < g.words.length; i++) {
      g.words[i].classList.toggle('lit', i < litCount);
    }
  }
}

/* ----------------------------------------------------------------------------
   3. Render Lineup, Timetable, Hall Timeline, Tickets Barcodes, FAQ
   -------------------------------------------------------------------------- */
function renderLineup(container: HTMLElement, onSelect: (a: ArtistEntry) => void): Map<string, HTMLButtonElement> {
  const btnMap = new Map<string, HTMLButtonElement>();
  const nights: Array<{ key: 'friday' | 'saturday'; label: string }> = [
    { key: 'friday', label: 'Friday 20 Aug' },
    { key: 'saturday', label: 'Saturday 21 Aug' },
  ];

  container.innerHTML = '';
  for (const night of nights) {
    const wrap = document.createElement('div');
    wrap.className = 'night-block';

    const head = document.createElement('div');
    head.className = 'night-head';
    head.textContent = night.label;
    wrap.appendChild(head);

    const list = ARTISTS.filter((a) => a.night === night.key);
    for (const artist of list) {
      const row = document.createElement('div');
      row.className = 'artist-row';
      row.style.setProperty('--i', String(wrap.children.length));

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'artist-btn';
      btn.dataset.cur = 'Play';
      btn.setAttribute('aria-pressed', 'false');
      btn.innerHTML = `
        <span class="artist-time">${artist.time}</span>
        <span class="artist-name">${artist.name}${artist.live ? '<span class="artist-live">LIVE</span>' : ''}</span>
        <span class="artist-room">${artist.room}</span>
        <span class="artist-bpm">${artist.bpm} BPM</span>
        <span class="artist-play"><b aria-hidden="true">▶</b><span>Play</span></span>
      `;
      btn.addEventListener('click', () => onSelect(artist));
      row.appendChild(btn);
      wrap.appendChild(row);
      btnMap.set(artist.id, btn);
    }
    container.appendChild(wrap);
  }
  return btnMap;
}

function renderTimetable(panel: HTMLElement, day: 'friday' | 'saturday', onSelectArtist: (a: ArtistEntry) => void): void {
  const rooms = TIMETABLE[day];
  panel.innerHTML = '';
  for (const room of rooms) {
    const card = document.createElement('article');
    card.className = `room-card room-${room.id}`;

    const top = document.createElement('div');
    top.className = 'room-top';
    top.innerHTML = `
      <div>
        <h3 class="room-title">${room.name}</h3>
        <p class="room-desc">${room.desc}</p>
      </div>
      <img class="room-thumb" src="${room.image}" alt="${room.alt}" loading="lazy" />
    `;
    card.appendChild(top);

    const ol = document.createElement('ol');
    ol.className = 'slot-list';
    for (const slot of room.slots) {
      const li = document.createElement('li');
      li.className = `slot-item ${slot.resident ? 'slot-res' : 'slot-guest'} ${slot.featured ? 'slot-featured' : ''}`;
      li.style.setProperty('--i', String(ol.children.length));
      if (slot.resident) {
        li.innerHTML = `
          <span class="slot-time">${slot.time}</span>
          <span class="slot-name">${slot.label}</span>
        `;
      } else {
        const artist = ARTISTS.find((a) => a.id === slot.artistId);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'slot-guest-btn';
        btn.innerHTML = `<span class="slot-name">${slot.label}</span>${slot.live ? '<span class="slot-live">Live</span>' : ''}`;
        if (artist) {
          btn.addEventListener('click', () => onSelectArtist(artist));
        }
        const timeSpan = document.createElement('span');
        timeSpan.className = 'slot-time';
        timeSpan.textContent = slot.time;
        li.appendChild(timeSpan);
        li.appendChild(btn);

        if (slot.featured) {
          const spray = document.createElement('canvas');
          spray.className = 'slot-spray';
          spray.setAttribute('aria-hidden', 'true');
          li.appendChild(spray);
          requestAnimationFrame(() => drawSprayOval(spray, day === 'friday' ? 11 : 23, false));
        }
      }
      ol.appendChild(li);
    }
    card.appendChild(ol);
    panel.appendChild(card);
  }
}

function renderBarcodes(): void {
  document.querySelectorAll<HTMLElement>('.barcode').forEach((el) => {
    let seed = Number(el.dataset.seed || '1') * 7919;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 34; i++) {
      const bar = document.createElement('i');
      bar.style.width = `${1 + Math.floor(rand() * 3.5)}px`;
      bar.style.marginRight = `${1 + (i % 3)}px`;
      frag.appendChild(bar);
    }
    el.innerHTML = '';
    el.appendChild(frag);
  });
}

function renderFaq(container: HTMLElement): void {
  container.innerHTML = '';
  for (const item of FAQ_ITEMS) {
    const wrap = document.createElement('div');
    wrap.className = 'faq-item';
    wrap.style.setProperty('--i', String(container.children.length));

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'faq-q';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', item.id);
    btn.innerHTML = `<span>${item.question}</span><i aria-hidden="true">+</i>`;

    const ans = document.createElement('div');
    ans.className = 'faq-a';
    ans.id = item.id;
    ans.innerHTML = `<div><p>${item.answer}</p></div>`;

    btn.addEventListener('click', () => {
      const willOpen = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(willOpen));
      wrap.classList.toggle('open', willOpen);
    });

    wrap.appendChild(btn);
    wrap.appendChild(ans);
    container.appendChild(wrap);
  }
}

/* ----------------------------------------------------------------------------
   4. Waveform Renderer for Docked Player Bar
   -------------------------------------------------------------------------- */
function drawWaveform(canvas: HTMLCanvasElement, peaks: number[], progress: number): void {
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(120, Math.round(rect.width || canvas.clientWidth || 420));
  const h = 40;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
    canvas.width = w * dpr;
    canvas.height = h * dpr;
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const count = peaks.length;
  const gap = w / count;
  const barW = Math.max(1.5, gap * 0.55);
  const cy = h * 0.5;

  for (let i = 0; i < count; i++) {
    const ratio = i / Math.max(1, count - 1);
    const barH = Math.max(4, peaks[i] * (h - 6));
    ctx.fillStyle = ratio <= progress ? '#de122c' : 'rgba(255,255,255,0.28)';
    ctx.fillRect(i * gap, cy - barH * 0.5, barW, barH);
  }
}

/* ----------------------------------------------------------------------------
   5. Countdown Timer (opens 1 Mar 2027, 12:00 UTC)
   -------------------------------------------------------------------------- */
function startCountdown(targetEl: HTMLElement | null): number | null {
  if (!targetEl) return null;
  const target = new Date('2027-03-01T12:00:00Z').getTime();
  const update = () => {
    const diff = Math.max(0, target - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    targetEl.textContent = `${String(d).padStart(2, '0')}D ${String(h).padStart(2, '0')}H ${String(m).padStart(2, '0')}M ${String(s).padStart(2, '0')}S`;
  };
  update();
  return window.setInterval(update, 1000);
}

/* ----------------------------------------------------------------------------
   6. Smooth Anchor Navigation
   -------------------------------------------------------------------------- */
function bindSmoothLinks(
  closeMenu: () => void,
  reducedMotionQuery: MediaQueryList,
  onNavigate?: (id: string) => void,
): void {
  document.querySelectorAll<HTMLAnchorElement>('[data-go]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.dataset.go;
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      onNavigate?.(id);
      closeMenu();
      target.scrollIntoView({
        behavior: reducedMotionQuery.matches ? 'auto' : 'smooth',
        block: 'start',
      });
    });
  });
}

/* ----------------------------------------------------------------------------
   7. Boot Application
   -------------------------------------------------------------------------- */
function boot(): void {
  const audio = new FalseSaintAudioEngine();
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const intervalIds: number[] = [];

  // Cycling badges
  const gateBadgeTimer = mountCyclingBadge(document.getElementById('gateBadge'));
  if (gateBadgeTimer !== null) intervalIds.push(gateBadgeTimer);
  const headerBadgeTimer = mountCyclingBadge(document.getElementById('headerBadge'));
  if (headerBadgeTimer !== null) intervalIds.push(headerBadgeTimer);

  // Festival seal inside creed
  const sealHost = document.getElementById('creedSeal');
  if (sealHost) sealHost.innerHTML = createSealMarkup(CROSS_PATH);

  // Word-by-word reveals
  const wordGroups = splitRevealWords();

  // Visual stages: Hero SaintStage initializes immediately; below-the-fold scenes load lazily via dynamic import()
  const glCanvas = document.getElementById('gl') as HTMLCanvasElement | null;
  const saintStage = glCanvas ? new SaintStage(glCanvas) : null;

  const turnHost = document.getElementById('turnStage');
  const markHost = document.getElementById('markStage');
  const stageCanvas = document.getElementById('stageCanvas') as HTMLCanvasElement | null;
  const hallCanvas = document.getElementById('hdc') as HTMLCanvasElement | null;

  let crossStage: CrossStage | null = null;
  let markStage: MarkStage | null = null;
  let stageFilm: StageFilm | null = null;
  let hallWireframe: HallWireframe | null = null;

  type LazyState = 'idle' | 'loading' | 'ready' | 'failed';
  let crossState: LazyState = turnHost ? 'idle' : 'failed';
  let markState: LazyState = markHost ? 'idle' : 'failed';
  let stageState: LazyState = stageCanvas ? 'idle' : 'failed';
  let hallState: LazyState = hallCanvas ? 'idle' : 'failed';
  let tornDown = false;

  // Forward-declared state shared with lazy HallWireframe sync
  let activeMilestone = 0;
  let manualSelectedArea: HallArea | null = null;
  let hallRailNeedsSync = true;
  let hallRailSyncUntil = 0;
  const markHallRailDirty = () => {
    hallRailNeedsSync = true;
  };

  const ensureCrossStage = () => {
    if (tornDown || !turnHost || crossState !== 'idle') return;
    crossState = 'loading';
    void import('./visuals/crossStage')
      .then(({ CrossStage: Ctor }) => {
        if (tornDown) return;
        const inst = new Ctor(turnHost);
        crossStage = inst;
        crossStage.resize();
        crossState = 'ready';
      })
      .catch((err) => {
        if (tornDown) return;
        console.warn('[main] Failed to lazy-load CrossStage:', err);
        if (!turnHost.querySelector('.turn-fallback')) {
          const img = document.createElement('img');
          img.src = './assets/img/mc-e5e40a.webp';
          img.alt = '';
          img.className = 'turn-fallback';
          img.setAttribute('aria-hidden', 'true');
          turnHost.appendChild(img);
        }
        crossState = 'failed';
      });
  };

  const ensureMarkStage = () => {
    if (tornDown || !markHost || markState !== 'idle') return;
    markState = 'loading';
    void import('./visuals/markStage')
      .then(({ MarkStage: Ctor }) => {
        if (tornDown) return;
        const inst = new Ctor(markHost);
        markStage = inst;
        markStage.resize();
        markState = 'ready';
      })
      .catch((err) => {
        if (tornDown) return;
        console.warn('[main] Failed to lazy-load MarkStage:', err);
        markState = 'failed';
      });
  };

  const ensureStageFilm = () => {
    if (tornDown || !stageCanvas || stageState !== 'idle') return;
    stageState = 'loading';
    void import('./visuals/stageFilm')
      .then(({ StageFilm: Ctor }) => {
        if (tornDown) return;
        const inst = new Ctor(stageCanvas);
        stageFilm = inst;
        stageFilm.resize();
        stageState = 'ready';
      })
      .catch((err) => {
        if (tornDown) return;
        console.warn('[main] Failed to lazy-load StageFilm:', err);
        stageState = 'failed';
      });
  };

  const ensureHallWireframe = () => {
    if (tornDown || !hallCanvas || hallState !== 'idle') return;
    hallState = 'loading';
    void import('./visuals/hallWireframe')
      .then(({ HallWireframe: Ctor }) => {
        if (tornDown) return;
        const inst = new Ctor(hallCanvas);
        hallWireframe = inst;
        hallWireframe.resize();
        const areas = manualSelectedArea ? [manualSelectedArea] : HALL_MILESTONES[activeMilestone].highlight;
        hallWireframe.setActiveAreas(areas);
        hallState = 'ready';
      })
      .catch((err) => {
        if (tornDown) return;
        console.warn('[main] Failed to lazy-load HallWireframe:', err);
        hallState = 'failed';
      });
  };

  const ensureStagesForTarget = (id: string) => {
    if (id === 'turn') ensureCrossStage();
    else if (id === 'spread') ensureMarkStage();
    else if (id === 'stage') ensureStageFilm();
    else if (id === 'hall' || id === 'hallScroll') ensureHallWireframe();
    else if (id === 'tickets' || id === 'faq' || id === 'foot') saintStage?.ensureFooterCross();
  };

  // Spray ring on Release 02 (scroll-driven clockwise chalk arc, matches f2280->f2285->f2310)
  const tixSpray = document.getElementById('tixSpray') as HTMLCanvasElement | null;
  const tixArc = tixSpray ? createSprayArc(tixSpray, 7) : null;
  const paintSprays = () => {
    tixArc?.resize();
    document.querySelectorAll<HTMLCanvasElement>('.slot-spray').forEach((c, i) => {
      drawSprayOval(c, 11 + i * 12, false);
    });
  };
  const onResizeFallback = () => {
    paintSprays();
    saintStage?.invalidateLayout();
    markHallRailDirty();
    if (!ro) {
      crossStage?.resize();
      markStage?.resize();
      stageFilm?.resize();
      hallWireframe?.resize();
    }
  };
  requestAnimationFrame(paintSprays);
  window.addEventListener('resize', onResizeFallback);
  if (document.fonts?.ready) {
    void document.fonts.ready.then(() => {
      if (tornDown) return;
      saintStage?.invalidateLayout();
      markHallRailDirty();
    });
  }

  // ResizeObserver resizes only the observed stage containers (saintStage owns its own window resize)
  let ro: ResizeObserver | null = null;
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.target.classList.contains('turn-bg')) crossStage?.resize();
        else if (entry.target.id === 'markStage') markStage?.resize();
        else if (entry.target.classList.contains('stage-stick')) stageFilm?.resize();
        else if (entry.target.classList.contains('hall-visual')) {
          hallWireframe?.resize();
          markHallRailDirty();
        }
      }
      saintStage?.invalidateLayout();
      paintSprays();
    });
    document.querySelectorAll('.hall-visual, .turn-bg, .stage-stick, #markStage').forEach((el) => ro?.observe(el));
  }

  // Render barcodes & FAQ & Countdown
  renderBarcodes();
  const faqEl = document.getElementById('fq');
  if (faqEl) renderFaq(faqEl);
  const countdownTimer = startCountdown(document.getElementById('countdown'));
  if (countdownTimer !== null) intervalIds.push(countdownTimer);

  // Add a subtle light dot to alternate labels for visual rhythm
  document.querySelectorAll('.sec-label').forEach((el, idx) => {
    if (idx % 2 === 1) el.classList.add('dot-light');
  });

  // Custom cursor reset helper (clears stuck labels such as "ENTER" when DOM hides under pointer)
  const curEl = document.getElementById('cur');
  const clearCursorState = () => {
    if (!curEl) return;
    curEl.classList.remove('big');
    curEl.textContent = '';
    delete document.body.dataset.gh;
  };

  // Opening Gate
  const gate = document.getElementById('gate');
  const gateSound = document.getElementById('gs');
  let gateFinalized = false;
  const finishGateClose = () => {
    if (!gate || gateFinalized) return;
    gateFinalized = true;
    gate.classList.add('gone');
    gate.hidden = true;
    gate.setAttribute('aria-hidden', 'true');
  };
  const enterSite = (withSound: boolean) => {
    if (!gate || gate.classList.contains('closing') || gateFinalized) return;
    clearCursorState();
    audio.setSoundEnabled(withSound);
    saintStage?.startHeroIntro();
    gate.classList.add('closing');
    document.documentElement.classList.remove('gate-lock');
    document.body.classList.remove('gate-lock');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finishGateClose();
      return;
    }
    let fallbackTimer = 0;
    const onEnd = (e: TransitionEvent) => {
      if (e.target !== gateSound || e.propertyName !== 'transform') return;
      gateSound?.removeEventListener('transitionend', onEnd);
      window.clearTimeout(fallbackTimer);
      finishGateClose();
    };
    gateSound?.addEventListener('transitionend', onEnd);
    fallbackTimer = window.setTimeout(() => {
      gateSound?.removeEventListener('transitionend', onEnd);
      finishGateClose();
    }, 820);
  };
  gateSound?.addEventListener('click', () => enterSite(true));
  document.getElementById('gq')?.addEventListener('click', () => enterSite(false));

  // Header Sound Toggle
  const sndBtn = document.getElementById('snd');
  const sndLabel = document.getElementById('sndLabel');
  sndBtn?.addEventListener('click', () => {
    audio.setSoundEnabled(!audio.isSoundEnabled());
  });

  // Menu Overlay
  const menu = document.getElementById('menu');
  const mnb = document.getElementById('mnb');
  const mnbLabel = document.getElementById('mnbLabel');
  const menuPreviewImg = document.getElementById('menuPreviewImg') as HTMLImageElement | null;
  let menuOpen = false;

  const setMenuOpen = (open: boolean) => {
    clearCursorState();
    menuOpen = open;
    menu?.classList.toggle('open', open);
    menu?.setAttribute('aria-hidden', String(!open));
    if (menu) {
      if (open) menu.removeAttribute('inert');
      else menu.setAttribute('inert', '');
    }
    mnb?.classList.toggle('x', open);
    mnb?.setAttribute('aria-expanded', String(open));
    if (mnbLabel) mnbLabel.textContent = open ? 'Close' : 'Menu';
    document.documentElement.classList.toggle('menu-open', open);
    document.body.classList.toggle('menu-open', open);
    if (open) {
      menu?.querySelector<HTMLAnchorElement>('.menu-nav a')?.focus({ preventScroll: true });
    } else if (document.activeElement && menu?.contains(document.activeElement)) {
      mnb?.focus({ preventScroll: true });
    }
  };

  mnb?.addEventListener('click', () => setMenuOpen(!menuOpen));
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuOpen) setMenuOpen(false);
  });

  // Menu 3D extruded cross rig (#mxa using CROSS_PATH SVG mask layers — mxs parity)
  const mxaEl = document.getElementById('mxa');
  const menuCrossRig = document.getElementById('menuCrossRig');
  if (mxaEl) {
    const maskUrl = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='-34 -52 68 104'><path d='${CROSS_PATH}'/></svg>`)}")`;
    mxaEl.innerHTML = '';
    for (let z = -16; z <= 0; z += 4) {
      const layer = document.createElement('i');
      layer.className = z === 0 ? 'fc' : 'ed';
      layer.style.transform = `translateZ(${z}px)`;
      layer.style.setProperty('mask-image', maskUrl);
      layer.style.setProperty('-webkit-mask-image', maskUrl);
      mxaEl.appendChild(layer);
    }
  }

  // Menu stagger indices + mgl/mgl2 preview clip-path glitch
  let glitchToggle = false;
  document.querySelectorAll<HTMLAnchorElement>('.menu-nav a').forEach((link, idx) => {
    link.style.setProperty('--i', String(idx));
    const updatePreview = () => {
      const src = link.dataset.preview;
      if (src && menuPreviewImg && menuPreviewImg.getAttribute('src') !== src) {
        menuPreviewImg.src = src;
        if (!reducedMotionQuery.matches) {
          menuPreviewImg.classList.remove('gl1', 'gl2');
          void menuPreviewImg.offsetWidth;
          glitchToggle = !glitchToggle;
          menuPreviewImg.classList.add(glitchToggle ? 'gl1' : 'gl2');
        }
      }
      if (menuCrossRig) {
        menuCrossRig.style.setProperty('--mr', `${(idx - 2) * 7}deg`);
      }
    };
    link.addEventListener('pointerenter', updatePreview);
    link.addEventListener('focus', updatePreview);
  });

  // AM-30: Interactive 3D-flippable smiley sticker over phone camera (.smk)
  const phoneSticker = document.getElementById('phoneSticker') as HTMLButtonElement | null;
  if (phoneSticker) {
    let stickerFlipped = false;
    let flipAltCount = 0;
    const toggleSticker = () => {
      stickerFlipped = !stickerFlipped;
      if (stickerFlipped) flipAltCount += 1;
      const useAlt = flipAltCount % 2 === 0;
      phoneSticker.classList.toggle('alt-flip', useAlt);
      phoneSticker.classList.remove('flip', 'unflip');
      void phoneSticker.offsetWidth;
      phoneSticker.classList.add(stickerFlipped ? 'flip' : 'unflip');
      phoneSticker.setAttribute('aria-pressed', String(stickerFlipped));
      phoneSticker.dataset.cur = stickerFlipped ? 'Back' : 'Turn';
    };
    phoneSticker.addEventListener('click', toggleSticker);
  }

  bindSmoothLinks(() => setMenuOpen(false), reducedMotionQuery, ensureStagesForTarget);

  // Lineup & Docked Player
  const nightsEl = document.getElementById('nights');
  const artistButtons = nightsEl ? renderLineup(nightsEl, (a) => audio.playArtist(a)) : new Map<string, HTMLButtonElement>();

  const plr = document.getElementById('plr');
  const pnm = document.getElementById('pnm');
  const pmeta = document.getElementById('pmeta');
  const pbpm = document.getElementById('pbpm');
  const ppl = document.getElementById('ppl');
  const pplIcon = document.getElementById('pplIcon');
  const pwc = document.getElementById('pwc') as HTMLCanvasElement | null;
  const pwv = document.getElementById('pwv');

  const stepArtist = (delta: number) => {
    const current = audio.getSnapshot().artist;
    const idx = current ? ARTISTS.findIndex((a) => a.id === current.id) : 0;
    const next = ARTISTS[(idx + delta + ARTISTS.length) % ARTISTS.length];
    audio.playArtist(next);
  };

  ppl?.addEventListener('click', () => audio.togglePlayPause());
  document.getElementById('pprev')?.addEventListener('click', () => stepArtist(-1));
  document.getElementById('pnext')?.addEventListener('click', () => stepArtist(1));
  document.getElementById('pcl')?.addEventListener('click', () => audio.closePlayer());

  pwv?.addEventListener('click', (e) => {
    const rect = pwv.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / Math.max(1, rect.width);
    audio.seek(ratio);
  });

  let lastArtistId: string | null = null;
  let lastPlaying = false;
  let lastSoundEnabled = false;
  let stateInitialized = false;

  audio.subscribe((snap) => {
    const artistId = snap.artist?.id ?? null;
    if (
      stateInitialized &&
      artistId === lastArtistId &&
      snap.playing === lastPlaying &&
      snap.soundEnabled === lastSoundEnabled
    ) {
      return;
    }
    stateInitialized = true;
    lastArtistId = artistId;
    lastPlaying = snap.playing;
    lastSoundEnabled = snap.soundEnabled;

    // Sync header sound toggle
    if (sndBtn) {
      sndBtn.classList.toggle('on', snap.soundEnabled);
      sndBtn.setAttribute('aria-pressed', String(snap.soundEnabled));
    }
    if (sndLabel) {
      sndLabel.textContent = snap.soundEnabled ? 'Sound on' : 'Sound off';
    }

    // Sync lineup active rows without innerHTML churn
    artistButtons.forEach((btn, id) => {
      const isCurrent = artistId === id;
      const isPlaying = isCurrent && snap.playing;
      btn.classList.toggle('active', isCurrent);
      btn.closest('.artist-row')?.classList.toggle('on', isCurrent);
      btn.dataset.cur = isPlaying ? 'Pause' : 'Play';
      btn.setAttribute('aria-pressed', String(isPlaying));
      const playLabel = btn.querySelector('.artist-play');
      if (playLabel) {
        const icon = playLabel.querySelector('b');
        const txt = playLabel.querySelector('span');
        const nextIcon = isPlaying ? 'II' : '▶';
        const nextTxt = isPlaying ? 'Pause' : 'Play';
        if (icon && icon.textContent !== nextIcon) icon.textContent = nextIcon;
        if (txt && txt.textContent !== nextTxt) txt.textContent = nextTxt;
      }
    });

    // Sync docked player bar
    const open = Boolean(snap.artist);
    plr?.classList.toggle('op', open);
    plr?.setAttribute('aria-hidden', String(!open));
    if (plr) {
      if (open) plr.removeAttribute('inert');
      else plr.setAttribute('inert', '');
    }
    if (snap.artist) {
      if (pnm) pnm.textContent = snap.artist.name;
      if (pmeta) pmeta.textContent = `${snap.artist.room}, ${snap.artist.dayShort} ${snap.artist.time}`;
      if (pbpm) pbpm.textContent = `${snap.artist.bpm} BPM`;
      if (pplIcon) pplIcon.textContent = snap.playing ? 'II' : '▶';
      ppl?.setAttribute('aria-label', snap.playing ? 'Pause' : 'Play');
      if (pwc) {
        drawWaveform(pwc, audio.getWaveform(snap.artist, 92), snap.progress);
      }
    }
  });

  audio.subscribeProgress((prog) => {
    if (prog.artist && pwc) {
      drawWaveform(pwc, audio.getWaveform(prog.artist, 92), prog.progress);
    }
  });

  // Progressive-enhancement scroll reveal observer (live site html.rv parity)
  let rvIo: IntersectionObserver | null = null;
  const creedSealEl = document.getElementById('creedSeal');
  if (!reducedMotionQuery.matches && typeof IntersectionObserver !== 'undefined') {
    document.documentElement.classList.add('rv');
    rvIo = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (el.id === 'creed') {
            if (entry.isIntersecting) {
              creedSealEl?.classList.add('in');
            } else if (entry.boundingClientRect.top > window.innerHeight * 0.92) {
              creedSealEl?.classList.remove('in');
            }
            continue;
          }
          if (el.classList.contains('spread-grid')) {
            if (entry.isIntersecting && !el.dataset.ndgDone) {
              el.dataset.ndgDone = '1';
              el.classList.add('ndg');
            }
            continue;
          }
          if (entry.isIntersecting) {
            el.classList.add('in');
          } else if (entry.boundingClientRect.top > window.innerHeight * 0.92) {
            el.classList.remove('in');
          }
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' },
    );
    document
      .querySelectorAll('#creed, #lineup, #nights2, #spread .spread-grid, #spread .sp-fig, #tickets .passes, #faq')
      .forEach((el) => rvIo?.observe(el));
  }

  // Timetable Day Switcher
  const ttPanel = document.getElementById('ttPanel');
  const dayTabs = [...document.querySelectorAll<HTMLButtonElement>('.day-tab')];
  const selectDay = (day: 'friday' | 'saturday') => {
    dayTabs.forEach((t) => {
      const active = t.dataset.day === day;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    if (ttPanel) renderTimetable(ttPanel, day, (a) => audio.playArtist(a));
    saintStage?.invalidateLayout();
  };
  dayTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const day = tab.dataset.day === 'saturday' ? 'saturday' : 'friday';
      selectDay(day);
    });
  });
  selectDay('friday');

  // The Hall Milestones + Area Buttons
  const timelineEl = document.getElementById('hallTimeline');
  const areaBtns = [...document.querySelectorAll<HTMLButtonElement>('.htag')];
  let manualAreaOverride = false;
  let manualOverrideScrollY = 0;

  const setMilestone = (index: number) => {
    activeMilestone = Math.max(0, Math.min(HALL_MILESTONES.length - 1, index));
    markHallRailDirty();
    if (timelineEl) {
      [...timelineEl.children].forEach((li, i) => li.classList.toggle('active', i === activeMilestone));
    }
    const areas = HALL_MILESTONES[activeMilestone].highlight;
    hallWireframe?.setActiveAreas(areas);
    areaBtns.forEach((b) => {
      b.classList.toggle('active', areas.includes((b.dataset.area || '') as HallArea));
    });
  };

  const releaseManualOverride = () => {
    manualAreaOverride = false;
    manualSelectedArea = null;
  };

  const AREA_TO_MILESTONE: Record<HallArea, number> = {
    nave: 0,
    crypt: 1,
    courtyard: 2,
    entrance: 3,
  };

  if (timelineEl) {
    HALL_MILESTONES.forEach((m, idx) => {
      const li = document.createElement('li');
      li.className = `hm-item${idx === 0 ? ' active' : ''}`;
      li.innerHTML = `
        <span class="hm-year">${m.year}</span>
        <div class="hm-detail">
          <div>
            <h3>${m.title}</h3>
            <p>${m.body}</p>
          </div>
        </div>
      `;
      li.addEventListener('click', () => {
        if (manualAreaOverride && activeMilestone === idx) {
          releaseManualOverride();
          return;
        }
        manualAreaOverride = true;
        manualSelectedArea = null;
        manualOverrideScrollY = window.scrollY || 0;
        setMilestone(idx);
      });
      timelineEl.appendChild(li);
    });
  }

  areaBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const area = btn.dataset.area as HallArea;
      // Clicking the already manually selected area toggles back to scroll-linked mode
      if (manualAreaOverride && manualSelectedArea === area) {
        releaseManualOverride();
        return;
      }
      manualAreaOverride = true;
      manualSelectedArea = area;
      manualOverrideScrollY = window.scrollY || 0;
      const milestoneIdx = AREA_TO_MILESTONE[area];
      activeMilestone = milestoneIdx;
      markHallRailDirty();
      if (timelineEl) {
        [...timelineEl.children].forEach((li, i) => li.classList.toggle('active', i === milestoneIdx));
      }
      hallWireframe?.setActiveAreas([area]);
      areaBtns.forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  // Tickets Notification Form (Concept project — explicitly honest, no data sent/stored)
  const form = document.getElementById('notifyForm') as HTMLFormElement | null;
  const emailInput = document.getElementById('notifyEmail') as HTMLInputElement | null;
  const submitBtn = document.getElementById('notifySubmit') as HTMLButtonElement | null;
  const statusEl = document.getElementById('notifyStatus');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!emailInput || !statusEl || !submitBtn) return;
    const val = emailInput.value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
    if (!valid) {
      statusEl.textContent = 'Enter a valid email address.';
      statusEl.className = 'notify-status mono err';
      emailInput.focus();
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Checking…';
    statusEl.textContent = '';
    statusEl.className = 'notify-status mono';

    window.setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Notify me';
      emailInput.value = '';
      statusEl.textContent = 'Format verified. This is a concept recreation — no email was sent or stored.';
      statusEl.className = 'notify-status mono';
    }, 520);
  });

  // Main Animation Loop with off-screen IntersectionObserver culling + tab visibility pause
  const turnSec = document.getElementById('turn');
  const stageSec = document.getElementById('stage');
  const hallScroll = document.getElementById('hallScroll');
  const faqSecEl = document.getElementById('faq');
  const footSecEl = document.getElementById('foot');

  const sectionProgress = (el: HTMLElement | null): number => {
    if (!el) return 0;
    const r = el.getBoundingClientRect();
    const total = Math.max(1, el.offsetHeight - window.innerHeight);
    return Math.max(0, Math.min(1, -r.top / total));
  };

  let lastSeamPct = '';
  let lastSeamOpacity = '';
  const turnStick = document.querySelector<HTMLElement>('.turn-stick');
  let saintActive = true;
  let turnActive = true;
  let markActive = true;
  let stageActive = true;
  let hallActive = true;
  let ticketsActive = true;
  let io: IntersectionObserver | null = null;
  let preloadIo: IntersectionObserver | null = null;
  const visibleSaintSections = new Set<Element>();

  const preloadMargin = 1200;
  const triggerPreload = (id: string) => {
    if (id === 'turn') ensureCrossStage();
    else if (id === 'spread') ensureMarkStage();
    else if (id === 'stage') ensureStageFilm();
    else if (id === 'hallScroll') ensureHallWireframe();
    else if (id === 'faq' || id === 'foot') saintStage?.ensureFooterCross();
  };

  const checkPreloadProximity = () => {
    const vh = window.innerHeight || 900;
    // Exclude sticky #foot (which measures {top:0, bottom:vh} at scrollY=0); preload footer via #faq instead
    ['turn', 'spread', 'stage', 'hallScroll', 'faq'].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.top <= vh + preloadMargin && r.bottom >= -preloadMargin) {
        triggerPreload(id);
      }
    });
  };

  if (typeof IntersectionObserver !== 'undefined') {
    saintActive = false;
    turnActive = false;
    markActive = false;
    stageActive = false;
    hallActive = false;
    ticketsActive = false;

    const saintIds = new Set(['hero', 'creed', 'lineup', 'nights2']);
    io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (saintIds.has(id)) {
            if (entry.isIntersecting) visibleSaintSections.add(entry.target);
            else visibleSaintSections.delete(entry.target);
            saintActive = visibleSaintSections.size > 0;
          } else if (id === 'turn') {
            turnActive = entry.isIntersecting;
            if (entry.isIntersecting) ensureCrossStage();
          } else if (id === 'spread') {
            markActive = entry.isIntersecting;
            if (entry.isIntersecting) ensureMarkStage();
          } else if (id === 'stage') {
            stageActive = entry.isIntersecting;
            if (entry.isIntersecting) ensureStageFilm();
          } else if (id === 'hallScroll') {
            if (hallActive && !entry.isIntersecting) {
              // Leaving the Hall resets any manual override so re-entry follows scroll cleanly
              releaseManualOverride();
            }
            hallActive = entry.isIntersecting;
            if (entry.isIntersecting) ensureHallWireframe();
          } else if (id === 'tickets') {
            ticketsActive = entry.isIntersecting;
          }
        }
      },
      { rootMargin: '200px 0px' },
    );

    preloadIo = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            triggerPreload(entry.target.id);
            preloadIo?.unobserve(entry.target);
          }
        }
      },
      { rootMargin: `${preloadMargin}px 0px` },
    );

    ['hero', 'creed', 'lineup', 'nights2', 'turn', 'spread', 'stage', 'hallScroll', 'tickets'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io?.observe(el);
    });
    ['turn', 'spread', 'stage', 'hallScroll', 'faq'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) preloadIo?.observe(el);
    });
    checkPreloadProximity();
  } else {
    // Deterministic fallback when IntersectionObserver is unavailable
    ensureCrossStage();
    ensureMarkStage();
    ensureStageFilm();
    ensureHallWireframe();
    saintStage?.ensureFooterCross();
  }

  // Continuous scroll-linked DOM choreography targets (Phase 8.3B live parity)
  const creedEl = document.getElementById('creed');
  const creedPEl = document.getElementById('creedp');
  const stageStickEl = stageSec?.querySelector<HTMLElement>('.stage-stick') ?? null;
  const ttPanelEl = document.getElementById('ttPanel');
  const nights2Sec = document.getElementById('nights2');
  const spreadParallaxImgs = [...document.querySelectorAll<HTMLImageElement>('#spread .sp-fig .sp-frame:not(.sp-frame-mark):not(.sp-frame-phone) img')];
  const spreadParallaxCache = new Array<string>(spreadParallaxImgs.length).fill('');
  const hallTimelineEl = document.getElementById('hallTimeline');

  let lastStageDk = '';
  let lastStagePy = '';
  let lastTpy = '';
  let lastTtOp = '';
  let lastHallRy = '';
  let lastHallRh = '';
  let lastTixArcP = -1;

  let hallRailInitialized = false;

  let rafId: number | null = null;
  let pageHidden = document.hidden;

  const loop = (now: number) => {
    if (tornDown || pageHidden) {
      rafId = null;
      return;
    }
    const tSec = now / 1000;
    const sy = window.scrollY || 0;
    const vh = window.innerHeight || 900;
    const reduced = reducedMotionQuery.matches;
    const bass = audio.getBassLevel();

    // ---- PHASE 1: READ ALL LAYOUT GEOMETRY BEFORE ANY STYLE/CLASS WRITES ----
    if (saintStage && saintActive) {
      saintStage.refreshLayoutMetrics();
    }
    const tp = turnActive ? sectionProgress(turnSec) : 0;
    const sp = stageActive ? sectionProgress(stageSec) : 0;
    const cp = creedPEl && creedEl && saintActive && !reduced ? sectionProgress(creedEl) : null;
    const nr = ttPanelEl && nights2Sec && !reduced && visibleSaintSections.has(nights2Sec)
      ? nights2Sec.getBoundingClientRect()
      : null;

    const nextSpreadPp: Array<string | null> = new Array(spreadParallaxImgs.length).fill(null);
    if (spreadParallaxImgs.length > 0 && markActive && !reduced) {
      for (let i = 0; i < spreadParallaxImgs.length; i++) {
        const r = spreadParallaxImgs[i].getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) continue;
        const norm = (r.top + r.height * 0.5 - vh * 0.5) / vh;
        const pp = Math.max(-6.6, Math.min(6.6, -norm * 9.0));
        nextSpreadPp[i] = `${pp.toFixed(2)}%`;
      }
    }

    const hp = hallActive && hallScroll && !manualAreaOverride ? sectionProgress(hallScroll) : -1;
    let hallRailRead: { ry: string; rh: string } | null = null;
    if (hallActive && hallTimelineEl && (hallRailNeedsSync || !hallRailInitialized || now <= hallRailSyncUntil)) {
      if (hallRailNeedsSync) {
        hallRailNeedsSync = false;
        hallRailSyncUntil = Math.max(hallRailSyncUntil, now + 450);
      }
      const activeItem = hallTimelineEl.children[activeMilestone] as HTMLElement | undefined;
      if (activeItem) {
        hallRailInitialized = true;
        hallRailRead = {
          ry: `${activeItem.offsetTop}px`,
          rh: `${activeItem.offsetHeight}px`,
        };
      }
    }

    const tixTop = tixArc && ticketsActive && tixSpray && !reduced
      ? tixSpray.getBoundingClientRect().top
      : null;
    const faqTop = footSecEl && faqSecEl ? faqSecEl.getBoundingClientRect().top : vh + 9999;
    const showFoot = Boolean(footSecEl && faqSecEl && faqTop < vh + 180);
    const wordCounts = measureRevealWordCounts(wordGroups);

    // ---- PHASE 2: WRITE ONLY CHANGED DOM/STYLE STATE ----
    if (turnActive && turnStick) {
      // Horizontal crimson curtain reveal: full black on entry -> fully open (0%) across reading plateau -> closes toward dagger tip
      let seamPct = 100;
      if (tp < 0.08) {
        seamPct = 100;
      } else if (tp < 0.42) {
        const u = (tp - 0.08) / 0.34;
        const eased = 1 - Math.pow(1 - u, 3);
        seamPct = 100 - eased * 100; // 100% -> 0% (upper Cross tip fully visible)
      } else if (tp < 0.76) {
        seamPct = 0; // open viewing plateau matching live_turn_62.png (zero black top strip)
      } else {
        const u = (tp - 0.76) / 0.24;
        seamPct = u * u * 68; // 0% -> 68% (bottom dagger tip under exit seam)
      }
      const seamOpacity = tp > 0.08 && tp < 0.96 && seamPct > 0.05 ? Math.min(1, seamPct / 2).toFixed(2) : '0';
      const seamStr = seamPct.toFixed(2);
      if (seamStr !== lastSeamPct) {
        lastSeamPct = seamStr;
        turnStick.style.setProperty('--turn-seam', `${seamStr}%`);
        turnStick.style.setProperty('--turn-seam-vh', `${seamStr}vh`);
      }
      if (seamOpacity !== lastSeamOpacity) {
        lastSeamOpacity = seamOpacity;
        turnStick.style.setProperty('--turn-seam-opacity', seamOpacity);
      }
    }

    if (stageActive && stageStickEl) {
      const dk = reduced ? 0 : Math.max(0, Math.min(0.92, ((sp - 0.58) / 0.42) * 0.92));
      const stagePy = reduced ? 0 : 4.5 - sp * 9.0;
      const dkStr = dk.toFixed(3);
      const pyStr = `${stagePy.toFixed(2)}vh`;
      if (dkStr !== lastStageDk) {
        lastStageDk = dkStr;
        stageStickEl.style.setProperty('--stage-dk', dkStr);
      }
      if (pyStr !== lastStagePy) {
        lastStagePy = pyStr;
        stageStickEl.style.setProperty('--stage-py', pyStr);
      }
    }

    if (creedPEl && (reduced || cp !== null)) {
      const litP = reduced || (cp !== null && cp >= 0.72);
      if (litP !== creedPEl.classList.contains('on')) {
        creedPEl.classList.toggle('on', litP);
      }
    }

    if (ttPanelEl && nights2Sec) {
      if (reduced) {
        if (lastTpy !== '0%') { lastTpy = '0%'; ttPanelEl.style.setProperty('--tpy', '0%'); }
        if (lastTtOp !== '1') { lastTtOp = '1'; ttPanelEl.style.setProperty('--tt-op', '1'); }
      } else if (nr) {
        const ttNorm = Math.max(-1, Math.min(1, -nr.top / Math.max(1, nr.height * 0.78)));
        const ttExit = Math.max(0, Math.min(1, (-nr.top - nr.height * 0.28) / Math.max(1, nr.height * 0.50)));
        const tpyStr = `${(ttNorm * 7.8).toFixed(2)}%`;
        const ttOpStr = (1 - ttExit).toFixed(2);
        if (tpyStr !== lastTpy) { lastTpy = tpyStr; ttPanelEl.style.setProperty('--tpy', tpyStr); }
        if (ttOpStr !== lastTtOp) { lastTtOp = ttOpStr; ttPanelEl.style.setProperty('--tt-op', ttOpStr); }
      }
    }

    if (spreadParallaxImgs.length > 0 && markActive && !reduced) {
      for (let i = 0; i < spreadParallaxImgs.length; i++) {
        const ppStr = nextSpreadPp[i];
        if (ppStr !== null && ppStr !== spreadParallaxCache[i]) {
          spreadParallaxCache[i] = ppStr;
          spreadParallaxImgs[i].style.setProperty('--pp', ppStr);
        }
      }
    }

    if (hallActive) {
      if (hallScroll) {
        if (manualAreaOverride && Math.abs(sy - manualOverrideScrollY) > 140) {
          releaseManualOverride();
        }
        if (hp >= 0 && !manualAreaOverride) {
          const nextIdx = Math.min(HALL_MILESTONES.length - 1, Math.floor(hp * HALL_MILESTONES.length));
          if (nextIdx !== activeMilestone) {
            setMilestone(nextIdx);
          }
        }
      }
      if (hallRailRead && hallTimelineEl) {
        if (hallRailRead.ry !== lastHallRy) {
          lastHallRy = hallRailRead.ry;
          hallTimelineEl.style.setProperty('--ry', hallRailRead.ry);
        }
        if (hallRailRead.rh !== lastHallRh) {
          lastHallRh = hallRailRead.rh;
          hallTimelineEl.style.setProperty('--rh', hallRailRead.rh);
        }
      }
    }

    if (footSecEl && faqSecEl && showFoot !== footSecEl.classList.contains('vis')) {
      footSecEl.classList.toggle('vis', showFoot);
    }

    applyRevealWordCounts(wordGroups, wordCounts);

    // ---- PHASE 3: WEBGL / 2D CANVAS RENDERS ----
    if (saintStage) {
      if (saintActive) {
        saintStage.setBassLevel(bass);
        saintStage.render(sy, tSec);
      } else if (showFoot) {
        saintStage.renderFooterCross(tSec, bass, true);
      } else {
        saintStage.renderFooterCross(tSec, bass, false);
      }
    }
    if (turnActive && crossStage) {
      crossStage.render(tp, tSec, bass);
    }
    if (markStage && markActive) {
      markStage.render(tSec, bass);
    }
    if (stageActive && stageFilm) {
      stageFilm.render(sp, tSec, bass);
    }
    if (hallActive && hallWireframe) {
      hallWireframe.setPulse(bass);
    }
    if (tixArc && ticketsActive && tixSpray) {
      const arcP = reduced
        ? 1
        : tixTop === null
          ? lastTixArcP
          : Math.max(0, Math.min(1, (vh * 0.88 - tixTop) / (vh * 0.62)));
      if (arcP >= 0 && Math.abs(arcP - lastTixArcP) > 0.001) {
        lastTixArcP = arcP;
        tixArc.render(arcP);
      }
    }

    rafId = requestAnimationFrame(loop);
  };

  const startLoop = () => {
    if (tornDown || pageHidden || rafId !== null) return;
    rafId = requestAnimationFrame(loop);
  };
  const stopLoop = () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  const onVisibilityChange = () => {
    pageHidden = document.hidden;
    if (pageHidden) {
      stopLoop();
    } else {
      markHallRailDirty();
      startLoop();
    }
  };
  document.addEventListener('visibilitychange', onVisibilityChange);
  startLoop();

  // Custom desktop cursor (composited translate3d + label pill + idle breathe)
  let idleTimer: number | null = null;
  let onCursorMove: ((e: PointerEvent) => void) | null = null;
  let onCursorScroll: (() => void) | null = null;
  let hideCursor: (() => void) | null = null;
  if (curEl && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.body.classList.add('cc');
    let curX = -99;
    let curY = -99;
    const applyCursorPos = () => {
      const isBig = curEl.classList.contains('big');
      const ox = isBig ? 14 : 0;
      const oy = isBig ? -40 : 0;
      curEl.style.transform = isBig
        ? `translate3d(${curX + ox}px, ${curY + oy}px, 0)`
        : `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`;
    };
    const syncCursorFromTarget = (target: Element | null) => {
      const onGateSound = Boolean(target?.closest('#gs') && gate && !gate.classList.contains('gone') && !gate.classList.contains('closing'));
      if (onGateSound) document.body.dataset.gh = 's';
      else delete document.body.dataset.gh;

      const curHost = target?.closest<HTMLElement>('[data-cur]');
      const label = curHost?.dataset.cur;
      if (label && !(gate && gate.classList.contains('closing') && curHost?.closest('#gate'))) {
        curEl.classList.add('big');
        if (curEl.textContent !== label) curEl.textContent = label;
      } else {
        curEl.classList.remove('big');
        if (curEl.textContent) curEl.textContent = '';
      }
      applyCursorPos();
    };
    onCursorMove = (e: PointerEvent) => {
      curX = e.clientX;
      curY = e.clientY;
      document.body.classList.remove('cidle');
      if (idleTimer !== null) window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => document.body.classList.add('cidle'), 1200);
      syncCursorFromTarget(e.target as Element | null);
    };
    onCursorScroll = () => {
      if (curX < 0 || curY < 0) return;
      syncCursorFromTarget(document.elementFromPoint(curX, curY));
    };
    hideCursor = () => {
      clearCursorState();
      curX = -99;
      curY = -99;
      applyCursorPos();
    };
    window.addEventListener('pointermove', onCursorMove);
    document.documentElement.addEventListener('mouseleave', hideCursor);
    window.addEventListener('blur', hideCursor);
    window.addEventListener('scroll', onCursorScroll, { passive: true });
  }

  window.addEventListener('pagehide', (e) => {
    if (e.persisted) {
      stopLoop();
      return;
    }
    tornDown = true;
    stopLoop();
    intervalIds.forEach((id) => window.clearInterval(id));
    intervalIds.length = 0;
    if (idleTimer !== null) window.clearTimeout(idleTimer);
    ro?.disconnect();
    io?.disconnect();
    preloadIo?.disconnect();
    rvIo?.disconnect();
    window.removeEventListener('resize', onResizeFallback);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    if (onCursorMove) window.removeEventListener('pointermove', onCursorMove);
    if (hideCursor) {
      document.documentElement.removeEventListener('mouseleave', hideCursor);
      window.removeEventListener('blur', hideCursor);
    }
    if (onCursorScroll) window.removeEventListener('scroll', onCursorScroll);
    saintStage?.dispose();
    crossStage?.dispose();
    markStage?.dispose();
    stageFilm?.dispose();
    hallWireframe?.dispose();
    audio.dispose();
  });
  window.addEventListener('pageshow', (e) => {
    if (e.persisted && !tornDown) startLoop();
  });
}

boot();
