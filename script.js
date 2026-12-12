const momField = document.getElementById("mom-password-field");
const dadField = document.getElementById("dad-password-field");
const passwordBox = document.getElementById("password-input");
const buttons = document.getElementById("buttons");
const momHint = document.getElementById("mom-hint");
const dadHint = document.getElementById("dad-hint");
const momContainer = document.getElementById("mom-password-container");
const dadContainer = document.getElementById("dad-password-container");
localStorage.removeItem("selectedUser");

function showPasswordInput(who) {
    localStorage.setItem("selectedUser", who);   // remember it
    buttons.style.display = "none";
    passwordBox.style.display = "grid";
    momContainer.style.display = who === "mom" ? "block" : "none";
    dadContainer.style.display = who === "dad" ? "block" : "none";
}

document.getElementById("mom-button").addEventListener("click", () => showPasswordInput("mom"));
document.getElementById("dad-button").addEventListener("click", () => showPasswordInput("dad"));

document.getElementById("back-button").addEventListener("click", () => {
    localStorage.removeItem("selectedUser");
    passwordBox.style.display = "none";
    buttons.style.display = "flex";
});

document.getElementById("clear-button").addEventListener("click", () => {
    momField.value = "";
    dadField.value = "";
});

// Hardcoded passwords (lowercase)
const PASSWORDS = {
  mom: "5_queenmary_98103",
  // kermit items: shirtx2, mug, fuze beads, stuffie
  dad: "2_krispykreme_98103",
};

const loginBox = document.querySelector(".user-login-box");

function normalize(value) {
  return value.trim().toLowerCase();   // forgiving of spaces and capitalization
}

function shake() {
  loginBox.classList.remove("shake");
  void loginBox.offsetWidth;           // forces a reflow so the animation can replay
  loginBox.classList.add("shake");
}

loginBox.addEventListener("animationend", (e) => {
  if (e.target === loginBox) loginBox.classList.remove("shake");
});

function checkPassword() {
  const user = localStorage.getItem("selectedUser");   // "mom" or "dad"
  if (!user) return;

  const field = user === "mom" ? momField : dadField;

  if (normalize(field.value) === PASSWORDS[user]) {
    localStorage.setItem("userLogin", user);
    window.location.href = "calendar.html";
  } else {
    field.value = "";
    field.focus();
    shake();
  }
}

document.getElementById("submit-button").addEventListener("click", checkPassword);

[momField, dadField].forEach((field) => {
  field.addEventListener("keydown", (e) => {
    if (e.key === "Enter") checkPassword();
  });
});