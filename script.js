// Surprise message
const btn = document.getElementById("surpriseBtn");
const msg = document.getElementById("message");

btn.addEventListener("click", () => {
  msg.classList.add("show");
  btn.textContent = "Happy Rose Day 🌹";
});

// Background music controls
const music = document.getElementById("bg-music");
const musicBtn = document.getElementById("musicBtn");
let isPlaying = false;

musicBtn.addEventListener("click", () => {
  if (!isPlaying) {
    music.play();
    isPlaying = true;
    musicBtn.textContent = "Pause Music ⏸️";
  } else {
    music.pause();
    isPlaying = false;
    musicBtn.textContent = "Play Music 🎵";
  }
});

// Falling petals
const petalsContainer = document.querySelector(".petals");

function createPetal() {
  const petal = document.createElement("div");
  petal.classList.add("petal");
  petal.textContent = "🌹";

  const startLeft = Math.random() * 100;
  const duration = 5 + Math.random() * 4;
  const size = 16 + Math.random() * 10;
  const delay = Math.random() * 3;

  petal.style.left = startLeft + "vw";
  petal.style.fontSize = size + "px";
  petal.style.animationDuration = duration + "s";
  petal.style.animationDelay = delay + "s";

  petalsContainer.appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, (duration + delay) * 1000);
}

setInterval(createPetal, 600);
for (let i = 0; i < 10; i++) {
  createPetal();
}
