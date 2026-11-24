


const ROWS = 7;
const COLS = 52;
const SPEED = 40;
const HOLD_WHEN_FULL = 1000;
const HOLD_WHEN_EMPTY = 500;

const GREENS = ["#39d353", "#26a641", "#006d32", "#0e4429"];

const TOTAL = ROWS * COLS;
const GRID = document.getElementById("commitGrid");
const CELLS = [];

for (let i = 0; i < TOTAL; i++) {
  const CELL = document.createElement("cell");
  grid.appendChild(cell);
  CELLS.push(cell);
}

let fillIdx = 0;
let drainIdx = 0;
let filling = true;

function light(cell) {
  const COLOR = GREENS[Math.floor(Math.random() * GREENS.length)];
  cell.style.backgroundColor = COLOR;
  cell.classList.add("on");
}

function tick() {
  if (filling) {
    light(CELLS[fillIdx]);
    fillIdx++;

    if (fillIdx === TOTAL) {
      filling = false;
      drainIdx = 0;
      setTimeout(tick, HOLD_WHEN_FULL);
      return;
    }
  }
  else {
    CELLS[drainIdx].classList.remove("on");
    drainIdx++;

    if (drainIdx === TOTAL) {
      filling = true;
      fillIdx = 0;
      setTimeout(tick, HOLD_WHEN_EMPTY);
      return;
    }
  }
  setTimeout(tick, SPEED);
}

tick();
