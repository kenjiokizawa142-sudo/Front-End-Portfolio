const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');
const form = document.getElementById('contact-form');
const popupOverlay = document.getElementById('popupOverlay');
const popupClose = document.getElementById('popupClose');
const popupMessage = document.getElementById('popupMessage');
const popupIcon = document.querySelector('.popup-icon');
const submitButton = form?.querySelector('input[type="submit"]');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}

function showPopup(message) {
  if (popupMessage) popupMessage.textContent = message;
  if (popupOverlay) {
    popupOverlay.classList.remove('hidden');
    popupOverlay.style.display = 'flex';
  } else {
    alert(message);
  }
}

function hidePopup() {
  if (popupOverlay) popupOverlay.classList.add('hidden');
}

function setSending(isSending) {
  if (submitButton) {
    submitButton.disabled = isSending;
    submitButton.style.cursor = isSending ? 'not-allowed' : 'pointer';
    submitButton.value = isSending ? 'Sending...' : 'Send Message';
  }

  if (popupIcon) {
    popupIcon.classList.toggle('loading', isSending);
    popupIcon.textContent = isSending ? '' : '✓';
  }
}

if (popupClose) {
  popupClose.addEventListener('click', hidePopup);
}

if (popupOverlay) {
  popupOverlay.addEventListener('click', (event) => {
    if (event.target === popupOverlay) {
      hidePopup();
    }
  });
}

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    setSending(true);
    showPopup('This site is static. Your message will not be sent.');

    setTimeout(() => {
      setSending(false);
      showPopup('Message ready! Thank you for reaching out.');
      form.reset();
    }, 800);
  });
}