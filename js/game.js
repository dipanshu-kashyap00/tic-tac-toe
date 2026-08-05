// ===== STATE =====
const X = 'X', O = 'O';
let board, currentPlayer, gameOver, difficulty, score, cpuTimeout;

difficulty = 1;
score = loadScore();

// ===== SCORE PERSISTENCE =====
function loadScore() {
  try {
    const s = JSON.parse(localStorage.getItem('ttt_score'));
    return s && typeof s.player === 'number' ? s : { player: 0, cpu: 0, draw: 0 };
  } catch { return { player: 0, cpu: 0, draw: 0 }; }
}
function saveScore() {
  try { localStorage.setItem('ttt_score', JSON.stringify(score)); } catch {}
}

// ===== SCREEN MANAGEMENT =====
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function goHome() {
  clearTimeout(cpuTimeout);
  hideResult();
  showScreen('screen-welcome');
  refreshHomepageScore();
}

function startGame() {
  showScreen('screen-game');
  document.getElementById('diff-badge').textContent = difficulty === 2 ? 'GOD' : 'STD';
  initRound();
}

// ===== DIFFICULTY =====
function selectDiff(d) {
  difficulty = d;
  document.getElementById('dc1').classList.toggle('selected', d === 1);
  document.getElementById('dc2').classList.toggle('selected', d === 2);
}

// ===== ROUND INIT =====
function initRound() {
  clearTimeout(cpuTimeout);
  board = Array(9).fill(' ');
  gameOver = false;
  hideResult();
  renderBoard();
  currentPlayer = Math.random() < 0.5 ? X : O;
  updateTurnUI();
  if (currentPlayer === O) {
    setTurnText('CPU goes first...');
    cpuTimeout = setTimeout(cpuTurn, 700);
  }
}

function newRound() {
  hideResult();
  initRound();
}

// ===== PLAYER MOVE =====
function playerClick(i) {
  if (gameOver || board[i] !== ' ' || currentPlayer !== X) return;
  makeMove(i, X);
}

function makeMove(i, player) {
  board[i] = player;
  renderCell(i);

  const winLine = checkWin(player);
  if (winLine) {
    winLine.forEach(idx => {
      const cell = document.querySelectorAll('.cell')[idx];
      cell.classList.add('win-cell');
    });
    endGame(player === X ? 'win' : 'lose');
    return;
  }
  if (checkDraw()) { endGame('draw'); return; }

  currentPlayer = player === X ? O : X;
  updateTurnUI();

  if (currentPlayer === O) {
    setTurnText('CPU thinking...');
    cpuTimeout = setTimeout(cpuTurn, 420);
  }
}

// ===== CPU LOGIC (your original C algorithm) =====
function cpuTurn() {
  if (gameOver) return;
  const move = getBestMove();
  makeMove(move, O);
}

function getBestMove() {
  // 1. Win immediately
  for (let i = 0; i < 9; i++) {
    if (board[i] === ' ') {
      board[i] = O;
      if (checkWin(O)) { board[i] = ' '; return i; }
      board[i] = ' ';
    }
  }
  // 2. Block player
  for (let i = 0; i < 9; i++) {
    if (board[i] === ' ') {
      board[i] = X;
      if (checkWin(X)) { board[i] = ' '; return i; }
      board[i] = ' ';
    }
  }
  // 3-4. God mode: center then corners
  if (difficulty === 2) {
    if (board[4] === ' ') return 4;
    for (const c of [0, 2, 6, 8]) {
      if (board[c] === ' ') return c;
    }
  }
  // 5. First available
  for (let i = 0; i < 9; i++) {
    if (board[i] === ' ') return i;
  }
}

// ===== WIN / DRAW CHECK =====
function checkWin(player) {
  const lines = [
    [0,1,2],[3,4,5],[6,7,8], // rows
    [0,3,6],[1,4,7],[2,5,8], // cols
    [0,4,8],[2,4,6]          // diags
  ];
  for (const line of lines) {
    if (line.every(i => board[i] === player)) return line;
  }
  return null;
}

function checkDraw() {
  return board.every(c => c !== ' ');
}

// ===== END GAME =====
function endGame(result) {
  gameOver = true;
  if (result === 'win')  { score.player++; }
  if (result === 'lose') { score.cpu++; }
  if (result === 'draw') { score.draw++; }
  saveScore();
  updateScoreUI();
  refreshHomepageScore();

  const configs = {
    win:  { emoji: '🎉', title: 'You Won!',    sub: 'Impressive. The machine bows.' },
    lose: { emoji: '🤖', title: 'CPU Wins',    sub: 'The machine never sleeps.' },
    draw: { emoji: '🤝', title: "It's a Draw", sub: 'Equal minds. Try again.' },
  };
  const c = configs[result];
  setTimeout(() => showResult(c.emoji, c.title, c.sub), 600);
}

// ===== UI RENDER =====
function renderBoard() {
  const cells = document.querySelectorAll('.cell');
  cells.forEach((cell, i) => {
    cell.className = 'cell';
    cell.textContent = '';
  });
}

function renderCell(i) {
  const cell = document.querySelectorAll('.cell')[i];
  const v = board[i];
  cell.textContent = v;
  cell.classList.add(v === X ? 'x-mark' : 'o-mark', 'taken');
}

function updateTurnUI() {
  const ti = document.getElementById('turn-indicator');
  const sym = document.getElementById('ti-sym');
  const txt = document.getElementById('ti-text');
  ti.className = 'turn-indicator ' + (currentPlayer === X ? 'x-turn' : 'o-turn');
  sym.textContent = currentPlayer;
  txt.textContent = currentPlayer === X ? 'Your turn' : 'CPU thinking...';
}

function setTurnText(t) {
  document.getElementById('ti-text').textContent = t;
}

function updateScoreUI() {
  document.getElementById('h-player').textContent = score.player;
  document.getElementById('h-cpu').textContent    = score.cpu;
  document.getElementById('h-draw').textContent   = score.draw;
}

function refreshHomepageScore() {
  document.getElementById('sp-w').textContent = score.player;
  document.getElementById('sp-d').textContent = score.draw;
  document.getElementById('sp-l').textContent = score.cpu;
}

// ===== RESULT OVERLAY =====
function showResult(emoji, title, sub) {
  document.getElementById('result-emoji').textContent = emoji;
  document.getElementById('result-title').textContent = title;
  document.getElementById('result-sub').textContent   = sub;
  document.getElementById('result-overlay').classList.add('show');
}

function hideResult() {
  document.getElementById('result-overlay').classList.remove('show');
}

// ===== INIT =====
updateScoreUI();
refreshHomepageScore();
