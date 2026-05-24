// Mobile Menu
const mobileBtn = document.getElementById('mobileMenuBtn');
const nav = document.querySelector('.nav');
if (mobileBtn && nav) {
  mobileBtn.addEventListener('click', () => {
    if (nav.style.display === 'flex') nav.style.display = 'none';
    else {
      nav.style.display = 'flex';
      nav.style.flexDirection = 'column';
      nav.style.position = 'absolute';
      nav.style.top = '70px';
      nav.style.left = '0';
      nav.style.width = '100%';
      nav.style.backgroundColor = '#0a0c10';
      nav.style.padding = '20px';
      nav.style.gap = '16px';
      nav.style.zIndex = '1000';
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      nav.style.display = 'flex';
      nav.style.position = 'static';
      nav.style.flexDirection = 'row';
      nav.style.padding = '0';
      nav.style.backgroundColor = 'transparent';
    } else if (nav.style.display !== 'flex') nav.style.display = 'none';
  });
}

// Contact Form
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cleanName').value;
    const phone = document.getElementById('cleanPhone').value;
    const service = document.getElementById('cleanService').value;
    const message = document.getElementById('cleanMessage').value;
    alert(`✅ Angebot angefragt!\n\nName: ${name}\nTel: ${phone}\nLeistung: ${service}\nNachricht: ${message || '-'}\n\nWir melden uns in 24h.`);
    contactForm.reset();
  });
}