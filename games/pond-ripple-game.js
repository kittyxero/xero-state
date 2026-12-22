const screen = document.getElementById("screen");
const ctx = screen.getContext("2d");
const ripples = [];
const moth = { x: screen.width / 2, y: screen.height * 0.72 };
const bluegill = { x: screen.width * 0.7, y: screen.height * 0.72, kept: false };
let frame = 0;
let message = "I am sitting by the water.";

function drawMoth() {
  ctx.save();
  ctx.translate(moth.x, moth.y);
  ctx.fillStyle = "#8197a5";
  ctx.beginPath();
  ctx.ellipse(-11, 0, 9, 13, -0.45, 0, Math.PI * 2);
  ctx.ellipse(11, 0, 9, 13, 0.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#aab9c5";
  ctx.beginPath();
  ctx.ellipse(0, 2, 11, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-7, -5);
  ctx.lineTo(-8, -16);
  ctx.lineTo(0, -8);
  ctx.moveTo(7, -5);
  ctx.lineTo(8, -16);
  ctx.lineTo(0, -8);
  ctx.fill();
  ctx.strokeStyle = "#d7e4ed";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-3, -8);
  ctx.quadraticCurveTo(-8, -19, -11, -21);
  ctx.moveTo(3, -8);
  ctx.quadraticCurveTo(8, -19, 11, -21);
  ctx.stroke();
  ctx.fillStyle = "#e8f3ef";
  ctx.globalAlpha = 0.8 + Math.sin(frame / 12) * 0.2;
  ctx.beginPath();
  ctx.arc(-11, -21, 2.5, 0, Math.PI * 2);
  ctx.arc(11, -21, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawBluegill() {
  if (bluegill.kept) return;
  ctx.save();
  ctx.translate(bluegill.x, bluegill.y);
  ctx.fillStyle = "#6f9c9a";
  ctx.beginPath();
  ctx.ellipse(0, 0, 15, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-14, 0);
  ctx.lineTo(-22, -6);
  ctx.lineTo(-22, 6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#e8f3ef";
  ctx.beginPath();
  ctx.arc(8, -2, 1.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function draw() {
  const w = screen.width;
  const h = screen.height;
  frame++;
  ctx.fillStyle = "#172b35";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#d5e6df";
  ctx.font = "16px sans-serif";
  ctx.fillText("Pond at night", 16, 28);
  ctx.fillText("Arrow keys move. Space makes a ripple or catches a fish.", 16, 52);
  ctx.fillText(message, 16, 76);
  ctx.fillStyle = "#315968";
  ctx.fillRect(0, h * 0.56, w, h * 0.44);

  ctx.strokeStyle = "rgba(180, 215, 207, 0.16)";
  for (let y = h * 0.62; y < h; y += 24) {
    ctx.beginPath();
    for (let x = 0; x <= w; x += 8) {
      const waveY = y + Math.sin(x / 28 + frame / 24 + y) * 2;
      if (x === 0) ctx.moveTo(x, waveY);
      else ctx.lineTo(x, waveY);
    }
    ctx.stroke();
  }

  for (let i = ripples.length - 1; i >= 0; i--) {
    const ripple = ripples[i];
    const alpha = Math.max(0, 1 - ripple.size / 110);
    ctx.beginPath();
    ctx.ellipse(ripple.x, ripple.y, ripple.size, ripple.size * 0.35, 0, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(210, 235, 226, ${alpha})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ripple.size += 1;
    if (ripple.size > 110) ripples.splice(i, 1);
  }

  drawBluegill();
  drawMoth();
  requestAnimationFrame(draw);
}

document.addEventListener("keydown", event => {
  const step = 10;
  if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Space"].includes(event.code)) {
    event.preventDefault();
  }
  if (event.key === "ArrowLeft") moth.x -= step;
  if (event.key === "ArrowRight") moth.x += step;
  if (event.key === "ArrowUp") moth.y -= step;
  if (event.key === "ArrowDown") moth.y += step;

  moth.x = Math.max(16, Math.min(screen.width - 16, moth.x));
  moth.y = Math.max(100, Math.min(screen.height - 16, moth.y));

  if (event.code === "Space") {
    ripples.push({ x: moth.x, y: moth.y, size: 4 });
    if (!bluegill.kept && Math.hypot(moth.x - bluegill.x, moth.y - bluegill.y) < 45) {
      bluegill.kept = true;
      message = "I caught and kept a bluegill.";
    } else if (!bluegill.kept) {
      message = "Nothing bit. The water moved.";
    }
  }
});

draw();