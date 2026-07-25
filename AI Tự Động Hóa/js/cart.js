// Persistent cart helper - stores cart in localStorage and updates UI badges
(function () {
  const STORAGE_KEY = 'buildpc_cart_v1';

  function readCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function writeCart(cart) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    updateBadges(cart);
  }

  function formatCurrency(value) {
    return new Intl.NumberFormat('vi-VN').format(value) + 'đ';
  }

  function updateBadges(cart) {
    const totalItems = (cart || readCart()).reduce((s, i) => s + (i.qty || 0), 0);
    const badge = document.getElementById('cartBadge');
    const count = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');
    if (badge) badge.textContent = totalItems;
    if (count) count.textContent = totalItems;
    if (cartTotal) {
      const totalPrice = (cart || readCart()).reduce((s, i) => s + (i.qty || 0) * (i.price || 0), 0);
      cartTotal.textContent = formatCurrency(totalPrice);
    }
  }

  function addToCart(item) {
    if (!item || !item.name || typeof item.price === 'undefined') return;
    const cart = readCart();
    const existing = cart.find(c => c.id && item.id && c.id === item.id) || cart.find(c => c.name === item.name);
    if (existing) {
      existing.qty = (existing.qty || 0) + (item.qty || 1);
    } else {
      cart.push({ id: item.id || null, name: item.name, price: Number(item.price), qty: item.qty || 1 });
    }
    writeCart(cart);
  }

  function clearCart() {
    localStorage.removeItem(STORAGE_KEY);
    updateBadges([]);
  }

  function renderCartItemsList(container) {
    const cart = readCart();
    if (!container) return;
    if (!cart.length) {
      container.innerHTML = '<p class="text-muted mb-0">Chưa có sản phẩm nào trong giỏ.</p>';
      return;
    }
    container.innerHTML = cart.map(item => `
      <div class="d-flex justify-content-between align-items-center py-2 border-bottom border-secondary">
        <div>
          <div class="fw-semibold text-white">${item.name}</div>
          <div class="small text-muted">${item.qty} × ${formatCurrency(item.price)}</div>
        </div>
        <div class="fw-semibold text-cyber">${formatCurrency(item.qty * item.price)}</div>
      </div>
    `).join('');
  }

  // expose API globally
  window.CartAPI = {
    addToCart(item) { addToCart(item); alert(`Đã thêm "${item.name}" vào giỏ hàng.`); },
    getCart: readCart,
    clearCart,
    renderCartItemsList,
    _updateBadges: updateBadges
  };

  // init badges on DOM ready
  document.addEventListener('DOMContentLoaded', () => {
    updateBadges();
    const cartItemsEl = document.getElementById('cartItems');
    if (cartItemsEl) renderCartItemsList(cartItemsEl);
  });

})();
