/**
 * Generates the illustrative placeholder images in /public/assets.
 *
 *   npm run images
 *
 * These are abstract, original illustrations — not product screenshots.
 * Replace each file with a real preview from the bundle when available
 * (keep the same file name and aspect ratio, or update config/product.ts).
 * Re-running this script overwrites the placeholder files.
 */
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(process.cwd(), "public/assets");

// small deterministic PRNG so images are stable between runs
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

async function write(rel, svg, width, height) {
  const file = path.join(root, rel);
  await mkdir(path.dirname(file), { recursive: true });
  await sharp(Buffer.from(svg), { density: 96 })
    .resize(width, height)
    .webp({ quality: 82, effort: 6 })
    .toFile(file);
  console.log("wrote", path.relative(process.cwd(), file));
}

const W = 1600;
const H = 1000;

/* 1. Cinematic transitions — zoom tunnel with speed lines */
function transitions() {
  const r = rng(7);
  const cx = W / 2;
  const cy = H / 2;
  let lines = "";
  for (let i = 0; i < 140; i++) {
    const a = r() * Math.PI * 2;
    const r1 = 120 + r() * 220;
    const r2 = r1 + 260 + r() * 700;
    const o = (0.08 + r() * 0.35).toFixed(2);
    const w = (0.6 + r() * 2.2).toFixed(1);
    lines += `<line x1="${cx + Math.cos(a) * r1}" y1="${cy + Math.sin(a) * r1 * 0.7}" x2="${cx + Math.cos(a) * r2}" y2="${cy + Math.sin(a) * r2 * 0.7}" stroke="url(#streak)" stroke-width="${w}" opacity="${o}" stroke-linecap="round"/>`;
  }
  let frames = "";
  for (let i = 0; i < 9; i++) {
    const s = Math.pow(0.72, i);
    const fw = 1500 * s;
    const fh = 940 * s;
    const op = (0.15 + (i / 9) * 0.85).toFixed(2);
    frames += `<rect x="${cx - fw / 2}" y="${cy - fh / 2}" width="${fw}" height="${fh}" rx="${28 * s + 4}" fill="none" stroke="url(#frame)" stroke-width="${Math.max(1.5, 5 * s)}" opacity="${op}"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="bg" cx="50%" cy="50%" r="70%"><stop offset="0" stop-color="#0f1e33"/><stop offset=".45" stop-color="#121315"/><stop offset="1" stop-color="#07080a"/></radialGradient>
    <linearGradient id="frame" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2997FF"/><stop offset=".6" stop-color="#5e5ce6"/><stop offset="1" stop-color="#5EB0FF"/></linearGradient>
    <linearGradient id="streak" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#2997FF"/></linearGradient>
    <radialGradient id="core" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#e6f2ff"/><stop offset=".25" stop-color="#2997FF" stop-opacity=".9"/><stop offset="1" stop-color="#2997FF" stop-opacity="0"/></radialGradient>
    <filter id="blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.5"/></filter>
    <filter id="soft"><feGaussianBlur stdDeviation="40"/></filter>
  </defs>
  <rect width="100%" height="100%" fill="url(#bg)"/>
  <g filter="url(#blur)">${lines}</g>
  ${frames}
  <ellipse cx="${cx}" cy="${cy}" rx="260" ry="180" fill="url(#core)" filter="url(#soft)"/>
  <circle cx="${cx}" cy="${cy}" r="10" fill="#fff"/>
</svg>`;
}

/* 2. LUT landscape — same scene, two palettes */
function landscape(p) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.sky1}"/><stop offset=".7" stop-color="${p.sky2}"/><stop offset="1" stop-color="${p.sky3}"/></linearGradient>
    <linearGradient id="lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.lake1}"/><stop offset="1" stop-color="${p.lake2}"/></linearGradient>
    <radialGradient id="sun" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${p.sun}"/><stop offset=".3" stop-color="${p.sun}" stop-opacity=".8"/><stop offset="1" stop-color="${p.sun}" stop-opacity="0"/></radialGradient>
    <filter id="haze"><feGaussianBlur stdDeviation="6"/></filter>
  </defs>
  <rect width="100%" height="620" fill="url(#sky)"/>
  <circle cx="1080" cy="420" r="260" fill="url(#sun)"/>
  <path d="M0 470 L180 360 L320 430 L520 270 L700 410 L860 330 L1040 450 L1220 300 L1400 420 L1600 340 L1600 620 L0 620 Z" fill="${p.m1}" filter="url(#haze)"/>
  <path d="M0 540 L140 450 L300 520 L460 400 L640 510 L780 440 L960 540 L1140 420 L1320 520 L1480 460 L1600 500 L1600 620 L0 620 Z" fill="${p.m2}"/>
  <path d="M0 600 L220 540 L420 590 L640 545 L900 600 L1180 550 L1400 595 L1600 560 L1600 620 L0 620 Z" fill="${p.m3}"/>
  <rect y="620" width="100%" height="380" fill="url(#lake)"/>
  <g opacity=".35" filter="url(#haze)" transform="translate(0 1240) scale(1 -1)">
    <path d="M0 600 L220 540 L420 590 L640 545 L900 600 L1180 550 L1400 595 L1600 560 L1600 620 L0 620 Z" fill="${p.m3}"/>
    <circle cx="1080" cy="420" r="200" fill="url(#sun)"/>
  </g>
  <path d="M0 860 C 300 820, 520 900, 820 870 S 1300 830, 1600 880 L1600 1000 L0 1000 Z" fill="${p.shore}"/>
  <g fill="${p.figure}">
    <rect x="452" y="760" width="26" height="70" rx="10"/><circle cx="465" cy="745" r="13"/>
    <rect x="490" y="768" width="24" height="64" rx="10"/><circle cx="502" cy="754" r="12"/>
  </g>
</svg>`;
}
const graded = {
  sky1: "#173a4a", sky2: "#e98b4e", sky3: "#ffc77a", sun: "#ffd89a",
  m1: "#2c5a6b", m2: "#163947", m3: "#0b2430",
  lake1: "#1b6f7c", lake2: "#06232c", shore: "#0a1114", figure: "#ff6a3d",
};
const flat = {
  sky1: "#8c979c", sky2: "#b3b5b2", sky3: "#c3c2bc", sun: "#d8d6cf",
  m1: "#848c8f", m2: "#727a7c", m3: "#62696b",
  lake1: "#7f8a8c", lake2: "#5d6567", shore: "#4a4f50", figure: "#8f7d76",
};

/* 3. Sound effects — editing timeline with waveforms */
function timeline() {
  const r = rng(21);
  const head = 190;
  const top = 110;
  const trackH = 150;
  let ruler = "";
  for (let x = head; x < W; x += 28) {
    const major = ((x - head) / 28) % 5 === 0;
    ruler += `<line x1="${x}" y1="${major ? 62 : 76}" x2="${x}" y2="92" stroke="#5b666c" stroke-width="${major ? 2 : 1}"/>`;
  }
  const wave = (x, y, w, h, color, seed) => {
    const rr = rng(seed);
    let bars = "";
    const n = Math.floor(w / 7);
    for (let i = 0; i < n; i++) {
      const env = Math.sin((i / n) * Math.PI) ** 0.6;
      const amp = (0.15 + rr() * 0.85) * env * (h / 2 - 12);
      bars += `<rect x="${x + 6 + i * 7}" y="${y + h / 2 - amp}" width="4" height="${Math.max(2, amp * 2)}" rx="2" fill="${color}"/>`;
    }
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${color}" fill-opacity=".14" stroke="${color}" stroke-opacity=".55" stroke-width="2"/>${bars}`;
  };
  const tracks = [
    { kind: "video" },
    { kind: "audio", color: "#8FA8FF", clips: [[230, 260], [560, 180], [900, 340], [1330, 230]] },
    { kind: "audio", color: "#5FD4C6", clips: [[320, 420], [820, 200], [1120, 300]] },
    { kind: "audio", color: "#2997FF", clips: [[200, 150], [470, 230], [760, 160], [1010, 260], [1360, 180]] },
  ];
  let body = "";
  tracks.forEach((t, i) => {
    const y = top + 20 + i * (trackH + 14);
    body += `<rect x="20" y="${y}" width="${head - 40}" height="${trackH}" rx="12" fill="#151b1f"/><rect x="40" y="${y + 24}" width="70" height="12" rx="6" fill="#3a454b"/><circle cx="52" cy="${y + trackH - 34}" r="10" fill="#2a3338"/><circle cx="84" cy="${y + trackH - 34}" r="10" fill="#2a3338"/>`;
    body += `<rect x="${head}" y="${y}" width="${W - head - 20}" height="${trackH}" rx="10" fill="#0f1417"/>`;
    if (t.kind === "video") {
      let x = head + 10;
      let k = 0;
      while (x < W - 60) {
        const w = 180 + Math.floor(r() * 220);
        const ww = Math.min(w, W - 30 - x);
        const hue = ["#3b3020", "#1f3640", "#3a2430", "#283a24"][k++ % 4];
        body += `<rect x="${x}" y="${y + 10}" width="${ww}" height="${trackH - 20}" rx="10" fill="${hue}" stroke="#ffffff" stroke-opacity=".12"/>`;
        for (let fx = x + 10; fx < x + ww - 70; fx += 80) body += `<rect x="${fx}" y="${y + 24}" width="70" height="${trackH - 48}" rx="6" fill="#ffffff" fill-opacity=".07"/>`;
        x += ww + 6;
      }
    } else {
      t.clips.forEach(([cx, cw], j) => (body += wave(cx, y + 14, cw, trackH - 28, t.color, 100 + i * 10 + j)));
    }
  });
  const ph = 720;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="100%" height="100%" fill="#0a0d0f"/>
  <rect x="0" y="0" width="${W}" height="100" fill="#11161a"/>
  ${ruler}
  ${body}
  <line x1="${ph}" y1="56" x2="${ph}" y2="${H}" stroke="#2997FF" stroke-width="3"/>
  <path d="M${ph - 14} 44 h28 v14 l-14 14 l-14 -14 z" fill="#2997FF"/>
</svg>`;
}

/* 4. VFX overlays — fire, smoke, light leak, particles */
function vfx() {
  const r = rng(99);
  let particles = "";
  for (let i = 0; i < 160; i++) {
    const x = r() * W;
    const y = r() * H;
    const s = 0.8 + r() * 3.2;
    const o = (0.25 + r() * 0.75).toFixed(2);
    const c = r() > 0.4 ? "#ffd59a" : "#ffffff";
    particles += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${s.toFixed(1)}" fill="${c}" opacity="${o}"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="fire" cx="50%" cy="100%" r="80%"><stop offset="0" stop-color="#fff2c4"/><stop offset=".18" stop-color="#ffc24a"/><stop offset=".42" stop-color="#ff6a1a"/><stop offset=".7" stop-color="#7a1a05" stop-opacity=".7"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
    <radialGradient id="leak" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff9a5a" stop-opacity=".85"/><stop offset=".5" stop-color="#ff4f7b" stop-opacity=".35"/><stop offset="1" stop-color="#ff4f7b" stop-opacity="0"/></radialGradient>
    <filter id="flame" x="-20%" y="-30%" width="140%" height="160%">
      <feTurbulence type="fractalNoise" baseFrequency="0.018 0.05" numOctaves="3" seed="4" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="80" xChannelSelector="R" yChannelSelector="G"/>
      <feGaussianBlur stdDeviation="7"/>
    </filter>
    <filter id="smoke" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.006 0.009" numOctaves="5" seed="11"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.85  0 0 0 0 0.87  0 0 0 0 0.9  0 0 0 1.6 -0.75"/>
      <feGaussianBlur stdDeviation="2"/>
    </filter>
    <linearGradient id="smokeMask" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000"/><stop offset=".45" stop-color="#000"/><stop offset=".75" stop-color="#fff"/><stop offset="1" stop-color="#fff"/></linearGradient>
    <linearGradient id="fadeG" x1="0" y1="0" x2="0" y2="1"><stop offset=".35" stop-color="#000"/><stop offset=".85" stop-color="#fff"/></linearGradient>
    <mask id="fireFade"><rect width="100%" height="100%" fill="url(#fadeG)"/></mask>
    <mask id="m"><rect width="100%" height="100%" fill="url(#smokeMask)"/></mask>
    <linearGradient id="flameG" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff6d0"/><stop offset=".25" stop-color="#ffc640"/><stop offset=".6" stop-color="#ff6a14"/><stop offset="1" stop-color="#b3200a" stop-opacity="0"/></linearGradient>
    <filter id="glow"><feGaussianBlur stdDeviation="1.6"/></filter>
    <filter id="big"><feGaussianBlur stdDeviation="50"/></filter>
  </defs>
  <rect width="100%" height="100%" fill="#050506"/>
  <rect width="100%" height="100%" filter="url(#smoke)" mask="url(#m)" opacity=".9"/>
  <ellipse cx="1350" cy="120" rx="520" ry="300" fill="url(#leak)" filter="url(#big)"/>
  <ellipse cx="520" cy="1020" rx="640" ry="380" fill="#ff5a12" opacity=".45" filter="url(#big)"/>
  <g filter="url(#flame)" mask="url(#fireFade)">
    <path d="M115 1010 C 28 918, 98 837, 93 779 C 137 849, 202 918, 115 1010 Z" fill="url(#flameG)" opacity="0.72"/>
    <path d="M190 1010 C 110 894, 174 792, 197 720 C 210 807, 270 894, 190 1010 Z" fill="url(#flameG)" opacity="0.58"/>
    <path d="M204 1010 C 96 896, 182 796, 190 724 C 231 810, 312 896, 204 1010 Z" fill="url(#flameG)" opacity="0.80"/>
    <path d="M268 1010 C 173 881, 249 769, 272 689 C 292 785, 363 881, 268 1010 Z" fill="url(#flameG)" opacity="0.93"/>
    <path d="M338 1010 C 263 842, 323 696, 363 591 C 357 716, 413 842, 338 1010 Z" fill="url(#flameG)" opacity="0.62"/>
    <path d="M400 1010 C 341 844, 388 699, 394 596 C 415 720, 459 844, 400 1010 Z" fill="url(#flameG)" opacity="0.88"/>
    <path d="M416 1010 C 356 817, 404 649, 388 528 C 431 673, 476 817, 416 1010 Z" fill="url(#flameG)" opacity="0.69"/>
    <path d="M465 1010 C 363 863, 445 734, 465 641 C 490 752, 567 863, 465 1010 Z" fill="url(#flameG)" opacity="0.82"/>
    <path d="M540 1010 C 445 819, 521 652, 535 532 C 564 675, 635 819, 540 1010 Z" fill="url(#flameG)" opacity="0.88"/>
    <path d="M604 1010 C 526 888, 588 782, 630 705 C 624 797, 682 888, 604 1010 Z" fill="url(#flameG)" opacity="0.71"/>
    <path d="M622 1010 C 564 834, 610 680, 605 570 C 636 702, 680 834, 622 1010 Z" fill="url(#flameG)" opacity="0.67"/>
    <path d="M699 1010 C 600 828, 679 668, 723 554 C 724 691, 798 828, 699 1010 Z" fill="url(#flameG)" opacity="0.69"/>
    <path d="M756 1010 C 653 879, 735 765, 762 684 C 782 782, 859 879, 756 1010 Z" fill="url(#flameG)" opacity="0.71"/>
    <path d="M813 1010 C 737 866, 798 740, 797 651 C 832 758, 889 866, 813 1010 Z" fill="url(#flameG)" opacity="0.96"/>
    <path d="M829 1010 C 725 918, 808 837, 837 780 C 855 849, 933 918, 829 1010 Z" fill="url(#flameG)" opacity="0.85"/>
    <path d="M890 1010 C 796 925, 871 850, 894 796 C 914 861, 984 925, 890 1010 Z" fill="url(#flameG)" opacity="0.96"/>
  </g>
  <g filter="url(#glow)">${particles}</g>
</svg>`;
}

/* 5. Plugins & tools — generic tool panel */
function tools() {
  const swatches = ["#2997FF", "#5FD4C6", "#8FA8FF", "#FF8A4C", "#5EB0FF", "#ff6fa8", "#b18cff", "#7fe3ff"];
  let presets = "";
  swatches.forEach((c, i) => {
    const x = 360 + (i % 4) * 190;
    const y = 690 + Math.floor(i / 4) * 140;
    presets += `<rect x="${x}" y="${y}" width="170" height="120" rx="14" fill="#151b1f" stroke="${i === 0 ? "#2997FF" : "#ffffff"}" stroke-opacity="${i === 0 ? 1 : 0.1}" stroke-width="2"/><rect x="${x + 12}" y="${y + 12}" width="146" height="70" rx="8" fill="${c}" fill-opacity=".85"/><rect x="${x + 12}" y="${y + 94}" width="80" height="10" rx="5" fill="#3a454b"/>`;
  });
  let list = "";
  for (let i = 0; i < 9; i++) {
    const y = 140 + i * 58;
    list += `<rect x="50" y="${y}" width="230" height="44" rx="10" fill="${i === 2 ? "#232c31" : "transparent"}"/><rect x="66" y="${y + 14}" width="16" height="16" rx="4" fill="${i === 2 ? "#2997FF" : "#3a454b"}"/><rect x="96" y="${y + 17}" width="${90 + ((i * 37) % 90)}" height="10" rx="5" fill="${i === 2 ? "#cfd6d8" : "#3a454b"}"/>`;
  }
  let sliders = "";
  [0.7, 0.35, 0.55, 0.82, 0.25].forEach((v, i) => {
    const y = 180 + i * 86;
    const x0 = 1180;
    const w = 340;
    sliders += `<rect x="${x0}" y="${y - 30}" width="${80 + i * 14}" height="10" rx="5" fill="#3a454b"/><rect x="${x0}" y="${y}" width="${w}" height="6" rx="3" fill="#2a3338"/><rect x="${x0}" y="${y}" width="${w * v}" height="6" rx="3" fill="${i % 2 ? "#5FD4C6" : "#5EB0FF"}"/><circle cx="${x0 + w * v}" cy="${y + 3}" r="12" fill="#f5f7f7"/>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="prev" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1b4a57"/><stop offset=".55" stop-color="#e0864a"/><stop offset="1" stop-color="#ffd27a"/></linearGradient>
    <radialGradient id="g" cx="30%" cy="30%" r="80%"><stop offset="0" stop-color="#5EB0FF" stop-opacity=".18"/><stop offset="1" stop-color="#5EB0FF" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="#07090b"/>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <rect x="24" y="24" width="${W - 48}" height="${H - 48}" rx="28" fill="#0e1215" stroke="#ffffff" stroke-opacity=".12" stroke-width="2"/>
  <rect x="24" y="24" width="${W - 48}" height="72" rx="28" fill="#14191c"/>
  <circle cx="70" cy="60" r="9" fill="#2f383d"/><circle cx="100" cy="60" r="9" fill="#2f383d"/><circle cx="130" cy="60" r="9" fill="#2f383d"/>
  <rect x="620" y="44" width="360" height="32" rx="10" fill="#1c2327"/>
  <rect x="300" y="96" width="2" height="${H - 120}" fill="#ffffff" fill-opacity=".08"/>
  <rect x="1140" y="96" width="2" height="${H - 120}" fill="#ffffff" fill-opacity=".08"/>
  ${list}
  <rect x="360" y="130" width="740" height="500" rx="18" fill="url(#prev)"/>
  <path d="M360 520 L520 400 L640 470 L800 340 L960 450 L1100 380 L1100 630 L360 630 Z" fill="#0b2430" opacity=".8"/>
  <rect x="380" y="150" width="120" height="28" rx="14" fill="#000" fill-opacity=".45"/>
  ${presets}
  ${sliders}
  <rect x="1180" y="640" width="340" height="56" rx="28" fill="#2997FF"/>
  <rect x="1290" y="662" width="120" height="12" rx="6" fill="#090B0D"/>
  <circle cx="1230" cy="820" r="54" fill="none" stroke="#2a3338" stroke-width="12"/>
  <path d="M1230 766 A54 54 0 1 1 1176 820" fill="none" stroke="#8FA8FF" stroke-width="12" stroke-linecap="round"/>
  <circle cx="1400" cy="820" r="54" fill="none" stroke="#2a3338" stroke-width="12"/>
  <path d="M1400 766 A54 54 0 0 1 1454 820" fill="none" stroke="#FF8A4C" stroke-width="12" stroke-linecap="round"/>
</svg>`;
}

/* 6. Course bonus — 24-hour ring with lesson cards */
function bonus() {
  const S = 1200;
  const c = S / 2;
  let ticks = "";
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2 - Math.PI / 2;
    const r1 = 470;
    const r2 = i % 6 === 0 ? 420 : 440;
    ticks += `<line x1="${c + Math.cos(a) * r1}" y1="${c + Math.sin(a) * r1}" x2="${c + Math.cos(a) * r2}" y2="${c + Math.sin(a) * r2}" stroke="${i % 6 === 0 ? "#2997FF" : "#ffffff"}" stroke-opacity="${i % 6 === 0 ? 1 : 0.35}" stroke-width="${i % 6 === 0 ? 8 : 4}" stroke-linecap="round"/>`;
  }
  const card = (x, y, rot, accent, o) => `<g transform="rotate(${rot} ${x + 210} ${y + 130})" opacity="${o}">
    <rect x="${x}" y="${y}" width="420" height="260" rx="28" fill="#1d252a" stroke="#ffffff" stroke-opacity=".14" stroke-width="2"/>
    <rect x="${x + 28}" y="${y + 28}" width="120" height="120" rx="20" fill="${accent}" fill-opacity=".9"/>
    <rect x="${x + 172}" y="${y + 44}" width="200" height="18" rx="9" fill="#cfd6d8"/>
    <rect x="${x + 172}" y="${y + 80}" width="150" height="14" rx="7" fill="#4a565c"/>
    <rect x="${x + 172}" y="${y + 110}" width="170" height="14" rx="7" fill="#4a565c"/>
    <rect x="${x + 28}" y="${y + 190}" width="364" height="10" rx="5" fill="#2a3338"/>
    <rect x="${x + 28}" y="${y + 190}" width="${120 + rot * 6}" height="10" rx="5" fill="${accent}"/>
  </g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" viewBox="0 0 ${S} ${S}">
  <defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#0f1e33"/><stop offset=".6" stop-color="#121314"/><stop offset="1" stop-color="#0b0d0e"/></radialGradient>
    <linearGradient id="arc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2997FF"/><stop offset="1" stop-color="#5EB0FF"/></linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#bg)"/>
  <circle cx="${c}" cy="${c}" r="500" fill="none" stroke="#ffffff" stroke-opacity=".08" stroke-width="14"/>
  <circle cx="${c}" cy="${c}" r="500" fill="none" stroke="url(#arc)" stroke-width="14" stroke-linecap="round" stroke-dasharray="${2 * Math.PI * 500}" stroke-dashoffset="0" transform="rotate(-90 ${c} ${c})"/>
  ${ticks}
  ${card(390, 330, -10, "#8FA8FF", 0.55)}
  ${card(390, 470, 6, "#5FD4C6", 0.8)}
  ${card(390, 610, -2, "#2997FF", 1)}
</svg>`;
}

await write("transitions/cinematic-transitions.webp", transitions(), W, H);
await write("luts/color-grading-before.webp", landscape(flat), W, H);
await write("luts/color-grading-after.webp", landscape(graded), W, H);
await write("sound-effects/audio-timeline.webp", timeline(), W, H);
await write("vfx/fire-smoke-overlays.webp", vfx(), W, H);
await write("plugins/creative-tools.webp", tools(), W, H);
await write("general/course-bonus.webp", bonus(), 1200, 1200);
