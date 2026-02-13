let messageIndex = 0;

const messages = [
  "Ты ахуел!",
  "Are you sure? 😳",
  "Come on… pls 🥺",
  "No button is tired 😅",
  "Okay… last chance!",
  "Ты что ахуел? 🙃"
];

const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const hint = document.getElementById("hint");

function handleNoClick() {
  // меняем текст на NO
  noBtn.textContent = messages[messageIndex];
  messageIndex = (messageIndex + 1) % messages.length;

  // увеличиваем YES
  const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
  yesBtn.style.fontSize = `${currentSize * 1.25}px`;

  // лёгкая подсказка
  hint.textContent = "Подумай ещё раз 👀";
}

function handleYesClick() {
  window.location.href = "yes_page.html";
}

noBtn.addEventListener("click", handleNoClick);
yesBtn.addEventListener("click", handleYesClick);