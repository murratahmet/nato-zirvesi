/* =========================================================
   36. NATO ZİRVESİ ANKARA 2026 — MAIN JAVASCRIPT
   Form Doğrulama + Scroll Animasyonlar + Navbar
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  // -------------------------------------------------------
  // 1. NAVBAR: Scroll efekti + Hamburger menü
  // -------------------------------------------------------
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.nav-hamburger');
  const navLinks = document.querySelector('.nav-links');

  // Scroll ile navbar renk değişimi
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
        navbar.classList.remove('transparent');
      } else {
        navbar.classList.remove('scrolled');
        if (navbar.classList.contains('hero-nav')) {
          navbar.classList.add('transparent');
        }
      }
    });

    // Sayfa yüklendiğinde de kontrol et
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
      navbar.classList.remove('transparent');
    }
  }

  // Hamburger menü (mobil)
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });

    // Link tıklanınca menüyü kapat
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  // -------------------------------------------------------
  // 2. SCROLL REVEAL: Elemanları görünür yap
  // -------------------------------------------------------
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  if (revealElements.length > 0 && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback: Hepsini göster
    revealElements.forEach(el => el.classList.add('visible'));
  }

  // -------------------------------------------------------
  // 3. FORM DOĞRULAMA (İletişim Sayfası)
  // -------------------------------------------------------
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    const fields = {
      name: {
        el: document.getElementById('formName'),
        error: document.getElementById('errorName'),
        validate: (val) => {
          if (!val.trim()) return 'Ad Soyad alanı boş bırakılamaz.';
          if (val.trim().length < 3) return 'Ad Soyad en az 3 karakter olmalıdır.';
          return '';
        }
      },
      email: {
        el: document.getElementById('formEmail'),
        error: document.getElementById('errorEmail'),
        validate: (val) => {
          if (!val.trim()) return 'E-posta alanı boş bırakılamaz.';
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(val)) return 'Geçerli bir e-posta adresi giriniz. (Örn: ad@mail.com)';
          return '';
        }
      },
      subject: {
        el: document.getElementById('formSubject'),
        error: document.getElementById('errorSubject'),
        validate: (val) => {
          if (!val || val === '') return 'Lütfen bir konu seçiniz.';
          return '';
        }
      },
      message: {
        el: document.getElementById('formMessage'),
        error: document.getElementById('errorMessage'),
        validate: (val) => {
          if (!val.trim()) return 'Mesaj alanı boş bırakılamaz.';
          if (val.trim().length < 10) return 'Mesajınız en az 10 karakter olmalıdır.';
          return '';
        }
      }
    };

    // Gerçek zamanlı doğrulama (her alandan çıkınca)
    Object.values(fields).forEach(field => {
      if (field.el) {
        field.el.addEventListener('blur', () => {
          validateField(field);
        });
        field.el.addEventListener('input', () => {
          // Hata varsa, yazarken temizle
          if (field.el.parentElement.classList.contains('error')) {
            validateField(field);
          }
        });
      }
    });

    function validateField(field) {
      const errorMsg = field.validate(field.el.value);
      if (errorMsg) {
        field.el.parentElement.classList.add('error');
        field.error.textContent = errorMsg;
        field.error.classList.add('visible');
        return false;
      } else {
        field.el.parentElement.classList.remove('error');
        field.error.textContent = '';
        field.error.classList.remove('visible');
        return true;
      }
    }

    // Form gönderim
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isValid = true;

      Object.values(fields).forEach(field => {
        if (!validateField(field)) {
          isValid = false;
        }
      });

      if (isValid) {
        // Başarılı - Formu gizle, başarı mesajını göster
        contactForm.style.display = 'none';
        const successEl = document.getElementById('formSuccess');
        if (successEl) {
          successEl.classList.add('visible');
        }
      }
    });
  }

  // -------------------------------------------------------
  // 4. AKTİF SAYFA LİNKİNİ İŞARETLE
  // -------------------------------------------------------
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinksAll = document.querySelectorAll('.nav-links a');

  navLinksAll.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // -------------------------------------------------------
  // 5. SCROLL TO TOP BUTTON
  // -------------------------------------------------------
  const scrollTopBtn = document.createElement('button');
  scrollTopBtn.className = 'scroll-top-btn';
  scrollTopBtn.innerHTML = '↑';
  scrollTopBtn.setAttribute('aria-label', 'Yukarı Kaydır / Scroll to top');
  document.body.appendChild(scrollTopBtn);

  window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
          scrollTopBtn.classList.add('visible');
      } else {
          scrollTopBtn.classList.remove('visible');
      }
  });

  scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
          top: 0,
          behavior: 'smooth'
      });
  });

});
