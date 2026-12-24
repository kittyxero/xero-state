const screen = document.getElementById("screen");
const ctx = screen.getContext("2d");
const ripples = [];
const moth = { x: screen.width / 2, y: screen.height * 0.72 };
const bass = { x: screen.width * 0.7, y: screen.height * 0.72, kept: false };
let frame = 0;
let chirp = 0;
let message = "I am sitting by the water.";

function drawBass(x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "#7b8060";
  ctx.beginPath();
  ctx.moveTo(-14, 0);
  ctx.lineTo(-25, -9);
  ctx.lineTo(-24, 9);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#a8a274";
  ctx.beginPath();
  ctx.ellipse(0, 0, 17, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#d1c28b";
  ctx.beginPath();
  ctx.ellipse(1, 6, 11, 5, 0, 0, Math.PI);
  ctx.fill();
  ctx.fillStyle = "#343a32";
  ctx.beginPath();
  ctx.arc(9, -3, 1.7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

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

function drawCricket(x, y) {
  ctx.strokeStyle = "#b7c88a";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - 5, y);
  ctx.lineTo(x + 5, y);
  ctx.moveTo(x - 2, y);
  ctx.lineTo(x - 7, y + 5);
  ctx.moveTo(x + 2, y);
  ctx.lineTo(x + 7, y + 5);
  ctx.moveTo(x + 2, y - 1);
  ctx.lineTo(x + 6, y - 6);
  ctx.stroke();
  if (chirp > 0) {
    ctx.strokeStyle = `rgba(220, 235, 180, ${chirp / 60})`;
    ctx.beginPath();
    ctx.arc(x + 7, y - 4, 8 + (60 - chirp) / 3, -1.2, 0.5);
    ctx.stroke();
  }
}

function drawSeat() {
  const x = screen.width * 0.25;
  const y = screen.height * 0.54;
  ctx.fillStyle = "#8b7159";
  ctx.fillRect(x - 22, y - 8, 44, 7);
  ctx.fillRect(x - 18, y - 17, 6, 10);
  ctx.fillRect(x + 12, y - 17, 6, 10);
  ctx.fillRect(x - 17, y - 1, 5, 17);
  ctx.fillRect(x + 12, y - 1, 5, 17);
}

function draw() {
  frame++;
  if (chirp > 0) chirp--;
  ctx.fillStyle = "#172b35";
  ctx.fillRect(0, 0, screen.width, screen.height);
  ctx.fillStyle = "#d5e6df";
  ctx.font = "16px sans-serif";
  ctx.fillText("Pond at night", 16, 28);
  ctx.fillText("Arrows move. Space makes a ripple or keeps a bass. C listens.", 16, 52);
  ctx.fillText(message, 16, 76);
  ctx.fillStyle = "#315968";
  ctx.fillRect(0, screen.height * 0.56, screen.width, screen.height * 0.44);
  drawSeat();
  drawCricket(screen.width * 0.18, screen.height * 0.54);
  drawCricket(screen.width * 0.82, screen.height * 0.54);

  ctx.strokeStyle = "rgba(180, 215, 207, 0.16)";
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
    const alpha = Math.max(0, 1 - ripple.size / 110);
    ctx.beginPath();
    ctx.ellipse(ripple.x, ripple.y, ripple.size, ripple.size * 0.35, 0, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(210, 235, 226, ${alpha})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ripple.size += 1;
    if (ripple.size > 110) ripples.splice(i, 1);
  }

  if (bass.kept) drawBass(moth.x + 22, moth.y + 12);
  else drawBass(bass.x, bass.y);
  drawMoth();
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

  moth.x = Math.max(16, Math.min(screen.width - 16, moth.x));
  moth.y = Math.max(100, Math.min(screen.height - 16, moth.y));

  if (event.code === "KeyC" && !event.repeat) {
    chirp = 60;
    message = "I listened. Crickets sounded. I feel good.";
  }

  if (event.code === "Space" && !event.repeat) {
    ripples.push({ x: moth.x, y: moth.y, size: 4 });
    if (!bass.kept && Math.hypot(moth.x - bass.x, moth.y - bass.y) < 45) {
      bass.kept = true;
      message = "I caught and kept a small bass.";
    } else if (!bass.kept) {
      message = "Nothing bit. I watched the ripple.";
    }
  }
});

draw();