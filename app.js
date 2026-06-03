// Initialize Lucide Icons
document.addEventListener('DOMContentLoaded', () => {
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
  
  // Mobile Menu Toggling
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.contains('hidden');
      if (isHidden) {
        mobileMenu.classList.remove('hidden');
        mobileMenuBtn.innerHTML = '<i data-lucide="x" class="w-6 h-6"></i>';
      } else {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.innerHTML = '<i data-lucide="menu" class="w-6 h-6"></i>';
      }
      lucide.createIcons();
    });

    // Close menu when a link is clicked
    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.innerHTML = '<i data-lucide="menu" class="w-6 h-6"></i>';
        lucide.createIcons();
      });
    });
  }

  // Contact Form Submission Mock
  const contactForm = document.getElementById('contact-form');
  const toastSuccess = document.getElementById('toast-success');
  const toastCloseBtn = document.getElementById('toast-close-btn');

  if (contactForm && toastSuccess) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Animate button state
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i data-lucide="loader-2" class="w-5 h-5 animate-spin"></i> Sending...';
      lucide.createIcons();

      // Simulate API call
      setTimeout(() => {
        toastSuccess.classList.remove('hidden');
        toastSuccess.classList.add('flex');
        
        // Reset form
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        lucide.createIcons();
      }, 1500);
    });
  }

  if (toastCloseBtn && toastSuccess) {
    toastCloseBtn.addEventListener('click', () => {
      toastSuccess.classList.add('hidden');
      toastSuccess.classList.remove('flex');
    });
  }

  // Feature detection for Scroll-Driven Animations
  const supportsSDA = CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
  
  if (!supportsSDA) {
    document.documentElement.classList.add('no-sda');
    setupFallbackAnimations();
  }
});

// Fallback Animations for Older Browsers / Firefox
function setupFallbackAnimations() {
  const header = document.getElementById('main-header');
  const bgLayer = document.querySelector('.bg-layer');
  const midLayer = document.querySelector('.mid-layer');
  const hero = document.getElementById('hero');
  const revealElements = document.querySelectorAll('.scroll-reveal');

  // 1. Header Scroll Fallback
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
      header.classList.remove('bg-transparent', 'backdrop-blur-none');
    } else {
      header.classList.remove('scrolled');
      header.classList.add('bg-transparent', 'backdrop-blur-none');
    }
  });

  // 2. Parallax Fallback
  if (hero && bgLayer) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      const heroHeight = hero.offsetHeight;
      
      if (scrollY <= heroHeight) {
        const pct = scrollY / heroHeight;
        // Parallax background shifts slower
        bgLayer.style.transform = `translateY(${pct * 150}px)`;
        if (midLayer) {
          // Midground shifts slightly faster than background
          midLayer.style.transform = `translateY(${pct * 250}px)`;
        }
      }
    });
  }

  // 3. Scroll Reveal Elements Fallback (using IntersectionObserver)
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Once visible, stop observing
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });
}
