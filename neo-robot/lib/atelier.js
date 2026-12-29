/* Robot NEO interactive booklet: shared engine. The page defines LOC, nf, KEY, L and QUIZ first. */
'use strict';
const NS = 'http://www.w3.org/2000/svg';
const $ = s => document.querySelector(s);
const el = (tag, attrs = {}, parent) => { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); if (parent) parent.appendChild(n); return n; };
// Arabic in SVG and canvas: right-to-left embedding, so the words stay in order inside the left-to-right drawing.
const RTL = document.documentElement.dir === 'rtl';
const bidi = s => RTL && /[\u0600-\u06FF]/.test(s) ? '\u202B' + s + '\u202C' : s;
const txt = (parent, x, y, s, attrs = {}) => { const t = el('text', Object.assign({x, y}, attrs), parent); t.textContent = bidi(s); return t; };
const RAD = Math.PI / 180, clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const C = {acc: '#ffd400', blue: '#2f62d6', ink: '#17181a', green: '#1f9d55', red: '#e0483e', pcb: '#1d1f22', pad: '#d9a441', line: '#dcdcdc'};
// Repeatable noise: the same settings give the same "measurements".
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const gauss = () => { let s = 0; for (let i = 0; i < 6; i++) s += rnd(); return s - 3; };
let uid = 0;

/* ---------- logo ---------- */
document.querySelectorAll('[data-logo]').forEach(s => { s.outerHTML = '<img class="logo" src="../../assets/logo_wdiy.svg" alt="workshop-diy">'; });

/* ---------- facts from the robot's firmware (one place) ---------- */
const F = {
  loopHz: 50, cruise: 40,      // control loop; cm/s used in the reaction lab
  lineK: 0.6,                  // line follower: dark if < 0.6 × mean of the bottom third (neo_vision.h)
  kpStep: 0.005,               // straight line: kp shown = slider × 0.005, default 0.02 (neo_apps.h HeadingHold)
  bus: [['PCA9685', '0x40'], ['XL9535', '0x20'], ['GY‑521', '0x68'], ['VL53L0X', '0x29'], ['PCA9546A', '0x71']]
};

/* ---------- progress, badges, checklists, quizzes, journal ---------- */
const MISSIONS = L.missions;
let state = {};
try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { state = {}; }
state.done = state.done || []; state.steps = state.steps || {}; state.journal = state.journal || {}; state.table = state.table || {}; state.name = state.name || '';
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };
function renderProgress() {
  $('#nav').innerHTML = MISSIONS.map(([e, n], i) => `<li><a href="#m${i + 1}" class="${state.done.includes(i + 1) ? 'done' : ''}"><span class="b">${e}</span>${i + 1}. ${n}</a></li>`).join('') + `<li class="score">${L.badgesOf(state.done.length)}</li>`;
  $('#badges').innerHTML = MISSIONS.map(([e, n], i) => `<div class="badge ${state.done.includes(i + 1) ? 'got' : ''}"><div class="medal">${e}</div>${n}</div>`).join('');
  $('#certMedals').textContent = MISSIONS.filter((m, i) => state.done.includes(i + 1)).map(m => m[0]).join(' ');
  document.querySelectorAll('[data-done]').forEach(b => { const on = state.done.includes(+b.dataset.done); b.setAttribute('aria-pressed', on); b.textContent = on ? L.doneOn(b.dataset.done) : L.doneOff(b.dataset.done); });
}
document.querySelectorAll('[data-done]').forEach(b => b.addEventListener('click', () => {
  const n = +b.dataset.done;
  if (state.done.includes(n)) state.done = state.done.filter(x => x !== n); else { state.done.push(n); confetti(b); }
  save(); renderProgress();
}));
const cv = $('#confetti'), cx = cv.getContext('2d'); let parts = [];
function confetti(from) {
  if (reduced) return;
  const r = from.getBoundingClientRect(); cv.width = innerWidth; cv.height = innerHeight; const start = !parts.length;
  for (let i = 0; i < 120; i++) parts.push({x: r.left + r.width / 2, y: r.top, vx: (Math.random() - .5) * 12, vy: -Math.random() * 13 - 4, c: ['#ffd400', '#2f62d6', '#1f9d55', '#e0483e', '#17181a'][i % 5], s: 5 + Math.random() * 6, a: Math.random() * 6, life: 90 + Math.random() * 40});
  if (start) requestAnimationFrame(tick);
}
function tick() {
  cx.clearRect(0, 0, cv.width, cv.height);
  parts.forEach(p => { p.vy += .35; p.x += p.vx; p.y += p.vy; p.a += .2; p.life--; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.fillStyle = p.c; cx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); cx.restore(); });
  parts = parts.filter(p => p.life > 0 && p.y < cv.height + 20);
  if (parts.length) requestAnimationFrame(tick); else cx.clearRect(0, 0, cv.width, cv.height);
}
document.querySelectorAll('[data-steps]').forEach(ol => {
  const id = ol.dataset.steps, boxes = [...ol.querySelectorAll('input')], saved = state.steps[id] || [];
  const upd = () => { if (id === 'solder') $('#solderDone').textContent = boxes.every(x => x.checked) ? L.solderAll : ''; };
  boxes.forEach((b, i) => {
    b.checked = !!saved[i]; b.closest('li').classList.toggle('ok', b.checked);
    b.addEventListener('change', () => { b.closest('li').classList.toggle('ok', b.checked); state.steps[id] = boxes.map(x => x.checked); save(); upd(); });
  });
  upd();
});
document.querySelectorAll('[data-quiz]').forEach(box => {
  QUIZ[box.dataset.quiz].forEach(([q, opts, good, why]) => {
    const wrap = document.createElement('div');
    wrap.innerHTML = `<p class="q">${q}</p><div class="opts">${opts.map((o, i) => `<button type="button" data-i="${i}">${o}</button>`).join('')}</div><p class="why" aria-live="polite"></p>`;
    wrap.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
      const ok = +b.dataset.i === good; b.classList.remove('bad'); void b.offsetWidth; b.classList.add(ok ? 'good' : 'bad');
      wrap.querySelector('.why').textContent = (ok ? L.bravo : L.notQuite) + (ok ? why : L.tryAgain);
    }));
    box.appendChild(wrap);
  });
});
document.querySelectorAll('[data-journal]').forEach(t => { t.value = state.journal[t.dataset.journal] || ''; t.addEventListener('input', () => { state.journal[t.dataset.journal] = t.value; save(); }); });
function chips(box, items, cur, onPick) {
  box.innerHTML = '';
  items.forEach(([id, label]) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.classList.toggle('on', id === cur); b.setAttribute('aria-pressed', id === cur);
    b.addEventListener('click', () => { [...box.children].forEach(x => { x.classList.remove('on'); x.setAttribute('aria-pressed', false); }); b.classList.add('on'); b.setAttribute('aria-pressed', true); onPick(id); });
    box.appendChild(b);
  });
}
const onKey = (node, f) => { node.addEventListener('click', f); node.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }); };

/* ---------- NEO seen from above: one drawing for the hero and the anatomy ---------- */
// Board 180 × 211 px for 135 × 158 mm; front at the top.
const BX = 120, BY = 64, BW = 180, BH = 211;
const WHEELS = [[84, 82], [302, 82], [84, 206], [302, 206]];   // FL FR RL RR, wheels 34 × 64
function drawNeo(g, opt = {}) {
  const P = {};
  const grp = k => (P[k] = el('g', opt.hot ? {class: 'hot', tabindex: 0, role: 'button', 'aria-label': L.blocks[k][0]} : {}, g));
  P.wheels = [];
  WHEELS.forEach(([x, y]) => {
    const w = el('g', {}, g), id = 'wc' + (uid++);
    const cp = el('clipPath', {id}, w); el('rect', {x, y, width: 34, height: 64, rx: 8}, cp);
    el('rect', {x, y, width: 34, height: 64, rx: 8, fill: '#222'}, w);
    const tread = el('g', {'clip-path': `url(#${id})`}, w), lines = [];
    for (let i = -1; i < 9; i++) lines.push(el('rect', {x: x + 3, y: y + i * 8, width: 28, height: 3, rx: 1.5, fill: '#444'}, tread));
    P.wheels.push({lines, y, off: 0});
  });
  const board = el('g', {}, g);
  el('path', {d: `M${BX + 24} ${BY} H${BX + BW - 24} Q${BX + BW} ${BY} ${BX + BW} ${BY + 24} V${BY + BH - 24} Q${BX + BW} ${BY + BH} ${BX + BW - 24} ${BY + BH} H${BX + 24} Q${BX} ${BY + BH} ${BX} ${BY + BH - 24} V${BY + 24} Q${BX} ${BY} ${BX + 24} ${BY}Z`, fill: C.pcb, stroke: '#000', 'stroke-width': 2}, board);
  const mus = grp('muscle');
  [[BX + 6, 100], [BX + BW - 22, 100], [BX + 6, 236], [BX + BW - 22, 236]].forEach(([x, y]) => el('rect', {x, y, width: 16, height: 16, rx: 2, fill: '#3a3d42', stroke: '#888'}, mus));
  el('rect', {x: BX + 26, y: 196, width: 30, height: 16, rx: 2, fill: '#3a3d42', stroke: '#888'}, mus);
  P.leds = [];
  [[BX + 16, 140], [BX + BW - 16, 140], [BX + 16, 178], [BX + BW - 16, 178]].forEach(([x, y]) => {
    for (let i = 0; i < 6; i++) { const a = i * 60 * RAD; P.leds.push(el('circle', {cx: x + Math.cos(a) * 7, cy: y + Math.sin(a) * 7, r: 3.2, fill: '#555'}, board)); }
  });
  const sen = grp('sense');
  el('rect', {x: 196, y: 102, width: 28, height: 10, rx: 2, fill: '#6b3fa0'}, sen);
  el('rect', {x: 252, y: 140, width: 28, height: 22, rx: 3, fill: '#2f62d6'}, sen);
  [[BX + 4, BY - 6], [BX + BW - 18, BY - 6], [BX + 4, BY + BH - 2], [BX + BW - 18, BY + BH - 2]].forEach(([x, y]) => el('rect', {x, y, width: 14, height: 8, rx: 2, fill: '#ddd', stroke: '#999'}, sen));
  el('circle', {cx: 156, cy: 112, r: 5, fill: '#c9a24a'}, sen);
  const show = grp('show');
  P.eyes = [];
  [[176, 74], [212, 74]].forEach(([x, y]) => { el('rect', {x, y, width: 32, height: 22, rx: 3, fill: '#0b0c0e', stroke: '#2f62d6', 'stroke-width': 1.5}, show); P.eyes.push(el('ellipse', {cx: x + 16, cy: y + 11, rx: 6, ry: 6, fill: '#e8f4ff'}, show)); });
  el('circle', {cx: 268, cy: 192, r: 10, fill: '#111', stroke: '#666'}, show);
  const br = grp('brain');
  el('rect', {x: 180, y: 120, width: 60, height: 62, rx: 4, fill: '#e8e8e8', stroke: '#999'}, br);
  el('circle', {cx: 210, cy: 138, r: 9, fill: '#222'}, br); el('circle', {cx: 210, cy: 138, r: 4, fill: '#2f62d6'}, br);
  el('rect', {x: 186, y: 156, width: 48, height: 20, rx: 2, fill: '#bbb'}, br);
  const pw = grp('power');
  el('rect', {x: 158, y: 212, width: 104, height: 34, rx: 16, fill: '#1f9d55', stroke: '#14703c', 'stroke-width': 2}, pw);
  el('rect', {x: 262, y: 222, width: 6, height: 14, rx: 2, fill: '#bbb'}, pw);
  el('rect', {x: 197, y: BY + BH - 8, width: 26, height: 10, rx: 4, fill: '#bbb', stroke: '#888'}, pw);
  txt(g, 210, BY - 14, L.front, {'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: '#555'});
  return P;
}
function animateNeo(P, now, roll) {
  const ph = Math.floor(now / 120);
  P.leds.forEach((c, i) => { const k = (i + ph) % 6; c.setAttribute('fill', k === 0 ? '#ffd400' : k === 1 ? '#2f62d6' : '#3a3a3a'); });
  const blink = (now % 3200) < 140;
  P.eyes.forEach(e => e.setAttribute('ry', blink ? 1 : 6));
  if (roll) P.wheels.forEach(w => { w.off = (w.off + roll) % 8; w.lines.forEach((l, i) => l.setAttribute('y', w.y + (i - 1) * 8 + w.off)); });
}

/* ---------- hero ---------- */
(function hero() {
  const svg = $('#hero'), floor = el('g', {}, svg), lines = [];
  for (let i = 0; i < 8; i++) lines.push(el('rect', {x: 20, y: i * 50, width: 380, height: 2, fill: '#ddd'}, floor));
  const beam = el('path', {d: 'M200 100 L160 8 H260 L220 100Z', fill: '#ffd400', opacity: .25}, svg);
  const P = drawNeo(el('g', {}, svg));
  let off = 0, last = performance.now();
  (function frame(now) {
    const dt = clamp((now - last) / 1000, 0, .05); last = now;
    off = (off + dt * 60) % 50; lines.forEach((l, i) => l.setAttribute('y', i * 50 + off));
    beam.setAttribute('opacity', .12 + .12 * (1 + Math.sin(now / 300)));
    animateNeo(P, now, dt * 30);
    if (!reduced) requestAnimationFrame(frame);
  })(last);
})();

/* ---------- anatomy ---------- */
(function anatomy() {
  const P = drawNeo(el('g', {}, $('#anat')), {hot: true}), keys = Object.keys(L.blocks);
  const pick = k => {
    keys.forEach(x => P[x].classList.toggle('on', x === k));
    const [t, d] = L.blocks[k]; $('#anatInfo').innerHTML = `<b>${t}</b>${d}`;
    [...$('#anatChips').children].forEach(b => b.classList.toggle('on', b.dataset.k === k));
  };
  keys.forEach(k => {
    onKey(P[k], () => pick(k));
    const b = document.createElement('button'); b.type = 'button'; b.dataset.k = k; b.textContent = L.blocks[k][0]; b.addEventListener('click', () => pick(k)); $('#anatChips').appendChild(b);
  });
  (function frame(now) { animateNeo(P, now, 0); if (!reduced) requestAnimationFrame(frame); })(performance.now());
})();

/* ---------- lab 1: solder joint ---------- */
(function solder() {
  const svg = $('#solder'), heat = $('#sHeat'), tin = $('#sTin');
  function draw() {
    const h = heat.value / 10, t = +tin.value;
    $('#sHeatV').textContent = L.heat(h); $('#sTinV').textContent = L.tin(t);
    let kind = 'good';
    if (h < 1.5) kind = 'cold'; else if (h > 4.5) kind = 'burnt'; else if (t > 78) kind = 'bridge'; else if (t < 22) kind = 'thin';
    svg.innerHTML = '';
    el('rect', {x: 0, y: 160, width: 640, height: 40, fill: '#2e4a2f'}, svg);
    txt(svg, 20, 186, L.board, {fill: '#cfe3cf', 'font-size': 14, 'font-weight': 700});
    [[230, true], [430, false]].forEach(([x, main]) => {
      el('rect', {x: x - 40, y: 152, width: 80, height: 8, fill: C.pad}, svg);
      el('rect', {x: x - 40, y: 200, width: 80, height: 6, fill: C.pad}, svg);
      el('rect', {x: x - 5, y: 60, width: 10, height: 170, fill: '#b8b8b8', stroke: '#888'}, svg);
      if (!main && kind !== 'bridge') return;
      let d, fill = '#d7dbe0';
      if (kind === 'cold' && main) d = `M${x - 26} 150 a26 26 0 1 1 52 0 a26 6 0 0 1 -52 0Z`;
      else if (kind === 'thin') d = `M${x - 30} 152 Q${x - 10} 150 ${x - 5} 140 L${x + 5} 140 Q${x + 10} 150 ${x + 30} 152Z`;
      else d = `M${x - 40} 152 Q${x - 14} 146 ${x - 5} 104 L${x + 5} 104 Q${x + 14} 146 ${x + 40} 152Z`;
      if (kind === 'burnt') fill = '#8d8f86';
      el('path', {d, fill, stroke: '#9aa0a6', 'stroke-width': 1.5}, svg);
      if (kind === 'good') el('path', {d: `M${x - 24} 146 Q${x - 11} 140 ${x - 8} 116`, stroke: '#fff', 'stroke-width': 4, fill: 'none', opacity: .85}, svg);
      if (kind === 'burnt') for (let i = 0; i < 18; i++) el('circle', {cx: x - 30 + (i * 37) % 60, cy: 138 + (i * 13) % 12, r: 1.6, fill: '#5d5f57'}, svg);
    });
    if (kind === 'bridge') { el('path', {d: 'M262 152 Q330 126 398 152Z', fill: '#d7dbe0', stroke: C.red, 'stroke-width': 3}, svg); txt(svg, 330, 118, '⚡', {'text-anchor': 'middle', 'font-size': 28}); }
    txt(svg, 230, 44, L.pin, {'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: '#555'});
    txt(svg, 280, 176, L.pad, {'font-size': 13, 'font-weight': 700, fill: '#f3d27a'});
    txt(svg, 430, 44, L.neighbour, {'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: '#555'});
    const m = $('#sMsg'); m.textContent = L.solder[kind]; m.className = 'msg ' + (kind === 'good' ? 'ok' : 'no');
  }
  heat.addEventListener('input', draw); tin.addEventListener('input', draw); draw();
})();

/* ---------- reference game ---------- */
(function refs() {
  const svg = $('#refs');
  const PARTS = [
    ['BZ1', 90, 80, (g, x, y) => { el('circle', {cx: x, cy: y, r: 26, fill: '#111'}, g); el('circle', {cx: x, cy: y, r: 4, fill: '#444'}, g); txt(g, x + 16, y - 14, '+', {fill: '#fff', 'font-size': 16, 'font-weight': 800}); }],
    ['R78', 210, 80, (g, x, y) => { el('circle', {cx: x, cy: y, r: 16, fill: '#c9a24a', stroke: '#8a6a1e'}, g); el('path', {d: `M${x - 9} ${y - 4} h4 v8 h4 v-8 h4 v8 h4`, stroke: '#7a3', fill: 'none', 'stroke-width': 2}, g); }],
    ['SW6', 330, 80, (g, x, y) => { el('rect', {x: x - 22, y: y - 12, width: 44, height: 24, rx: 4, fill: '#222'}, g); el('rect', {x: x - 4, y: y - 24, width: 28, height: 4, fill: '#bbb', transform: `rotate(-12 ${x} ${y})`}, g); }],
    ['J12', 450, 80, (g, x, y) => { el('rect', {x: x - 40, y: y - 10, width: 80, height: 20, fill: '#111'}, g); for (let i = 0; i < 8; i++) el('rect', {x: x - 36 + i * 10, y: y - 3, width: 5, height: 6, fill: '#666'}, g); }],
    ['C13', 570, 80, (g, x, y) => { el('circle', {cx: x, cy: y, r: 26, fill: '#2f62d6'}, g); el('path', {d: `M${x + 14} ${y - 22} A26 26 0 0 1 ${x + 14} ${y + 22}`, stroke: '#cfd8e8', 'stroke-width': 9, fill: 'none'}, g); }],
    ['BT1', 140, 214, (g, x, y) => { el('rect', {x: x - 90, y: y - 26, width: 180, height: 52, rx: 8, fill: '#111'}, g); el('rect', {x: x - 80, y: y - 18, width: 160, height: 36, rx: 16, fill: '#2a2a2a'}, g); }],
    ['U1', 360, 214, (g, x, y) => { el('rect', {x: x - 60, y: y - 34, width: 120, height: 68, fill: 'none', stroke: '#ddd', 'stroke-dasharray': '4 4'}, g); for (let i = 0; i < 8; i++) { el('rect', {x: x - 56 + i * 15, y: y - 32, width: 8, height: 8, fill: '#111'}, g); el('rect', {x: x - 56 + i * 15, y: y + 24, width: 8, height: 8, fill: '#111'}, g); } }],
    ['J3', 540, 214, (g, x, y) => { el('rect', {x: x - 30, y: y - 20, width: 60, height: 40, rx: 4, fill: '#1f9d55'}, g); el('circle', {cx: x - 14, cy: y, r: 8, fill: '#ccc'}, g); el('circle', {cx: x + 14, cy: y, r: 8, fill: '#ccc'}, g); }]
  ];
  let order = [], q = 0, score = 0, locked = false;
  el('rect', {x: 0, y: 0, width: 640, height: 300, fill: '#2e4a2f'}, svg);
  PARTS.forEach(([ref, x, y, f]) => {
    const g = el('g', {class: 'hot', tabindex: 0, role: 'button', 'aria-label': ref}, svg);
    el('rect', {x: x - 62, y: y - 46, width: 124, height: 96, fill: 'transparent'}, g);
    f(g, x, y);
    txt(g, x, y + 50, ref, {'text-anchor': 'middle', fill: '#fff', 'font-size': 17, 'font-weight': 800, 'font-family': 'ui-monospace,monospace'});
    onKey(g, () => answer(ref));
  });
  const name = r => L.refsAsk.find(a => a[0] === r)[1];
  function ask() { const m = $('#refsMsg'); m.className = 'msg'; m.textContent = L.refsQ(name(order[q]), q + 1, order.length); }
  function answer(ref) {
    if (locked || q >= order.length) return;
    const m = $('#refsMsg'), ok = ref === order[q];
    if (ok) score++;
    m.className = 'msg ' + (ok ? 'ok' : 'no'); m.textContent = ok ? L.refsYes(ref) : L.refsNo(ref);
    locked = true;
    setTimeout(() => { locked = false; q++; if (q < order.length) ask(); else { m.className = 'msg ok'; m.textContent = L.refsEnd(score, order.length); } }, 1100);
  }
  function reset() { order = L.refsAsk.map(a => a[0]).sort(() => Math.random() - .5).slice(0, 5); q = 0; score = 0; ask(); }
  $('#refsAgain').addEventListener('click', reset); reset();
})();

/* ---------- lab 2: polarity ---------- */
(function polarity() {
  const svg = $('#pol'); let flipped = true, busy = false;
  function draw(st) {
    svg.innerHTML = '';
    el('rect', {x: 0, y: 170, width: 400, height: 90, fill: '#2e4a2f'}, svg);
    el('circle', {cx: 200, cy: 215, r: 34, fill: 'none', stroke: '#fff', 'stroke-width': 2}, svg);
    el('path', {d: 'M200 181 A34 34 0 0 1 200 249Z', fill: '#ffffff66'}, svg);
    txt(svg, 244, 222, L.polMinus, {fill: '#fff', 'font-size': 15, 'font-weight': 800});
    const g = el('g', {transform: `rotate(${flipped ? 180 : 0} 200 100)`}, svg);
    el('rect', {x: 150, y: 46, width: 100, height: 110, rx: 14, fill: st === 'boom' ? C.red : C.blue}, g);
    el('rect', {x: 222, y: 46, width: 22, height: 110, fill: '#cfd8e8'}, g);
    for (let i = 0; i < 4; i++) txt(g, 233, 74 + i * 24, '−', {'text-anchor': 'middle', 'font-size': 20, 'font-weight': 800, fill: C.blue});
    if (st === 'boom') for (let i = 0; i < 10; i++) { const a = i * 36 * RAD; el('line', {x1: 200 + Math.cos(a) * 70, y1: 100 + Math.sin(a) * 70, x2: 200 + Math.cos(a) * 100, y2: 100 + Math.sin(a) * 100, stroke: C.acc, 'stroke-width': 6, 'stroke-linecap': 'round'}, svg); }
    if (st === 'ok') txt(svg, 320, 112, '✅', {'font-size': 40});
  }
  $('#polTurn').addEventListener('click', () => { if (busy) return; flipped = !flipped; $('#polMsg').textContent = ''; draw(); });
  $('#polTest').addEventListener('click', () => {
    if (busy) return; const ok = !flipped, m = $('#polMsg');
    draw(ok ? 'ok' : 'boom'); m.className = 'msg ' + (ok ? 'ok' : 'no'); m.textContent = ok ? L.polOk : L.polBad;
    if (!ok) { busy = true; setTimeout(() => { busy = false; draw(); }, 1600); }
  });
  draw();
})();

/* ---------- lab 3: dead zone (simulation: invented values) ---------- */
(function deadZone() {
  const svg = $('#dz'), DZ = [18, 23, 15, 27], INV = [false, true, false, false];
  let cur = 0; const pw = [0, 0, 0, 0], inv = [false, false, false, false], rot = [0, 0, 0, 0];
  $('#dzTable').innerHTML = L.wheels.map((w, i) => `<tr><td>${w}</td><td id="dzOk${i}">…</td><td><input id="dzIn${i}" inputmode="numeric" placeholder="${L.dzStart}"></td></tr>`).join('');
  L.wheels.forEach((w, i) => { const inp = $('#dzIn' + i); inp.value = (state.table.dz || [])[i] || ''; inp.addEventListener('input', () => { state.table.dz = L.wheels.map((x, k) => $('#dzIn' + k).value); save(); }); });
  chips($('#dzWheels'), L.wheels.map((w, i) => [i, w]), 0, i => { cur = i; $('#dzP').value = pw[i]; upd(); });
  const W = [[120, 76], [520, 76], [120, 214], [520, 214]];
  const G = W.map(([x, y], i) => {
    const g = el('g', {}, svg);
    const box = el('rect', {x: x - 66, y: y - 60, width: 132, height: 116, rx: 14, fill: '#fff', stroke: C.line, 'stroke-width': 3}, g);
    const wh = el('g', {}, g); el('circle', {cx: x, cy: y + 6, r: 34, fill: '#222'}, wh); el('circle', {cx: x, cy: y + 6, r: 14, fill: '#ddd'}, wh);
    for (let k = 0; k < 6; k++) el('rect', {x: x - 3, y: y - 27, width: 6, height: 14, fill: '#666', transform: `rotate(${k * 60} ${x} ${y + 6})`}, wh);
    const arrow = el('text', {x: x + 50, y: y + 14, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': 800}, g);
    txt(g, x, y - 40, L.wheels[i], {'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700});
    return {wh, arrow, x, y: y + 6, box};
  });
  el('rect', {x: 250, y: 96, width: 140, height: 100, rx: 18, fill: C.pcb}, svg); txt(svg, 320, 154, 'NEO', {'text-anchor': 'middle', fill: C.acc, 'font-size': 26, 'font-weight': 800});
  txt(svg, 320, 86, L.front, {'text-anchor': 'middle', 'font-size': 13, fill: '#555', 'font-weight': 700});
  function upd() {
    pw[cur] = +$('#dzP').value; $('#dzPV').textContent = `${pw[cur]} %`;
    const spin = pw[cur] >= DZ[cur], fwd = INV[cur] === inv[cur];
    const m = $('#dzMsg'); m.className = 'msg ' + (spin && !fwd ? 'no' : spin ? 'ok' : ''); m.textContent = L.dzMsg(L.wheels[cur], pw[cur], spin, fwd);
    if (spin) $('#dzOk' + cur).textContent = fwd ? L.dzYes : L.dzNo;
    G.forEach((g, i) => g.box.setAttribute('stroke', i === cur ? C.ink : C.line));
  }
  $('#dzP').addEventListener('input', upd);
  $('#dzInv').addEventListener('click', () => { inv[cur] = !inv[cur]; upd(); });
  let last = performance.now();
  (function frame(now) {
    const dt = clamp((now - last) / 1000, 0, .05); last = now;
    G.forEach((g, i) => {
      const spin = pw[i] >= DZ[i], fwd = INV[i] === inv[i];
      const sp = spin ? (pw[i] - DZ[i] + 8) / (100 - DZ[i] + 8) : 0;
      const hum = !spin && pw[i] > 3 ? Math.sin(now / 25) * 1.5 * pw[i] / DZ[i] : 0;
      rot[i] = (rot[i] + (fwd ? -1 : 1) * sp * 720 * dt) % 360;
      g.wh.setAttribute('transform', `rotate(${rot[i] + hum} ${g.x} ${g.y})`);
      g.arrow.textContent = spin ? (fwd ? '⬆' : '⬇') : '';
      g.arrow.setAttribute('fill', fwd ? C.green : C.red);
    });
    requestAnimationFrame(frame);
  })(last);
  upd();
})();

/* ---------- the path of an order ---------- */
(function chain() {
  const svg = $('#chain'), N = L.chain.length, X = i => 64 + i * 126, Y = 80;
  el('line', {x1: X(0), y1: Y, x2: X(N - 1), y2: Y, stroke: '#ccc', 'stroke-width': 6, 'stroke-linecap': 'round'}, svg);
  L.chain.forEach(([e, n, s], i) => {
    const g = el('g', {}, svg);
    el('rect', {x: X(i) - 56, y: Y - 44, width: 112, height: 88, rx: 16, fill: '#fff', stroke: '#ccc', 'stroke-width': 2}, g);
    txt(g, X(i), Y - 10, e, {'text-anchor': 'middle', 'font-size': 26});
    txt(g, X(i), Y + 16, n, {'text-anchor': 'middle', 'font-size': 14, 'font-weight': 800});
    txt(g, X(i), Y + 34, s, {'text-anchor': 'middle', 'font-size': 12, fill: '#666'});
  });
  txt(svg, (X(2) + X(4)) / 2, Y - 54, L.chainI2c, {'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: C.blue});
  const vy = Y + 110;
  el('path', {d: `M${X(2)} ${Y + 46} V${vy} H${X(0)} V${Y + 46}`, fill: 'none', stroke: '#bcd0f5', 'stroke-width': 5, 'stroke-dasharray': '10 8'}, svg);
  txt(svg, (X(0) + X(2)) / 2, vy + 26, L.video, {'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: C.blue});
  const dot = el('circle', {r: 10, fill: C.acc, stroke: '#000', 'stroke-width': 1.5, cx: X(0), cy: Y, opacity: 0}, svg);
  const vdot = el('circle', {r: 7, fill: C.blue, cx: X(2), cy: vy}, svg);
  let t0 = -1, vt = 0, last = performance.now();
  $('#chainGo').addEventListener('click', () => { t0 = performance.now(); if (reduced) requestAnimationFrame(frame); });
  function frame(now) {
    const dt = clamp((now - last) / 1000, 0, .05); last = now;
    if (t0 >= 0) { const u = (now - t0) / 1800; if (u > 1) { t0 = -1; dot.setAttribute('opacity', 0); } else { dot.setAttribute('opacity', 1); dot.setAttribute('cx', X(0) + (X(N - 1) - X(0)) * u); } }
    const seg1 = vy - (Y + 46), seg2 = X(2) - X(0);
    vt = (vt + dt / 2.5) % 1; const d = vt * (2 * seg1 + seg2);
    let px, py; if (d < seg1) { px = X(2); py = Y + 46 + d; } else if (d < seg1 + seg2) { px = X(2) - (d - seg1); py = vy; } else { px = X(0); py = vy - (d - seg1 - seg2); }
    vdot.setAttribute('cx', px); vdot.setAttribute('cy', py);
    if (!reduced || t0 >= 0) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

/* ---------- the I2C bus ---------- */
(function bus() {
  const svg = $('#bus');
  el('line', {x1: 150, y1: 70, x2: 740, y2: 70, stroke: C.blue, 'stroke-width': 5}, svg); txt(svg, 744, 60, 'SDA', {'font-size': 12, 'font-weight': 700, fill: C.blue, 'text-anchor': 'end'});
  el('line', {x1: 150, y1: 90, x2: 740, y2: 90, stroke: C.red, 'stroke-width': 5}, svg); txt(svg, 744, 108, 'SCL', {'font-size': 12, 'font-weight': 700, fill: C.red, 'text-anchor': 'end'});
  el('rect', {x: 20, y: 40, width: 130, height: 80, rx: 14, fill: C.ink}, svg);
  txt(svg, 85, 76, '🧠 ESP32‑CAM', {'text-anchor': 'middle', fill: '#fff', 'font-size': 14, 'font-weight': 800}); txt(svg, 85, 98, L.brain, {'text-anchor': 'middle', fill: C.acc, 'font-size': 12});
  const boxes = {};
  const add = (a, b) => { (boxes[a] = boxes[a] || []).push(b); };
  F.bus.forEach(([n, a], i) => {
    const x = 210 + i * 120;
    el('line', {x1: x, y1: 70, x2: x, y2: 130, stroke: '#999', 'stroke-width': 2}, svg);
    add(a, el('rect', {x: x - 54, y: 130, width: 108, height: 56, rx: 12, fill: '#fff', stroke: '#ccc', 'stroke-width': 2}, svg));
    txt(svg, x, 154, n, {'text-anchor': 'middle', 'font-size': 14, 'font-weight': 800}); txt(svg, x, 174, a, {'text-anchor': 'middle', 'font-size': 13, fill: '#666', 'font-family': 'ui-monospace,monospace'});
  });
  [['leftEye', 600], ['rightEye', 710]].forEach(([k, x]) => {
    el('path', {d: `M690 186 V212 H${x} V232`, stroke: '#999', fill: 'none', 'stroke-width': 2}, svg);
    add('0x3C', el('rect', {x: x - 48, y: 232, width: 96, height: 48, rx: 10, fill: '#fff', stroke: '#ccc', 'stroke-width': 2}, svg));
    txt(svg, x, 252, '👁️ ' + L[k], {'text-anchor': 'middle', 'font-size': 12, 'font-weight': 800}); txt(svg, x, 271, '0x3C', {'text-anchor': 'middle', 'font-size': 12, fill: '#666', 'font-family': 'ui-monospace,monospace'});
  });
  const pulse = el('circle', {r: 9, fill: C.acc, stroke: '#000', cx: 150, cy: 80, opacity: 0}, svg);
  ['0x40', '0x20', '0x68', '0x29', '0x71', '0x3C'].forEach(a => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = L.busCall(a); b.addEventListener('click', () => call(a)); $('#busBtns').appendChild(b);
  });
  let anim = 0;
  function call(a) {
    Object.values(boxes).flat().forEach(r => { r.setAttribute('fill', '#fff'); r.setAttribute('stroke', '#ccc'); });
    const t0 = performance.now(); pulse.setAttribute('opacity', 1); cancelAnimationFrame(anim);
    (function step(now) {
      const u = clamp((now - t0) / 900, 0, 1); pulse.setAttribute('cx', 150 + 590 * u);
      if (u < 1 && !reduced) { anim = requestAnimationFrame(step); return; }
      pulse.setAttribute('opacity', 0);
      const both = a === '0x3C', m = $('#busMsg');
      (boxes[a] || []).forEach(r => { r.setAttribute('fill', both ? '#fde3e1' : '#dff5e7'); r.setAttribute('stroke', both ? C.red : C.green); });
      if (both) { m.className = 'msg no'; m.textContent = L.busEyes; }
      else { m.className = 'msg ok'; m.textContent = L.busAns(F.bus.find(x => x[1] === a)[0], a, L.busRoles[a]); }
    })(t0);
  }
})();

/* ---------- lab 4: reaction time (simulation, estimated delays) ---------- */
(function reaction() {
  const svg = $('#react'); let src = 'bumper', running = false, x = 44, stopping = false, last = 0;
  el('rect', {x: 0, y: 120, width: 400, height: 50, fill: '#e2e2e2'}, svg);
  for (let i = 0; i <= 10; i++) { el('line', {x1: 20 + i * 36, y1: 120, x2: 20 + i * 36, y2: 132, stroke: '#999'}, svg); txt(svg, 20 + i * 36, 150, `${i * 10}`, {'text-anchor': 'middle', 'font-size': 11, fill: '#777'}); }
  txt(svg, 392, 166, 'cm', {'text-anchor': 'end', 'font-size': 11, fill: '#777'});
  const bot = el('g', {}, svg);
  el('rect', {x: -26, y: 60, width: 52, height: 56, rx: 10, fill: C.pcb}, bot);
  [[-32, 66], [24, 66], [-32, 92], [24, 92]].forEach(([a, b]) => el('rect', {x: a, y: b, width: 8, height: 20, rx: 2, fill: '#222'}, bot));
  el('rect', {x: 26, y: 70, width: 6, height: 38, fill: C.acc}, bot);
  const mark = el('line', {y1: 50, y2: 120, stroke: C.red, 'stroke-width': 3, 'stroke-dasharray': '5 4', opacity: 0}, svg);
  chips($('#reactSrc'), L.src.map(s => [s[0], s[1]]), src, k => { src = k; });
  $('#reactMsg').textContent = L.reactIdle;
  const place = () => bot.setAttribute('transform', `translate(${x} 0)`); place();
  $('#reactGo').addEventListener('click', () => {
    if (running) return;
    x = 44; running = true; stopping = false; mark.setAttribute('opacity', 0); last = performance.now();
    $('#reactMsg').className = 'msg'; $('#reactMsg').textContent = L.reactRun; requestAnimationFrame(frame);
  });
  $('#reactStop').addEventListener('click', () => {
    if (!running || stopping) return;
    stopping = true;
    const s = L.src.find(q => q[0] === src), ms = Math.max(1, Math.round(s[2] + gauss() * s[3] / 2));
    mark.setAttribute('x1', x + 32); mark.setAttribute('x2', x + 32); mark.setAttribute('opacity', 1);
    setTimeout(() => { running = false; const m = $('#reactMsg'); m.className = 'msg ok'; m.textContent = L.reactRes(s[1], ms, F.cruise * ms / 1000); }, ms);
  });
  function frame(now) {
    const dt = clamp((now - last) / 1000, 0, .05); last = now;
    if (!running) return;
    x += F.cruise * 3.6 * dt;                         // 3.6 px per cm on this track
    if (x > 340) { x = 340; running = false; $('#reactMsg').textContent = L.reactIdle; }
    place(); requestAnimationFrame(frame);
  }
})();

/* ---------- lab 5: distance sensor (simulation of typical behaviour) ---------- */
(function distance() {
  const svg = $('#dist'); let sensor = 'laser', mat = 'wood', vals = [], clicks = 0;
  // [offset cm, spread cm, chance of no echo, reads the wall behind (cm further)]
  const M = {laser: {wood: [0, .6, 0], cloth: [1.5, 3.5, .1], glass: [0, 1, 0, 60], foam: [.5, 1, 0]}, sound: {wood: [.5, .8, 0], cloth: [1, 2, 0], glass: [0, .7, 0], foam: [3, 5, .5]}};
  chips($('#dSensor'), L.sensors, sensor, k => { sensor = k; vals = []; draw(); });
  chips($('#dMat'), L.mats, mat, k => { mat = k; vals = []; draw(); });
  const tr = $('#dTrue'); tr.addEventListener('input', () => { vals = []; draw(); });
  const X = cm => 60 + cm * 6.6;
  function draw() {
    const d = +tr.value; $('#dTrueV').textContent = L.cm(d);
    svg.innerHTML = '';
    el('rect', {x: X(0), y: 150, width: X(100) - X(0), height: 30, fill: '#ffe680', stroke: '#c9a700'}, svg);
    for (let i = 0; i <= 100; i += 5) { el('line', {x1: X(i), y1: 150, x2: X(i), y2: i % 10 ? 160 : 168, stroke: '#7a6400'}, svg); if (i % 10 === 0) txt(svg, X(i), 198, `${i}`, {'text-anchor': 'middle', 'font-size': 12, fill: '#555'}); }
    txt(svg, X(0), 220, L.ruler, {'font-size': 12, fill: '#777'});
    el('rect', {x: X(0) - 34, y: 96, width: 30, height: 44, rx: 6, fill: C.pcb}, svg); txt(svg, X(0) - 19, 88, sensor === 'laser' ? '🔦' : '🔊', {'text-anchor': 'middle', 'font-size': 18});
    const matC = {wood: '#b07a3a', cloth: '#222', glass: '#bfe3f2', foam: '#f2d36b'}[mat];
    el('rect', {x: X(d), y: 40, width: 14, height: 106, fill: matC, stroke: '#555', opacity: mat === 'glass' ? .7 : 1}, svg);
    el('line', {x1: X(d), y1: 30, x2: X(d), y2: 150, stroke: C.green, 'stroke-width': 2, 'stroke-dasharray': '4 3'}, svg);
    vals.forEach((v, i) => {
      if (v == null) { txt(svg, X(0) + 8, 70 + i * 14, '?', {'font-size': 14, 'font-weight': 800, fill: C.red}); return; }
      el('circle', {cx: X(clamp(v, 0, 100)), cy: 64 + i * 15, r: 7, fill: C.blue, stroke: '#fff', 'stroke-width': 2}, svg);
    });
  }
  $('#dGo').addEventListener('click', () => {
    const d = +tr.value, [off, sd, lost, through] = M[sensor][mat];
    seed = 1000 + d * 7 + clicks++ * 101;
    vals = [];
    for (let i = 0; i < 5; i++) { if (rnd() < lost) { vals.push(null); continue; } vals.push(Math.round(d + (through || off) + gauss() * sd)); }
    const ok = vals.filter(v => v != null), mean = ok.reduce((a, b) => a + b, 0) / (ok.length || 1), spread = ok.length ? Math.max(...ok) - Math.min(...ok) : 0;
    let verdict = 'good';
    if (ok.length < 4 || Math.abs(mean - d) > 15) verdict = 'lost'; else if (spread > 4) verdict = 'noisy'; else if (Math.abs(mean - d) > 1.5) verdict = 'off';
    const m = $('#dMsg'); m.className = 'msg ' + (verdict === 'good' ? 'ok' : 'no');
    m.textContent = L.dRes(vals, L.dVerdict[verdict]) + (L.dWhy[sensor + '-' + mat] ? ' ' + L.dWhy[sensor + '-' + mat] : '');
    draw();
  });
  draw();
})();

/* ---------- lab 6: inclinometer ---------- */
(function incline() {
  const svg = $('#incl'), a = $('#iAng');
  function draw() {
    const ang = +a.value; $('#iAngV').textContent = `${ang}°`;
    svg.innerHTML = '';
    const x0 = 200, y0 = 160, s = Math.sin(ang * RAD), c = Math.cos(ang * RAD);
    const g = el('g', {transform: `rotate(${-ang} ${x0} ${y0})`}, svg);
    el('rect', {x: 20, y: y0 + 34, width: 360, height: 16, fill: '#c9b48a'}, g);
    el('rect', {x: x0 - 70, y: y0 - 20, width: 140, height: 40, rx: 10, fill: C.pcb}, g);
    el('circle', {cx: x0 - 48, cy: y0 + 22, r: 12, fill: '#222'}, g); el('circle', {cx: x0 + 48, cy: y0 + 22, r: 12, fill: '#222'}, g);
    el('line', {x1: x0, y1: y0, x2: x0 + 110, y2: y0, stroke: C.blue, 'stroke-width': 3}, g); txt(g, x0 + 114, y0 + 4, L.axF, {'font-size': 12, fill: C.blue, 'font-weight': 700});
    el('line', {x1: x0, y1: y0, x2: x0, y2: y0 - 100, stroke: C.green, 'stroke-width': 3}, g); txt(g, x0 + 6, y0 - 92, L.axU, {'font-size': 12, fill: C.green, 'font-weight': 700});
    // the two parts of gravity, measured along NEO's own axes
    const G = 90;
    el('line', {x1: x0, y1: y0, x2: x0 - s * G, y2: y0, stroke: C.blue, 'stroke-width': 9, opacity: .4, 'stroke-linecap': 'round'}, g);
    el('line', {x1: x0, y1: y0, x2: x0, y2: y0 + c * G, stroke: C.green, 'stroke-width': 9, opacity: .4, 'stroke-linecap': 'round'}, g);
    el('line', {x1: x0, y1: y0, x2: x0, y2: y0 + G, stroke: C.red, 'stroke-width': 4}, svg);
    el('path', {d: `M${x0 - 8} ${y0 + G - 10} L${x0} ${y0 + G + 4} L${x0 + 8} ${y0 + G - 10}Z`, fill: C.red}, svg);
    txt(svg, x0 + 10, y0 + G + 2, L.gravity, {'font-size': 13, fill: C.red, 'font-weight': 800});
    $('#iRead').innerHTML = L.iRead(ang, s, c, Math.atan2(s, c) / RAD).map(([k, v]) => `<div>${k}<b>${v}</b></div>`).join('');
  }
  a.addEventListener('input', draw); draw();
})();

/* ---------- experiments table ---------- */
(function exps() {
  const t = $('#expTable'), saved = state.table.exp || {};
  t.innerHTML = `<tr><th>${L.expH[0]}</th><th>${L.expH[1]}</th><th>${L.expH[2]}</th></tr>` + L.exp.map(([a, b], i) => `<tr><td><b>${a}</b><br><small>${b}</small></td><td><input data-e="${i}p" aria-label="${L.expH[1]}"></td><td><input data-e="${i}r" aria-label="${L.expH[2]}"></td></tr>`).join('');
  t.querySelectorAll('input').forEach(inp => { inp.value = saved[inp.dataset.e] || ''; inp.addEventListener('input', () => { state.table.exp = state.table.exp || {}; state.table.exp[inp.dataset.e] = inp.value; save(); }); });
})();

/* ---------- lab 7: parking (a 50 Hz sense-decide-act loop) ---------- */
(function park() {
  const svg = $('#park'), X = cm => 40 + (100 - cm) * 6.4, WALL = X(0);
  el('rect', {x: WALL, y: 70, width: 24, height: 110, fill: '#9a9a9a'}, svg); txt(svg, WALL + 12, 200, L.wall, {'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: '#555'});
  el('rect', {x: 0, y: 150, width: WALL, height: 30, fill: '#e2e2e2'}, svg);
  for (let i = 0; i <= 100; i += 10) { el('line', {x1: X(i), y1: 150, x2: X(i), y2: 160, stroke: '#999'}, svg); txt(svg, X(i), 174, `${i}`, {'text-anchor': 'middle', 'font-size': 11, fill: '#777'}); }
  const target = el('line', {y1: 76, y2: 150, stroke: C.green, 'stroke-width': 2, 'stroke-dasharray': '5 4'}, svg);
  const beam = el('rect', {y: 112, height: 12, fill: C.acc, opacity: .35}, svg);
  const bot = el('g', {}, svg); el('rect', {x: -60, y: 92, width: 60, height: 52, rx: 10, fill: C.pcb}, bot); el('rect', {x: -6, y: 100, width: 6, height: 36, fill: C.acc}, bot);
  const pills = [L.sense, L.decide, L.act].map((s, i) => { const r = el('rect', {x: 40 + i * 140, y: 18, width: 128, height: 34, rx: 17, fill: '#fff', stroke: '#ccc', 'stroke-width': 2}, svg); txt(svg, 104 + i * 140, 40, s, {'text-anchor': 'middle', 'font-size': 13, 'font-weight': 800}); return r; });
  [0, 1].forEach(i => txt(svg, 174 + i * 140, 40, '→', {'text-anchor': 'middle', 'font-size': 14, fill: '#999'}));
  const dec = txt(svg, 470, 40, '', {'font-size': 14, 'font-weight': 800});
  const sp = $('#pSpeed'), st = $('#pStop');
  const showV = () => { $('#pStopV').textContent = L.stopAt(st.value); $('#pSpeedV').textContent = L.speed(sp.value); target.setAttribute('x1', X(+st.value)); target.setAttribute('x2', X(+st.value)); };
  sp.addEventListener('input', showV); st.addEventListener('input', showV); showV();
  let d = 90, v = 0, running = false, braking = false, acc = 0, last = 0;
  const place = () => { bot.setAttribute('transform', `translate(${X(d)} 0)`); beam.setAttribute('x', X(d)); beam.setAttribute('width', Math.max(0, WALL - X(d))); };
  place();
  $('#pGo').addEventListener('click', () => { if (running) return; d = 90; v = 0; running = true; braking = false; acc = 0; last = performance.now(); $('#pMsg').textContent = ''; requestAnimationFrame(frame); });
  function frame(now) {
    const dt = clamp((now - last) / 1000, 0, .05); last = now;
    const vmax = +sp.value * .6, want = +st.value, T = 1 / F.loopHz;    // 100 % ≈ 60 cm/s in this model
    acc += dt;
    while (acc >= T) {                                   // one turn of the loop
      acc -= T;
      const sensed = d;                                  // sense
      let cmd;                                           // decide
      if (braking || sensed <= want) { braking = true; cmd = 0; }
      else if (sensed < want + 15) cmd = Math.max(.35, (sensed - want) / 15) * vmax;
      else cmd = vmax;
      v = cmd > v ? Math.min(cmd, v + 80 * T) : Math.max(cmd, v - 110 * T);   // act: the wheels need time to speed up and to brake
      d -= v * T;
      dec.textContent = cmd === 0 ? '🛑 ' + L.stop : cmd < vmax ? '🐢 ' + L.slow : '▶ ' + L.go;
    }
    const ph = Math.floor(now / 250) % 3; pills.forEach((r, i) => r.setAttribute('fill', i === ph ? '#fff6c2' : '#fff'));
    if (d <= 0) { d = 0; place(); running = false; const m = $('#pMsg'); m.className = 'msg no'; m.textContent = L.pRes(-1, want); return; }
    place();
    if (braking && v <= 0) { running = false; const m = $('#pMsg'); m.className = 'msg ' + (Math.abs(d - want) <= 1.5 ? 'ok' : ''); m.textContent = L.pRes(d, want); pills.forEach(r => r.setAttribute('fill', '#fff')); return; }
    requestAnimationFrame(frame);
  }
})();

/* ---------- lab 8: straight line with the gyroscope ---------- */
(function straight() {
  const cvs = $('#str'), g = cvs.getContext('2d'), W = cvs.width, H = cvs.height, PX = (W - 80) / 300, Y0 = H - 50;
  const gap = $('#sGap'), kp = $('#sKp');
  const show = () => { $('#sGapV').textContent = L.gapV(gap.value); $('#sKpV').textContent = L.kpV(+kp.value); };
  gap.addEventListener('input', show); kp.addEventListener('input', show); show();
  let paths = [];
  function bg() {
    g.clearRect(0, 0, W, H); g.fillStyle = '#f4f4f4'; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#ddd'; g.lineWidth = 1; for (let i = 0; i <= 6; i++) { const x = 40 + i * 50 * PX; g.beginPath(); g.moveTo(x, 14); g.lineTo(x, H - 14); g.stroke(); }
    g.strokeStyle = '#17181a'; g.globalAlpha = .14; g.lineWidth = 12; g.beginPath(); g.moveTo(40, Y0); g.lineTo(W - 40, Y0); g.stroke(); g.globalAlpha = 1;
    g.fillStyle = '#555'; g.font = '700 13px "Hanken Grotesk",system-ui,sans-serif';
    g.textAlign = 'left'; g.fillText(bidi(L.start), 40, Y0 + 30); g.textAlign = 'right'; g.fillText(bidi(L.finish), W - 40, Y0 + 30); g.textAlign = 'left';
    paths.forEach(p => { g.strokeStyle = p.c; g.lineWidth = 4; g.beginPath(); p.pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); });
  }
  function run(on) {
    // Wheel speeds vL, vR (cm/s); turning rate = (vR - vL) / track. P correction on the gyro heading error (degrees), like HeadingHold.
    const track = 11, v0 = 30, weak = +gap.value / 100, k = on ? +kp.value * F.kpStep : 0, dt = .02;
    let x = 0, y = 0, h = 0, s = 0; const pts = [[40, Y0]];
    while (s < 300) {
      const corr = clamp(-k * (h / RAD), -.4, .4);
      const vL = v0 * (1 - weak) * (1 - corr), vR = v0 * (1 + corr), v = (vL + vR) / 2;
      h += (vR - vL) / track * dt; x += v * Math.cos(h) * dt; y += v * Math.sin(h) * dt; s += v * dt;
      pts.push([40 + x * PX, Y0 - y * PX]);
    }
    paths = paths.filter(p => p.on !== on).concat({on, c: on ? C.green : C.red, pts});
    bg(); const m = $('#sMsg2'); m.className = 'msg ' + (on ? 'ok' : 'no'); m.textContent = L.sRes(on, Math.abs(y));
  }
  $('#sOff').addEventListener('click', () => run(false)); $('#sOn').addEventListener('click', () => run(true));
  run(false); run(true);
})();

/* ---------- lab 9: radar ---------- */
(function radar() {
  const svg = $('#radar'), S = 1.9;                       // px per cm
  const room = [[-60, -60], [80, -60], [80, 20], [40, 20], [40, 60], [-60, 60]];   // an L-shaped room (cm), NEO at 0,0
  const box = [[-40, -35], [-15, -35], [-15, -15], [-40, -15]];
  const segs = []; [room, box].forEach(p => p.forEach((a, i) => segs.push([a, p[(i + 1) % p.length]])));
  const ray = ang => { const dx = Math.cos(ang), dy = Math.sin(ang); let best = 1e9;
    segs.forEach(([[x1, y1], [x2, y2]]) => { const ex = x2 - x1, ey = y2 - y1, den = dx * ey - dy * ex; if (Math.abs(den) < 1e-9) return; const t = (x1 * ey - y1 * ex) / den, u = (x1 * dy - y1 * dx) / den; if (t > 0 && u >= 0 && u <= 1) best = Math.min(best, t); });
    return best; };
  const A = el('g', {transform: 'translate(180 176)'}, svg), B = el('g', {transform: 'translate(560 176)'}, svg);
  const poly = (g, p, at) => el('polygon', Object.assign({points: p.map(([x, y]) => `${x * S},${y * S}`).join(' ')}, at), g);
  poly(A, room, {fill: '#fff', stroke: C.ink, 'stroke-width': 3}); poly(A, box, {fill: '#c9b48a', stroke: '#8a6a1e', 'stroke-width': 2});
  txt(svg, 180, 26, L.realRoom, {'text-anchor': 'middle', 'font-size': 14, 'font-weight': 800}); txt(svg, 560, 26, L.radarMap, {'text-anchor': 'middle', 'font-size': 14, 'font-weight': 800});
  for (let r = 20; r <= 80; r += 20) el('circle', {r: r * S, fill: 'none', stroke: '#ddd'}, B);
  const beam = el('line', {x1: 0, y1: 0, x2: 0, y2: 0, stroke: C.acc, 'stroke-width': 4, 'stroke-linecap': 'round'}, A);
  [A, B].forEach(g => el('rect', {x: -10, y: -10, width: 20, height: 20, rx: 4, fill: C.pcb}, g));
  const outline = el('polygon', {fill: '#ffd40033', stroke: C.ink, 'stroke-width': 2, 'stroke-linejoin': 'round'}, B), dots = el('g', {}, B);
  const count = txt(svg, 560, 322, '', {'text-anchor': 'middle', 'font-size': 13, fill: '#555', 'font-weight': 700});
  const st = $('#rStep'); const show = () => { $('#rStepV').textContent = L.step(st.value); }; st.addEventListener('input', show); show();
  let anim = 0;
  $('#rGo').addEventListener('click', () => {
    cancelAnimationFrame(anim); dots.innerHTML = ''; outline.setAttribute('points', '');
    const step = +st.value, pts = []; let a = 0, last = performance.now(), t = 0;
    const one = () => {
      const r = ray(a * RAD), x = Math.cos(a * RAD) * r * S, y = Math.sin(a * RAD) * r * S;
      beam.setAttribute('x2', x); beam.setAttribute('y2', y);
      el('circle', {cx: x, cy: y, r: 4, fill: C.blue}, dots); pts.push(`${x},${y}`); outline.setAttribute('points', pts.join(' '));
      a += step; count.textContent = L.points(pts.length);
    };
    if (reduced) { while (a < 360) one(); return; }
    (function frame(now) {
      t += clamp((now - last) / 1000, 0, .05); last = now;
      while (t > .05 && a < 360) { t -= .05; one(); }
      if (a < 360) anim = requestAnimationFrame(frame);
    })(last);
  });
  $('#rGo').click();
})();

/* ---------- lab 10: pixels and the line (same rule as the firmware) ---------- */
(function pixels() {
  const svg = $('#px'), GW = 24, GH = 15, CS = 19, OX = 16, OY = 20;
  const pos = $('#pxPos'), win = $('#pxWin');
  function draw() {
    const p = +pos.value, w = +win.value / 100; $('#pxPosV').textContent = L.posV(p); $('#pxWinV').textContent = L.winV(win.value);
    svg.innerHTML = '';
    seed = 99; const img = [];
    for (let y = 0; y < GH; y++) { img.push([]); for (let x = 0; x < GW; x++) {
      const lineX = p + (GH - 1 - y) * .25;                               // the tape bends a little further away
      let v = Math.abs(x - lineX) < 1.3 ? 45 : 175;                        // dark tape on a light floor
      v += gauss() * 8;
      v = v * (1 - .55 * w) + w * 200 * (x / (GW - 1)) ** 2;               // light from a window on the right
      img[y].push(clamp(Math.round(v), 0, 255)); } }
    const y0 = Math.floor(GH * 2 / 3);                                     // bottom third
    let sum = 0, n = 0; for (let y = y0; y < GH; y++) for (let x = 0; x < GW; x++) { sum += img[y][x]; n++; }
    const mean = Math.round(sum / n), thr = Math.round(mean * F.lineK);
    let sx = 0, cnt = 0;
    for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
      const v = img[y][x], keep = y >= y0 && v < thr; if (keep) { sx += x; cnt++; }
      el('rect', {x: OX + x * CS, y: OY + y * CS, width: CS - 1, height: CS - 1, fill: `rgb(${v},${v},${v})`}, svg);
      if (keep) el('rect', {x: OX + x * CS + 3, y: OY + y * CS + 3, width: CS - 7, height: CS - 7, fill: 'none', stroke: C.acc, 'stroke-width': 3}, svg);
    }
    el('rect', {x: OX - 3, y: OY + y0 * CS - 3, width: GW * CS + 5, height: (GH - y0) * CS + 5, fill: 'none', stroke: C.blue, 'stroke-width': 3, 'stroke-dasharray': '8 5'}, svg);
    const cxm = cnt ? sx / cnt : -1;
    if (cnt) { const X = OX + (cxm + .5) * CS; el('line', {x1: X, y1: OY + y0 * CS - 14, x2: X, y2: OY + GH * CS + 6, stroke: C.red, 'stroke-width': 3}, svg); txt(svg, X, OY + y0 * CS - 18, L.centre, {'text-anchor': 'middle', 'font-size': 12, 'font-weight': 800, fill: C.red}); }
    const tx = OX + GW * CS + 20;
    el('rect', {x: tx, y: 30, width: 14, height: 14, fill: 'none', stroke: C.blue, 'stroke-width': 3, 'stroke-dasharray': '4 2'}, svg); txt(svg, tx + 22, 42, L.bottom, {'font-size': 12, 'font-weight': 700, fill: C.blue});
    el('rect', {x: tx, y: 56, width: 14, height: 14, fill: 'none', stroke: C.acc, 'stroke-width': 3}, svg); txt(svg, tx + 22, 68, L.kept, {'font-size': 12, 'font-weight': 700, fill: '#8a7400'});
    txt(svg, tx, 104, L.numbers, {'font-size': 12, fill: '#555', 'font-weight': 700});
    const from = clamp(Math.round(p) - 2, 0, GW - 5);
    for (let i = 0; i < 5; i++) { const v = img[GH - 1][from + i]; el('rect', {x: tx + i * 44, y: 114, width: 40, height: 28, rx: 6, fill: `rgb(${v},${v},${v})`, stroke: '#999'}, svg); txt(svg, tx + i * 44 + 20, 133, `${v}`, {'text-anchor': 'middle', 'font-size': 13, 'font-weight': 800, 'font-family': 'ui-monospace,monospace', fill: v < 128 ? '#fff' : '#000'}); }
    const dg = el('g', {transform: `translate(${tx + 110} 240)`}, svg);
    el('rect', {x: -30, y: -40, width: 60, height: 80, rx: 12, fill: C.pcb}, dg);
    const steer = cnt ? clamp((cxm - (GW - 1) / 2) * 6, -40, 40) : 0;
    el('path', {d: 'M0 -70 L-14 -46 H14Z', fill: cnt ? C.acc : '#888', transform: `rotate(${steer} 0 0)`}, dg);
    const m = $('#pxMsg'); m.className = 'msg ' + (cnt ? 'ok' : 'no'); m.textContent = L.pxRes(mean, thr, cnt, cxm, GW) + (w >= .4 ? ' ' + L.pxWin : '');
  }
  pos.addEventListener('input', draw); win.addEventListener('input', draw); draw();
})();

/* ---------- lab 11: colour cards (same rule as the firmware) ---------- */
(function colours() {
  const R = $('#cR'), G = $('#cG'), B = $('#cB');
  const classify = (h, s, v) => s < .35 || v < .15 ? 'none' : h < 20 || h > 335 ? 'red' : h > 40 && h < 70 ? 'yellow' : h > 80 && h < 160 ? 'green' : h > 190 && h < 260 ? 'blue' : 'none';
  function draw() {
    const r = +R.value, g = +G.value, b = +B.value; $('#cRV').textContent = r; $('#cGV').textContent = g; $('#cBV').textContent = b;
    $('#cSw').style.background = `rgb(${r},${g},${b})`;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, v = mx / 255, s = mx ? d / mx : 0;
    let h = 0; if (d >= 1) h = mx === r ? 60 * (((g - b) / d + 6) % 6) : mx === g ? 60 * ((b - r) / d + 2) : 60 * ((r - g) / d + 4);
    $('#cRead').innerHTML = L.cRead(h, s, v, L.cNames[classify(h, s, v)]).map(([k, x]) => `<div>${k}<b>${x}</b></div>`).join('');
  }
  [R, G, B].forEach(x => x.addEventListener('input', draw)); draw();
})();

/* ---------- lab 12: mission program ---------- */
(function mission() {
  const svg = $('#mis'), ta = $('#mProg'), S = 2;            // 2 px per cm
  ta.value = state.prog || L.prog;
  ta.addEventListener('input', () => { state.prog = ta.value; save(); });
  function grid() {
    svg.innerHTML = '';
    for (let i = 0; i <= 400; i += 20) { el('line', {x1: i, y1: 0, x2: i, y2: 400, stroke: '#e4e4e4'}, svg); el('line', {x1: 0, y1: i, x2: 400, y2: i, stroke: '#e4e4e4'}, svg); }
    txt(svg, 8, 392, '▦ ' + L.grid10, {'font-size': 12, fill: '#777'});
  }
  function parse() {
    const out = [], lines = ta.value.split('\n');
    for (let i = 0; i < lines.length; i++) {
      const s = lines[i].trim(); if (!s) continue;
      const [w, n] = s.split(/\s+/), k = L.cmds[w.toUpperCase()], num = n == null ? null : parseFloat(n.replace(',', '.'));
      if (!k || (k !== 'BEEP' && (num == null || !isFinite(num)))) return {err: [i + 1, s]};
      out.push([k, num]);
    }
    return {out};
  }
  function exec(prog, err) {
    let x = 200, y = 300, h = -90, speed = 60, t = 0; const pts = [[x, y]], beeps = [];
    prog.forEach(([k, n]) => {
      if (k === 'F' || k === 'B') { const d = n * (err ? 1 + gauss() * .05 : 1) * (k === 'B' ? -1 : 1); x += Math.cos(h * RAD) * d * S; y += Math.sin(h * RAD) * d * S; pts.push([x, y]); t += Math.abs(n) / (speed * .6); if (err) h += gauss() * 3; }
      else if (k === 'L' || k === 'R') { h += (k === 'L' ? -1 : 1) * n * (err ? 1 + gauss() * .05 : 1); t += Math.abs(n) / 90; }
      else if (k === 'W') t += n; else if (k === 'S') speed = clamp(n, 10, 100); else if (k === 'BEEP') beeps.push([x, y]);
    });
    return {pts, beeps, x, y, h, t};
  }
  const drawPath = (r, c, w, op) => el('polyline', {points: r.pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', opacity: op}, svg);
  const drawBot = r => { const g = el('g', {transform: `translate(${r.x} ${r.y}) rotate(${r.h + 90})`}, svg); el('rect', {x: -12, y: -14, width: 24, height: 28, rx: 5, fill: C.pcb}, g); el('rect', {x: -8, y: -16, width: 16, height: 5, fill: C.acc}, g); };
  function run(times) {
    const p = parse(), m = $('#mMsg');
    if (p.err) { m.className = 'msg no'; m.textContent = L.mBad(...p.err); return; }
    grid(); el('circle', {cx: 200, cy: 300, r: 6, fill: C.green}, svg);
    if (times === 1) {
      const r = exec(p.out, false); drawPath(r, C.ink, 4, 1); r.beeps.forEach(([x, y]) => txt(svg, x + 8, y - 8, '🔊', {'font-size': 16})); drawBot(r);
      m.className = 'msg ok'; m.textContent = L.mOk(p.out.length, r.t);
    } else {
      seed = 11; const ends = [];
      drawPath(exec(p.out, false), C.ink, 3, .25);
      for (let i = 0; i < 10; i++) { const r = exec(p.out, true); drawPath(r, C.blue, 2, .55); ends.push([r.x, r.y]); el('circle', {cx: r.x, cy: r.y, r: 5, fill: C.red}, svg); }
      let dmax = 0; ends.forEach(a => ends.forEach(b => { dmax = Math.max(dmax, Math.hypot(a[0] - b[0], a[1] - b[1]) / S); }));
      m.className = 'msg no'; m.textContent = L.mTen(dmax);
    }
  }
  $('#mRun').addEventListener('click', () => run(1)); $('#mTen').addEventListener('click', () => run(10));
  run(1);
})();

/* ---------- final challenge score ---------- */
(function score() {
  const t = $('#score'), saved = state.table.score || [];
  t.innerHTML = L.score.map(([s, p], i) => `<tr><td>${s}</td><td style="white-space:nowrap"><label><input type="checkbox" data-s="${i}" style="width:24px;height:24px;accent-color:#1f9d55;vertical-align:middle"> ${p}</label></td></tr>`).join('');
  const boxes = [...t.querySelectorAll('input')];
  const upd = () => { const s = boxes.reduce((a, b, i) => a + (b.checked ? L.score[i][1] : 0), 0); $('#scoreV').textContent = L.scoreV(s); state.table.score = boxes.map(b => b.checked); save(); };
  boxes.forEach((b, i) => { b.checked = !!saved[i]; b.addEventListener('change', upd); }); upd();
})();

/* ---------- diploma ---------- */
(function cert() {
  const n = $('#certName'); n.value = state.name;
  const upd = () => { $('#certWho').textContent = n.value.trim() || '…'; state.name = n.value; save(); };
  n.addEventListener('input', upd); upd();
  $('#certDate').textContent = L.dateOf(new Date());
  $('#printCert').addEventListener('click', () => { document.body.classList.add('print-cert'); print(); setTimeout(() => document.body.classList.remove('print-cert'), 500); });
})();

renderProgress();
