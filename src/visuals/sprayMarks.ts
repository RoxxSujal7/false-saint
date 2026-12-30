export function drawSprayOval(canvas: HTMLCanvasElement, seed = 7, _drips = false): void {
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(120, Math.round(rect.width || canvas.clientWidth || 320));
  const h = Math.max(60, Math.round(rect.height || canvas.clientHeight || 120));
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  let s = seed;
  const rand = () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };

  const cx = w * 0.5;
  const cy = h * 0.5;
  const rx = w * 0.45;
  const ry = h * 0.43;

  // Solid chalky brushed white core oval (matches f1200 Timetable & f2285/f2310 Tickets)
  const steps = 220;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (let pass = 0; pass < 3; pass++) {
    ctx.beginPath();
    const span = pass === 0 ? Math.PI * 2 * 1.07 : Math.PI * 2 * 1.03;
    const tilt = -0.055 + (pass - 1) * 0.014;
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * span - 0.35;
      const wobble = Math.sin(t * 3 + seed + pass) * 2.1 + Math.cos(t * 5 - pass) * 1.2;
      const lx = Math.cos(t) * (rx + wobble);
      const ly = Math.sin(t) * (ry + wobble * 0.65);
      const px = cx + lx * Math.cos(tilt) - ly * Math.sin(tilt);
      const py = cy + lx * Math.sin(tilt) + ly * Math.cos(tilt);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = pass === 0 ? 'rgba(255,255,255,0.96)' : 'rgba(255,255,255,0.55)';
    ctx.lineWidth = pass === 0 ? 3.2 : 1.5;
    ctx.stroke();
  }
  ctx.restore();

  // Fine chalky spray-can speckles hugging the core stroke
  const count = 950;
  for (let i = 0; i < count; i++) {
    const t = rand() * Math.PI * 2;
    const wobble = Math.sin(t * 3 + seed) * 2.1 + Math.cos(t * 5) * 1.2;
    const spread = (rand() + rand() - 1) * 10;
    const lx = Math.cos(t) * (rx + wobble + spread);
    const ly = Math.sin(t) * (ry + wobble * 0.65 + spread * 0.72);
    const px = cx + lx * Math.cos(-0.055) - ly * Math.sin(-0.055);
    const py = cy + lx * Math.sin(-0.055) + ly * Math.cos(-0.055);
    const dotSize = 0.7 + rand() * 1.7;
    ctx.fillStyle = `rgba(255,255,255,${0.25 + rand() * 0.68})`;
    ctx.fillRect(px, py, dotSize, dotSize);
  }
}

export function createSealMarkup(crossPath: string): string {
  return `
    <svg class="seal-svg" viewBox="0 0 180 180" aria-hidden="true">
      <defs>
        <path id="fsSealPath" d="M 90,90 m -66,0 a 66,66 0 1,1 132,0 a 66,66 0 1,1 -132,0" />
      </defs>
      <circle cx="90" cy="90" r="80" fill="none" stroke="#de122c" stroke-width="1.4" opacity="0.82" />
      <circle cx="90" cy="90" r="53" fill="none" stroke="#de122c" stroke-width="1.1" opacity="0.72" />
      <g class="seal-spin">
        <text fill="#de122c" font-family="M, ui-monospace, monospace" font-size="11.2" letter-spacing="2.2">
          <textPath href="#fsSealPath" startOffset="0%">FALSE SAINT · 20/21 AUG 2027 · CINDER HALL · </textPath>
        </text>
      </g>
      <g transform="translate(90 90) scale(0.56)">
        <path d="${crossPath}" fill="#de122c" opacity="0.9" />
      </g>
    </svg>
  `;
}
