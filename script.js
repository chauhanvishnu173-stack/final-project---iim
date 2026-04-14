const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mainNav = document.querySelector('.main-nav');
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (mobileMenuBtn && mainNav) {
  mobileMenuBtn.addEventListener('click', () => {
    mainNav.classList.toggle('open');
  });
}

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email) {
      formStatus.textContent = 'Please enter your name and email.';
      formStatus.style.color = '#c2410c';
      return;
    }

    formStatus.textContent = 'Thank you! Your message is ready to send.';
    formStatus.style.color = '#0f766e';
    contactForm.reset();
  });
}
