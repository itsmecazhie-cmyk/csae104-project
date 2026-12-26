// Connects week4.html to the JS folder
// Finds JS, whether it is beside this file or one folder up
let base = "./JS/";
let data;
try {
  data = await import(base + "notices.js");
} catch {
  base = "../JS/";
  data = await import(base + "notices.js");
}
const { notices } = data;

// 1. week4.html is the home page, so the school logo leads here
document.querySelector(".brand").href = "week4.html";

// 2. Show the JS notices below your own notices
const board = document.querySelector("#notices .notices");

notices.forEach((n) => {
  const card = document.createElement("article");
  card.className = "notice";
  const title = document.createElement("h3");
  title.textContent = n.title;
  const message = document.createElement("p");
  message.textContent = n.message;
  card.append(title, message);
  board.appendChild(card);
});

// 3. Make the search bar filter the notices
const form = document.querySelector("form.search");
const input = document.querySelector("#q");

function filterNotices() {
  const text = input.value.trim().toLowerCase();
  board.querySelectorAll(".notice").forEach((card) => {
    card.style.display = card.textContent.toLowerCase().includes(text) ? "" : "none";
  });
}

input.addEventListener("input", filterNotices);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  filterNotices();
  document.querySelector("#notices").scrollIntoView();
});