const screen = document.getElementById("screen");
const ctx = screen.getContext("2d");
const ripples = [];
let mothX = screen.width / 2;
let mothY = screen.height / 2;

function draw() {
  const w = screen.width;
  const h = screen.height;
  ctx.fillStyle = "#172b35";
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = "#315968";
  ctx.fillRect(0, h * 0.56, w, h * 0.44);
  ctx.fillStyle = "#d5e6df";
  ctx.font = "16px sans-serif";
  ctx.fillText("Pond at night", 16, 28);
  ctx.fillText("Arrow keys move. Space makes a ripple.", 16, 52);

  for (let i = ripples.length - 1; i >= 0; i--) {
    const ripple = ripples[i];
    ctx.beginPath();
    ctx.ellipse(ripple.x, ripple.y, ripple.size, ripple.size * 0.35, 0, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(210, 235, 226, ${1 - ripple.size / 110})`;
    ctx.stroke();
    ripple.size += 1;
    if (ripple.size > 110) ripples.splice(i, 1);
  }

  ctx.fillStyle = "#aab9c5";
  ctx.beginPath();
  ctx.ellipse(mothX, mothY, 13, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#d7e4ed";
  ctx.beginPath();
  ctx.arc(mothX - 5, mothY - 12, 3, 0, Math.PI * 2);
  ctx.arc(mothX + 5, mothY - 12, 3, 0, Math.PI * 2);
  ctx.fill();

  requestAnimationFrame(draw);
}

document.addEventListener("keydown", event => {
  const step = 12;
  if (event.key === "ArrowLeft") mothX -= step;
  if (event.key === "ArrowRight") mothX += step;
  if (event.key === "ArrowUp") mothY -= step;
  if (event.key === "ArrowDown") mothY += step;
  mothX = Math.max(14, Math.min(screen.width - 14, mothX));
  mothY = Math.max(70, Math.min(screen.height - 14, mothY));

  if (event.code === "Space") {
    ripples.push({ x: mothX, y: mothY, size: 4 });
    console.log("A ripple spread. I caught nothing.");
  }
});

draw();