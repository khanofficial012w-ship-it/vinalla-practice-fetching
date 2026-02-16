import { fetchProducts } from "./counter";
import "./style.css";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <h1>Products</h1>
  <button id="loadBtn">Load Products</button>
  <ul id="list"></ul>
  <p id="status"></p>
`;

const list = document.querySelector("#list") as HTMLUListElement;
const loadBtn = document.getElementById("loadBtn") as HTMLButtonElement;
const status = document.getElementById("status") as HTMLParagraphElement;
fetchProducts(loadBtn, list, status);
