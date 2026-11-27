// Portfolio navigation and contact form

// Mobile navigation
const menu = document.querySelector('.menu');
const nav = document.querySelector('.navlinks');

if (menu && nav) {
  menu.addEventListener('click', () => nav.classList.toggle('open'));
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => nav.classList.remove('open'));
  });
}

// Automatically update the copyright year
const yearElement = document.getElementById('year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Google Apps Script Web App URL
// Replace this only if you create a NEW Apps Script deployment.
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby2-pL9c04Op6is8eTus4zbYQRJ1xFtMaiOx7AzIjh7Q_QUtBG4HmB-NE2-65WMPb8/exec';

// Contact form
const form = document.getElementById('contactForm');
const statusMessage = document.getElementById('formStatus');

if (form && statusMessage) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (!SCRIPT_URL || !SCRIPT_URL.startsWith('https://script.google.com/macros/s/')) {
      statusMessage.textContent = 'The contact form is not configured. Please try emailing me directly.';
      statusMessage.style.color = '#b45309';
      return;
    }

    const formData = new FormData(form);
    const data = {
      name: String(formData.get('name') || '').trim(),
      email: String(formData.get('email') || '').trim(),
      message: String(formData.get('message') || '').trim()
    };

    if (!data.name || !data.email || !data.message) {
      statusMessage.textContent = 'Please complete all fields.';
      statusMessage.style.color = '#b91c1c';
      return;
    }

    const submitButton = form.querySelector('button[type="submit"]');
    if (submitButton) submitButton.disabled = true;

    statusMessage.textContent = 'Submitting your message...';
    statusMessage.style.color = '#6557e8';

    try {
      // text/plain avoids the JSON CORS preflight request.
      // no-cors means the browser cannot read the Apps Script response.
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8'
        },
        body: JSON.stringify(data)
      });

      // A no-cors response is opaque. This message confirms only that the
      // browser completed the request, not that Sheets/email succeeded.
      statusMessage.textContent = 'Your request was sent. If you do not receive a reply, please contact me by email.';
      statusMessage.style.color = '#15803d';
      form.reset();
    } catch (error) {
      console.error('Contact form submission error:', error);
      statusMessage.textContent = 'Could not submit your message. Please try again or email me directly.';
      statusMessage.style.color = '#b91c1c';
    } finally {
      if (submitButton) submitButton.disabled = false;
    }
  });
}