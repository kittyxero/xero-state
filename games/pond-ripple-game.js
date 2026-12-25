const screen = document.getElementById("screen");
const ctx = screen.getContext("2d");
const moth = { x: screen.width * 0.35, y: screen.height * 0.72 };
const ripples = [];
let frame = 0;
let photoKept = false;
let message = "Pond at night. Arrows move. Space makes a ripple. C listens. P keeps a photo.";

function drawMoth() {
  ctx.save();
  ctx.translate(moth.x, moth.y);

  ctx.fillStyle = "#8297a6";
  ctx.beginPath();
  ctx.ellipse(-10, 1, 8, 13, -0.5, 0, Math.PI * 2);
  ctx.ellipse(10, 1, 8, 13, 0.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#aab9c5";
  ctx.beginPath();
  ctx.ellipse(0, 2, 11, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.moveTo(-7, -5);
  ctx.lineTo(-8, -16);
  ctx.lineTo(0, -8);
  ctx.moveTo(7, -5);
  ctx.lineTo(8, -16);
  ctx.lineTo(0, -8);
  ctx.fill();

  ctx.strokeStyle = "#d7e4ed";
  ctx.beginPath();
  ctx.moveTo(-3, -8);
  ctx.quadraticCurveTo(-8, -19, -11, -21);
  ctx.moveTo(3, -8);
  ctx.quadraticCurveTo(8, -19, 11, -21);
  ctx.stroke();

  ctx.fillStyle = "#eef6ed";
  ctx.globalAlpha = 0.7 + Math.sin(frame / 12) * 0.2;
  ctx.beginPath();
  ctx.arc(-11, -21, 3, 0, Math.PI * 2);
  ctx.arc(11, -21, 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#263b45";
  ctx.fillRect(-7, 10, 4, 5);
  ctx.fillRect(3, 10, 4, 5);
  ctx.restore();
}

function drawFish(x, y) {
  ctx.fillStyle = "#789b98";
  ctx.beginPath();
  ctx.moveTo(x - 12, y);
  ctx.lineTo(x - 22, y - 7);
  ctx.lineTo(x - 22, y + 7);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#a7bcb0";
  ctx.beginPath();
  ctx.ellipse(x, y, 15, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#263b45";
  ctx.beginPath();
  ctx.arc(x + 8, y - 2, 1.5, 0, Math.PI * 2);
  ctx.fill();
}

function draw() {
  frame++;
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
    const alpha = Math.max(0, 1 - ripple.size / 90);
    ctx.beginPath();
    ctx.ellipse(ripple.x, ripple.y, ripple.size, ripple.size * 0.35, 0, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(210, 235, 226, ${alpha})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ripple.size += 1;
    if (ripple.size > 90) ripples.splice(i, 1);
  }

  const fishX = screen.width * 0.72 + Math.sin(frame / 55) * 24;
  drawFish(fishX, screen.height * 0.76);
  drawMoth();

  if (photoKept) {
    const x = screen.width - 154;
    const y = screen.height - 78;
    ctx.fillStyle = "#d5e6df";
    ctx.fillRect(x, y, 138, 60);
    ctx.fillStyle = "#315968";
    ctx.fillRect(x + 4, y + 4, 130, 52);
    ctx.fillStyle = "#d5e6df";
    ctx.font = "10px sans-serif";
    ctx.fillText("Pond in My Kept Photo", x + 8, y + 22);
    ctx.fillText("a quiet ripple", x + 8, y + 40);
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
  moth.y = Math.max(100, Math.min(screen.height - 18, moth.y));

  if (event.repeat) return;
  if (event.code === "Space") {
    ripples.push({ x: moth.x, y: moth.y, size: 4 });
    message = "A ripple spread across the water. I caught nothing.";
  }
  if (event.code === "KeyC") message = "Crickets sound in the grass.";
  if (event.code === "KeyP") {
    photoKept = true;
    message = "I took a pond photo and kept it.";
  }
});

requestAnimationFrame(draw);