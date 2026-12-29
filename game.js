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

const TOTAL = 10;
let goal, ballStart, keeper, aim, power;
let shots, scored, streak, bestStreak;
let phase; // menu | aim | fly | wait | end
let ball, particles, shake, msg, msgT, flyT, targetX, targetY, keeperTargetX, saved;

function layout() {
  const gw = W * 0.74;
  goal = { x: (W - gw) / 2, y: H * 0.10, w: gw, h: H * 0.26 };
  ballStart = { x: W / 2, y: H * 0.82 };
  keeper = { w: Math.max(64, W * 0.16), h: Math.max(110, H * 0.18), x: W / 2, y: goal.y + goal.h - 6 };
  aim = { x: W / 2, y: goal.y + goal.h / 2 };
}
layout();
window.addEventListener('resize', () => { layout(); resetBall(); });

function initVars() {
  shots = 0; scored = 0; streak = 0; bestStreak = 0;
  particles = []; shake = 0; msg = ''; msgT = 0;
  phase = 'menu';
  ball = { x: 0, y: 0, r: 11 };
  flyT = 0; saved = false;
}
initVars();

function resetBall() {
  ball.x = ballStart.x; ball.y = ballStart.y;
  aim.x = goal.x + goal.w / 2; aim.y = goal.y + goal.h / 2;
  keeper.x = W / 2;
  flyT = 0; saved = false;
  phase = 'aim';
}

function startGame() {
  initVars();
  scoreEl.textContent = '0';
  streakEl.textContent = '';
  introEl.style.display = 'none';
  resultEl.style.display = 'none';
  resetBall();
}
startBtn.addEventListener('click', startGame);
againBtn.addEventListener('click', startGame);

function pointerPos(e) {
  const r = canvas.getBoundingClientRect();
  const p = e.touches ? e.touches[0] : e;
  return { x: (p.clientX - r.left) * (W / r.width), y: (p.clientY - r.top) * (H / r.height) };
}

function onTap(e) {
  if (phase !== 'aim') return;
  e.preventDefault();
  const p = pointerPos(e);
  // clamp to goal area
  targetX = Math.max(goal.x + 8, Math.min(goal.x + goal.w - 8, p.x));
  targetY = Math.max(goal.y + 8, Math.min(goal.y + goal.h - 8, p.y));
  aim.x = targetX; aim.y = targetY;
  // keeper picks a dive spot: 30% chance to match your x (save), else random
  if (Math.random() < 0.30) {
    keeperTargetX = targetX + (Math.random() - 0.5) * 20;
  } else {
    keeperTargetX = goal.x + goal.w * (0.15 + Math.random() * 0.7);
  }
  keeperTargetX = Math.max(goal.x + keeper.w / 2, Math.min(goal.x + goal.w - keeper.w / 2, keeperTargetX));
  phase = 'fly';
  flyT = 0;
  shots++;
  streakEl.textContent = '';
}

canvas.addEventListener('touchstart', onTap, { passive: false });
canvas.addEventListener('mousedown', onTap);

function burst(x, y, n, colors) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = 2 + Math.random() * 6;
    particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
      life: 1, color: colors[(Math.random() * colors.length) | 0], r: 2 + Math.random() * 3 });
  }
}

function resolveShot(isGoal) {
  if (isGoal) {
    scored++; streak++; bestStreak = Math.max(bestStreak, streak);
    scoreEl.textContent = scored;
    msg = streak >= 3 ? `GOAL! 🔥 ${streak} STREAK` : 'GOAL!';
    msgT = 900; shake = 10;
    burst(targetX, targetY, 26, ['#2ecc71', '#ffe066', '#fff']);
  } else {
    streak = 0;
    msg = 'SAVED!'; msgT = 800;
    burst(targetX, targetY, 14, ['#ff6b6b', '#fff']);
  }
  phase = 'wait';
  if (shots >= TOTAL) {
    setTimeout(showResult, 800);
  } else {
    setTimeout(() => { resetBall(); }, 800);
  }
}

function showResult() {
  phase = 'end';
  resultScoreEl.textContent = `${scored} / ${TOTAL}`;
  let rank = 'KEEP PRACTISING';
  if (scored === 10) rank = '🏆 PERFECT — PENALTY KING';
  else if (scored >= 8) rank = '🔥 CLINICAL FINISHER';
  else if (scored >= 6) rank = '⚽ SOLID STRIKER';
  else if (scored >= 4) rank = '👍 GETTING THERE';
  resultRankEl.textContent = rank + (bestStreak >= 3 ? ` · best streak ${bestStreak}` : '');
  resultEl.style.display = 'flex';
}

function update(dt) {
  if (msgT > 0) msgT -= dt;
  if (shake > 0.5) shake *= 0.85;

  if (phase === 'fly') {
    flyT += dt / 420; // 0→1 over 420ms
    const t = Math.min(flyT, 1);
    ball.x = ballStart.x + (targetX - ballStart.x) * t;
    ball.y = ballStart.y + (targetY - ballStart.y) * t;
    keeper.x += (keeperTargetX - keeper.x) * Math.min(dt / 120, 1);

    if (t >= 1) {
      // check if keeper is covering the ball at the goal line
      const cover = Math.abs(keeper.x - targetX) < keeper.w * 0.42;
      saved = cover;
      resolveShot(!cover);
    }
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx; p.y += p.vy;
    p.vx *= 0.94; p.vy *= 0.94; p.vy += 0.15;
    p.life -= 0.025;
    if (p.life <= 0) particles.splice(i, 1);
  }
}

function draw() {
  ctx.save();
  if (shake > 0.5) ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);

  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0b1d12'); g.addColorStop(1, '#123a22');
  ctx.fillStyle = g; ctx.fillRect(-20, -20, W + 40, H + 40);

  const grassTop = H * 0.36;
  ctx.fillStyle = '#2d6a4f'; ctx.fillRect(-20, grassTop, W + 40, H - grassTop + 20);
  ctx.fillStyle = 'rgba(255,255,255,0.03)';
  for (let i = 0; i < 8; i += 2) ctx.fillRect((i / 8) * W, grassTop, W / 8, H - grassTop);

  // goal
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 6;
  ctx.strokeRect(goal.x, goal.y, goal.w, goal.h);
  ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1;
  for (let x = goal.x + 14; x < goal.x + goal.w; x += 14) {
    ctx.beginPath(); ctx.moveTo(x, goal.y); ctx.lineTo(x, goal.y + goal.h); ctx.stroke();
  }
  for (let y = goal.y + 14; y < goal.y + goal.h; y += 14) {
    ctx.beginPath(); ctx.moveTo(goal.x, y); ctx.lineTo(goal.x + goal.w, y); ctx.stroke();
  }

    // keeper
  ctx.save();
  ctx.translate(keeper.x, keeper.y);
  const kw = keeper.w, kh = keeper.h;
  // legs
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(-kw * 0.28, kh * 0.28, kw * 0.20, kh * 0.30);
  ctx.fillRect(kw * 0.08, kh * 0.28, kw * 0.20, kh * 0.30);
  // boots
  ctx.fillStyle = '#111';
  ctx.fillRect(-kw * 0.32, kh * 0.55, kw * 0.28, kh * 0.10);
  ctx.fillRect(kw * 0.04, kh * 0.55, kw * 0.28, kh * 0.10);
  // torso (jersey)
  ctx.fillStyle = '#ffd43b';
  ctx.beginPath();
  ctx.roundRect(-kw * 0.42, -kh * 0.28, kw * 0.84, kh * 0.60, 10);
  ctx.fill();
  // jersey stripe
  ctx.fillStyle = '#e67700';
  ctx.fillRect(-kw * 0.42, -kh * 0.06, kw * 0.84, kh * 0.10);
  // arms
  ctx.strokeStyle = '#ffd43b';
  ctx.lineWidth = Math.max(8, kw * 0.16);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-kw * 0.40, -kh * 0.20);
  ctx.lineTo(-kw * 0.72, -kh * 0.34);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(kw * 0.40, -kh * 0.20);
  ctx.lineTo(kw * 0.72, -kh * 0.34);
  ctx.stroke();
  // gloves
  ctx.fillStyle = '#4dabf7';
  ctx.beginPath(); ctx.arc(-kw * 0.78, -kh * 0.36, Math.max(9, kw * 0.13), 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(kw * 0.78, -kh * 0.36, Math.max(9, kw * 0.13), 0, Math.PI * 2); ctx.fill();
  // head
  ctx.fillStyle = '#f1c27d';
  ctx.beginPath();
  ctx.arc(0, -kh * 0.44, Math.max(13, kw * 0.22), 0, Math.PI * 2);
  ctx.fill();
  // hair
  ctx.fillStyle = '#3b2417';
  ctx.beginPath();
  ctx.arc(0, -kh * 0.50, Math.max(13, kw * 0.22), Math.PI, Math.PI * 2);
  ctx.fill();
  // eyes
  ctx.fillStyle = '#111';
  ctx.beginPath(); ctx.arc(-kw * 0.07, -kh * 0.45, 2.2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(kw * 0.07, -kh * 0.45, 2.2, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // penalty spot
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.beginPath(); ctx.ellipse(ballStart.x, ballStart.y, 14, 5, 0, 0, Math.PI * 2); ctx.fill();

  // aim reticle
  if (phase === 'aim') {
    ctx.strokeStyle = '#ffe066'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(aim.x, aim.y, 16, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(aim.x - 22, aim.y); ctx.lineTo(aim.x + 22, aim.y); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(aim.x, aim.y - 22); ctx.lineTo(aim.x, aim.y + 22); ctx.stroke();
    ctx.font = '700 14px system-ui,sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.textAlign = 'center';
    ctx.fillText('TAP THE GOAL TO SHOOT', W / 2, H * 0.62);
  }

  // ball
  ctx.beginPath(); ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
  ctx.fillStyle = '#fff'; ctx.fill();
  ctx.strokeStyle = '#111'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  ctx.beginPath(); ctx.ellipse(ball.x, ball.y + ball.r + 4, ball.r, 4, 0, 0, Math.PI * 2); ctx.fill();

  // particles
  for (const p of particles) {
    ctx.globalAlpha = Math.max(p.life, 0);
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;

  // message
  if (msgT > 0 && msg) {
    ctx.save();
    ctx.globalAlpha = Math.min(msgT / 300, 1);
    ctx.font = '900 ' + Math.round(W * 0.11) + 'px system-ui, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(0,0,0,0.6)';
    ctx.strokeText(msg, W / 2, H * 0.46);
    ctx.fillStyle = '#fff';
    ctx.fillText(msg, W / 2, H * 0.46);
    ctx.restore();
  }
  ctx.restore();
}

let last = performance.now();
function loop(now) {
  const dt = Math.min(now - last, 50); last = now;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

async function shareScore() {
  const text = `⚽ I scored ${scored}/${TOTAL} in Penalty King! Can you beat me? ${location.href}`;
  try {
    if (navigator.share) await navigator.share({ title: 'Penalty King', text });
    else { await navigator.clipboard.writeText(text); alert('Score copied — send it to a friend!'); }
  } catch (e) {}
}
shareBtn.addEventListener('click', shareScore);
shareTop.addEventListener('click', shareScore);
