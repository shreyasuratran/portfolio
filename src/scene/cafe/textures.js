import * as THREE from 'three';

// Seeded random so textures look the same on every visit.
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function canvasTexture(w, h, draw, { repeat } = {}) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(...repeat);
  }
  return t;
}

// Warm oak planks with seams and soft grain.
export function oakFloor() {
  return canvasTexture(1024, 1024, (g, w, h) => {
    const r = rng(7);
    const rows = 10;
    const ph = h / rows;
    for (let i = 0; i < rows; i++) {
      let x = -r() * 300;
      while (x < w) {
        const len = 260 + r() * 320;
        const l = 58 + r() * 8;
        g.fillStyle = `hsl(${28 + r() * 5}, ${38 + r() * 8}%, ${l}%)`;
        g.fillRect(x, i * ph, len, ph);
        g.globalAlpha = 0.08;
        for (let k = 0; k < 7; k++) {
          g.strokeStyle = r() > 0.5 ? '#5f4330' : '#e9d2b3';
          g.beginPath();
          const y = i * ph + r() * ph;
          g.moveTo(x, y);
          g.bezierCurveTo(x + len * 0.3, y + (r() - 0.5) * 6, x + len * 0.7, y + (r() - 0.5) * 6, x + len, y);
          g.stroke();
        }
        g.globalAlpha = 1;
        g.fillStyle = 'rgba(70,45,30,0.35)';
        g.fillRect(x, i * ph, 2, ph);
        x += len;
      }
      g.fillStyle = 'rgba(70,45,30,0.4)';
      g.fillRect(0, i * ph, w, 2);
    }
  }, { repeat: [2, 1.5] });
}

// Chalk-style menu board: top-rated places, cream on espresso.
export function menuBoard(items) {
  return canvasTexture(1400, 640, (g, w, h) => {
    g.fillStyle = '#26231f';
    g.fillRect(0, 0, w, h);
    // faint chalk haze
    const haze = g.createRadialGradient(w * 0.4, h * 0.4, 50, w * 0.5, h * 0.5, w * 0.7);
    haze.addColorStop(0, 'rgba(255,248,235,0.06)');
    haze.addColorStop(1, 'rgba(255,248,235,0)');
    g.fillStyle = haze;
    g.fillRect(0, 0, w, h);

    g.fillStyle = '#f3ead9';
    g.textBaseline = 'alphabetic';
    g.font = 'italic 96px "Instrument Serif", Georgia, serif';
    g.fillText('Today’s menu', 70, 125);
    g.font = '600 26px "Inter Variable", system-ui, sans-serif';
    g.fillStyle = '#b9c2a9';
    g.fillText('HIGHEST RATED', 72, 175);
    g.textAlign = 'right';
    g.fillText('SCORE', w - 72, 175);
    g.textAlign = 'left';

    items.forEach((r, i) => {
      const y = 255 + i * 66;
      g.fillStyle = '#f3ead9';
      g.font = '500 40px "Inter Tight Variable", system-ui, sans-serif';
      const name = r.name.length > 30 ? `${r.name.slice(0, 29)}…` : r.name;
      g.fillText(name, 72, y);
      const nameW = g.measureText(name).width;
      g.font = '400 26px "Inter Variable", system-ui, sans-serif';
      g.fillStyle = 'rgba(243,234,217,0.6)';
      const city = r.city;
      g.fillText(city, 72 + nameW + 18, y);
      const cityW = g.measureText(city).width;
      // dotted leader
      g.fillStyle = 'rgba(243,234,217,0.3)';
      for (let x = 72 + nameW + cityW + 36; x < w - 170; x += 14) g.fillRect(x, y - 8, 4, 4);
      g.fillStyle = '#f3ead9';
      g.font = '500 40px "Inter Tight Variable", system-ui, sans-serif';
      g.textAlign = 'right';
      g.fillText(r.score.toFixed(1), w - 72, y);
      g.textAlign = 'left';
    });
  });
}

// Framed paper map: one dot per city, sized by count, on a light graticule.
export function cityMap(cities) {
  return canvasTexture(1200, 760, (g, w, h) => {
    g.fillStyle = '#f4ecdc';
    g.fillRect(0, 0, w, h);
    const pad = 60;
    const lon = (x) => pad + ((x + 180) / 360) * (w - pad * 2);
    const lat = (y) => pad + ((80 - y) / 140) * (h - pad * 2);
    g.strokeStyle = 'rgba(95,67,48,0.14)';
    g.lineWidth = 1.5;
    for (let x = -180; x <= 180; x += 30) {
      g.beginPath();
      g.moveTo(lon(x), lat(80));
      g.lineTo(lon(x), lat(-60));
      g.stroke();
    }
    for (let y = -60; y <= 80; y += 20) {
      g.beginPath();
      g.moveTo(lon(-180), lat(y));
      g.lineTo(lon(180), lat(y));
      g.stroke();
    }
    for (const c of cities) {
      const r = 5 + Math.sqrt(c.count) * 3.2;
      g.fillStyle = 'rgba(95,106,75,0.35)';
      g.beginPath();
      g.arc(lon(c.lng), lat(c.lat), r, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#5f6a4b';
      g.beginPath();
      g.arc(lon(c.lng), lat(c.lat), 3.5, 0, Math.PI * 2);
      g.fill();
    }
    g.fillStyle = '#2b211b';
    g.font = 'italic 64px "Instrument Serif", Georgia, serif';
    g.fillText('Where I’ve eaten', pad, h - pad + 10);
  });
}

// Soft round sprite for steam and dust.
export function softDot() {
  return canvasTexture(64, 64, (g, w) => {
    const grad = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, w);
  });
}
