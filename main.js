/* ================================================
   PARIS NAILS — JAVASCRIPT
   Animaciones, navegación, scroll effects
   ================================================ */

/* ––– SCROLL REVEAL ––– */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      const delay = parseFloat(getComputedStyle(entry.target).transitionDelay) * 1000 || 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

/* ––– HEADER SCROLL ––– */
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}, { passive: true });

/* ––– MOBILE NAV ––– */
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

navToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Cerrar menú al hacer clic en un link
document.querySelectorAll('.nav__link, .nav__cta').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Cerrar menú con Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navMenu.classList.contains('open')) {
    navMenu.classList.remove('open');
    navToggle.classList.remove('open');
    document.body.style.overflow = '';
  }
});

/* ––– SMOOTH SCROLL para links de ancla ––– */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ––– ACTIVE NAV LINK por sección ––– */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(section => sectionObserver.observe(section));

/* ––– FORMULARIO DE CONTACTO ––– */
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const btn = this.querySelector('button[type="submit"]');
  const originalText = btn.innerHTML;

  // Estado de carga
  btn.innerHTML = '<span style="opacity:.7">Enviando...</span>';
  btn.disabled = true;

  // Simulación de envío (reemplazar con lógica real)
  setTimeout(() => {
    btn.innerHTML = '✓ &nbsp;Mensaje enviado';
    btn.style.background = 'linear-gradient(135deg, #4CAF50, #388E3C)';

    const successMsg = document.createElement('p');
    successMsg.style.cssText = 'text-align:center;color:#4CAF50;font-size:0.85rem;margin-top:0.75rem;';
    successMsg.textContent = 'Nos pondremos en contacto contigo muy pronto. ¡Gracias!';
    btn.parentNode.insertBefore(successMsg, btn.nextSibling);

    // Resetear tras 4 segundos
    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.style.background = '';
      btn.disabled = false;
      contactForm.reset();
      successMsg.remove();
    }, 4000);
  }, 1200);
});

/* ––– PARALLAX HERO sutil ––– */
const heroImg = document.querySelector('.hero__img');
if (heroImg) {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      heroImg.style.transform = `translateY(${scrolled * 0.25}px)`;
    }
  }, { passive: true });
}

/* ––– STAGGER de las cards en grid ––– */
function addStaggerDelay(selector, delay = 100) {
  const cards = document.querySelectorAll(selector);
  cards.forEach((card, index) => {
    card.style.transitionDelay = `${index * delay}ms`;
  });
}

addStaggerDelay('.service-card', 80);
addStaggerDelay('.review-card', 80);
addStaggerDelay('.schedule__day', 50);

/* ––– ANIMACIÓN entrada header logo ––– */
// Trigger reveal para hero content en carga
window.addEventListener('load', () => {
  document.querySelectorAll('.hero .reveal').forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), 300 + i * 150);
  });
  document.querySelectorAll('.cta-final .reveal').forEach(el => {
    el.classList.add('visible');
  });
});

/* ––– WHATSAPP float tooltip on mobile ––– */
const waFloat = document.getElementById('whatsapp-float');
if (waFloat && window.innerWidth <= 768) {
  // En móvil mostrar siempre el tooltip brevemente
  setTimeout(() => {
    waFloat.style.borderRadius = '40px';
    waFloat.style.width = 'auto';
    waFloat.style.padding = '0 1.5rem';
    const tooltip = waFloat.querySelector('.whatsapp-float__tooltip');
    if (tooltip) tooltip.style.display = 'block';
    setTimeout(() => {
      waFloat.style.borderRadius = '';
      waFloat.style.width = '';
      waFloat.style.padding = '';
      if (tooltip) tooltip.style.display = '';
    }, 3000);
  }, 2000);
}

/* ––– CURSOR glow effect (desktop) ––– */
if (window.innerWidth > 1024) {
  const cursor = document.createElement('div');
  cursor.style.cssText = `
    position: fixed;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(201,169,107,.06) 0%, transparent 70%);
    pointer-events: none;
    transform: translate(-50%, -50%);
    z-index: 0;
    transition: opacity .3s ease;
  `;
  document.body.appendChild(cursor);

  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  }, { passive: true });
}

console.log('%cParis Nails Cádiz 🌸', 'color: #c9a96b; font-size: 16px; font-weight: bold;');
console.log('%cDiseño premium para un negocio de belleza.', 'color: #8a7d75; font-size: 12px;');
