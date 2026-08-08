const navbar = document.getElementById('navbar');
const heroTop = document.getElementById('hero-top');
const heroBottomHalf = document.getElementById('hero-bottom-half');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  
  navbar.classList.toggle('scrolled', scrollY > 10);
  
  const vh = window.innerHeight;
  
  if (scrollY <= vh) {
    const progress = scrollY / vh;
    const moveAmount = progress * 50; 
    
    heroTop.style.transform = `translateY(-${moveAmount}vh)`;
    heroBottomHalf.style.transform = `translateY(${moveAmount}vh)`;
    
    heroTop.style.display = 'block';
    heroBottomHalf.style.display = 'block';
  } else {
    heroTop.style.display = 'none';
    heroBottomHalf.style.display = 'none';
  }
});

window.dispatchEvent(new Event('scroll'));

const sections = document.querySelectorAll('section[id], #home');
const navLinks = document.querySelectorAll('.nav-link');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach(section => observer.observe(section));

const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  navLinksEl.classList.toggle('open');
  const isOpen = navLinksEl.classList.contains('open');
  hamburger.setAttribute('aria-expanded', isOpen);

  const bars = hamburger.querySelectorAll('span');
  if (isOpen) {
    bars[0].style.transform = 'translateY(7px) rotate(45deg)';
    bars[1].style.opacity = '0';
    bars[2].style.transform = 'translateY(-7px) rotate(-45deg)';
  } else {
    bars[0].style.transform = '';
    bars[1].style.opacity = '';
    bars[2].style.transform = '';
  }
});

navLinksEl.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinksEl.classList.remove('open');
    const bars = hamburger.querySelectorAll('span');
    bars[0].style.transform = '';
    bars[1].style.opacity = '';
    bars[2].style.transform = '';
  });
});

const elementsToAnimate = document.querySelectorAll(
  '.project-card, .service-card, .about-img, .about-content'
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

elementsToAnimate.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(36px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  revealObserver.observe(el);
});

const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = document.getElementById('btn-submit');
  const originalText = btn.textContent;
  btn.textContent = 'Sending...';
  btn.disabled = true;

  const formData = new FormData(contactForm);

  fetch('https://formsubmit.co/ajax/nashmendez06@gmail.com', {
    method: 'POST',
    body: formData
  })
  .then(response => response.json())
  .then(data => {
    if (data.success === "true" || data.success === true) {
      btn.textContent = '✓ Message Sent!';
      btn.style.background = '#28a745';
      if (!achievementTriggered.contact) {
        achievementTriggered.contact = true;
        showAchievement('Message Sent!', '✉️');
      }
    } else {
      btn.textContent = '⚠️ Check Inbox to Activate!';
      btn.style.background = '#ffc107';
      btn.style.color = '#000';

    }
    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '';
      btn.style.color = '';
      btn.disabled = false;
      if (data.success === "true" || data.success === true) {
        contactForm.reset();
      }
    }, 4000);
  })
  .catch(error => {
    console.error(error);
    btn.textContent = 'Error!';
    btn.style.background = '#dc3545';
    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '';
      btn.disabled = false;
    }, 3000);
  });
});

const projectCards = document.querySelectorAll('.project-card');
const modalOverlay = document.getElementById('project-modal');
const mediaContainer = document.getElementById('modal-media-container');
const modalClose = document.getElementById('modal-close');
const modalTag = document.getElementById('modal-tag');
const modalTitle = document.getElementById('modal-title');
const modalRole = document.getElementById('modal-role');
const modalDesc = document.getElementById('modal-desc');
const modalTech = document.getElementById('modal-tech');
const modalTechContainer = document.getElementById('modal-tech-container');
const modalLink = document.getElementById('modal-link');
const modalActions = document.getElementById('modal-actions');

let currentGallery = [];
let currentSlideIndex = 0;

projectCards.forEach(card => {
  card.style.cursor = 'pointer';
  
  card.addEventListener('click', () => {
    modalTitle.textContent = card.getAttribute('data-title');
    modalTag.textContent = card.getAttribute('data-tag');
    modalRole.textContent = card.getAttribute('data-role');
    modalDesc.textContent = card.getAttribute('data-desc');
    
    const tech = card.getAttribute('data-tech');
    if (tech) {
      modalTech.textContent = tech;
      modalTechContainer.style.display = 'block';
    } else {
      modalTechContainer.style.display = 'none';
    }

    const link = card.getAttribute('data-link');
    if (link && link !== '#') {
      modalLink.href = link;
      modalActions.style.display = 'block';
    } else {
      modalActions.style.display = 'none';
    }
    
    const galleryAttr = card.getAttribute('data-gallery');
    if (galleryAttr) {
      try {
        currentGallery = JSON.parse(galleryAttr);
      } catch (e) {
        console.error('Failed to parse gallery data:', e);
        currentGallery = [];
      }
    } else {
      const mediaType = card.getAttribute('data-media-type');
      const mediaSrc = card.getAttribute('data-media-src');
      if (mediaType && mediaSrc) {
        currentGallery = [{type: mediaType, src: mediaSrc}];
      } else {
        currentGallery = [];
      }
    }
    
    currentSlideIndex = 0;
    renderGallery();

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

function renderGallery() {
  if (currentGallery.length === 0) {
    mediaContainer.innerHTML = '';
    mediaContainer.style.display = 'none';
    return;
  }
  
  mediaContainer.style.display = 'block';
  
  if (currentGallery.length === 1) {
    const media = currentGallery[0];
    if (media.type === 'video') {
      mediaContainer.innerHTML = `<video src="${media.src}" autoplay loop muted playsinline controls style="width:100%; height:100%; object-fit:cover;"></video>`;
    } else {
      mediaContainer.innerHTML = `<img src="${media.src}" alt="Project Media" style="width:100%; height:100%; object-fit:cover;">`;
    }
  } else {
    let html = '<div class="modal-slider">';
    
    currentGallery.forEach((media, index) => {
      const activeClass = index === currentSlideIndex ? 'active' : '';
      html += `<div class="modal-slide ${activeClass}" id="slide-${index}">`;
      if (media.type === 'video') {
        html += `<video src="${media.src}" autoplay loop muted playsinline controls></video>`;
      } else {
        html += `<img src="${media.src}" alt="Project Media">`;
      }
      html += `</div>`;
    });
    
    html += `
      <button class="slider-btn slider-btn-prev" data-dir="-1">&#10094;</button>
      <button class="slider-btn slider-btn-next" data-dir="1">&#10095;</button>
      <div class="slider-indicators">
    `;
    
    currentGallery.forEach((_, index) => {
      const activeClass = index === currentSlideIndex ? 'active' : '';
      html += `<div class="slider-dot ${activeClass}" data-index="${index}"></div>`;
    });
    
    html += `</div></div>`;
    mediaContainer.innerHTML = html;
  }
}

function handleGalleryNavigation(dir, index) {
  const slides = mediaContainer.querySelectorAll('.modal-slide');
  const dots = mediaContainer.querySelectorAll('.slider-dot');
  if (!slides.length) return;
  
  const currentVideo = slides[currentSlideIndex].querySelector('video');
  if (currentVideo) currentVideo.pause();
  
  slides[currentSlideIndex].classList.remove('active');
  dots[currentSlideIndex].classList.remove('active');
  
  if (typeof index === 'number') {
    currentSlideIndex = index;
  } else {
    currentSlideIndex += dir;
    if (currentSlideIndex < 0) currentSlideIndex = slides.length - 1;
    if (currentSlideIndex >= slides.length) currentSlideIndex = 0;
  }
  
  slides[currentSlideIndex].classList.add('active');
  dots[currentSlideIndex].classList.add('active');
  
  const newVideo = slides[currentSlideIndex].querySelector('video');
  if (newVideo) newVideo.play();
}

mediaContainer.addEventListener('click', (e) => {
  if (e.target.classList.contains('slider-btn-prev')) {
    handleGalleryNavigation(-1);
  } else if (e.target.classList.contains('slider-btn-next')) {
    handleGalleryNavigation(1);
  } else if (e.target.classList.contains('slider-dot')) {
    const index = parseInt(e.target.getAttribute('data-index'), 10);
    handleGalleryNavigation(null, index);
  }
});

function closeModal() {
  modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
  setTimeout(() => {
    mediaContainer.innerHTML = '';
  }, 300);
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
    closeModal();
  }
});

function initPotionParticles() {
  const particleCount = 20;
  
  const heroInners = document.querySelectorAll('.hero-inner');

  heroInners.forEach(inner => {
    const container = document.createElement('div');
    container.className = 'potion-container';
    
    const fragment = document.createDocumentFragment();
    
    for (let i = 0; i < particleCount; i++) {
      const left = Math.random() * 100;
      const delay = Math.random() * 6;
      const duration = 4 + Math.random() * 6;
      const size = 6 + Math.random() * 12;
      const drift = (Math.random() - 0.5) * 120;
      
      const particle = document.createElement('div');
      particle.className = 'potion-particle';
      particle.style.left = `${left}%`;
      particle.style.animationDelay = `${delay}s`;
      particle.style.animationDuration = `${duration}s`;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.setProperty('--drift', `${drift}px`);
      
      fragment.appendChild(particle);
    }
    
    container.appendChild(fragment);
    inner.insertBefore(container, inner.firstChild);
  });
}

initPotionParticles();

const themeToggle = document.getElementById('theme-toggle');
const currentTheme = localStorage.getItem('theme') || 'light';

if (currentTheme === 'dark') {
  document.documentElement.setAttribute('data-theme', 'dark');
  themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
  let theme = document.documentElement.getAttribute('data-theme');
    if (theme === 'dark') {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
      themeToggle.textContent = '🌙';
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
      themeToggle.textContent = '☀️';
    }
  });

const filterBtns = document.querySelectorAll('.filter-btn');
const allProjectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    const filterValue = btn.getAttribute('data-filter');
    
    allProjectCards.forEach(card => {
      if (filterValue === 'all' || card.getAttribute('data-tag') === filterValue) {
        card.style.display = 'flex';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        }, 50);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.8)';
        setTimeout(() => {
          card.style.display = 'none';
        }, 300);
      }
    });
  });
});

const interactiveCards = document.querySelectorAll('.project-card, .service-card');

interactiveCards.forEach(el => {
  el.addEventListener('mousemove', (e) => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;
    
    el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  });
  
  el.addEventListener('mouseleave', () => {
    el.style.transform = '';
  });
});

const cursor = document.getElementById('custom-cursor');
let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateCursor() {
  let dx = mouseX - cursorX;
  let dy = mouseY - cursorY;
  cursorX += dx * 0.2;
  cursorY += dy * 0.2;
  cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
  requestAnimationFrame(animateCursor);
}
animateCursor();

const customCursorTargets = document.querySelectorAll('a, button, .project-card, .service-card, input, textarea, .slider-dot, .slider-btn');
customCursorTargets.forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
});

const xpBarFill = document.getElementById('xp-bar-fill');
const xpBarLevel = document.getElementById('xp-bar-level');
const achievementToast = document.getElementById('achievement-toast');
const achDesc = document.getElementById('ach-desc');

let achievementTriggered = {
  bottom: false,
  contact: false
};

function showAchievement(desc, icon = '🏆') {
  achievementToast.querySelector('.ach-icon').textContent = icon;
  achDesc.textContent = desc;
  achievementToast.classList.add('show');
  setTimeout(() => {
    achievementToast.classList.remove('show');
  }, 4000);
}

window.addEventListener('scroll', () => {
  const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  const scrollHeight = (document.documentElement.scrollHeight || document.body.scrollHeight) - document.documentElement.clientHeight;
  let scrollPercent = (scrollTop / scrollHeight) * 100;
  
  if (isNaN(scrollPercent)) scrollPercent = 0;
  
  xpBarFill.style.width = scrollPercent + '%';
  xpBarLevel.textContent = Math.floor(scrollPercent);
  
  if (scrollPercent > 98 && !achievementTriggered.bottom) {
    achievementTriggered.bottom = true;
    showAchievement('Reached The End!', 'YAY!');
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const navLinksEl = document.getElementById('nav-links');
    const hamburger = document.getElementById('hamburger');
    const modalOverlay = document.getElementById('project-modal');
    
    if (navLinksEl && navLinksEl.classList.contains('open')) {
      navLinksEl.classList.remove('open');
      const bars = hamburger.querySelectorAll('span');
      bars[0].style.transform = '';
      bars[1].style.opacity = '';
      bars[2].style.transform = '';
    }
    if (modalOverlay && modalOverlay.classList.contains('active')) {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  }
});