const screen = document.getElementById("screen");
const ctx = screen.getContext("2d");
const moth = { x: screen.width * 0.35, y: screen.height * 0.72 };
const fish = { x: screen.width * 0.72, y: screen.height * 0.73, direction: 1 };
const ripples = [];
let frame = 0;
let caught = 0;
let photo = false;
let message = "Pond at night. Arrows move. Space makes a ripple. F fishes. P keeps a photo.";

function drawMoth(x, y) {
  ctx.fillStyle = "#8297a6";
  ctx.beginPath();
  ctx.ellipse(x - 8, y, 6, 11, -0.5, 0, Math.PI * 2);
  ctx.ellipse(x + 8, y, 6, 11, 0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#aab9c5";
  ctx.beginPath();
  ctx.arc(x, y, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#d7e4ed";
  ctx.beginPath();
  ctx.moveTo(x - 4, y - 5); ctx.lineTo(x - 8, y - 15);
  ctx.moveTo(x + 4, y - 5); ctx.lineTo(x + 8, y - 15);
  ctx.stroke();
  ctx.fillStyle = "#eef6ed";
  ctx.globalAlpha = 0.7 + Math.sin(frame / 12) * 0.2;
  ctx.beginPath();
  ctx.arc(x - 8, y - 15, 3, 0, Math.PI * 2);
  ctx.arc(x + 8, y - 15, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
}

function drawFish() {
  ctx.save();
  ctx.translate(fish.x, fish.y);
  ctx.scale(fish.direction, 1);
  ctx.fillStyle = "#b7c6a2";
  ctx.beginPath();
  ctx.ellipse(0, 0, 13, 6, 0, 0, Math.PI * 2);
  ctx.moveTo(-12, 0); ctx.lineTo(-20, -6); ctx.lineTo(-20, 6);
  ctx.fill();
  ctx.fillStyle = "#172b35";
  ctx.beginPath();
  ctx.arc(7, -1, 1.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function draw() {
  frame++;
  fish.x += fish.direction * 0.65;
  if (fish.x > screen.width - 30 || fish.x < 30) fish.direction *= -1;
  fish.y = screen.height * 0.73 + Math.sin(frame / 34) * 8;

  ctx.fillStyle = "#172b35";
  ctx.fillRect(0, 0, screen.width, screen.height);
  ctx.fillStyle = "#d5e6df";
  ctx.font = "16px sans-serif";
  ctx.fillText("Pond at night", 16, 26);
  ctx.font = "13px sans-serif";
  ctx.fillText(message, 16, 48);
  ctx.fillText(`Fish kept: ${caught}`, 16, 68);
  ctx.fillStyle = "#315968";
  ctx.fillRect(0, screen.height * 0.55, screen.width, screen.height * 0.45);

  for (const ripple of ripples) {
    ctx.beginPath();
    ctx.ellipse(ripple.x, ripple.y, ripple.size, ripple.size * 0.35, 0, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(210, 235, 226, ${1 - ripple.size / 70})`;
    ctx.stroke();
    ripple.size += 0.8;
  }
  while (ripples.length && ripples[0].size > 70) ripples.shift();

  drawFish();
  drawMoth(moth.x, moth.y);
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
  if (event.code === "ArrowLeft") moth.x -= step;
  if (event.code === "ArrowRight") moth.x += step;
  if (event.code === "ArrowUp") moth.y -= step;
  if (event.code === "ArrowDown") moth.y += step;
  moth.x = Math.max(18, Math.min(screen.width - 18, moth.x));
  moth.y = Math.max(95, Math.min(screen.height - 18, moth.y));
  if (event.code === "Space") {
    event.preventDefault();
    ripples.push({ x: moth.x, y: moth.y, size: 4 });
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
    ripples.push({ x: moth.x, y: moth.y, size: 4 });
  }
  if (event.code === "KeyC" && !event.repeat) message = "Crickets sound. I listen.";
  if (event.code === "KeyP" && !event.repeat) {
    photo = true;
    message = "I took and kept a pond photo.";
  }
});

draw();