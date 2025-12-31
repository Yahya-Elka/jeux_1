const targetEl = document.getElementById("target");
const selectedEl = document.getElementById("selectedCoins");
const messageEl = document.getElementById("message");
const coins = document.querySelectorAll("#coins div"); // ✅ هنا التصحيح
const verifyBtn = document.getElementById("verify");
const restartBtn = document.getElementById("restart");

let target = 0;
let selectedValues = [];

function newGame() {
  target = Math.floor(Math.random() * 251) + 50; // ما يفوتش 300
  targetEl.textContent = target;
  selectedValues = [];
  selectedEl.innerHTML = "";
  messageEl.textContent = "";
  messageEl.style.opacity = "0";
}

coins.forEach(coin => {
  coin.addEventListener("click", () => {
    const value = parseInt(coin.dataset.value);
    selectedValues.push(value);

    const div = document.createElement("div");
    div.textContent = value + " DH";
    selectedEl.appendChild(div);
  });
});

function animateSelected(type) {
  const items = document.querySelectorAll(".selectedCoins div");

  items.forEach(div => {
    div.classList.remove("success", "error");
    void div.offsetWidth; // restart animation
    div.classList.add(type);
  });
}

verifyBtn.addEventListener("click", () => {
  const sum = selectedValues.reduce((a, b) => a + b, 0);

  if (sum === target) {
    animateSelected("success");
    messageEl.textContent = "حساب صحيح!";
    messageEl.style.color = "#00ff88";
  } else {
    animateSelected("error");
    messageEl.textContent = "خطأ ❌ حاول مرة أخرى";
    messageEl.style.color = "#ff4d4d";
  }

  messageEl.style.opacity = "1";
});

restartBtn.addEventListener("click", newGame);

newGame();
