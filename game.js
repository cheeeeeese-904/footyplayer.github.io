// ---------- data ----------
let ALL = [];
let BY_NORM = new Map();
const $ = id => document.getElementById(id);

const clubsEl = $('clubs'), timerFill = $('timerFill'), guessesEl = $('guesses');
const guessInput = $('guessInput'), suggestionsEl = $('suggestions');
const puzzleLabel = $('puzzleLabel'), streakEl = $('streakEl'), bestEl = $('bestEl');
const randomBtn = $('randomBtn'), shareBtn = $('shareBtn');
const modal = $('modal'), modalEmoji = $('modalEmoji'), modalTitle = $('modalTitle');
const modalPlayer = $('modalPlayer'), modalClubs = $('modalClubs'), modalScore = $('modalScore');
const modalShare = $('modalShare'), modalNext = $('modalNext');

const MAX_CLUES = 6;
const REVEAL_MS = 2400;
const MAX_WRONG = 5;

let current = null, mode = 'daily';
let cluesShown = 0, wrong = 0, phase = 'idle';
let revealTimer = null, suggestions = [];
let lastPts = 0, lastWon = false;

// ---------- utils ----------
function norm(s) {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}
const EPOCH = new Date(2024, 0, 1);
function dayNum() { return Math.floor((Date.now() - EPOCH.getTime()) / 86400000); }

function curatedPool() { return ALL.filter(p => p.cur === 1); }

function dailyPlayer() {
  const pool = curatedPool();
  const d = new Date();
  const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
  let h = 0;
  for (const c of key) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return pool[h % pool.length];
}
function randomPlayer() {
  const pool = curatedPool();
  let p;
  do { p = pool[(Math.random() * pool.length) | 0]; } while (current && p.n === current.n);
  return p;
}

function badgeInfo(club) {
  const stop = new Set(['de','da','del','the','of','al','fc','cf','sc','ac','as','afc']);
  const words = club.split(/[\s-]+/).filter(w => w && !stop.has(w.toLowerCase()));
  let initials = words.length === 1 ? words[0].slice(0,3).toUpperCase()
    : words.slice(0,3).map(w => w[0]).join('').toUpperCase();
  let h = 0; for (const c of club) h = (h*33 + c.charCodeAt(0)) >>> 0;
  return { initials, hue: h % 360 };
}

function renderStats() {
  streakEl.textContent = '🔥 ' + (localStorage.getItem('cp_streak') || 0);
  bestEl.textContent = '🏆 ' + (localStorage.getItem('cp_best') || 0);
}

function addClubRow(club) {
  const { initials, hue } = badgeInfo(club);
  const row = document.createElement('div');
  row.className = 'club-row';
  const b = document.createElement('div');
  b.className = 'club-badge';
  b.style.background = `linear-gradient(135deg,hsl(${hue},70%,48%),hsl(${(hue+40)%360},70%,36%))`;
  b.textContent = initials;
  const n = document.createElement('div');
  n.className = 'club-name'; n.textContent = club;
  row.append(b, n);
  clubsEl.appendChild(row);
  clubsEl.scrollTop = clubsEl.scrollHeight;
}

function showNextClue() {
  const max = Math.min(MAX_CLUES, current.c.length);
  if (cluesShown >= max) return false;
  addClubRow(current.c[cluesShown]);
  cluesShown++;
  return true;
}

function stopTimer() {
  clearTimeout(revealTimer); revealTimer = null;
  timerFill.style.transition = 'none'; timerFill.style.width = '0%';
}

function scheduleReveal() {
  clearTimeout(revealTimer);
  const max = Math.min(MAX_CLUES, current.c.length);
  if (phase !== 'playing' || cluesShown >= max) { stopTimer(); return; }
  timerFill.style.transition = 'none'; timerFill.style.width = '0%';
  void timerFill.offsetWidth;
  timerFill.style.transition = `width ${REVEAL_MS}ms linear`;
  timerFill.style.width = '100%';
  revealTimer = setTimeout(() => { showNextClue(); scheduleReveal(); }, REVEAL_MS);
}

function hideSuggestions() {
  suggestionsEl.classList.add('hidden');
  suggestionsEl.innerHTML = '';
  suggestions = [];
}

function renderSuggestions(list) {
  suggestions = list;
  suggestionsEl.innerHTML = '';
  if (!list.length) { suggestionsEl.classList.add('hidden'); return; }
  for (const p of list) {
    const d = document.createElement('div');
    d.className = 'sug'; d.textContent = p.n;
    d.addEventListener('pointerdown', e => { e.preventDefault(); handleGuess(p.n); });
    suggestionsEl.appendChild(d);
  }
  suggestionsEl.classList.remove('hidden');
}

// ---------- feedback ----------
function cmpNat(a, b) { return a && b && norm(a) === norm(b) ? 'green' : 'gray'; }
function cmpPos(a, b) {
  if (!a || !b) return 'gray';
  if (norm(a) === norm(b)) return 'green';
  const grp = s => {
    s = norm(s);
    if (s.includes('goalkeeper') || s.includes('keeper')) return 'gk';
    if (s.includes('back') || s.includes('defender')) return 'def';
    if (s.includes('midfield')) return 'mid';
    if (s.includes('attack') || s.includes('forward') || s.includes('winger') || s.includes('striker')) return 'fwd';
    return 'other';
  };
  return grp(a) === grp(b) ? 'yellow' : 'gray';
}
function cmpEra(a, b) {
  const ya = parseInt(a), yb = parseInt(b);
  if (isNaN(ya) || isNaN(yb)) return { cls:'gray', txt:'?' };
  const d = yb - ya;
  const yy = String(ya).slice(-2);
  if (Math.abs(d) <= 2) return { cls:'green', txt: yy };
  return { cls:'yellow', txt: yy + (d > 0 ? '↑' : '↓') };
}
function cmpCount(a, b) {
  if (a === b) return { cls:'green', txt: String(a) };
  return { cls:'yellow', txt: a + (a < b ? ' ↑' : ' ↓') };
}

function addGuessRow(guess) {
  const row = document.createElement('div');
  row.className = 'guess-row';
  const name = document.createElement('div');
  name.className = 'guess-name'; name.textContent = guess.n;

  const nat = document.createElement('span');
  nat.className = 'chip ' + cmpNat(guess.nat, current.nat);
  nat.textContent = (guess.nat || '?').slice(0, 3).toUpperCase();

  const pos = document.createElement('span');
  pos.className = 'chip ' + cmpPos(guess.pos, current.pos);
  pos.textContent = (guess.pos || '?').slice(0, 3).toUpperCase();

  const era = cmpEra(guess.dob, current.dob);
  const eraEl = document.createElement('span');
  eraEl.className = 'chip ' + era.cls;
  eraEl.textContent = era.txt;

  const cnt = cmpCount(guess.k, current.k);
  const cntEl = document.createElement('span');
  cntEl.className = 'chip ' + cnt.cls;
  cntEl.textContent = cnt.txt;

  row.append(name, nat, pos, eraEl, cntEl);
  guessesEl.appendChild(row);
  guessesEl.scrollTop = guessesEl.scrollHeight;
}

// ---------- game flow ----------
function startGame(player, m) {
  current = player; mode = m;
  cluesShown = 0; wrong = 0; phase = 'playing';
  lastPts = 0; lastWon = false;
  clubsEl.innerHTML = ''; guessesEl.innerHTML = '';
  guessInput.value = ''; guessInput.disabled = false;
  hideSuggestions(); modal.classList.add('hidden');
  puzzleLabel.textContent = m === 'daily' ? `DAILY #${dayNum()}` : 'RANDOM PLAYER';
  showNextClue();
  scheduleReveal();
  renderStats();
}

function handleGuess(name) {
  if (phase !== 'playing') return;
  const p = BY_NORM.get(norm(name));
  if (p && p.n === current.n) { win(); return; }
  if (p) addGuessRow(p);
  wrong++;
  guessInput.value = '';
  hideSuggestions();
  guessInput.classList.remove('shake');
  void guessInput.offsetWidth;
  guessInput.classList.add('shake');
  if (wrong >= MAX_WRONG) { lose(); return; }
  if (showNextClue()) scheduleReveal();
}

function win() {
  phase = 'won'; stopTimer(); lastWon = true;
  lastPts = Math.max(10, 100 - (cluesShown - 1) * 15 - wrong * 5);
  const streak = +(localStorage.getItem('cp_streak') || 0) + 1;
  localStorage.setItem('cp_streak', streak);
  localStorage.setItem('cp_best', Math.max(+(localStorage.getItem('cp_best') || 0), lastPts));
  renderStats(); guessInput.disabled = true; showModal();
}

function lose() {
  phase = 'lost'; stopTimer(); lastWon = false; lastPts = 0;
  localStorage.setItem('cp_streak', 0);
  renderStats(); guessInput.disabled = true; showModal();
}

function resultEmoji() {
  return lastWon
    ? '🟩'.repeat(Math.min(cluesShown, MAX_CLUES)) + '⬜'.repeat(Math.max(0, MAX_CLUES - cluesShown))
    : '⬛'.repeat(MAX_CLUES);
}

function showModal() {
  modalEmoji.textContent = resultEmoji();
  modalTitle.textContent = lastWon ? 'GOT IT! ⚽' : 'MISSED!';
  modalTitle.style.color = lastWon ? '#22c55e' : '#f87171';
  modalPlayer.textContent = current.n;
  modalClubs.textContent = current.c.join(' → ');
  modalScore.textContent = lastWon ? `${lastPts} pts · ${cluesShown} clue${cluesShown === 1 ? '' : 's'} · ${wrong} wrong` : '0 pts';
  modal.classList.remove('hidden');
}

function shareText() {
  const label = mode === 'daily' ? `Daily #${dayNum()}` : 'Random';
  const line = lastWon ? `✅ ${current.n} — ${lastPts} pts` : `❌ ${current.n} — missed`;
  return `⚽ Career Path ${label}\n${line}\n${resultEmoji()}\n${location.href}`;
}

async function doShare() {
  const text = shareText();
  try {
    if (navigator.share) await navigator.share({ title: 'Career Path', text });
    else { await navigator.clipboard.writeText(text); alert('Copied — paste it anywhere!'); }
  } catch (e) {}
}

// ---------- events ----------
guessInput.addEventListener('input', () => {
  const q = norm(guessInput.value);
  if (!q) { hideSuggestions(); return; }
  const matches = [];
  for (const p of ALL) if (p._norm.includes(q)) matches.push(p);
  matches.sort((a, b) => {
    const sa = a._norm.startsWith(q) ? 0 : 1;
    const sb = b._norm.startsWith(q) ? 0 : 1;
    return sa - sb || a.n.localeCompare(b.n);
  });
  renderSuggestions(matches.slice(0, 6));
});

guessInput.addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  e.preventDefault();
  if (suggestions.length) handleGuess(suggestions[0].n);
  else if (guessInput.value.trim()) handleGuess(guessInput.value);
});

randomBtn.addEventListener('click', () => startGame(randomPlayer(), 'random'));
shareBtn.addEventListener('click', doShare);
modalShare.addEventListener('click', doShare);
modalNext.addEventListener('click', () => startGame(randomPlayer(), 'random'));

// ---------- boot ----------
function boot() {
  ALL = CAREERS.map(p => p);
  ALL.forEach(p => p._norm = norm(p.n));
  BY_NORM = new Map(ALL.map(p => [norm(p.n), p]));
  renderStats();
  startGame(dailyPlayer(), 'daily');
}
boot();
