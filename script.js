// ---------- ELEMENTS ----------
const playBtn = document.getElementById("playBtn");
const song = document.getElementById("song");
const bgMusic = document.getElementById("bgMusic");
const secretMessage = document.getElementById("secretMessage");

let bgStarted = false;

/* ---------- FADE UTILITY ---------- */
function fadeAudio(audio, from, to, duration, callback) {
  const steps = 20;
  const stepTime = duration / steps;
  let step = 0;

  audio.volume = from;

  const fade = setInterval(() => {
    step++;
    audio.volume = from + (to - from) * (step / steps);

    if (step >= steps) {
      clearInterval(fade);
      if (callback) callback();
    }
  }, stepTime);
}

/* ---------- BACKGROUND MUSIC ---------- */
function startBackgroundMusic() {
  if (!bgStarted) {
    bgMusic.volume = 0;
    bgMusic.play().catch(() => {});
    fadeAudio(bgMusic, 0, 0.4, 1500);
    bgStarted = true;
  }
}

document.addEventListener("click", startBackgroundMusic, { once: true });

/* ---------- MAIN SONG ---------- */
playBtn.addEventListener("click", () => {
  // Fade out background
  fadeAudio(bgMusic, bgMusic.volume, 0, 1000, () => {
    bgMusic.pause();
    bgMusic.currentTime = 0;
  });

  // Fade in main song
  song.volume = 0;
  song.play();
  fadeAudio(song, 0, 1, 1500);

  playBtn.textContent = "Playing.. For You ❤️";
  playBtn.disabled = true;
});

/* ---------- SECRET MESSAGE ---------- */
song.addEventListener("ended", () => {
  // Show secret message
  secretMessage.classList.add("show");

  // Re-enable button for replay
  playBtn.disabled = false;
  playBtn.textContent = "Play it again 💗";

  // Optional: bring back background music softly
  bgMusic.currentTime = 0;
  bgMusic.play().catch(() => {});
  fadeAudio(bgMusic, 0, 0.4, 1500);
});

/* ---------- PETALS ---------- */
const petalsContainer = document.getElementById("petals");

function createPetal() {
  const petal = document.createElement("div");
  petal.classList.add("petal");

  petal.style.left = Math.random() * 100 + "vw";
  petal.style.animationDuration = (5 + Math.random() * 5) + "s";
  petal.style.opacity = Math.random();

  petalsContainer.appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, 10000);
}

setInterval(createPetal, 300);
