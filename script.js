// ============================================
// DANYAL KHAN - PORTFOLIO WEBSITE
// Interactive JavaScript
// ============================================

// Typing Effect
const typingText = [
  "AI Student & Web Developer",
  "Full Stack Developer in Progress",
  "Future AI Engineer",
  "Content Creator & Innovator"
];

let typingIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const typing = document.querySelector('.typing');
  const currentText = typingText[typingIndex];

  if (!isDeleting) {
    typing.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentText.length) {
      isDeleting = true;
      setTimeout(typeEffect, 2000);
      return;
    }
  } else {
    typing.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      typingIndex = (typingIndex + 1) % typingText.length;
      setTimeout(typeEffect, 500);
      return;
    }
  }

  setTimeout(typeEffect, isDeleting ? 50 : 100);
}

// Initialize Typing Effect
document.addEventListener('DOMContentLoaded', () => {
  typeEffect();
  createParticles();
  setupThemeToggle();
  setupBackToTop();
  setupNavigation();
  setupAnimatedCounters();
  setupFormHandler();
  setupScrollAnimations();
});

// Create Particles
function createParticles() {
  const container = document.getElementById('particlesContainer');
  const particleCount = 50;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 20 + 's';
    particle.style.animationDuration = (Math.random() * 10 + 15) + 's';
    container.appendChild(particle);
  }
}

// Theme Toggle
function setupThemeToggle() {
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('theme') || 'dark';

  // Set initial theme
  if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    themeToggle.textContent = '☀️';
  }

  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');
    themeToggle.textContent = isLight ? '☀️' : '🌙';
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  });
}

// Back to Top Button
function setupBackToTop() {
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// Navigation Setup
function setupNavigation() {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.querySelector('.nav-menu');

  hamburger.addEventListener('click', () => {
    navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
  });

  // Close menu on link click
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.style.display = 'none';
    });
  });
}

// Animated Counters
function setupAnimatedCounters() {
  const counters = document.querySelectorAll('.stat-number');

  const observerOptions = {
    threshold: 0.5
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.hasAttribute('data-animated')) {
        const target = parseInt(entry.target.getAttribute('data-target'));
        animateCounter(entry.target, target);
        entry.target.setAttribute('data-animated', 'true');
      }
    });
  }, observerOptions);

  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
  let current = 0;
  const increment = target / 50;
  const duration = 50;

  const counter = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target;
      clearInterval(counter);
    } else {
      element.textContent = Math.floor(current);
    }
  }, duration);
}

// Form Handler
function setupFormHandler() {
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const message = document.getElementById('message').value;

      // Validate
      if (!name || !email || !message) {
        alert('Please fill in all fields');
        return;
      }

      // Simulate form submission
      console.log('Form submitted:', { name, email, message });
      alert('Thank you for your message! I will get back to you soon.');

      // Reset form
      contactForm.reset();
    });
  }
}

// Scroll Animations
function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = `slideInUp 0.6s ease-out forwards`;
        entry.target.style.opacity = '1';
      }
    });
  }, observerOptions);

  // Observe all sections and cards
  document.querySelectorAll('section, .project-card, .skill-category, .service-card, .testimonial-card').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
  });
}

// Add slide-in-up animation
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`;
document.head.appendChild(style);

// Download CV Button
document.querySelectorAll('.btn-primary').forEach(btn => {
  if (btn.textContent.includes('Download CV')) {
    btn.addEventListener('click', () => {
      // Create a simple placeholder for CV download
      alert('CV download feature would be implemented here.\nFor now, you can contact me for a copy of my CV.');
      // In production, this would trigger an actual file download
      // Example: window.location.href = '/path/to/cv.pdf';
    });
  }
});

// Smooth Scrolling for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && href !== '#!') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  });
});

// Custom Cursor (Optional Enhancement)
document.addEventListener('mousemove', (e) => {
  // Cursor enhancement can be added here
});

// Intersection Observer for Progress Bars
const progressObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.hasAttribute('data-animated')) {
      const fills = entry.target.querySelectorAll('.progress-fill');
      fills.forEach(fill => {
        const width = fill.style.width;
        fill.style.width = '0';
        setTimeout(() => {
          fill.style.width = width;
        }, 100);
      });
      entry.target.setAttribute('data-animated', 'true');
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.skill-category').forEach(category => {
  progressObserver.observe(category);
});

// Project Card Hover Effects
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.boxShadow = '0 20px 40px rgba(99, 102, 241, 0.2)';
  });

  card.addEventListener('mouseleave', function() {
    this.style.boxShadow = 'none';
  });

  // Demo buttons
  const buttons = this.querySelectorAll('.btn-sm');
  buttons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (btn.textContent.includes('Live')) {
        alert('Live demo would open here');
      } else if (btn.textContent.includes('GitHub')) {
        alert('GitHub repository would open here');
      }
    });
  });
});

// Responsive Navigation Menu
function setupResponsiveMenu() {
  const navMenu = document.querySelector('.nav-menu');
  const hamburger = document.getElementById('hamburger');

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar-container')) {
      navMenu.style.display = 'none';
    }
  });

  // Show menu on hamburger click
  hamburger.addEventListener('click', () => {
    if (navMenu.style.display === 'none' || navMenu.style.display === '') {
      navMenu.style.display = 'flex';
    } else {
      navMenu.style.display = 'none';
    }
  });
}

// Initialize Responsive Menu
setupResponsiveMenu();

// Add Page Load Animation
window.addEventListener('load', () => {
  document.body.style.opacity = '1';
});

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
  // Escape key closes mobile menu
  if (e.key === 'Escape') {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.style.display = 'none';
  }
});

// Performance: Lazy Load Images (if any)
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove('lazy');
        observer.unobserve(img);
      }
    });
  });

  document.querySelectorAll('img.lazy').forEach(img => imageObserver.observe(img));
}

// Add active state to navigation links on scroll
window.addEventListener('scroll', () => {
  let current = '';

  document.querySelectorAll('section').forEach(section => {
    const sectionTop = section.offsetTop;
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').slice(1) === current) {
      link.classList.add('active');
    }
  });
});

// Add active state styling
const activeStyle = document.createElement('style');
activeStyle.textContent = `
  .nav-link.active {
    color: var(--primary-color);
    border-bottom: 2px solid var(--primary-color);
  }
`;
document.head.appendChild(activeStyle);

// Console Message
console.log('%cWelcome to Danyal Khan\'s Portfolio! 🚀', 'color: #6366f1; font-size: 18px; font-weight: bold;');
console.log('%cDesigned & Built with HTML, CSS & JavaScript', 'color: #a855f7; font-size: 12px;');
console.log('%cLet\'s connect! 💼', 'color: #ec4899; font-size: 12px;');