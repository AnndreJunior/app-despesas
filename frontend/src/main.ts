import "./style.css";

const incrementarBtn = document.querySelector(
  "#incrementar-btn",
) as HTMLButtonElement;
const counterElement = document.querySelector("#counter") as HTMLElement;

let counter = 0;

function incrementar() {
  counter++;

  counterElement.innerText = counter.toString();
}

incrementarBtn.addEventListener("click", incrementar);
