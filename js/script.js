const bunButton = document.querySelector("#bunButton");
const bunnieButton = document.querySelector("#bunnieButton");
const bunnieArea = document.querySelector("#bunnieArea");
const duckAudio = new Audio("../audio/tiengvit-web.mp3");
duckAudio.preload = "auto";

let audioContext;

function getAudioContext() {
  audioContext ??= new (window.AudioContext || window.webkitAudioContext)();
  if (audioContext.state === "suspended") {
    audioContext.resume();
  }
  return audioContext;
}

function playDuckSound() {
  duckAudio.pause();
  duckAudio.currentTime = 0;
  duckAudio.play().catch((error) => {
    console.error("Không thể phát âm thanh tiếng vịt:", error);
  });
}

function playSuccessSound() {
  const context = getAudioContext();
  const start = context.currentTime;

  [523, 659, 784, 1047].forEach((frequency, index) => {
    const oscillator = context.createOscillator();
    const volume = context.createGain();
    const time = start + index * 0.13;

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    volume.gain.setValueAtTime(0.0001, time);
    volume.gain.exponentialRampToValueAtTime(0.2, time + 0.025);
    volume.gain.exponentialRampToValueAtTime(0.0001, time + 0.3);

    oscillator.connect(volume);
    volume.connect(context.destination);
    oscillator.start(time);
    oscillator.stop(time + 0.31);
  });
}

function moveBunnie(pointerX, pointerY) {
  const margin = 12;
  if (bunnieButton.parentElement !== bunnieArea) {
    bunnieArea.append(bunnieButton);
  }

  const bounds = bunnieArea.getBoundingClientRect();
  const button = bunnieButton.getBoundingClientRect();
  const maxX = Math.max(0, bounds.width - button.width);
  const maxY = Math.max(0, bounds.height - button.height);
  const minX = Math.min(margin, maxX);
  const minY = Math.min(margin, maxY);
  const localPointerX = pointerX - bounds.left;
  const localPointerY = pointerY - bounds.top;
  let x = minX;
  let y = minY;

  for (let attempt = 0; attempt < 20; attempt++) {
    x = minX + Math.random() * (maxX - minX);
    y = minY + Math.random() * (maxY - minY);
    if (Math.hypot(x - localPointerX, y - localPointerY) > 140) break;
  }

  bunnieButton.style.left = `${Math.max(0, Math.min(x, maxX))}px`;
  bunnieButton.style.top = `${Math.max(0, Math.min(y, maxY))}px`;
  playDuckSound();
}

function keepBunnieInViewport() {
  if (bunnieButton.parentElement !== bunnieArea) return;

  const bounds = bunnieArea.getBoundingClientRect();
  const button = bunnieButton.getBoundingClientRect();
  const maxX = Math.max(0, bounds.width - button.width);
  const maxY = Math.max(0, bounds.height - button.height);
  const x = Number.parseFloat(bunnieButton.style.left) || 0;
  const y = Number.parseFloat(bunnieButton.style.top) || 0;

  bunnieButton.style.left = `${Math.max(0, Math.min(x, maxX))}px`;
  bunnieButton.style.top = `${Math.max(0, Math.min(y, maxY))}px`;
}

window.addEventListener("resize", keepBunnieInViewport);
window.visualViewport?.addEventListener("resize", keepBunnieInViewport);

bunnieButton.addEventListener("pointerenter", (event) => {
  if (event.pointerType === "mouse") {
    moveBunnie(event.clientX, event.clientY);
  }
});

bunnieButton.addEventListener("click", (event) => {
  const isTouch = event.pointerType === "touch";
  const hasNoHover = window.matchMedia("(hover: none)").matches;

  if (isTouch || hasNoHover || event.detail === 0) {
    moveBunnie(window.innerWidth / 2, window.innerHeight / 2);
  }
});

bunButton.addEventListener("click", () => {
  playSuccessSound();
  bunButton.disabled = true;
  window.setTimeout(() => {
    window.location.href = "age.html";
  }, 600);
});
