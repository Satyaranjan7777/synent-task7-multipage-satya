// Main JavaScript file for NovaTech Solutions

const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.setAttribute('aria-expanded', 'false');

  function closeMenu() {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.textContent = '☰';
  }

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.textContent = isOpen ? '✕' : '☰';
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && navLinks.classList.contains('open')) {
      closeMenu();
    }
  });
}

const contactForm = document.getElementById('contact-form');

if (contactForm) {
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');

  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const messageError = document.getElementById('message-error');
  const formSuccess = document.getElementById('form-success');

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setFieldError(inputEl, errorEl, message) {
    inputEl.classList.add('input-error');
    errorEl.textContent = message;
  }

  function clearFieldError(inputEl, errorEl) {
    inputEl.classList.remove('input-error');
    errorEl.textContent = '';
  }

  nameInput.addEventListener('input', () => {
    clearFieldError(nameInput, nameError);
    formSuccess.textContent = '';
  });

  emailInput.addEventListener('input', () => {
    clearFieldError(emailInput, emailError);
    formSuccess.textContent = '';
  });

  messageInput.addEventListener('input', () => {
    clearFieldError(messageInput, messageError);
    formSuccess.textContent = '';
  });

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    formSuccess.textContent = '';

    let isValid = true;
    const nameValue = nameInput.value.trim();
    const emailValue = emailInput.value.trim();
    const messageValue = messageInput.value.trim();

    if (nameValue.length < 2) {
      setFieldError(nameInput, nameError, 'Please enter your name (at least 2 characters).');
      isValid = false;
    } else {
      clearFieldError(nameInput, nameError);
    }

    if (!emailPattern.test(emailValue)) {
      setFieldError(emailInput, emailError, 'Please enter a valid email address.');
      isValid = false;
    } else {
      clearFieldError(emailInput, emailError);
    }

    if (messageValue.length < 10) {
      setFieldError(messageInput, messageError, 'Please enter a message (at least 10 characters).');
      isValid = false;
    } else {
      clearFieldError(messageInput, messageError);
    }

    if (isValid) {
      formSuccess.textContent = 'Thank you, your message has been sent';
      contactForm.reset();
    }
  });
}
