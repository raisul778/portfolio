// ===== Theme toggle (dark/light) =====
const body = document.body;
const themeToggle = document.getElementById('themeToggle');
const iconMoon = document.getElementById('iconMoon');

function applyTheme(theme){
  body.setAttribute('data-theme', theme);
  localStorage.setItem('ri-theme', theme);
  iconMoon.style.transform = theme === 'light' ? 'rotate(180deg)' : 'rotate(0deg)';
}

const savedTheme = localStorage.getItem('ri-theme') ||
  (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = body.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

// ===== Mobile nav =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// ===== Hero role rotator (every 5s) =====
const roleText = document.getElementById('roleText');
const roles = [
  'I am a Full-Stack Software Developer',
  'Android and Flutter Development',
  'MBA in Accounting'
];
let roleIndex = 0;
roleText.textContent = roles[0];

function rotateRole(){
  roleText.classList.add('fade');
  setTimeout(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleText.textContent = roles[roleIndex];
    roleText.classList.remove('fade');
  }, 260);
}
setInterval(rotateRole, 5000);

// ===== Footer year =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Contact form (front-end only placeholder) =====
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  formNote.textContent = 'Thanks! This form is a front-end placeholder — connect it to a service like Formspree or EmailJS to receive messages.';
  contactForm.reset();
});

// ===== Nav background on scroll =====
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.style.boxShadow = window.scrollY > 10 ? '0 6px 20px -14px rgba(0,0,0,.4)' : 'none';
});
