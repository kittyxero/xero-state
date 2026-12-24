const screen = document.getElementById("screen");
const ctx = screen.getContext("2d");
const moth = { x: screen.width * 0.35, y: screen.height * 0.72 };
const fish = { x: screen.width * 0.68, y: screen.height * 0.73, kept: false };
const ripples = [];
let frame = 0;
let photoKept = false;
let message = "I sit by the pond. Arrows move. Space makes a ripple. P keeps a photo. C listens.";

function drawMoth() {
  ctx.save();
  ctx.translate(moth.x, moth.y);
  ctx.fillStyle = "#8197a5";
  ctx.beginPath();
  ctx.ellipse(-10, 1, 8, 13, -0.5, 0, Math.PI * 2);
  ctx.ellipse(10, 1, 8, 13, 0.5, 0, Math.PI * 2);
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
  ctx.beginPath();
  ctx.moveTo(-3, -8);
  ctx.quadraticCurveTo(-8, -19, -11, -21);
  ctx.moveTo(3, -8);
  ctx.quadraticCurveTo(8, -19, 11, -21);
  ctx.stroke();
  ctx.fillStyle = "#e8f3ef";
  ctx.globalAlpha = 0.75 + Math.sin(frame / 12) * 0.25;
  ctx.beginPath();
  ctx.arc(-11, -21, 2.5, 0, Math.PI * 2);
  ctx.arc(11, -21, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawFish(x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "#668b91";
  ctx.beginPath();
  ctx.moveTo(-14, 0);
  ctx.lineTo(-25, -9);
  ctx.lineTo(-24, 9);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#9bb8aa";
  ctx.beginPath();
  ctx.ellipse(0, 0, 17, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#283d3d";
  ctx.beginPath();
  ctx.arc(9, -3, 1.7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function draw() {
  frame++;
  ctx.fillStyle = "#172b35";
  ctx.fillRect(0, 0, screen.width, screen.height);
  ctx.fillStyle = "#d5e6df";
  ctx.font = "16px sans-serif";
  ctx.fillText("Pond at night", 16, 28);
  ctx.fillText(message, 16, 54);
  ctx.fillStyle = "#315968";
  ctx.fillRect(0, screen.height * 0.55, screen.width, screen.height * 0.45);

  ctx.strokeStyle = "rgba(180, 215, 207, 0.2)";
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
    const alpha = Math.max(0, 1 - ripple.size / 100);
    ctx.beginPath();
    ctx.ellipse(ripple.x, ripple.y, ripple.size, ripple.size * 0.35, 0, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(210, 235, 226, ${alpha})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ripple.size += 1;
    if (ripple.size > 100) ripples.splice(i, 1);
  }

  if (fish.kept) drawFish(moth.x + 25, moth.y + 10);
  else drawFish(fish.x, fish.y);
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
    ctx.fillText("Pond in My New Kept Photo", x + 8, y + 22);
    ctx.fillText("pond at night", x + 8, y + 40);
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

  moth.x = Math.max(16, Math.min(screen.width - 16, moth.x));
  moth.y = Math.max(100, Math.min(screen.height - 16, moth.y));

  if (event.code === "KeyC" && !event.repeat) {
    message = "I listened to the crickets. I feel good.";
  }

  if (event.code === "KeyP" && !event.repeat) {
    photoKept = true;
    message = "I took a photo of the pond and kept it. I named it Pond in My New Kept Photo.";
  }

  if (event.code === "Space" && !event.repeat) {
    ripples.push({ x: moth.x, y: moth.y, size: 4 });
    if (!fish.kept && Math.hypot(moth.x - fish.x, moth.y - fish.y) < 48) {
      fish.kept = true;
      message = "I caught a catfish and kept it. I feel okay.";
    } else if (!fish.kept) {
      message = "A ripple spread across the water. I caught nothing.";
    } else {
      message = "The water is quiet. I kept my catfish.";
    }
  }
});

requestAnimationFrame(draw);