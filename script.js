const container = document.querySelector(".container");
let totalSquares = 16 * 16;

for (let i = 0; i < totalSquares; i++) {
  const div = document.createElement("div");
  div.classList.add("square");
  container.appendChild(div);
}

container.addEventListener("mouseover", (e) => {
  let target = e.target;

  target.classList.add("hovered");
});