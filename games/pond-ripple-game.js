const screen = document.getElementById("screen");
const ctx = screen.getContext("2d");
const moth = { x: screen.width * 0.35, y: screen.height * 0.72 };
const fish = { x: screen.width * 0.72, y: screen.height * 0.73, direction: 1 };
const ripples = [];
let frame = 0;
let caught = 0;
let photo = false;
let message = "Pond at night. Arrows move. Space makes a ripple. F fishes. P keeps a photo.";

function drawMoth() {
  ctx.fillStyle = "#8297a6";
  ctx.beginPath();
  ctx.ellipse(moth.x - 9, moth.y, 7, 12, -0.5, 0, Math.PI * 2);
  ctx.ellipse(moth.x + 9, moth.y, 6, 10, 0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#aab9c5";
  ctx.beginPath();
  ctx.arc(moth.x, moth.y, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#d7e4ed";
  ctx.beginPath();
  ctx.moveTo(moth.x - 4, moth.y - 5);
  ctx.lineTo(moth.x - 8, moth.y - 15);
  ctx.moveTo(moth.x + 4, moth.y - 5);
  ctx.lineTo(moth.x + 8, moth.y - 15);
  ctx.stroke();
  ctx.fillStyle = "#eef6ed";
  ctx.globalAlpha = 0.65 + Math.sin(frame / 12) * 0.25;
  ctx.beginPath();
  ctx.arc(moth.x - 8, moth.y - 15, 3, 0, Math.PI * 2);
  ctx.arc(moth.x + 8, moth.y - 15, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.strokeStyle = "#aab9c5";
  ctx.beginPath();
  ctx.moveTo(moth.x - 4, moth.y + 8);
  ctx.lineTo(moth.x - 7, moth.y + 14);
  ctx.moveTo(moth.x + 4, moth.y + 8);
  ctx.lineTo(moth.x + 7, moth.y + 14);
  ctx.stroke();
}

function drawFish() {
  ctx.save();
  ctx.translate(fish.x, fish.y);
  ctx.scale(fish.direction, 1);
  ctx.fillStyle = "#b7c6a2";
  ctx.beginPath();
  ctx.ellipse(0, 0, 13, 6, 0, 0, Math.PI * 2);
  ctx.moveTo(-12, 0);
  ctx.lineTo(-20, -6);
  ctx.lineTo(-20, 6);
  ctx.fill();
  ctx.fillStyle = "#172b35";
  ctx.beginPath();
  ctx.arc(7, -1, 1.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function makeRipple(x, y) {
  ripples.push({ x, y, size: 4 });
}

function draw() {
  frame++;
  fish.x += fish.direction * 0.65;
  if (fish.x > screen.width - 30 || fish.x < 30) fish.direction *= -1;
  fish.y = screen.height * 0.73 + Math.sin(frame / 34) * 8;

  ctx.fillStyle = "#172b35";
  ctx.fillRect(0, 0, screen.width, screen.height);

  ctx.fillStyle = "#e5e8d5";
  ctx.beginPath();
  ctx.arc(screen.width - 48, 62, 23, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#172b35";
  ctx.beginPath();
  ctx.arc(screen.width - 38, 54, 21, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#d5e6df";
  ctx.globalAlpha = 0.7;
  for (let i = 0; i < 12; i++) {
    const x = (i * 83 + 29) % screen.width;
    const y = 30 + ((i * 47) % Math.max(40, screen.height * 0.38));
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.globalAlpha = 1;
  ctx.font = "16px sans-serif";
  ctx.fillText("Pond at night", 16, 26);
  ctx.font = "13px sans-serif";
  ctx.fillText(message, 16, 48);
  ctx.fillText(`Fish kept: ${caught}`, 16, 68);

  const waterTop = screen.height * 0.55;
  ctx.fillStyle = "#315968";
  ctx.fillRect(0, waterTop, screen.width, screen.height - waterTop);
  ctx.fillStyle = "#557675";
  ctx.fillRect(0, waterTop, screen.width, 3);

  for (const ripple of ripples) {
    ctx.beginPath();
    ctx.ellipse(ripple.x, ripple.y, ripple.size, ripple.size * 0.35, 0, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(210, 235, 226, ${Math.max(0, 1 - ripple.size / 70)})`;
    ctx.stroke();
    ripple.size += 0.8;
  }
  while (ripples.length && ripples[0].size > 70) ripples.shift();

  drawFish();
  drawMoth();
  if (photo) {
    ctx.fillStyle = "#e2e5d6";
    ctx.fillRect(screen.width - 130, 15, 112, 72);
    ctx.fillStyle = "#315968";
    ctx.fillRect(screen.width - 125, 20, 102, 55);
    ctx.fillStyle = "#d5e6df";
    ctx.font = "11px sans-serif";
    ctx.fillText("pond photo", screen.width - 123, 82);
  }
  requestAnimationFrame(draw);
}

document.addEventListener("keydown", event => {
  const step = 10;
  if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Space"].includes(event.code)) {
    event.preventDefault();
  }
  if (event.code === "ArrowLeft") moth.x -= step;
  if (event.code === "ArrowRight") moth.x += step;
  if (event.code === "ArrowUp") moth.y -= step;
  if (event.code === "ArrowDown") moth.y += step;
  moth.x = Math.max(18, Math.min(screen.width - 18, moth.x));
  moth.y = Math.max(95, Math.min(screen.height - 18, moth.y));

  if (event.code === "Space" && !event.repeat) {
    makeRipple(moth.x, moth.y);
    message = "A ripple spreads. I wait and watch.";
  }
  if (event.code === "KeyF" && !event.repeat) {
    if (Math.hypot(moth.x - fish.x, moth.y - fish.y) < 42) {
      caught++;
      message = "I caught a fish and kept it. Glad I went.";
      fish.x = fish.direction > 0 ? 32 : screen.width - 32;
    } else {
      message = "I fished by the pond. The ripple spread; I caught nothing.";
    }
    makeRipple(moth.x, moth.y);
  }
  if (event.code === "KeyC" && !event.repeat) message = "Crickets sound. I listen.";
  if (event.code === "KeyP" && !event.repeat) {
    photo = true;
    message = "I took and kept a pond photo.";
  }
});

draw();