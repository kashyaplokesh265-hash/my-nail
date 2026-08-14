
(function() {
  'use strict';

  // ============================================
  // HAMBURGER MENU TOGGLE
  // ============================================
  const hamburger = document.getElementById('hamburgerBtn');
  const navMenu = document.getElementById('navMenu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function(e) {
      e.stopPropagation();
      navMenu.classList.toggle('active');
      this.innerHTML = navMenu.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
      if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
        navMenu.classList.remove('active');
        hamburger.innerHTML = '<i class="fas fa-bars"></i>';
      }
    });
  }

  // ============================================
  // ACTIVE NAV LINK HIGHLIGHTING
  // ============================================
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-menu a');

  navLinks.forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // ============================================
  // SCROLL REVEAL ANIMATIONS
  // ============================================
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -30px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ============================================
  // BACK TO TOP BUTTON
  // ============================================
  const backBtn = document.getElementById('backToTopBtn');

  if (backBtn) {
    backBtn.style.display = 'none';

    window.addEventListener('scroll', function() {
      if (window.scrollY > 400) {
        backBtn.style.display = 'block';
      } else {
        backBtn.style.display = 'none';
      }
    });

    backBtn.addEventListener('click', function() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ============================================
  // WHATSAPP FLOATING BUTTON
  // ============================================
  const waBtn = document.getElementById('whatsappBtn');

  if (waBtn) {
    waBtn.addEventListener('click', function(e) {
      e.preventDefault();
      const phoneNumber = '919876543210'; // Update with actual number
      const message = 'Hello! I would like to book an appointment at NailTheory by Arneeb.';
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
    });
  }

  // ============================================
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      
      if (targetId === '#' || targetId === '') return;
      
      const target = document.querySelector(targetId);
      
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        
        // Close mobile menu if open
        if (navMenu && navMenu.classList.contains('active')) {
          navMenu.classList.remove('active');
          if (hamburger) {
            hamburger.innerHTML = '<i class="fas fa-bars"></i>';
          }
        }
      }
    });
  });

  // ============================================
  // CONTACT FORM HANDLING
  // ============================================
 
document.getElementById("contactForm").addEventListener("submit", function(e) {

    e.preventDefault();

    // Get form values
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value;

    // WhatsApp number
    // India example: 919876543210
    const whatsappNumber = "+919983579495";

    // WhatsApp message
    const whatsappMessage =
`🌸 *NEW APPOINTMENT REQUEST*

👤 *Name:* ${name}

📧 *Email:* ${email}

📱 *Phone:* ${phone}

💅 *Service:* ${service}

📝 *Special Request / Notes:*
${message || "No special requests"}

Please contact me to confirm the appointment.`;

    // Open WhatsApp
    const whatsappURL =
        "https://wa.me/+919983579495" + whatsappNumber +
        "?text=" + encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, "_blank");

});

  // ============================================
  // EXTERNAL LINKS (Social Media etc.)
  // ============================================
  document.querySelectorAll('a[href^="http"]').forEach(link => {
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
  });

})();