document.addEventListener('DOMContentLoaded', () => {
  const cards = Array.from(document.querySelectorAll('.product-card'));
  const keyword = document.getElementById('filterKeyword');
  const price = document.getElementById('filterPrice');
  const resetBtn = document.getElementById('resetFilters');
  const grid = document.getElementById('productsGrid') || document.getElementById('products');

  function cardMatches(card) {
    const kw = keyword.value.trim().toLowerCase();
    const cardText = `${card.dataset.name || ''} ${card.dataset.desc || ''} ${card.dataset.detailSpecs || ''}`.toLowerCase();
    if (kw && !cardText.includes(kw)) return false;

    // price filter
    if (price && price.value) {
      const [min, max] = price.value.split('-').map(Number);
      const p = Number(card.dataset.price || 0);
      if (p < min || p > max) return false;
    }

    // no VRAM filtering (removed)

    return true;
  }

  function applyFilters() {
    let visible = 0;
    cards.forEach(card => {
      if (cardMatches(card)) {
        card.style.display = '';
        visible++;
      } else {
        card.style.display = 'none';
      }
    });
    // if grid exists, toggle a no-results message
    if (grid) {
      let noEl = document.getElementById('noResultsMsg');
      if (!visible) {
        if (!noEl) {
          noEl = document.createElement('div');
          noEl.id = 'noResultsMsg';
          noEl.className = 'text-muted mt-3';
          noEl.textContent = 'Không tìm thấy sản phẩm phù hợp.';
          grid.parentNode.insertBefore(noEl, grid.nextSibling);
        }
      } else if (noEl) {
        noEl.remove();
      }
    }
  }

  keyword && keyword.addEventListener('input', () => applyFilters());
  price && price.addEventListener('change', () => applyFilters());

  resetBtn && resetBtn.addEventListener('click', () => {
    if (keyword) keyword.value = '';
    if (price) price.value = '';
    applyFilters();
  });

  // initial apply
  applyFilters();
});
