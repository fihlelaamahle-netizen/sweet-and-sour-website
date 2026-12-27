const buttons = document.querySelectorAll('.filter-btn');
const categories = document.querySelectorAll('.menu-category');
const keys = ['all', 'sweet', 'sour', 'mixed', 'packs'];

buttons.forEach((button, index) => {
  button.addEventListener('click', () => {
    buttons.forEach((b) => b.classList.toggle('active', b === button));
    categories.forEach((category) => {
      const match = category.querySelector('.cat-' + keys[index]);
      category.hidden = keys[index] !== 'all' && !match;
    });
  });
});
