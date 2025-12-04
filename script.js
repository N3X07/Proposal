// Simple JS version of the original React behavior

const phrases = [
  "No",
  "Are you sure?",
  'Please januuu',
  "What if I asked really nicely?",
  "Pretty please",
  "With a chocolate rice cake on top",
  "What about a matcha frostie",
  "PLEASE POOKIE",
  "But :*(",
  "I am going to die",
  "Yep im dead",
  "ok ur talking to Sumit's ghost :(((",
  "please babe",
  ":((((",
  "PRETTY PLEASE",
  "I am dead",
  "No :(",
];

let noCount = 0;
let yesPressed = false;

const yesButton = document.getElementById("yes-button");
const noButton = document.getElementById("no-button");
const content = document.getElementById("content");

function updateNoButtonText() {
  const index = Math.min(noCount, phrases.length - 1);
  noButton.textContent = phrases[index];
}

function updateYesButtonSize() {
  const fontSize = noCount * 20 + 16; // same formula as React version
  yesButton.style.fontSize = fontSize + "px";
}

function showCelebration() {
  yesPressed = true;
  content.innerHTML = "";

  const img = document.createElement("img");
  img.src =
    "https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif";
  img.alt = "Celebration bear kiss";

  const message = document.createElement("div");
  message.className = "celebrate-message";
  message.textContent = "WOOOOOO!!! I love you pookie!! ;))";

  content.appendChild(img);
  content.appendChild(message);
}

yesButton.addEventListener("click", () => {
  if (!yesPressed) {
    showCelebration();
  }
});

noButton.addEventListener("click", () => {
  noCount += 1;
  updateNoButtonText();
  updateYesButtonSize();
});

// Initialize default state
updateNoButtonText();


