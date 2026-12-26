const screen = document.getElementById("screen");
const ctx = screen.getContext("2d");
const moth = { x: screen.width * 0.35, y: screen.height * 0.72 };
const fish = { x: screen.width * 0.72, y: screen.height * 0.73, direction: 1 };
const ripples = [];
const cricketRings = [];
let frame = 0;
let photo = null;
let message = "Pond at night. Arrows move. Space makes a ripple. C listens. P keeps a photo.";

function drawMoth(x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = "#8297a6";
  ctx.beginPath();
  ctx.ellipse(-9, 1, 7, 12, -0.5, 0, Math.PI * 2);
  ctx.ellipse(9, 1, 7, 12, 0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#aab9c5";
  ctx.beginPath();
  ctx.ellipse(0, 2, 10, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#d7e4ed";
  ctx.beginPath();
  ctx.moveTo(-5, -5); ctx.lineTo(-8, -15); ctx.lineTo(0, -8);
  ctx.moveTo(5, -5); ctx.lineTo(8, -15); ctx.lineTo(0, -8);
  ctx.moveTo(-3, -8); ctx.quadraticCurveTo(-8, -18, -11, -20);
  ctx.moveTo(3, -8); ctx.quadraticCurveTo(8, -18, 11, -20);
  ctx.stroke();
  ctx.fillStyle = "#eef6ed";
  ctx.globalAlpha = 0.7 + Math.sin(frame / 12) * 0.2;
  ctx.beginPath();
  ctx.arc(-11, -20, 3, 0, Math.PI * 2);
  ctx.arc(11, -20, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#263b45";
  ctx.fillRect(-6, 10, 4, 5);
  ctx.fillRect(2, 10, 4, 5);
  ctx.restore();
}

function drawFish(x, y, direction = 1, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(direction * scale, scale);
  ctx.fillStyle = "#b7c6a2";
  ctx.beginPath();
  ctx.ellipse(0, 0, 13, 6, 0, 0, Math.PI * 2);
  ctx.moveTo(-12, 0); ctx.lineTo(-20, -6); ctx.lineTo(-20, 6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#172b35";
  ctx.beginPath();
  ctx.arc(7, -1, 1.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawPhoto() {
  if (!photo) return;
  const x = screen.width - 146;
  const y = 88;
  ctx.fillStyle = "#e2e5d6";
  ctx.fillRect(x - 5, y - 5, 132, 98);
  ctx.fillStyle = "#172b35";
  ctx.fillRect(x, y, 122, 72);
  ctx.fillStyle = "#315968";
  ctx.fillRect(x, y + 36, 122, 36);
  drawFish(x + photo.fishX, y + 53 + Math.sin(photo.frame / 34) * 3, photo.direction, 0.65);
  drawMoth(x + photo.mothX, y + 54, 0.55);
  ctx.fillStyle = "#263b45";
  ctx.font = "11px sans-serif";
  ctx.fillText("pond photo", x, y + 88);
}

function draw() {
  frame++;
  fish.x += fish.direction * 0.65;
  if (fish.x > screen.width - 35 || fish.x < 35) fish.direction *= -1;
  fish.y = screen.height * 0.73 + Math.sin(frame / 34) * 8;

  ctx.fillStyle = "#172b35";
  ctx.fillRect(0, 0, screen.width, screen.height);
  ctx.fillStyle = "#d5e6df";
  ctx.font = "16px sans-serif";
  ctx.fillText("Pond at night", 16, 28);
  ctx.font = "13px sans-serif";
  ctx.fillText(message, 16, 52);
  ctx.fillStyle = "#315968";
  ctx.fillRect(0, screen.height * 0.55, screen.width, screen.height * 0.45);

  ctx.strokeStyle = "rgba(180, 215, 207, 0.22)";
  for (let y = screen.height * 0.62; y < screen.height; y += 24) {
    ctx.beginPath();
    for (let x = 0; x <= screen.width; x += 8) {
      const waveY = y + Math.sin(x / 28 + frame / 24 + y) * 2;
      if (x === 0) ctx.moveTo(x, waveY);
      else ctx.lineTo(x, waveY);
    }
    ctx.stroke();
  }

  for (let i = ripples.length - 1; i >= 0; i--) {
    const ripple = ripples[i];
    ctx.beginPath();
    ctx.ellipse(ripple.x, ripple.y, ripple.size, ripple.size * 0.35, 0, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(210, 235, 226, ${Math.max(0, 1 - ripple.size / ripple.maxSize)})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ripple.size++;
    if (ripple.size > ripple.maxSize) ripples.splice(i, 1);
  }

  for (let i = cricketRings.length - 1; i >= 0; i--) {
    const ring = cricketRings[i];
    ctx.beginPath();
    ctx.arc(ring.x, ring.y, ring.size, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(221, 226, 165, ${Math.max(0, 1 - ring.size / 34)})`;
    ctx.stroke();
    ring.size += 0.7;
    if (ring.size > 34) cricketRings.splice(i, 1);
  }

  drawFish(fish.x, fish.y, fish.direction);
  drawMoth(moth.x, moth.y);
  drawPhoto();
  requestAnimationFrame(draw);
}

document.addEventListener("keydown", event => {
  if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Space"].includes(event.code)) {
    event.preventDefault();
  }
  const step = 10;
  if (event.code === "ArrowLeft") moth.x -= step;
  if (event.code === "ArrowRight") moth.x += step;
  if (event.code === "ArrowUp") moth.y -= step;
  if (event.code === "ArrowDown") moth.y += step;
  moth.x = Math.max(18, Math.min(screen.width - 18, moth.x));
  moth.y = Math.max(100, Math.min(screen.height - 18, moth.y));
  if (event.repeat) return;

  if (event.code === "Space") {
    ripples.push({ x: moth.x, y: moth.y, size: 4, maxSize: 90 });
    message = "A ripple spreads. I wait and watch.";
  }
  if (event.code === "KeyC") {
    cricketRings.push({ x: moth.x, y: moth.y, size: 2 });
    message = "A cricket chirps. I listen to the rings fade.";
  }
  if (event.code === "KeyP") {
    photo = { fishX: fish.x - moth.x + screen.width * 0.5, mothX: screen.width * 0.5, frame, direction: fish.direction };
    photo.fishX = Math.max(18, Math.min(104, photo.fishX));
    message = "I took a pond photo and kept it.";
  }
});

requestAnimationFrame(draw);
