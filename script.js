const newBoardButton = document.querySelector(".new-board");
const container = document.querySelector(".container");
const MAX_TILES = 100;
let tiles = 16;
let totalSquares = tiles * tiles;

container.addEventListener("mouseover", (e) => {
  let target = e.target;
  target.classList.add("hovered");
});

newBoardButton.addEventListener("click", () => {
  tiles = +prompt("Enter the number of tiles for the board:");
  if (tiles <= MAX_TILES) {
    totalSquares = tiles * tiles;
  } else {
    totalSquares = MAX_TILES * MAX_TILES;
  }

  setBoard(totalSquares);
});

function setBoard(totalTiles) {
  container.textContent = "";
  for (let i = 0; i < totalTiles; i++) {
    const div = document.createElement("div");
    div.classList.add("square");
    tiles = tiles <= MAX_TILES ? tiles : MAX_TILES;
    div.style.width = `calc(100% / ${tiles})`;
    container.appendChild(div);
  }
}

setBoard(totalSquares);