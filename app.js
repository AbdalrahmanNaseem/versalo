'use strict';

// GTM can consume this queue if it is installed later.
window.dataLayer = window.dataLayer || [];

const form = document.getElementById('signup-form');
const nameField = document.getElementById('name');
const emailField = document.getElementById('email');
const success = document.getElementById('success-message');
let submitted = false;

function setError(field, message) {
  document.getElementById(`${field.id}-error`).textContent = message;
  if (message) {
    field.setAttribute('aria-invalid', 'true');
  } else {
    field.removeAttribute('aria-invalid');
  }
}

for (const field of [nameField, emailField]) {
  field.addEventListener('input', () => setError(field, ''));
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (submitted) return;

  const nameError = nameField.value.trim() ? '' : 'Enter your name.';
  // A public store signup needs a domain with a suffix, not an intranet address.
  const email = emailField.value.trim();
  const publicEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const emailError = emailField.validity.valid && publicEmail
    ? '' : 'Enter a valid email address.';
  setError(nameField, nameError);
  setError(emailField, emailError);

  if (nameError || emailError) {
    (nameError ? nameField : emailField).focus();
    return;
  }

  // Static work sample: no personal information is transmitted or stored.
  submitted = true;
  window.dataLayer.push({event: "generate_lead", plan: "starter"});
  form.hidden = true;
  success.hidden = false;
  success.focus();
});
