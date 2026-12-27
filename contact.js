const form = document.getElementById('order-form');
const error = document.getElementById('form-error');
const chips = document.querySelectorAll('.chip');

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const selected = chip.classList.toggle('selected');
    chip.setAttribute('aria-pressed', selected);
  });
});

// The browser checks the required fields before this runs.
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!document.querySelector('.chip.selected')) {
    error.textContent = 'Please choose at least one flavour.';
    return;
  }
  error.textContent = '';
  form.style.display = 'none';
  document.getElementById('success-msg').style.display = 'block';
});
