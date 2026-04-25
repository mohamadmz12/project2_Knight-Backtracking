const N = 8;
const boardEl = document.getElementById("board");

let board = Array.from({ length: N }, () => Array(N).fill(-1));

const moves = [
  [2, 1],
  [1, 2],
  [-1, 2],
  [-2, 1],
  [-2, -1],
  [-1, -2],
  [1, -2],
  [2, -1],
];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function draw(x, y) {
  boardEl.innerHTML = "";

  for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
      let cell = document.createElement("div");
      cell.className = "cell " + ((i + j) % 2 === 0 ? "white" : "black");

      if (board[i][j] !== -1) {
        cell.classList.add("visited");
        cell.textContent = board[i][j];
      }

      if (i === x && j === y) {
        cell.textContent = "♞";
        cell.classList.add("knight");
      }

      boardEl.appendChild(cell);
    }
  }
}

function isValid(x, y) {
  return x >= 0 && y >= 0 && x < N && y < N && board[x][y] === -1;
}

// 🔥 Backtracking مع Animation
async function solve(x, y, moveCount) {
  if (moveCount === N * N) return true;

  for (let [dx, dy] of moves) {
    let nx = x + dx;
    let ny = y + dy;

    if (isValid(nx, ny)) {
      board[nx][ny] = moveCount;

      draw(nx, ny);
      await sleep(100); // سرعة الحركة

      if (await solve(nx, ny, moveCount + 1)) return true;

      // 👈 التراجع (Backtrack)
      board[nx][ny] = -1;
      draw(x, y);
      await sleep(100);
    }
  }
  return false;
}

async function start() {
  board = Array.from({ length: N }, () => Array(N).fill(-1));
  board[0][0] = 0;

  await solve(0, 0, 1);
}

// رسم أولي
draw(0, 0);
