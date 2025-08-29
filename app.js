var gravityEl = document.getElementById('gravity');
var dragEl = document.getElementById('drag');
var bounceEl = document.getElementById('bounce');
var spawnEl = document.getElementById('spawn');
var spawnBtn = document.getElementById('spawn-btn');
var clearBtn = document.getElementById('clear-btn');
var statsEl = document.getElementById('stats');
var canvas = document.getElementById('world');
var ctx = canvas.getContext('2d');

var particles = [];
var colors = ['#93c5fd', '#fca5a5', '#86efac', '#fde68a', '#c4b5fd', '#67e8f9'];

spawnBtn.onclick = function () {
  spawnBurst(clamp(parseInt(spawnEl.value, 10), 1, 200, 35));
};

clearBtn.onclick = function () {
  particles = [];
};

canvas.addEventListener('click', function (e) {
  var rect = canvas.getBoundingClientRect();
  var x = ((e.clientX - rect.left) / rect.width) * canvas.width;
  var y = ((e.clientY - rect.top) / rect.height) * canvas.height;
  spawnAt(x, y, 25);
});

spawnBurst(40);
requestAnimationFrame(loop);

function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}

function update() {
  var g = parseFloat(gravityEl.value);
  var drag = parseFloat(dragEl.value);
  var bounce = parseFloat(bounceEl.value);

  for (var i = particles.length - 1; i >= 0; i--) {
    var p = particles[i];

    p.vy += g;
    p.vx *= drag;
    p.vy *= drag;

    p.x += p.vx;
    p.y += p.vy;

    if (p.x - p.r < 0) {
      p.x = p.r;
      p.vx = Math.abs(p.vx) * bounce;
    }
    if (p.x + p.r > canvas.width) {
      p.x = canvas.width - p.r;
      p.vx = -Math.abs(p.vx) * bounce;
    }
    if (p.y - p.r < 0) {
      p.y = p.r;
      p.vy = Math.abs(p.vy) * bounce;
    }
    if (p.y + p.r > canvas.height) {
      p.y = canvas.height - p.r;
      p.vy = -Math.abs(p.vy) * bounce;
    }

    p.life -= 1;
    if (p.life <= 0 || (Math.abs(p.vx) + Math.abs(p.vy) < 0.03 && p.y + p.r >= canvas.height - 1)) {
      particles.splice(i, 1);
    }
  }

  statsEl.textContent = 'Particles: ' + particles.length;
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (var i = 0; i < particles.length; i++) {
    var p = particles[i];
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.globalAlpha = Math.max(0.12, p.life / 400);
    ctx.fill();
  }

  ctx.globalAlpha = 1;
}

function spawnBurst(count) {
  spawnAt(canvas.width * 0.5, canvas.height * 0.25, count);
}

function spawnAt(x, y, count) {
  for (var i = 0; i < count; i++) {
    var speed = 1 + Math.random() * 6;
    var angle = Math.random() * Math.PI * 2;

    particles.push({
      x: x + (Math.random() - 0.5) * 20,
      y: y + (Math.random() - 0.5) * 20,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2,
      r: 2 + Math.random() * 5,
      life: 220 + Math.floor(Math.random() * 240),
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
}

function clamp(n, min, max, fallback) {
  if (isNaN(n)) return fallback;
  if (n < min) return min;
  if (n > max) return max;
  return n;
}
