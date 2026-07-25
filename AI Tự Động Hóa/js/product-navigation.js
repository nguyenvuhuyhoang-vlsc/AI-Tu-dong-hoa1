// Product card navigation helper
// Adds click and keyboard support to .product-card elements
document.addEventListener('DOMContentLoaded', () => {
  const cards = Array.from(document.querySelectorAll('.product-card'));
  if (!cards.length) return;

  cards.forEach(card => {
    // make card focusable for keyboard users
    if (!card.hasAttribute('tabindex')) card.setAttribute('tabindex', '0');

    const navigate = () => {
      const page = card.dataset.page || card.querySelector('.stretched-link')?.href;
      if (page) {
        window.location.href = page;
      }
    };

    card.addEventListener('click', (e) => {
      // ignore clicks on buttons/links inside the card
      if (e.target.closest('button') || e.target.closest('a')) return;
      navigate();
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        navigate();
      }
    });
  });
});