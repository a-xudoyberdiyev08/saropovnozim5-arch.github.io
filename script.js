{
const $ = id => document.getElementById(id);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Ikonkalar ---------- */
const ICONS = {
  code: '<path d="M8 6 2 12l6 6M16 6l6 6-6 6M14 4l-4 16"/>',
  rocket: '<path d="M12 2c4 3 5 8 3 13H9C7 10 8 5 12 2z"/><circle cx="12" cy="9" r="2"/><path d="M9 15l-3 3 1 3 3-2M15 15l3 3-1 3-3-2"/>',
  shield: '<path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5z"/><path d="M9 12l2 2 4-4"/>',
  planet: '<circle cx="12" cy="12" r="6"/><ellipse cx="12" cy="12" rx="11" ry="3.5" transform="rotate(-20 12 12)"/>',
  ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>',
  tg: '<path d="M21 4 3 11l6 2 2 6 3-4 5 4 2-15z"/><path d="M9 13l8-6"/>',
  in: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7.5 10v7M7.5 7v.01M11 17v-7M11 13c0-1.7 1.2-3 2.8-3S16.5 11 16.5 13v4"/>',
  gh: '<path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>'
};
document.querySelectorAll('[data-i]').forEach(el => {
  el.insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[el.dataset.i] || ''}</svg>`);
});

/* ---------- Yosh (26.08.2008 dan hisoblanadi) ---------- */
const now = new Date();
let age = now.getFullYear() - 2008;
if (now.getMonth() < 7 || (now.getMonth() === 7 && now.getDate() < 26)) age--;
document.querySelectorAll('.age').forEach(el => el.textContent = age);
$('yr').textContent = now.getFullYear();

/* ---------- Yozuv effekti ---------- */
const words = ["> AuraWay asoschisi va CEO", "> Kiberxavfsizlik muhandisi", "> Dasturchi"];
const typed = $('typed');
if (reduce) typed.textContent = words[0];
else {
  let w = 0, i = 0, del = false;
  const tick = () => {
    i += del ? -1 : 1;
    typed.textContent = words[w].slice(0, i);
    let d = del ? 40 : 85;
    if (!del && i === words[w].length) { del = true; d = 1700; }
    else if (del && i === 0) { del = false; w = (w + 1) % words.length; d = 300; }
    setTimeout(tick, d);
  };
  tick();
}

/* ---------- Somon yo'li galaktikasi (fon) ---------- */
const sky = $('sky'), sx = sky.getContext('2d');
const gauss = () => (Math.random() + Math.random() + Math.random() + Math.random() - 2) / 2;
const drawSky = () => {
  const r = devicePixelRatio || 1, W = innerWidth, H = innerHeight;
  sky.width = W * r; sky.height = H * r; sx.setTransform(r, 0, 0, r, 0, 0);
  sx.fillStyle = '#03020a'; sx.fillRect(0, 0, W, H);
  // galaktika chizig'i: chap pastdan o'ng tepaga
  const ang = -0.45, dx = Math.cos(ang), dy = Math.sin(ang), px = -dy, py = dx;
  const cx0 = W / 2, cy0 = H / 2, len = Math.hypot(W, H), wid = Math.min(W, H) * 0.16;
  // tumanliklar
  sx.globalCompositeOperation = 'lighter';
  const neb = [[-.35, '30,155,255'], [-.1, '20,227,160'], [.12, '255,201,60'], [.3, '30,155,255'], [.45, '20,227,160']];
  for (const [t, c] of neb) {
    const x = cx0 + dx * t * len, y = cy0 + dy * t * len;
    const g = sx.createRadialGradient(x, y, 0, x, y, wid * 2.2);
    g.addColorStop(0, `rgba(${c},.13)`); g.addColorStop(1, 'rgba(0,0,0,0)');
    sx.fillStyle = g; sx.fillRect(0, 0, W, H);
  }
  // galaktika markazi
  const gx = cx0 + dx * .12 * len, gy = cy0 + dy * .12 * len;
  const core = sx.createRadialGradient(gx, gy, 0, gx, gy, wid * 1.3);
  core.addColorStop(0, 'rgba(255,220,170,.22)'); core.addColorStop(1, 'rgba(0,0,0,0)');
  sx.fillStyle = core; sx.fillRect(0, 0, W, H);
  // galaktika yulduzlari
  const n = Math.floor(W * H / 160);
  for (let k = 0; k < n; k++) {
    const t = (Math.random() - .5) * 1.1, o = gauss() * wid;
    const x = cx0 + dx * t * len + px * o, y = cy0 + dy * t * len + py * o;
    const a = Math.random() * .7 * (1 - Math.abs(o) / (wid * 2.2));
    sx.fillStyle = Math.random() < .1 ? `rgba(255,200,150,${a})` : `rgba(230,230,255,${a})`;
    sx.fillRect(x, y, Math.random() < .03 ? 1.8 : .9, Math.random() < .03 ? 1.8 : .9);
  }
  // chang yo'li (qorong'i)
  sx.globalCompositeOperation = 'source-over';
  for (let k = 0; k < 60; k++) {
    const t = (Math.random() - .5) * 1.1, o = gauss() * wid * .25;
    const x = cx0 + dx * t * len + px * o, y = cy0 + dy * t * len + py * o;
    const s = wid * (.2 + Math.random() * .4);
    const g = sx.createRadialGradient(x, y, 0, x, y, s);
    g.addColorStop(0, 'rgba(3,2,10,.35)'); g.addColorStop(1, 'rgba(3,2,10,0)');
    sx.fillStyle = g; sx.fillRect(x - s, y - s, s * 2, s * 2);
  }
  // tarqoq yulduzlar
  for (let k = 0; k < W * H / 2500; k++) {
    sx.fillStyle = `rgba(255,255,255,${Math.random() * .8})`;
    const s = Math.random() < .05 ? 2 : 1;
    sx.fillRect(Math.random() * W, Math.random() * H, s, s);
  }
};
let skyT;
addEventListener('resize', () => { clearTimeout(skyT); skyT = setTimeout(drawSky, 150); });
drawSky();

/* ---------- Qora tuynuk ---------- */
const bh = $('bh'), g = bh.getContext('2d');
let BW = 0, BH = 0, R = 0, parts = [];
const colorAt = d => {
  const t = (d - 1.5) / 2.8;           // 0 = ichki, 1 = tashqi
  const h = 45 + t * 165;             // tilla -> zumrad -> okean ko'k
  const l = 92 - t * 40;
  return `hsl(${h},100%,${l}%)`;
};
const sizeBH = () => {
  const r = devicePixelRatio || 1;
  BW = bh.clientWidth; BH = bh.clientHeight;
  bh.width = BW * r; bh.height = BH * r; g.setTransform(r, 0, 0, r, 0, 0);
  R = Math.min(BW * 0.12, BH * 0.19);
  const n = BW < 600 ? 2200 : 3600;
  parts = Array.from({ length: n }, () => {
    const d = 1.5 + Math.pow(Math.random(), 1.8) * 2.8;
    return { a: Math.random() * Math.PI * 2, d, s: .8 + Math.random() * 1.6, c: colorAt(d) };
  });
};
const roBH = new ResizeObserver(sizeBH);
roBH.observe(bh);
sizeBH();

const frame = () => {
  const cx = BW / 2, cy = BH * 0.3, tilt = 0.17;
  g.globalCompositeOperation = 'source-over';
  g.globalAlpha = 1;
  g.clearRect(0, 0, BW, BH);

  // tashqi nur
  const halo = g.createRadialGradient(cx, cy, R, cx, cy, R * 6);
  halo.addColorStop(0, 'rgba(255,201,60,.3)');
  halo.addColorStop(.35, 'rgba(20,227,160,.10)');
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = halo; g.fillRect(0, 0, BW, BH);

  g.globalCompositeOperation = 'lighter';
  const front = [];
  for (const p of parts) {
    if (!reduce) p.a += 0.01 / Math.pow(p.d, 1.5);
    const ca = Math.cos(p.a), sa = Math.sin(p.a);
    const dop = .35 + .65 * (1 - ca) / 2;          // yaqinlashayotgan tomon yorqinroq
    const x = cx + ca * p.d * R, y = cy + sa * p.d * R * tilt;
    if (sa < 0) { g.globalAlpha = .8 * dop; g.fillStyle = p.c; g.fillRect(x, y, p.s, p.s); }
    else front.push(p, x, y, dop);
    // gravitatsion linza: diskning orqa qismi tepada va pastda yoy bo'lib ko'rinadi
    const L = R * (1.06 + (p.d - 1.5) * 0.3);
    g.globalAlpha = .85 * dop; g.fillStyle = p.c;
    g.fillRect(cx + ca * L, cy - Math.abs(sa) * L, p.s * .8, p.s * .8);
    g.globalAlpha = .35 * dop;
    g.fillRect(cx + ca * L * .96, cy + Math.abs(sa) * L * .9, p.s * .7, p.s * .7);
  }

  // voqealar gorizonti (qora soya)
  g.globalCompositeOperation = 'source-over';
  g.globalAlpha = 1;
  g.fillStyle = '#000';
  g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.fill();

  // foton halqasi
  g.globalCompositeOperation = 'lighter';
  g.strokeStyle = 'rgba(255,230,190,.9)'; g.lineWidth = 1.6;
  g.shadowColor = '#ffb46b'; g.shadowBlur = 18;
  g.beginPath(); g.arc(cx, cy, R * 1.02, 0, Math.PI * 2); g.stroke();
  g.shadowBlur = 0;

  // diskning old qismi
  for (let k = 0; k < front.length; k += 4) {
    const p = front[k];
    g.globalAlpha = front[k + 3]; g.fillStyle = p.c;
    g.fillRect(front[k + 1], front[k + 2], p.s, p.s);
  }
  if (!reduce) requestAnimationFrame(frame);
};
frame();

/* ---------- Aylanuvchi Somon yo'li galaktikasi ---------- */
const gx = $('gx'), q = gx.getContext('2d');
let GW = 0, GH = 0, stars = [];
const sizeGX = () => {
  const r = devicePixelRatio || 1;
  GW = innerWidth; GH = innerHeight;
  gx.width = GW * r; gx.height = GH * r; q.setTransform(r, 0, 0, r, 0, 0);
  const RM = Math.min(GW, GH) * 0.62, n = GW < 600 ? 2600 : 4200;
  stars = [];
  for (let k = 0; k < n; k++) {
    let rr, th, c;
    if (Math.random() < .22) {                      // markaziy bo'rtiq (tilla)
      rr = Math.abs(gauss()) * RM * .22; th = Math.random() * Math.PI * 2;
      c = `hsl(${40 + Math.random() * 10},100%,${75 + Math.random() * 20}%)`;
    } else {                                         // spiral qo'llar
      const arm = k % 4, t = Math.pow(Math.random(), .8);
      rr = RM * (.12 + t * .88);
      th = arm * Math.PI / 2 + t * 4.2 + gauss() * (.35 - t * .15);
      const hue = Math.random() < .5 ? 160 : 210;    // zumrad yoki okean ko'k
      c = Math.random() < .25 ? '#ffffff' : `hsl(${hue},100%,${60 + Math.random() * 25}%)`;
    }
    stars.push({ rr, th, c, s: Math.random() < .04 ? 2 : 1, a: .35 + Math.random() * .65 });
  }
};
let rot = 0;
const drawGX = () => {
  q.globalCompositeOperation = 'source-over';
  q.clearRect(0, 0, GW, GH);
  const cx = GW / 2, cy = GH / 2, tilt = .5, cs = Math.cos(-.35), sn = Math.sin(-.35);
  const RM = Math.min(GW, GH) * 0.62;
  const core = q.createRadialGradient(cx, cy, 0, cx, cy, RM * .35);
  core.addColorStop(0, 'rgba(255,220,150,.55)'); core.addColorStop(.4, 'rgba(255,201,60,.12)'); core.addColorStop(1, 'rgba(0,0,0,0)');
  q.fillStyle = core; q.fillRect(0, 0, GW, GH);
  q.globalCompositeOperation = 'lighter';
  for (const p of stars) {
    const a = p.th + rot * (1.4 - p.rr / RM);       // ichki qism tezroq aylanadi
    const x0 = Math.cos(a) * p.rr, y0 = Math.sin(a) * p.rr * tilt;
    q.globalAlpha = p.a; q.fillStyle = p.c;
    q.fillRect(cx + x0 * cs - y0 * sn, cy + x0 * sn + y0 * cs, p.s, p.s);
  }
  q.globalAlpha = 1;
};
const loopGX = () => { rot += .0012; if (+gx.style.opacity > .02) drawGX(); if (!reduce) requestAnimationFrame(loopGX); };
let gxT;
addEventListener('resize', () => { clearTimeout(gxT); gxT = setTimeout(() => { sizeGX(); drawGX(); }, 150); });
sizeGX();

/* Pastga tushganda qora tuynuk o'rniga galaktika paydo bo'ladi */
const fade = () => {
  const t = Math.min(1, scrollY / (innerHeight * .9));
  bh.style.opacity = 1 - t * .9;
  gx.style.opacity = .12 + t * .88;
};
addEventListener('scroll', fade, { passive: true });
fade();
drawGX();
loopGX();

/* ---------- Soat ---------- */
const clock = $('clock');
const tickClock = () => { clock.textContent = new Date().toLocaleTimeString('en-GB'); };
tickClock(); setInterval(tickClock, 1000);
}
