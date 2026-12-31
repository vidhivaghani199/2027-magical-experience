
const screens = document.querySelectorAll(".screen");

function showScreen(id) {
  screens.forEach(screen => screen.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.getElementById("enterButton").addEventListener("click", () => {
  showScreen("selection");
});

// Different funny surprises for each choice
const experiences = {
  courage: {
    eyebrow: "YOUR COURAGE REPORT",
    symbol: "♜",
    title: "BRAVERY LEVEL: UNLOCKED!",
    intro: "Congratulations! You're entering 2027 with courage.",
    points: [
      "Fear: still present.",
      "Confidence: loading...",
      "Overthinking: unfortunately premium.",
      "Giving up: not included in this package."
    ],
    punchline: "GO FACE 2027. IT HAS NO IDEA WHO'S COMING."
  },

  discovery: {
    eyebrow: "YOUR EXPLORATION REPORT",
    symbol: "✧",
    title: "NEW DISCOVERIES AWAIT!",
    intro: "Your 2027 exploration package includes:",
    points: [
      "365 days of unexpected plot twists.",
      "New places and new faces.",
      "Finding things you weren't even looking for.",
      "Occasionally forgetting why you entered a room."
    ],
    punchline: "EXPLORATION MODE: ON. MAP: MISSING."
  },

  freedom: {
    eyebrow: "YOUR FREEDOM REPORT",
    symbol: "♧",
    title: "FREEDOM ACTIVATED!",
    intro: "This year, you're free to:",
    points: [
      "Follow your dreams.",
      "Ignore unnecessary drama.",
      "Make your own decisions.",
      "Still answer: What are you doing with your life?"
    ],
    punchline: "FREE SPIRIT. FULL RESPONSIBILITIES."
  },

  creation: {
    eyebrow: "YOUR CREATIVE REPORT",
    symbol: "✿",
    title: "CREATIVE MODE: ON!",
    intro: "Your 2027 creative package includes:",
    points: [
      "1,000 new ideas.",
      "Unlimited imagination.",
      "999 unfinished projects.",
      "Motivation arriving whenever it feels like it."
    ],
    punchline: "IDEAS: FULL. EXECUTION: UNDER MAINTENANCE."
  }
};

document.querySelectorAll(".choice-card").forEach(button => {
  button.addEventListener("click", () => {
    const choice = button.dataset.choice;
    const experience = experiences[choice];

    document.getElementById("funnyEyebrow").textContent =
      experience.eyebrow;

    document.getElementById("funnySymbol").textContent =
      experience.symbol;

    document.getElementById("funnyTitle").textContent =
      experience.title;

    document.getElementById("funnyIntro").textContent =
      experience.intro;

    document.getElementById("funnyPunchline").textContent =
      experience.punchline;

    const list = document.getElementById("funnyList");
    list.innerHTML = "";

    experience.points.forEach(point => {
      const item = document.createElement("p");
      item.textContent = point;
      list.appendChild(item);
    });

    showScreen("funny");
  });
});

// Move from funny page to magical finale
document.getElementById("wishButton").addEventListener("click", () => {
  showScreen("finale");
  startFireworks();
});

// Start again
document.getElementById("restartButton").addEventListener("click", () => {
  stopFireworks();
  showScreen("welcome");
});

// ----------------------------------
// FIREWORKS AND FLOATING PARTICLES
// ----------------------------------

const canvas = document.getElementById("effects");
const ctx = canvas.getContext("2d");

let width = 0;
let height = 0;
let fireworks = [];
let particles = [];
let animationFrame = null;
let fireworkTimer = null;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;

  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

class Particle {
  constructor(x, y, color, speed, angle, size = 2) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.speed = speed;
    this.angle = angle;
    this.size = size;
    this.alpha = 1;
    this.decay = 0.012 + Math.random() * 0.012;
    this.gravity = 0.035 + Math.random() * 0.025;
  }

  update() {
    this.x += Math.cos(this.angle) * this.speed;
    this.y += Math.sin(this.angle) * this.speed;
    this.speed *= 0.985;
    this.y += this.gravity;
    this.alpha -= this.decay;
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = Math.max(0, this.alpha);
    ctx.fillStyle = this.color;
    ctx.shadowBlur = 12;
    ctx.shadowColor = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function launchFirework() {
  const x = width * (0.15 + Math.random() * 0.7);
  const y = height * (0.12 + Math.random() * 0.45);

  const colors = [
    "#f5d18d",
    "#e8a6d8",
    "#a9b9ff",
    "#ffffff",
    "#c9a6ff"
  ];

  const color = colors[Math.floor(Math.random() * colors.length)];

  for (let i = 0; i < 65; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1.5 + Math.random() * 4;

    particles.push(
      new Particle(x, y, color, speed, angle, 1 + Math.random() * 1.5)
    );
  }
}

function animateFireworks() {
  ctx.clearRect(0, 0, width, height);

  particles.forEach(particle => {
    particle.update();
    particle.draw();
  });

  particles = particles.filter(particle => particle.alpha > 0);

  animationFrame = requestAnimationFrame(animateFireworks);
}

function startFireworks() {
  stopFireworks();

  particles = [];
  animateFireworks();

  // Initial burst
  for (let i = 0; i < 5; i++) {
    setTimeout(launchFirework, i * 350);
  }

  // More fireworks throughout the finale
  fireworkTimer = setInterval(() => {
    launchFirework();
  }, 900);
}

function stopFireworks() {
  if (fireworkTimer) {
    clearInterval(fireworkTimer);
    fireworkTimer = null;
  }

  if (animationFrame) {
    cancelAnimationFrame(animationFrame);
    animationFrame = null;
  }

  particles = [];
  ctx.clearRect(0, 0, width, height);
}
