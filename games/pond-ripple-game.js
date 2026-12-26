const screen = document.getElementById("screen");
const ctx = screen.getContext("2d");
const moth = { x: screen.width * 0.35, y: screen.height * 0.72 };
const fish = { x: screen.width * 0.72, y: screen.height * 0.73, direction: 1, resting: 0 };
const ripples = [];
const cricketRings = [];
let fishCount = 0;
let cricketCount = 0;
let frame = 0;
let message = "Pond at night. Arrows move. Space makes a ripple. C listens.";

function drawMoth() {
  ctx.save();
  ctx.translate(moth.x, moth.y);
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
  ctx.moveTo(-5, -5);
  ctx.lineTo(-8, -15);
  ctx.lineTo(0, -8);
  ctx.moveTo(5, -5);
  ctx.lineTo(8, -15);
  ctx.lineTo(0, -8);
  ctx.moveTo(-3, -8);
  ctx.quadraticCurveTo(-8, -18, -11, -20);
  ctx.moveTo(3, -8);
  ctx.quadraticCurveTo(8, -18, 11, -20);
  ctx.stroke();
  ctx.fillStyle = "#eef6ed";
  ctx.globalAlpha = 0.65 + Math.sin(frame / 12) * 0.25;
  ctx.beginPath();
  ctx.arc(-11, -20, 3, 0, Math.PI * 2);
  ctx.arc(11, -20, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#263b45";
  ctx.fillRect(-6, 10, 4, 5);
  ctx.fillRect(2, 10, 4, 5);
  ctx.restore();
}

function drawFish() {
  if (fish.resting > 0) {
    fish.resting--;
    return;
  }
  fish.x += fish.direction * 0.65;
  if (fish.x > screen.width - 35 || fish.x < 35) fish.direction *= -1;
  fish.y = screen.height * 0.73 + Math.sin(frame / 34) * 8;
  ctx.save();
  ctx.translate(fish.x, fish.y);
  ctx.scale(fish.direction, 1);
  ctx.fillStyle = "#b7c6a2";
  ctx.beginPath();
  ctx.ellipse(0, 0, 13, 6, 0, 0, Math.PI * 2);
  ctx.moveTo(-12, 0);
  ctx.lineTo(-20, -6);
  ctx.lineTo(-20, 6);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#b7c6a2";
  ctx.beginPath();
  ctx.moveTo(10, 2);
  ctx.lineTo(16, 5);
  ctx.moveTo(10, -2);
  ctx.lineTo(16, -5);
  ctx.stroke();
  ctx.fillStyle = "#172b35";
  ctx.beginPath();
  ctx.arc(7, -1, 1.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const dx = moth.x - fish.x;
  const dy = moth.y - fish.y;
  if (dx * dx + dy * dy < 23 * 23) {
    fishCount++;
    fish.resting = 90;
    fish.x = 35 + Math.random() * (screen.width - 70);
    message = "A catfish! I caught one and let the pond grow quiet.";
    ripples.push({ x: fish.x, y: fish.y, size: 4, maxSize: 70 });
  }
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
  ctx.fillText(`Catfish: ${fishCount}   Cricket chirps heard: ${cricketCount}`, 16, 72);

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
    const alpha = Math.max(0, 1 - ripple.size / ripple.maxSize);
    ctx.beginPath();
    ctx.ellipse(ripple.x, ripple.y, ripple.size, ripple.size * 0.35, 0, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(210, 235, 226, ${alpha})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ripple.size++;
    if (ripple.size > ripple.maxSize) ripples.splice(i, 1);
  }

  for (let i = cricketRings.length - 1; i >= 0; i--) {
    const ring = cricketRings[i];
    const alpha = Math.max(0, 1 - ring.size / 34);
    ctx.beginPath();
    ctx.arc(ring.x, ring.y, ring.size, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(221, 226, 165, ${alpha})`;
    ctx.stroke();
    ring.size += 0.7;
    if (ring.size > 34) cricketRings.splice(i, 1);
  }

  drawFish();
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
  moth.x = Math.max(18, Math.min(screen.width - 18, moth.x));
  moth.y = Math.max(100, Math.min(screen.height - 18, moth.y));
  if (event.repeat) return;
  if (event.code === "Space") {
    ripples.push({ x: moth.x, y: moth.y, size: 4, maxSize: 90 });
    message = "A ripple spreads. I wait and watch.";
  }
  if (event.code === "KeyC") {
    cricketCount++;
    cricketRings.push({ x: screen.width * 0.78, y: screen.height * 0.53, size: 2 });
    message = "Crickets sound outside. I stop and listen.";
  }
});

requestAnimationFrame(draw);