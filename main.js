/* ═══════════════════════════════════════════════════
   PORTFOLIO — Luis Angel Tapias Madroñero
   main.js
   ═══════════════════════════════════════════════════ */

// ─── CURSOR PERSONALIZADO ────────────────────────
const cursor = document.getElementById('cursor');

document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
});

// Agrandar el cursor al pasar sobre elementos interactivos
document.querySelectorAll('a, button, .skill-card, .project-card, .detail-item')
  .forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
  });


// ─── NAV — BORDE AL HACER SCROLL ────────────────
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});


// ─── REVEAL AL HACER SCROLL ──────────────────────
const reveals = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target); // solo animar una vez
    }
  });
}, { threshold: 0.15 });

reveals.forEach(el => revealObserver.observe(el));


// ─── SCROLL SUAVE EN LINKS DE ANCLAJE ───────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});


// ─── EFECTO TILT 3D EN SKILL CARDS ──────────────
document.querySelectorAll('.skill-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `perspective(600px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});


// ─── EFECTO TYPING EN EL BADGE DEL HERO ─────────
const badge = document.querySelector('.hero-badge');
const badgeText = 'Disponible para trabajar';

// Limpiar y mostrar el badge
badge.textContent = '';
badge.style.opacity = '1';
badge.style.transform = 'translateY(0)';

// Punto pulsante
const dot = document.createElement('span');
dot.style.cssText = `
  width: 6px;
  height: 6px;
  background: var(--accent);
  border-radius: 50%;
  display: inline-block;
  animation: pulse 2s infinite;
  margin-right: 0.5rem;
`;
badge.appendChild(dot);

// Escribir letra por letra
let charIndex = 0;
const typeInterval = setInterval(() => {
  badge.appendChild(document.createTextNode(badgeText[charIndex]));
  charIndex++;
  if (charIndex >= badgeText.length) clearInterval(typeInterval);
}, 55);
