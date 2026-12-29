const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const p1El = document.getElementById('p1');
const p2El = document.getElementById('p2');
const msgEl = document.getElementById('msg');

let W, H, scale;
function resize() {
  const maxW = Math.min(window.innerWidth, 900);
  const maxH = window.innerHeight;
  // field aspect ~ 3:2 landscape
  W = maxW;
  H = Math.min(maxH, W * 0.66);
  canvas.width = W * devicePixelRatio;
  canvas.height = H * devicePixelRatio;
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  scale = W / 900;
}
window.addEventListener('resize', resize);
resize();

// ---- state ----
const GOAL_H = 160;
const state = {
  p1: { x: 0, y: 0, vx: 0, vy: 0, r: 16, score: 0 },
  p2: { x: 0, y: 0, vx: 0, vy: 0, r: 16, score: 0 },
  ball: { x: 0, y: 0, vx: 0, vy: 0, r: 9 },
  keys: {},
  msgTimer: 0,
  playing: true,
};

function resetPositions(dir = 0) {
  state.p1.x = W * 0.25; state.p1.y = H / 2;
  state.p2.x = W * 0.75; state.p2.y = H / 2;
  state.ball.x = W / 2; state.ball.y = H / 2;
  state.p1.vx = state.p1.vy = state.p2.vx = state.p2.vy = 0;
  state.ball.vx = state.ball.vy = 0;
}
resetPositions();

// ---- input ----
window.addEventListener('keydown', e => {
  state.keys[e.key.toLowerCase()] = true;
  if (e.key === ' ') e.preventDefault();
});
window.addEventListener('keyup', e => { state.keys[e.key.toLowerCase()] = false; });

// joystick
const joy = document.getElementById('joystick');
const stick = document.getElementById('stick');
let joyActive = false, joyVec = { x: 0, y: 0 }, joyId = null;
joy.addEventListener('touchstart', e => {
  const t = e.changedTouches[0]; joyId = t.identifier; joyActive = true; moveJoy(t); e.preventDefault();
}, { passive: false });
joy.addEventListener('touchmove', e => {
  for (const t of e.changedTouches) if (t.identifier === joyId) moveJoy(t);
  e.preventDefault();
}, { passive: false });
joy.addEventListener('touchend', e => {
  for (const t of e.changedTouches) if (t.identifier === joyId) { joyActive = false; joyVec = {x:0,y:0}; resetStick(); joyId = null; }
});
function moveJoy(t) {
  const rect = joy.getBoundingClientRect();
  const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
  let dx = t.clientX - cx, dy = t.clientY - cy;
  const max = rect.width / 2 - 10;
  const len = Math.hypot(dx, dy);
  if (len > max) { dx = dx / len * max; dy = dy / len * max; }
  stick.style.transform = `translate(${dx}px,${dy}px)`;
  joyVec = { x: dx / max, y: dy / max };
}
function resetStick() { stick.style.transform = 'translate(0,0)'; }

// shoot button
const shootBtn = document.getElementById('shoot');
let shootPressed = false;
shootBtn.addEventListener('touchstart', e => { shootPressed = true; e.preventDefault(); }, { passive: false });
shootBtn.addEventListener('touchend', e => { shootPressed = false; e.preventDefault(); }, { passive: false });

// ---- physics ----
function updatePlayer(p, ax, ay) {
  const hasInput = ax !== 0 || ay !== 0;
shootBtn.addEventListener('touchend', e => { shootPressed = false; e.preventDefault(); }, { passive: false });

const FRICTION = 0.985;        // ← new line 87
const PLAYER_ACC = 0.9;        // ← new line 88
const BALL_ACC = 0.7;          // ← new line 89
const MAX_SPEED = 5.5;         // ← new line 90
                               // ← new line 91 (blank)
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }  // ← new line 92

// ---- physics ----            // ← now line 94
function updatePlayer(p, ax, ay) {  // ← now line 95
  if (hasInput) {
    p.vx += ax * PLAYER_ACC;
    p.vy += ay * PLAYER_ACC;
    const sp = Math.hypot(p.vx, p.vy);
    if (sp > MAX_SPEED) { p.vx = p.vx / sp * MAX_SPEED; p.vy = p.vy / sp * MAX_SPEED; }
    p.vx *= FRICTION; p.vy *= FRICTION;
  } else {
    p.vx *= 0.6;
    p.vy *= 0.6;
    if (Math.abs(p.vx) < 0.05) p.vx = 0;
    if (Math.abs(p.vy) < 0.05) p.vy = 0;
  }

  p.x += p.vx; p.y += p.vy;
  p.x = clamp(p.x, p.r, W - p.r);
  p.y = clamp(p.y, p.r, H - p.r);
}

function collideBallWithPlayer(p) {
  const b = state.ball;
  const dx = b.x - p.x, dy = b.y - p.y;
  const d = Math.hypot(dx, dy);
  const minD = p.r + b.r;
  if (d < minD && d > 0) {
    const nx = dx / d, ny = dy / d;
    const overlap = minD - d;
    b.x += nx * overlap; b.y += ny * overlap;
    // transfer player velocity + kick
    const kick = 4.5;
    b.vx = p.vx * 0.8 + nx * kick;
    b.vy = p.vy * 0.8 + ny * kick;
  }
}

function updateBall() {
  const b = state.ball;
  b.vx *= FRICTION; b.vy *= FRICTION;
  b.x += b.vx; b.y += b.vy;
  // top/bottom walls
  if (b.y < b.r) { b.y = b.r; b.vy *= -0.8; }
  if (b.y > H - b.r) { b.y = H - b.r; b.vy *= -0.8; }
  // goals
  const goalTop = H / 2 - GOAL_H / 2;
  const goalBot = H / 2 + GOAL_H / 2;
  if (b.x < b.r) {
    if (b.y > goalTop && b.y < goalBot) { score('p2'); return; }
    b.x = b.r; b.vx *= -0.8;
  }
  if (b.x > W - b.r) {
    if (b.y > goalTop && b.y < goalBot) { score('p1'); return; }
    b.x = W - b.r; b.vx *= -0.8;
  }
}

function score(who) {
  state[who].score++;
  p1El.textContent = state.p1.score;
  p2El.textContent = state.p2.score;
  msgEl.textContent = who === 'p1' ? 'GOAL! You score!' : 'AI scores!';
  state.playing = false;
  resetPositions();
  setTimeout(() => { msgEl.textContent = ''; state.playing = true; }, 1200);
}

function aiMove() {
  const ai = state.p2, b = state.ball, human = state.p1;
  // target: chase ball, but bias toward own goal side
  let tx = b.x + b.vx * 6;
  let ty = b.y + b.vy * 6;
  // if ball is left of AI, move toward it; if right, cover goal
  const goalX = W - 10, goalY = H / 2;
  if (b.x > W * 0.6) { tx = Math.max(b.x, goalX - 60); ty = b.y; }
  const dx = tx - ai.x, dy = ty - ai.y;
  const d = Math.hypot(dx, dy) || 1;
  const ax = (dx / d) * 0.75;
  const ay = (dy / d) * 0.75;
  if (joyActive && Math.hypot(joyVec.x, joyVec.y) > 0.15) { ax += joyVec.x; ay += joyVec.y; }
}

function playerInput() {
  let ax = 0, ay = 0;
  const k = state.keys;
  if (k['w'] || k['arrowup']) ay -= 1;
  if (k['s'] || k['arrowdown']) ay += 1;
  if (k['a'] || k['arrowleft']) ax -= 1;
  if (k['d'] || k['arrowright']) ax += 1;
  if (joyActive) { ax += joyVec.x; ay += joyVec.y; }
  const len = Math.hypot(ax, ay);
  if (len > 1) { ax /= len; ay /= len; }
  updatePlayer(state.p1, ax, ay);
  // shoot: burst ball if near
  if (state.keys[' '] || shootPressed) {
    const b = state.ball;
    const dx = b.x - state.p1.x, dy = b.y - state.p1.y;
    const d = Math.hypot(dx, dy);
    if (d < 55) {
      const nx = dx / (d || 1), ny = dy / (d || 1);
      b.vx = nx * 9 + state.p1.vx; b.vy = ny * 9 + state.p1.vy;
    }
  }
}

// ---- render ----
function draw() {
  ctx.clearRect(0, 0, W, H);
  // field
  ctx.fillStyle = '#2d6a4f';
  ctx.fillRect(0, 0, W, H);
  // stripes
  ctx.fillStyle = 'rgba(255,255,255,0.04)';
  for (let i = 0; i < 6; i += 2) ctx.fillRect((i / 6) * W, 0, W / 6, H);
  // midline + circle
  ctx.strokeStyle = 'rgba(255,255,255,0.4)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(W / 2, 0); ctx.lineTo(W / 2, H); ctx.stroke();
  ctx.beginPath(); ctx.arc(W / 2, H / 2, 60, 0, Math.PI * 2); ctx.stroke();
  // goals
  const gt = H / 2 - GOAL_H / 2;
  ctx.fillStyle = '#e9ecef';
  ctx.fillRect(0, gt, 8, GOAL_H);
  ctx.fillRect(W - 8, gt, 8, GOAL_H);
  // players
  const drawPlayer = (p, color) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.4)';
    ctx.lineWidth = 2;
    ctx.stroke();
  };
  drawPlayer(state.p1, '#4dabf7');
  drawPlayer(state.p2, '#ff6b6b');
  // ball
  const b = state.ball;
  ctx.beginPath();
  ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
  ctx.fillStyle = '#fff';
  ctx.fill();
  ctx.strokeStyle = '#222';
  ctx.lineWidth = 2;
  ctx.stroke();
}

function loop() {
  if (state.playing) {
    playerInput();
    aiMove();
    collideBallWithPlayer(state.p1);
    collideBallWithPlayer(state.p2);
    updateBall();
  }
  draw();
  requestAnimationFrame(loop);
}
loop();

// ---- share ----
document.getElementById('share').addEventListener('click', async () => {
  const text = `I scored ${state.p1.score} in Pocket Soccer ⚽ Can you beat me? ${location.href}`;
  try {
    if (navigator.share) await navigator.share({ title: 'Pocket Soccer', text });
    else { await navigator.clipboard.writeText(text); alert('Score copied — paste it anywhere!'); }
  } catch (e) {}
});
