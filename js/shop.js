/**
 * Shop: cart and checkout (client-side; can later hook to Stripe)
 */
(function () {
  var cart = [];
  var shopGrid = document.getElementById('shopGrid');
  var cartSummary = document.getElementById('cartSummary');
  var cartRows = document.getElementById('cartRows');
  var cartTotal = document.getElementById('cartTotal');
  var checkoutBtn = document.getElementById('checkoutBtn');
  var checkoutSection = document.getElementById('checkoutSection');
  var checkoutForm = document.getElementById('checkoutForm');
  var orderSuccess = document.getElementById('orderSuccess');

  function loadCart() {
    try {
      var s = localStorage.getItem('exactfit_cart');
      cart = s ? JSON.parse(s) : [];
    } catch (e) {
      cart = [];
    }
    renderCart();
  }

  function saveCart() {
    try {
      localStorage.setItem('exactfit_cart', JSON.stringify(cart));
    } catch (e) {}
    renderCart();
  }

  var discountCodeInput = document.getElementById('discountCode');
  var discountRow = document.getElementById('discountRow');
  var subtotalEl = document.getElementById('cartSubtotal');
  var DISCOUNT_CODE = 'NEWSLETTER10';
  var DISCOUNT_PERCENT = 10;

  function renderCart() {
    if (!cartRows || !cartSummary || !cartTotal) return;
    if (cart.length === 0) {
      cartSummary.style.display = 'none';
      return;
    }
    cartSummary.style.display = 'block';
    var total = 0;
    cartRows.innerHTML = cart.map(function (item) {
      total += item.price * item.qty;
      return '<div class="cart-row">' +
        '<span>' + escapeHtml(item.name) + ' × ' + item.qty + '</span>' +
        '<span>$' + (item.price * item.qty).toFixed(2) + '</span>' +
      '</div>';
    }).join('');
    var discount = 0;
    var code = discountCodeInput && discountCodeInput.value ? discountCodeInput.value.trim().toUpperCase() : '';
    if (code === DISCOUNT_CODE && total > 0) {
      discount = total * (DISCOUNT_PERCENT / 100);
    }
    var finalTotal = Math.max(0, total - discount);
    if (subtotalEl) subtotalEl.textContent = '$' + total.toFixed(2);
    if (discountRow) {
      discountRow.style.display = discount > 0 ? '' : 'none';
      var discountRowAmount = discountRow.querySelector('.cart-discount-amount');
      if (discountRowAmount) discountRowAmount.textContent = '-$' + discount.toFixed(2);
    }
    cartTotal.textContent = '$' + finalTotal.toFixed(2);
  }

  function escapeHtml(s) {
    var div = document.createElement('div');
    div.textContent = s;
    return div.innerHTML;
  }

  if (discountCodeInput) {
    discountCodeInput.addEventListener('input', renderCart);
    discountCodeInput.addEventListener('change', renderCart);
  }

  if (shopGrid) {
    shopGrid.addEventListener('click', function (e) {
      var btn = e.target.closest('.add-cart-btn');
      if (!btn) return;
      var card = btn.closest('.card');
      var sku = card && card.dataset.sku;
      var name = card && card.dataset.name;
      var price = parseFloat(card && card.dataset.price) || 0;
      var qtyInput = card && card.querySelector('[data-qty]');
      var qty = (qtyInput && parseInt(qtyInput.value, 10)) || 1;
      if (!sku || !name || price <= 0) return;
      var existing = cart.filter(function (x) { return x.sku === sku; })[0];
      if (existing) {
        existing.qty += qty;
      } else {
        cart.push({ sku: sku, name: name, price: price, qty: qty });
      }
      saveCart();
    });
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', function () {
      if (cart.length === 0) return;
      if (checkoutSection) checkoutSection.style.display = 'block';
      if (checkoutSection) checkoutSection.scrollIntoView({ behavior: 'smooth' });
    });
  }

  if (checkoutForm) {
    checkoutForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('coName') && document.getElementById('coName').value;
      var email = document.getElementById('coEmail') && document.getElementById('coEmail').value;
      var phone = document.getElementById('coPhone') && document.getElementById('coPhone').value;
      var address = document.getElementById('coAddress') && document.getElementById('coAddress').value;
      var notes = document.getElementById('coNotes') && document.getElementById('coNotes').value;
      // In production: send to your backend/Stripe here
      console.log('Order:', { name: name, email: email, phone: phone, address: address, notes: notes, cart: cart });
      cart = [];
      saveCart();
      if (checkoutSection) checkoutSection.style.display = 'none';
      if (cartSummary) cartSummary.style.display = 'none';
      if (orderSuccess) {
        orderSuccess.style.display = 'block';
        orderSuccess.scrollIntoView({ behavior: 'smooth' });
      }
      checkoutForm.reset();
    });
  }

  loadCart();
})();
