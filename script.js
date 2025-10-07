// Typing effect
const roles = ["Web Developer", "ETHICAL HACKER", "CYBER SECURITY PROFESSIONAL"];
let i = 0,
  j = 0,
  currentRole = "",
  isDeleting = false;
const typedText = document.querySelector(".typed-text");
function typeEffect() {
  currentRole = roles[i];
  if (isDeleting) {
    typedText.textContent = currentRole.substring(0, j--);
    if (j < 0) {
      isDeleting = false;
      i = (i + 1) % roles.length;
    }
  } else {
    typedText.textContent = currentRole.substring(0, j++);
    if (j === currentRole.length) isDeleting = true;
  }
  setTimeout(typeEffect, isDeleting ? 80 : 150);
}
typeEffect();

// Navbar highlight
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");
window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 60;
    if (scrollY >= sectionTop) current = section.getAttribute("id");
  });
  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current)
      link.classList.add("active");
  });
});

// Particle Background
const canvas = document.getElementById("particle-bg");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
for (let i = 0; i < 120; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 3 + 1,
    dx: (Math.random() - 0.5) * 1,
    dy: (Math.random() - 0.5) * 1,
    color: `rgba(${Math.floor(Math.random() * 100)},${Math.floor(
      Math.random() * 255
    )},${Math.floor(Math.random() * 100)},0.7)`,
  });
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.shadowColor = p.color;
    ctx.shadowBlur = 8;
    ctx.fill();
    p.x += p.dx;
    p.y += p.dy;
    if (p.x < 0) p.x = canvas.width;
    if (p.x > canvas.width) p.x = 0;
    if (p.y < 0) p.y = canvas.height;
    if (p.y > canvas.height) p.y = 0;
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();

// Scroll reveal + tilt
const reveals = document.querySelectorAll(".reveal");
const allCards = document.querySelectorAll(
  ".skill-card,.project-card,.cert-card"
);
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  reveals.forEach((el) => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 50) {
      el.classList.add("active");
    }
  });
  allCards.forEach((card) => {
    const rect = card.getBoundingClientRect();
    const rotateY = (rect.left + rect.width / 2 - window.innerWidth / 2) / 30;
    const rotateX = (rect.top + rect.height / 2 - window.innerHeight / 2) / -30;
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  });
});
