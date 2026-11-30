const form = document.getElementById('form');
const success = document.getElementById('success');

// Ipakita ang error kung invalid
function check(id, isValid, message) {
  document.getElementById(id + '-error').textContent = isValid ? '' : message;
  return isValid;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const username = document.getElementById('username').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const country = document.getElementById('country').value;
  const terms = document.getElementById('terms').checked;

  const results = [
    check('username', username.length >= 3, 'Dapat at least 3 characters.'),
    check('email', email.includes('@') && email.includes('.'), 'Dapat may @ at tuldok (.).'),
    check('password', password.length >= 6, 'Dapat at least 6 characters.'),
    check('country', country !== '', 'Pumili ng bansa.'),
    check('terms', terms, 'I-check ang Terms.')
  ];

  const allValid = results.every(result => result);
  success.textContent = allValid ? 'Registration successful!' : '';
});

// Alisin ang success message kapag may binago
form.addEventListener('input', () => {
  success.textContent = '';
});
