const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const streakEl = document.getElementById('streak');
const introEl = document.getElementById('intro');
const resultEl = document.getElementById('result');
const resultScoreEl = document.getElementById('resultScore');
const resultRankEl = document.getElementById('resultRank');
const startBtn = document.getElementById('startBtn');
const againBtn = document.getElementById('againBtn');
const shareBtn = document.getElementById('shareBtn');
const shareTop = document.getElementById('shareTop');

let W, H;
function resize() {
  W = Math.min(window.innerWidth, 720);
  H = window.innerHeight;
  canvas.width = W * devicePixelRatio;
  canvas.height = H * devicePixelRatio;
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}
window.addEventListener('resize', resize);
resize();

// ---- layout (recomputed from W,H) ----
let goal = { x: 0, y: 0, w: 0, h: 0 };
let ballStart = { x: 0, y: 0 };
let keeper = { x: 0, y: 0, w: 70, h: 120, diving: 0, diveDir: 0, diveT: 0 };
let aim = { x: 0, y: 0 };
let power = 0;
let charging = false;
let chargeStart = 0;

function layout() {
  const gw = W * 0.72;
  goal = { x: (W - gw) / 2, y: H * 0.10, w: gw, h: H * 0.26 };
  ballStart = { x: W / 2, y: H * 0.80 };
  keeper.x = W / 2;
  keeper.y = goal.y + goal.h - 4;
  keeper.w = Math.max(56, W * 0.14);
  keeper.h = Math.max(90, H * 0.16);
  aim.x = W / 2;
  aim.y = goal.y + goal.h / 2;
}
layout();
window.addEventListener('resize', layout);

// ---- game state ----
const TOTAL = 10;
let shots = 0;
let scored = 0;
let streak = 0;
let bestStreak = 0;
let phase = 'menu'; // menu | aiming | charging | flying | result
let ball = { x: 0, y: 0, vx: 0, vy: 0, r: 11, t: 0 };
let particles = [];
let shake = 0;
let msg = '';
let msgT = 0;

function resetBall() {
  ball.x = ballStart.x;
  ball.y = ballStart.y;
  ball.vx = 0; ball.vy = 0; ball.t = 0;
  aim.x = goal.x + goal.w / 2;
  aim.y = goal.y + goal.h / 2;
  keeper.diving = 0; keeper.diveT = 0; keeper.x = W / 2;
  power = 0; charging = false;
}

function startGame() {
  shots = 0; scored = 0; streak = 0; bestStreak = 0;
  particles = [];
  scoreEl.textContent = '0';
  streakEl.textContent = '';
  introEl.style.display = 'none';
  resultEl.style.display = 'none';
  resetBall();
  phase = 'aiming';
}

startBtn.addEventListener('click', startGame);
againBtn.addEventListener('click', startGame);

// ---- input ----
function pointerPos(e) {
  const r = canvas.getBoundingClientRect();
  const p = e.touches ? e.touches[0] : e;
  return { x: (p.clientX - r.left) * (W / r.width), y: (p.clientY - r.top) * (H / r.height) };
}

function onDown(e) {
  if (phase !== 'aiming') return;
  e.preventDefault();
  const p = pointerPos(e);
  aim.x = Math.max(goal.x, Math.min(goal.x + goal.w, p.x));
  aim.y = Math.max(goal.y + 6, Math.min(goal.y + goal.h - 6, p.y));
  charging = true;
  chargeStart = performance.now();
  phase = 'charging';
}

function onMove(e) {
  if (phase !== 'charging') return;
  const p = pointerPos(e);
  aim.x = Math.max(goal.x, Math.min(goal.x + goal.w, p.x));
  aim.y = Math.max(goal.y + 6, Math.min(goal.y + goal.h - 6, p.y));
}

function onUp(e) {
  if (phase !== 'charging') return;
  e.preventDefault();
  charging = false;
  const held = Math.min(performance.now() - chargeStart, 900);
  const p = Math.max(0.35, held / 900); // power 0.35–1
  launch(p);
}

canvas.addEventListener('touchstart', onDown, { passive: false });
canvas.addEventListener('touchmove', onMove, { passive: false });
canvas.addEventListener('touchend', onUp, { passive: false });
canvas.addEventListener('mousedown', onDown);
window.addEventListener('mousemove', onMove);
window.addEventListener('mouseup', onUp);

function launch(p) {
  phase = 'flying';
  ball.t = 0;
  // aim target
  const tx = aim.x, ty = aim.y;
  // horizontal velocity for a fixed flight duration ~0.55s
  const T = 0.55 + p * 0.12;
  ball.vx = (tx - ballStart.x) / T;
  ball.vy = (ty - ballStart.y) / T;

  // keeper picks a dive: read aim partially (difficulty)
  const goalCenter = goal.x + goal.w / 2;
  const aimSide = tx < goalCenter ? -1 : 1;
  const guessRight = Math.random() < (0.45 + p * 0.15); // harder shot = keeper reads better
  keeper.diveDir = guessRight ? aimSide : -aimSide;
  keeper.diving = 1;
  keeper.diveT = 0;

  streakEl.textContent = '';
}

function resolveShot(goalScored) {
  shots++;
  if (goalScored) {
    scored++;
    streak++;
    bestStreak = Math.max(bestStreak, streak);
    scoreEl.textContent = scored;
    msg = streak >= 3 ? `GOAL! 🔥 ${streak} STREAK` : 'GOAL!';
    msgT = 900;
    shake = 10;
    burst(aim.x, aim.y, 26, ['#2ecc71', '#ffe066', '#fff']);
  } else {
    streak = 0;
    msg = 'SAVED!';
    msgT = 800;
    burst(ball.x, ball.y, 12, ['#ff6b6b', '#fff']);
  }

  if (shots >= TOTAL) {
    setTimeout(showResult, 700);
  } else {
    setTimeout(() => {
      resetBall();
      phase = 'aiming';
    }, 750);
  }
}

function showResult() {
  phase = 'result';
  resultScoreEl.textContent = `${scored} / ${TOTAL}`;
  let rank = 'KEEP PRACTISING';
  if (scored === 10) rank = '🏆 PERFECT — PENALTY KING';
  else if (scored >= 8) rank = '🔥 CLINICAL FINISHER';
  else if (scored >= 6) rank = '⚽ SOLID STRIKER';
  else if (scored >= 4) rank = '👍 GETTING THERE';
  resultRankEl.textContent = rank + (bestStreak >= 3 ? ` · best streak ${bestStreak}` : '');
  resultEl.style.display = 'flex';
}

// ---- particles ----
function burst(x, y, n, colors) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = 2 + Math.random() * 6;
    particles.push({
      x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
      life: 1, color: colors[(Math.random() * colors.length) | 0], r: 2 + Math.random() * 3
    });
  }
}

function updateParticles() {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx; p.y += p.vy;
    p.vx *= 0.94; p.vy *= 0.94;
    p.vy += 0.15;
    p.life -= 0.025;
    if (p.life <= 0) particles.splice(i, 1);
  }
}

// ---- update ----
function update(dt) {
  if (msgT > 0) msgT -= dt;
  if (shake > 0) shake *= 0.85;

  // charging power meter
  if (phase === 'charging') {
    power = Math.min((performance.now() - chargeStart) / 900, 1);
  }

  // keeper dive animation
  if (keeper.diving) {
    keeper.diveT += dt;
  }

  // ball flight
  if (phase === 'flying') {
    ball.t += dt;
    ball.x += ball.vx * (dt / 16.7);
    ball.y += ball.vy * (dt / 16.7);

    // keeper collision (simple)
    const kx = keeper.x + keeper.diveDir * Math.min(keeper.diveT / 300, 1) * (goal.w * 0.38);
    const ky = keeper.y;
    if (keeper.diving && keeper.diveT < 420) {
      if (Math.abs(ball.x - kx) < keeper.w / 2 + ball.r &&
          Math.abs(ball.y - ky) < keeper.h / 2 + ball.r) {
        // saved
        keeper.diving = 0;
        phase = 'resolved';
        resolveShot(false);
        return;
      }
    }

    // crossed goal line?
    if (ball.y <= goal.y + ball.h * 0.5) {
      const inX = ball.x > goal.x + 6 && ball.x < goal.x + goal.w - 6;
      keeper.diving = 0;
      phase = 'resolved';
      resolveShot(inX);
    }
  }

  updateParticles();
}

// ---- draw ----
function draw() {
  ctx.save();
  if (shake > 0.5) ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);

  // sky/background
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0b1d12');
  g.addColorStop(1, '#123a22');
  ctx.fillStyle = g;
  ctx.fillRect(-20, -20, W + 40, H + 40);

  // grass
  const grassTop = H * 0.36;
  ctx.fillStyle = '#2d6a4f';
  ctx.fillRect(-20, grassTop, W + 40, H - grassTop + 20);
  ctx.fillStyle = 'rgba(255,255,255,0.03)';
  for (let i = 0; i < 8; i += 2) ctx.fillRect((i / 8) * W, grassTop, W / 8, H - grassTop);

  // goal frame
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 6;
  ctx.strokeRect(goal.x, goal.y, goal.w, goal.h);
  // net lines
  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 1;
  for (let x = goal.x + 14; x < goal.x + goal.w; x += 14) {
    ctx.beginPath(); ctx.moveTo(x, goal.y); ctx.lineTo(x, goal.y + goal.h); ctx.stroke();
  }
  for (let y = goal.y + 14; y < goal.y + goal.h; y += 14) {
    ctx.beginPath(); ctx.moveTo(goal.x, y); ctx.lineTo(goal.x + goal.w, y); ctx.stroke();
  }

  // keeper
  const kx = keeper.x + (keeper.diving ? keeper.diveDir * Math.min(keeper.diveT / 300, 1) * (goal.w * 0.38) : 0);
  const ky = keeper.y;
  ctx.save();
  ctx.translate(kx, ky);
  ctx.rotate(keeper.diving ? keeper.diveDir * Math.min(keeper.diveT / 300, 1) * 0.7 : 0);
  // body
  ctx.fillStyle = '#ffd43b';
  ctx.beginPath();
  ctx.roundRect(-keeper.w / 2, -keeper.h / 2, keeper.w, keeper.h, 14);
  ctx.fill();
  // gloves
  ctx.fillStyle = '#4dabf7';
  ctx.beginPath(); ctx.arc(-keeper.w / 2 - 4, -keeper.h / 2 + 18, 12, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(keeper.w / 2 + 4, -keeper.h / 2 + 18, 12, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // penalty spot
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.beginPath(); ctx.ellipse(ballStart.x, ballStart.y, 14, 5, 0, 0, Math.PI * 2); ctx.fill();

  // aim reticle + power while aiming/charging
  if (phase === 'aiming' || phase === 'charging') {
    ctx.strokeStyle = '#ffe066';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(aim.x, aim.y, 16, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(aim.x - 22, aim.y); ctx.lineTo(aim.x + 22, aim.y); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(aim.x, aim.y - 22); ctx.lineTo(aim.x, aim.y + 22); ctx.stroke();

    if (phase === 'charging') {
      // power bar near ball
      const bw = 90, bh = 10;
      const bx = ballStart.x - bw / 2, by = ballStart.y + 34;
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.fillRect(bx, by, bw, bh);
      ctx.fillStyle = power > 0.8 ? '#ff6b6b' : power > 0.5 ? '#ffd43b' : '#2ecc71';
      ctx.fillRect(bx, by, bw * power, bh);
      // dotted trajectory
      ctx.strokeStyle = 'rgba(255,255,255,0.35)';
      ctx.setLineDash([6, 8]);
      ctx.beginPath(); ctx.moveTo(ballStart.x, ballStart.y); ctx.lineTo(aim.x, aim.y); ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  // ball
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
  ctx.fillStyle = '#fff';
  ctx.fill();
  ctx.strokeStyle = '#111';
  ctx.lineWidth = 2;
  ctx.stroke();
  // ball shadow
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  ctx.beginPath(); ctx.ellipse(ball.x, ball.y + ball.r + 4, ball.r, 4, 0, 0, Math.PI * 2); ctx.fill();

  // particles
  for (const p of particles) {
    ctx.globalAlpha = Math.max(p.life, 0);
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;

  // message popup
  if (msgT > 0 && msg) {
    ctx.save();
    ctx.globalAlpha = Math.min(msgT / 300, 1);
    ctx.font = '900 ' + Math.round(W * 0.11) + 'px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = 'rgba(0,0,0,0.6)';
    ctx.lineWidth = 8;
    ctx.strokeText(msg, W / 2, H * 0.46);
    ctx.fillText(msg, W / 2, H * 0.46);
    ctx.restore();
  }

  ctx.restore();
}

// ---- loop ----
let last = performance.now();
function loop(now) {
  const dt = Math.min(now - last, 50);
  last = now;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

// ---- share ----
async function shareScore() {
  const text = `⚽ I scored ${scored}/${TOTAL} in Penalty King! Can you beat me? ${location.href}`;
  try {
    if (navigator.share) await navigator.share({ title: 'Penalty King', text });
    else { await navigator.clipboard.writeText(text); alert('Score copied — send it to a friend!'); }
  } catch (e) {}
}
shareBtn.addEventListener('click', shareScore);
shareTop.addEventListener('click', shareScore);
