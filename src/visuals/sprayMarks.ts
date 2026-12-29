export function drawSprayOval(canvas: HTMLCanvasElement, seed = 7, drips = true): void {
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
  const rx = w * 0.44;
  const ry = h * 0.41;

  // Chalky spray dots along an organic tilted oval
  const count = 900;
  for (let i = 0; i < count; i++) {
    const t = (i / count) * Math.PI * 2 * 1.12;
    const wobble = Math.sin(t * 3 + seed) * 2.4 + Math.cos(t * 5) * 1.8;
    const px = cx + Math.cos(t - 0.25) * (rx + wobble);
    const py = cy + Math.sin(t - 0.25) * (ry + wobble * 0.7) - Math.cos(t) * 5;
    const spread = (rand() - 0.5) * 9;
    const dotSize = 0.8 + rand() * 2.2;
    ctx.fillStyle = `rgba(255,255,255,${0.48 + rand() * 0.48})`;
    ctx.fillRect(px + spread * 0.7, py + (rand() - 0.5) * 7, dotSize, dotSize);
  }

  // Secondary overspray pass
  for (let i = 0; i < 420; i++) {
    const t = rand() * Math.PI * 2;
    const px = cx + Math.cos(t) * (rx + (rand() - 0.5) * 16);
    const py = cy + Math.sin(t) * (ry + (rand() - 0.5) * 14);
    ctx.fillStyle = `rgba(255,255,255,${0.18 + rand() * 0.34})`;
    ctx.fillRect(px, py, 1 + rand() * 1.4, 1 + rand() * 1.4);
  }

  // Paint drips along lower rim
  if (drips) {
    const dripAngles = [0.6, 1.05, 1.55, 2.08, 2.45];
    dripAngles.forEach((a, idx) => {
      const dx = cx + Math.cos(a) * rx;
      const dy = cy + Math.sin(a) * ry;
      const len = 18 + rand() * (idx === 0 || idx === 4 ? 72 : 34);
      ctx.strokeStyle = 'rgba(255,255,255,0.88)';
      ctx.lineWidth = 1.6 + rand() * 1.2;
      ctx.beginPath();
      ctx.moveTo(dx, dy);
      ctx.lineTo(dx + (rand() - 0.5) * 1.5, dy + len);
      ctx.stroke();

      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.beginPath();
      ctx.arc(dx, dy + len, 2.1, 0, Math.PI * 2);
      ctx.fill();
    });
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
