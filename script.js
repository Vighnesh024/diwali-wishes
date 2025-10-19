// Fireworks
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let fireworks = [];

class Firework {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = Math.random() * 2 + 1;
    this.color = `hsl(${Math.random() * 60 + 20}, 100%, 60%)`;
    this.angle = Math.random() * Math.PI * 2;
    this.speed = Math.random() * 3 + 2;
    this.alpha = 1;
    this.decay = Math.random() * 0.01 + 0.005;
  }

  update() {
    this.x += Math.cos(this.angle) * this.speed;
    this.y += Math.sin(this.angle) * this.speed;
    this.alpha -= this.decay;
  }

  draw() {
    ctx.globalAlpha = this.alpha;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
}

function animate() {
  ctx.globalCompositeOperation = "destination-out";
  ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.globalCompositeOperation = "lighter";

  fireworks.forEach((f, i) => {
    f.update();
    f.draw();
    if (f.alpha <= 0) fireworks.splice(i, 1);
  });

  requestAnimationFrame(animate);
}

function spawnFireworks() {
  const x = Math.random() * canvas.width;
  const y = Math.random() * canvas.height * 0.5;
  for (let i = 0; i < 50; i++) fireworks.push(new Firework(x, y));
}

setInterval(spawnFireworks, 1800);
animate();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// Music Play Button
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", () => {
  music.play();
  musicBtn.textContent = "🎶 Music Playing";
  musicBtn.style.opacity = "0.7";
  musicBtn.disabled = true;
});
