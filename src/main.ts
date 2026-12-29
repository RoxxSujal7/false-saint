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
import { CrossStage } from './visuals/crossStage';
import { StageFilm } from './visuals/stageFilm';
import { HallWireframe, type HallArea } from './visuals/hallWireframe';
import { createSealMarkup, drawSprayOval } from './visuals/sprayMarks';

/* ----------------------------------------------------------------------------
   1. Cycling Brand Badge (gate + header)
   -------------------------------------------------------------------------- */
function mountCyclingBadge(container: HTMLElement | null): void {
  if (!container) return;
  const items = [
    `<span class="cycle-item ci-word on"><svg class="cx" viewBox="-34 -52 68 104"><path d="${CROSS_PATH}"/></svg><span>False Saint</span></span>`,
    `<span class="cycle-item ci-hall">Cinder Hall</span>`,
    `<span class="cycle-item ci-date">20/21 Aug 2027</span>`,
    `<span class="cycle-item ci-tag"><img src="./assets/img/tag-600cac.webp" alt="pray louder" /></span>`,
  ];
  container.innerHTML = items.join('');
  const nodes = [...container.querySelectorAll<HTMLElement>('.cycle-item')];
  let idx = 0;

  window.setInterval(() => {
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
}

const STICKY_REVEAL_RANGES: Record<string, { sectionId: string; start: number; end: number }> = {
  creedh: { sectionId: 'creed', start: 0.0, end: 0.78 },
  turnCrossText: { sectionId: 'turn', start: 0.12, end: 0.88 },
  stageTitle: { sectionId: 'stage', start: 0.0, end: 0.62 },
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
    });
  });
  return groups;
}

function getSectionProgress(el: HTMLElement): number {
  const r = el.getBoundingClientRect();
  const total = Math.max(1, el.offsetHeight - window.innerHeight);
  return Math.max(0, Math.min(1, -r.top / total));
}

function updateRevealWords(groups: WordGroup[]): void {
  const vh = window.innerHeight || 900;
  for (const g of groups) {
    let progress = 0;
    if (g.stickySection) {
      const sr = g.stickySection.getBoundingClientRect();
      if (sr.bottom <= 0) {
        progress = 1;
      } else if (sr.top >= vh) {
        progress = 0;
      } else {
        const sp = getSectionProgress(g.stickySection);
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
    const litCount = Math.round(progress * g.words.length);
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

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'artist-btn';
      btn.dataset.cur = 'Play';
      btn.setAttribute('aria-pressed', 'false');
      btn.setAttribute('aria-label', `Play ${artist.name}, ${artist.room}, ${artist.dayShort} ${artist.time}`);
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
function startCountdown(targetEl: HTMLElement | null): void {
  if (!targetEl) return;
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
  window.setInterval(update, 1000);
}

/* ----------------------------------------------------------------------------
   6. Smooth Anchor Navigation
   -------------------------------------------------------------------------- */
function bindSmoothLinks(closeMenu: () => void): void {
  document.querySelectorAll<HTMLAnchorElement>('[data-go]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.dataset.go;
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      closeMenu();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

/* ----------------------------------------------------------------------------
   7. Boot Application
   -------------------------------------------------------------------------- */
function boot(): void {
  const audio = new FalseSaintAudioEngine();

  // Cycling badges
  mountCyclingBadge(document.getElementById('gateBadge'));
  mountCyclingBadge(document.getElementById('headerBadge'));

  // Festival seal inside creed
  const sealHost = document.getElementById('creedSeal');
  if (sealHost) sealHost.innerHTML = createSealMarkup(CROSS_PATH);

  // Word-by-word reveals
  const wordGroups = splitRevealWords();

  // Visual stages
  const glCanvas = document.getElementById('gl') as HTMLCanvasElement | null;
  const saintStage = glCanvas ? new SaintStage(glCanvas) : null;

  const turnHost = document.getElementById('turnStage');
  const crossStage = turnHost ? new CrossStage(turnHost) : null;

  const stageCanvas = document.getElementById('stageCanvas') as HTMLCanvasElement | null;
  const stageFilm = stageCanvas ? new StageFilm(stageCanvas) : null;

  const hallCanvas = document.getElementById('hdc') as HTMLCanvasElement | null;
  const hallWireframe = hallCanvas ? new HallWireframe(hallCanvas) : null;

  // Spray ring on Release 02
  const tixSpray = document.getElementById('tixSpray') as HTMLCanvasElement | null;
  const paintSprays = () => {
    if (tixSpray) drawSprayOval(tixSpray, 7, true);
    document.querySelectorAll<HTMLCanvasElement>('.slot-spray').forEach((c, i) => {
      drawSprayOval(c, 11 + i * 12, false);
    });
  };
  requestAnimationFrame(paintSprays);
  window.addEventListener('resize', paintSprays);

  // ResizeObserver so canvases stay crisp & never overflow on viewport switches (1440 -> 768 -> 390)
  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => {
      saintStage?.resize();
      crossStage?.resize();
      stageFilm?.resize();
      hallWireframe?.resize();
      paintSprays();
    });
    document.querySelectorAll('.hall-visual, .turn-bg, .stage-stick').forEach((el) => ro.observe(el));
  }

  // Render barcodes & FAQ & Countdown
  renderBarcodes();
  const faqEl = document.getElementById('fq');
  if (faqEl) renderFaq(faqEl);
  startCountdown(document.getElementById('countdown'));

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
    gate.classList.add('closing');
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
    document.body.classList.toggle('menu-open', open);
  };

  mnb?.addEventListener('click', () => setMenuOpen(!menuOpen));
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuOpen) setMenuOpen(false);
  });

  document.querySelectorAll<HTMLAnchorElement>('.menu-nav a').forEach((link) => {
    const updatePreview = () => {
      const src = link.dataset.preview;
      if (src && menuPreviewImg) menuPreviewImg.src = src;
    };
    link.addEventListener('pointerenter', updatePreview);
    link.addEventListener('focus', updatePreview);
  });

  bindSmoothLinks(() => setMenuOpen(false));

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

  audio.subscribe((snap) => {
    // Sync header sound toggle
    if (sndBtn) {
      sndBtn.classList.toggle('on', snap.soundEnabled);
      sndBtn.setAttribute('aria-pressed', String(snap.soundEnabled));
    }
    if (sndLabel) {
      sndLabel.textContent = snap.soundEnabled ? 'Sound on' : 'Sound off';
    }

    // Sync lineup active rows
    artistButtons.forEach((btn, id) => {
      const isCurrent = snap.artist?.id === id;
      const isPlaying = isCurrent && snap.playing;
      btn.classList.toggle('active', isCurrent);
      btn.closest('.artist-row')?.classList.toggle('on', isCurrent);
      btn.dataset.cur = isPlaying ? 'Pause' : 'Play';
      btn.setAttribute('aria-pressed', String(isPlaying));
      const playLabel = btn.querySelector('.artist-play');
      if (playLabel) {
        playLabel.innerHTML = isPlaying ? '<b aria-hidden="true">II</b><span>Pause</span>' : '<b aria-hidden="true">▶</b><span>Play</span>';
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
  let activeMilestone = 0;
  let manualAreaOverride = false;

  const setMilestone = (index: number) => {
    activeMilestone = Math.max(0, Math.min(HALL_MILESTONES.length - 1, index));
    if (timelineEl) {
      [...timelineEl.children].forEach((li, i) => li.classList.toggle('active', i === activeMilestone));
    }
    const areas = HALL_MILESTONES[activeMilestone].highlight;
    hallWireframe?.setActiveAreas(areas);
    areaBtns.forEach((b) => {
      b.classList.toggle('active', areas.includes((b.dataset.area || '') as HallArea));
    });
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
        manualAreaOverride = true;
        setMilestone(idx);
      });
      timelineEl.appendChild(li);
    });
  }

  areaBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      manualAreaOverride = true;
      const area = btn.dataset.area as HallArea;
      hallWireframe?.setActiveAreas([area]);
      areaBtns.forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  // Hero Hold-to-Raise-the-Light Interaction
  const holdBtn = document.getElementById('holdLight');
  const counterEl = document.getElementById('lightCounter');
  let holding = false;
  let holdLevel = 0;

  const startHold = () => {
    holding = true;
    holdBtn?.classList.add('holding');
  };
  const endHold = () => {
    holding = false;
    holdBtn?.classList.remove('holding');
  };
  holdBtn?.addEventListener('pointerdown', startHold);
  window.addEventListener('pointerup', endHold);
  window.addEventListener('pointercancel', endHold);
  holdBtn?.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      startHold();
    }
  });
  holdBtn?.addEventListener('keyup', (e) => {
    if (e.key === ' ' || e.key === 'Enter') endHold();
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

  // Main Animation Loop
  const turnSec = document.getElementById('turn');
  const stageSec = document.getElementById('stage');
  const hallScroll = document.getElementById('hallScroll');

  const sectionProgress = (el: HTMLElement | null): number => {
    if (!el) return 0;
    const r = el.getBoundingClientRect();
    const total = Math.max(1, el.offsetHeight - window.innerHeight);
    return Math.max(0, Math.min(1, -r.top / total));
  };

  let lastTs = performance.now();
  const loop = (now: number) => {
    const dt = Math.min(0.05, (now - lastTs) / 1000);
    lastTs = now;
    const tSec = now / 1000;
    const sy = window.scrollY || 0;

    // Smooth hold-to-raise-the-light ramp & decay
    if (holding) {
      holdLevel = Math.min(1, holdLevel + dt * 0.65);
    } else {
      holdLevel = Math.max(0, holdLevel - dt * 0.42);
    }

    const bass = audio.getBassLevel();
    const displayNum = Math.round(Math.min(1, Math.max(holdLevel, bass * 0.38)) * 100);
    if (counterEl) {
      counterEl.textContent = String(displayNum).padStart(3, '0');
    }

    saintStage?.setLightLevel(holdLevel);
    saintStage?.setBassLevel(bass);
    saintStage?.render(sy, tSec);

    if (crossStage) {
      crossStage.render(sectionProgress(turnSec), tSec, bass);
    }

    if (stageFilm) {
      stageFilm.render(sectionProgress(stageSec), tSec, bass);
    }

    if (hallWireframe) {
      if (hallScroll && !manualAreaOverride) {
        const hp = sectionProgress(hallScroll);
        const nextIdx = Math.min(HALL_MILESTONES.length - 1, Math.floor(hp * HALL_MILESTONES.length));
        if (nextIdx !== activeMilestone) {
          setMilestone(nextIdx);
        }
      }
      hallWireframe.setPulse(bass);
    }

    updateRevealWords(wordGroups);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  // Custom desktop cursor (composited translate3d + label pill + idle breathe)
  if (curEl && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.body.classList.add('cc');
    let idleTimer: number | null = null;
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
    window.addEventListener('pointermove', (e) => {
      curX = e.clientX;
      curY = e.clientY;
      document.body.classList.remove('cidle');
      if (idleTimer !== null) window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => document.body.classList.add('cidle'), 1200);

      const target = e.target as HTMLElement | null;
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
    });
    const hideCursor = () => {
      clearCursorState();
      curX = -99;
      curY = -99;
      applyCursorPos();
    };
    document.documentElement.addEventListener('mouseleave', hideCursor);
    window.addEventListener('blur', hideCursor);
  }

  window.addEventListener('pagehide', () => {
    saintStage?.dispose();
    crossStage?.dispose();
    stageFilm?.dispose();
    hallWireframe?.dispose();
    audio.dispose();
  });
}

boot();
