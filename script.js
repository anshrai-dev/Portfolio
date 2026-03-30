
  // Navbar scroll effect
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  // Hamburger menu
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        // trigger skill bars
        const bars = e.target.querySelectorAll('.skill-bar-fill');
        bars.forEach(bar => {
          bar.style.width = bar.dataset.width + '%';
        });
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(r => observer.observe(r));

  // Also trigger skill bars when skill cards become visible
  document.querySelectorAll('.skill-card').forEach(card => {
    const cardObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
            setTimeout(() => bar.style.width = bar.dataset.width + '%', 200);
          });
        }
      });
    }, { threshold: 0.3 });
    cardObserver.observe(card);
  });

  // Active nav link highlight on scroll
  const sections = document.querySelectorAll('section');
  const navItems = document.querySelectorAll('.nav-links a');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.getAttribute('id');
    });
    navItems.forEach(a => {
      a.style.color = a.getAttribute('href') === '#' + current ? 'var(--white)' : '';
    });
  });

  // Contact form
  function sendMessage() {
    const name = document.getElementById('fname').value.trim();
    const email = document.getElementById('femail').value.trim();
    const subject = document.getElementById('fsubject').value.trim();
    const message = document.getElementById('fmessage').value.trim();

    if (!name || !email || !message) {
      const toast = document.getElementById('toast');
      toast.textContent = '⚠️ Please fill in all required fields.';
      toast.style.borderColor = 'rgba(255,100,100,0.3)';
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 3000);
      return;
    }

    const mailtoLink = `mailto:anshhrai65@gmail.com?subject=${encodeURIComponent(subject || 'Portfolio Contact')}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
    window.location.href = mailtoLink;

    const toast = document.getElementById('toast');
    toast.textContent = '✅ Opening your mail client...';
    toast.style.borderColor = 'rgba(91,127,255,0.3)';
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3500);
  }

  // Smooth scroll for all anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });