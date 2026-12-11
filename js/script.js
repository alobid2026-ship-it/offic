document.addEventListener('DOMContentLoaded', () => {
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const langToggle = document.getElementById('langToggle');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const consultationForm = document.getElementById('consultationForm');
  const sendEmailBtn = document.getElementById('sendEmailBtn');

  let currentLang = 'ar';

  // 1. Dark / Light Theme Toggle (Dark is default)
  const savedTheme = localStorage.getItem('lawyer_theme') || 'dark';
  htmlEl.setAttribute('data-theme', savedTheme);
  themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

  themeToggle.addEventListener('click', () => {
    const activeTheme = htmlEl.getAttribute('data-theme');
    const nextTheme = activeTheme === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', nextTheme);
    localStorage.setItem('lawyer_theme', nextTheme);
    themeIcon.textContent = nextTheme === 'dark' ? '☀️' : '🌙';
  });

  // 2. Bilingual AR / EN Switcher
  function applyLanguage(lang) {
    currentLang = lang;
    htmlEl.setAttribute('lang', lang);
    htmlEl.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    langToggle.textContent = lang === 'ar' ? 'EN' : 'عربي';

    document.querySelectorAll('[data-ar][data-en]').forEach((el) => {
      el.textContent = el.getAttribute(`data-${lang}`);
    });

    // Update form placeholders
    const nameInput = document.getElementById('clientName');
    const msgInput = document.getElementById('clientMessage');

    if (lang === 'ar') {
      nameInput.placeholder = 'مثال: محمد الأحمد / شركة ...';
      msgInput.placeholder = 'يرجى كتابة نبذة مختصرة عن الاستشارة أو الموضوع القانوني...';
    } else {
      nameInput.placeholder = 'e.g., John Doe / Company Name...';
      msgInput.placeholder = 'Please write a brief summary of your legal inquiry...';
    }
  }

  langToggle.addEventListener('click', () => {
    const nextLang = currentLang === 'ar' ? 'en' : 'ar';
    applyLanguage(nextLang);
  });

  // 3. Mobile Navigation Menu
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });

  // 4. Scroll Fade-In Animations
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));

  // 5. Consultation Form -> WhatsApp & Email Dispatch
  function buildInquiryText() {
    const name = document.getElementById('clientName').value.trim();
    const serviceSelect = document.getElementById('serviceType');
    const selectedOption = serviceSelect.options[serviceSelect.selectedIndex];
    const service = selectedOption.getAttribute(`data-${currentLang}`) || selectedOption.value;
    const message = document.getElementById('clientMessage').value.trim();

    if (currentLang === 'ar') {
      return `السلام عليكم أستاذ علي الأشعب،\nالاسم/الجهة: name\nالخدمةالمطلوبة:{name}\nالخدمة المطلوبة:name\nالخدمةالمطلوبة:{service}\nالتفاصيل: ${message}`;
    }
    return `Hello Attorney Ali Al-Ashaab,\nName/Entity: name\nRequestedService:{name}\nRequested Service:name\nRequestedService:{service}\nDetails: ${message}`;
  }

  consultationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = encodeURIComponent(buildInquiryText());
    window.open(`https://wa.me/963988659590?text=${text}`, '_blank', 'noopener,noreferrer');
  });
  
  sendEmailBtn.addEventListener('click', () => {
    if (!consultationForm.reportValidity()) return;
    const subject = encodeURIComponent(
      currentLang === 'ar' ? 'طلب استشارة قانونية — موقع علي الأشعب' : 'Legal Consultation Request — Ali Al-Ashaab'
    );
    const body = encodeURIComponent(buildInquiryText());
    window.location.href = `mailto:alfrat007@gmail.com?subject={subject}&body={body}`;
  });
});
