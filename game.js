const $ = id => document.getElementById(id);

const canvas = $('scene');
const ctx = canvas.getContext('2d');
const compEl = $('compEl'), minEl = $('minEl'), scoreEl = $('scoreEl');
const titleEl = $('titleEl'), descEl = $('descEl');
const choicesEl = $('choices');
const puzzleLabel = $('puzzleLabel');
const streakEl = $('streakEl'), bestEl = $('bestEl');
const randomBtn = $('randomBtn'), shareBtn = $('shareBtn');
const modal = $('modal'), verdict = $('verdict');
const yourCall = $('yourCall'), refCall = $('refCall'), refNote = $('refNote');
const crowdBars = $('crowdBars'), agreeLine = $('agreeLine');
const modalShare = $('modalShare'), modalNext = $('modalNext');

let current = null, mode = 'daily';
let picked = null;
let cw = 400, ch = 300;
let anim = { t: 0, playing: false };
let raf = null;

// ---------- date / streaks ----------
const EPOCH = new Date(2024, 0, 1);
function dayNum() { return Math.floor((Date.now() - EPOCH.getTime()) / 86400000); }
function dailyIndex() {
  const d = new Date();
  const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
  let h = 0;
  for (const c of key) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h % INCIDENTS.length;
}

function renderStats() {
  streakEl.textContent = '🔥 ' + (localStorage.getItem('vc_streak') || 0);
  bestEl.textContent = '🏆 ' + (localStorage.getItem('vc_best') || 0) + '%';
}

// ---------- canvas ----------
function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  cw = rect.width; ch = rect.height;
}
window.addEventListener('resize', () => { resizeCanvas(); drawScene(); });

// scene templates (coords 0-100)
const SCENES = {
  highboot: {
    players: [
      { x: 50, y: 8, t: 'gk' },
      { x: 56, y: 36, t: 'def', leg: true },
      { x: 46, y: 52, t: 'att' }
    ],
    ball: { x1: 28, y1: 70, x2: 56, y2: 38 },
    contact: { x: 53, y: 44 }
  },
  handball: {
    players: [
      { x: 50, y: 8, t: 'gk' },
      { x: 56, y: 34, t: 'def', arm: true }
    ],
    ball: { x1: 28, y1: 68, x2: 56, y2: 36 },
    contact: { x: 56, y: 36 }
  },
  tackle: {
    players: [
      { x: 50, y: 8, t: 'gk' },
      { x: 50, y: 44, t: 'def', leg: true },
      { x: 46, y: 56, t: 'att' }
    ],
    ball: { x1: 40, y1: 60, x2: 50, y2: 46 },
    contact: { x: 49, y: 48 }
  },
  keeper: {
    players: [
      { x: 50, y: 14, t: 'gk', big: true },
      { x: 46, y: 42, t: 'att' }
    ],
    ball: { x1: 55, y1: 55, x2: 50, y2: 20 },
    contact: { x: 48, y: 34 }
  },
  line: {
    players: [
      { x: 50, y: 8, t: 'gk' },
      { x: 50, y: 12, t: 'def', arm: true }
    ],
    ball: { x1: 38, y1: 36, x2: 50, y2: 12 },
    contact: { x: 50, y: 12 }
  },
  dive: {
    players: [
      { x: 50, y: 8, t: 'gk' },
      { x: 54, y: 46, t: 'def' },
      { x: 48, y: 52, t: 'att', fall: true }
    ],
    ball: { x1: 62, y1: 60, x2: 54, y2: 48 },
    contact: { x: 51, y: 49 }
  },
  stamp: {
    players: [
      { x: 50, y: 50, t: 'def', fall: true },
      { x: 50, y: 42, t: 'att', leg: true }
    ],
    ball: { x1: 70, y1: 70, x2: 70, y2: 70 },
    contact: { x: 50, y: 47 }
  },
  pull: {
    players: [
      { x: 50, y: 8, t: 'gk' },
      { x: 53, y: 42, t: 'def', arm: true },
      { x: 47, y: 52, t: 'att' }
    ],
    ball: { x1: 44, y1: 60, x2: 48, y2: 54 },
    contact: { x: 50, y: 47 }
  },
  header: {
    players: [
      { x: 50, y: 8, t: 'gk' },
      { x: 44, y: 38, t: 'att', arm: true },
      { x: 56, y: 38, t: 'def' }
    ],
    ball: { x1: 50, y1: 66, x2: 50, y2: 40 },
    contact: { x: 50, y: 38 }
  },
  offside: {
    players: [
      { x: 50, y: 8, t: 'gk' },
      { x: 60, y: 34, t: 'def' },
      { x: 68, y: 34, t: 'att' }
    ],
    ball: { x1: 40, y1: 50, x2: 72, y2: 32 },
    contact: { x: 68, y: 34 }
  },
  shove: {
    players: [
      { x: 50, y: 8, t: 'gk' },
      { x: 52, y: 42, t: 'def', arm: true },
      { x: 48, y: 50, t: 'att', fall: true }
    ],
    ball: { x1: 60, y1: 62, x2: 52, y2: 46 },
    contact: { x: 50, y: 45 }
  }
};

function mapX(x) { return x / 100 * cw; }
function mapY(y) { return y / 100 * ch; }

function drawPitch() {
  // background
  const g = ctx.createLinearGradient(0, 0, 0, ch);
  g.addColorStop(0, '#0d2c1a');
  g.addColorStop(1, '#103a22');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, cw, ch);

  // subtle stripes
  ctx.fillStyle = 'rgba(255,255,255,0.025)';
  for (let i = 0; i < 6; i += 2) ctx.fillRect(i / 6 * cw, 0, cw / 6, ch);

  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 2;

  // goal line
  ctx.beginPath(); ctx.moveTo(mapX(10), mapY(4)); ctx.lineTo(mapX(90), mapY(4)); ctx.stroke();

  // goal
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 3;
  ctx.strokeRect(mapX(38), mapY(0), mapX(24), mapY(4));

  // 6-yard box
  ctx.strokeStyle = 'rgba(255,255,255,0.45)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(mapX(30), mapY(4), mapX(40), mapY(16));

  // penalty box
  ctx.strokeStyle = 'rgba(255,255,255,0.45)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(mapX(12), mapY(4), mapX(76), mapY(48));

  // penalty spot
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.beginPath();
  ctx.arc(mapX(50), mapY(58), 3, 0, Math.PI * 2);
  ctx.fill();
}

function drawPlayer(p) {
  const x = mapX(p.x), y = mapY(p.y);
  const r = p.big ? 16 : 11;
  const colors = { att: '#ef4444', def: '#3b82f6', gk: '#eab308' };
  const c = colors[p.t] || '#fff';

  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(x, y + r * 0.8, r, r * 0.4, 0, 0, Math.PI * 2); ctx.fill();

  // body
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = c;
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.5)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // leg / arm indicator
  if (p.leg) {
    ctx.strokeStyle = c;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (p.t === 'def' ? 14 : -14), y + 10);
    ctx.stroke();
  }
  if (p.arm) {
    ctx.strokeStyle = c;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 12, y - 8);
    ctx.stroke();
  }
  if (p.fall) {
    // tilt effect: small angle indicator
    ctx.strokeStyle = 'rgba(255,255,255,0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, r + 4, -0.6, 0.6);
    ctx.stroke();
  }
}

function drawBall(x, y) {
  const bx = mapX(x), by = mapY(y);
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(bx, by + 5, 6, 3, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath();
  ctx.arc(bx, by, 6, 0, Math.PI * 2);
  ctx.fillStyle = '#fff';
  ctx.fill();
  ctx.strokeStyle = '#111';
  ctx.lineWidth = 1.5;
  ctx.stroke();
}

function drawContact(cx, cy, pulse) {
  const x = mapX(cx), y = mapY(cy);
  const r = 12 + pulse * 8;
  ctx.strokeStyle = `rgba(251,191,36,${0.9 - pulse * 0.5})`;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = `rgba(251,191,36,${0.25 - pulse * 0.15})`;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function drawScene() {
  if (!current) return;
  const scene = SCENES[current.visual] || SCENES.handball;

  drawPitch();

  // ball path
  if (anim.t > 0) {
    ctx.strokeStyle = 'rgba(255,255,255,0.25)';
    ctx.setLineDash([4, 6]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(mapX(scene.ball.x1), mapY(scene.ball.y1));
    const bx = scene.ball.x1 + (scene.ball.x2 - scene.ball.x1) * Math.min(anim.t, 1);
    const by = scene.ball.y1 + (scene.ball.y2 - scene.ball.y1) * Math.min(anim.t, 1);
    ctx.lineTo(mapX(bx), mapY(by));
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // players
  for (const p of scene.players) drawPlayer(p);

  // ball
  const t = Math.min(anim.t, 1);
  const bx = scene.ball.x1 + (scene.ball.x2 - scene.ball.x1) * t;
  const by = scene.ball.y1 + (scene.ball.y2 - scene.ball.y1) * t;
  drawBall(bx, by);

  // contact pulse
  if (anim.t >= 1) {
    const pulse = (Math.sin(performance.now() / 200) + 1) / 2;
    drawContact(scene.contact.x, scene.contact.y, pulse);
  }
}

function startAnim() {
  anim.t = 0;
  anim.playing = true;
  const start = performance.now();
  const dur = 900;
  function step(now) {
    anim.t = Math.min((now - start) / dur, 1);
    drawScene();
    if (anim.t < 1) raf = requestAnimationFrame(step);
    else {
      anim.playing = false;
      // keep pulsing contact
      const pulseLoop = () => {
        drawScene();
        raf = requestAnimationFrame(pulseLoop);
      };
      raf = requestAnimationFrame(pulseLoop);
    }
  }
  raf = requestAnimationFrame(step);
}

function stopAnim() {
  if (raf) cancelAnimationFrame(raf);
  raf = null;
}

// ---------- game ----------
function renderIncident(inc) {
  compEl.textContent = inc.comp;
  minEl.textContent = inc.minute;
  scoreEl.textContent = inc.score;
  titleEl.textContent = inc.title;
  descEl.textContent = inc.desc;

  choicesEl.innerHTML = '';
  for (const opt of inc.options) {
    const b = document.createElement('button');
    b.textContent = opt;
    b.addEventListener('click', () => pick(opt));
    choicesEl.appendChild(b);
  }
}

function startGame(inc, m) {
  current = inc; mode = m; picked = null;
  renderIncident(inc);
  modal.classList.add('hidden');
  puzzleLabel.textContent = m === 'daily' ? `DAILY #${dayNum()}` : 'RANDOM INCIDENT';
  renderStats();
  sceneObj = SCENES[inc.visual] || SCENES.handball;
  const vw = document.getElementById('videoWrap');
  const vf = document.getElementById('videoFrame');
  if (inc.yt) {
    const start = inc.ytStart != null ? `&start=${inc.ytStart}` : '';
    const end = inc.ytEnd != null ? `&end=${inc.ytEnd}` : '';
    vf.src = `https://www.youtube-nocookie.com/embed/${inc.yt}?rel=0&modestbranding=1${start}${end}`;
    vw.classList.remove('hidden');
    canvas.style.display = 'none';
    if (raf) { cancelAnimationFrame(raf); raf = null; }
  } else {
    vf.src = '';
    vw.classList.add('hidden');
    canvas.style.display = 'block';
    resizeCanvas();
    startAnim();
  }
}

function pick(opt) {
  if (picked) return;
  picked = opt;

  const matched = opt === current.actual;
  const agreePct = current.crowd[opt] || 0;

  // streak logic (once per day)
  const today = dayNum();
  const lastDay = localStorage.getItem('vc_last_day');
  if (lastDay !== String(today)) {
    localStorage.setItem('vc_last_day', today);
    if (matched) {
      const s = +(localStorage.getItem('vc_streak') || 0) + 1;
      localStorage.setItem('vc_streak', s);
    } else {
      localStorage.setItem('vc_streak', 0);
    }
  }
  if (agreePct > +(localStorage.getItem('vc_best') || 0)) {
    localStorage.setItem('vc_best', agreePct);
  }
  renderStats();

  // highlight buttons
  [...choicesEl.children].forEach(btn => {
    if (btn.textContent === current.actual) btn.classList.add('correct');
    else if (btn.textContent === opt) btn.classList.add('wrong');
    else btn.classList.add('dim');
    btn.disabled = true;
  });

  // modal
  verdict.textContent = matched ? '✅ YOU AGREED WITH THE REF' : '❌ THE REF SAW IT DIFFERENTLY';
  verdict.style.color = matched ? '#22c55e' : '#f87171';
  yourCall.textContent = opt;
  yourCall.style.color = '#fbbf24';
  refCall.textContent = current.actual;
  refCall.style.color = '#22c55e';
  refNote.textContent = current.note;

  // crowd bars
  crowdBars.innerHTML = '';
  const entries = Object.entries(current.crowd).sort((a, b) => b[1] - a[1]);
  for (const [label, pct] of entries) {
    const row = document.createElement('div');
    row.className = 'bar-row';
    const lbl = document.createElement('div');
    lbl.className = 'bar-lbl'; lbl.textContent = label;
    const track = document.createElement('div');
    track.className = 'bar-track';
    const fill = document.createElement('div');
    fill.className = 'bar-fill' + (label === opt ? ' mine' : '');
    fill.style.width = '0%';
    track.appendChild(fill);
    const p = document.createElement('div');
    p.className = 'bar-pct'; p.textContent = pct + '%';
    row.append(lbl, track, p);
    crowdBars.appendChild(row);
    // animate
    setTimeout(() => { fill.style.width = pct + '%'; }, 50);
  }

  agreeLine.textContent = `You agreed with ${agreePct}% of fans`;
  agreeLine.style.color = agreePct >= 50 ? '#22c55e' : '#fbbf24';

  modal.classList.remove('hidden');
}

function shareText() {
  const label = mode === 'daily' ? `Daily #${dayNum()}` : 'Random';
  const matched = picked === current.actual;
  const agreePct = current.crowd[picked] || 0;
  return `⚽ VAR CHECK ${label}\n${current.title}\nYour call: ${picked}\nRef: ${current.actual} ${matched ? '✅' : '❌'}\nCrowd: ${agreePct}% agreed with you\n${location.href}`;
}

async function doShare() {
  const text = shareText();
  try {
    if (navigator.share) await navigator.share({ title: 'VAR Check', text });
    else { await navigator.clipboard.writeText(text); alert('Copied — paste it anywhere!'); }
  } catch (e) {}
}

function randomIncident() {
  let idx;
  do { idx = (Math.random() * INCIDENTS.length) | 0; }
  while (INCIDENTS[idx] === current && INCIDENTS.length > 1);
  return INCIDENTS[idx];
}

randomBtn.addEventListener('click', () => startGame(randomIncident(), 'random'));
shareBtn.addEventListener('click', doShare);
modalShare.addEventListener('click', doShare);
modalNext.addEventListener('click', () => startGame(randomIncident(), 'random'));

// ---------- boot ----------
renderStats();
startGame(INCIDENTS[dailyIndex()], 'daily');
