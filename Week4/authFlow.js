// Home page first. Sign in / Sign up on the right. Log out after logging in.

// Find the JS folder: beside this file, or one folder up
let folder = "./JS/";
const found = await fetch(new URL(folder + "login.html", import.meta.url));
if (!found.ok) folder = "../JS/";

// Remember the home page so login and register can come back to it
sessionStorage.setItem("home", location.href.split("#")[0]);

const account = JSON.parse(sessionStorage.getItem("user") || "null");
const area = document.createElement("div");
area.className = "auth-area";

// Makes one container with one button inside
function addBox(text, href) {
  const box = document.createElement("div");
  box.className = "auth-box";
  const button = document.createElement("a");
  button.textContent = text;
  button.href = href;
  box.appendChild(button);
  area.appendChild(box);
  return button;
}

if (account) {
  // "Welcome, first name" above the big heading
  const welcome = document.createElement("p");
  welcome.className = "welcome-user";
  welcome.textContent = `Welcome, ${account.name.trim().split(/\s+/)[0]}`;
  document.querySelector(".hero h1").before(welcome);

  addBox("Log out", "#").addEventListener("click", (event) => {
    event.preventDefault();
    sessionStorage.removeItem("user");
    location.reload();
  });
} else {
  addBox("Sign in", folder + "login.html");
  addBox("Sign up", folder + "register.html");
}

document.querySelector(".header-inner").appendChild(area);