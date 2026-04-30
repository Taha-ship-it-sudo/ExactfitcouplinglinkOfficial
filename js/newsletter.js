/**
 * Product & innovation updates signup – 10% discount code + optional Mailchimp/API.
 * Same wiring as before: Mailchimp form action, or NEWSLETTER_SUBMIT_URL, or localStorage for testing.
 */
(function () {
  var NEWSLETTER_SUBMIT_URL = ''; // e.g. 'https://your-server.com/api/newsletter' to POST email as JSON

  var form = document.getElementById('newsletterForm');
  var successEl = document.getElementById('newsletterSuccess');
  var STORAGE_KEY = 'exactfit_product_update_emails';
  var useFormAction = form && form.getAttribute('data-use-form-action') === 'true';

  if (!form) return;

  form.addEventListener('submit', function (e) {
    var emailInput = form.querySelector('input[type="email"]');
    var email = emailInput && emailInput.value ? emailInput.value.trim() : '';
    if (!email) {
      e.preventDefault();
      return;
    }

    if (useFormAction) {
      // Let form submit to Mailchimp (or other action URL)
      return;
    }

    e.preventDefault();

    function showSuccess() {
      try {
        var stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        if (stored.indexOf(email) === -1) stored.push(email);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
      } catch (err) {}
      form.classList.add('newsletter-form--hidden');
      if (successEl) {
        successEl.classList.remove('newsletter-success--hidden');
        var emailSpan = successEl.querySelector('.newsletter-success-email');
        if (emailSpan) emailSpan.textContent = email;
      }
    }

    if (NEWSLETTER_SUBMIT_URL) {
      fetch(NEWSLETTER_SUBMIT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email })
      })
        .then(function (res) {
          if (res.ok) showSuccess();
          else showSuccess(); // still show success so user gets code; log error in production
        })
        .catch(function () { showSuccess(); });
    } else {
      showSuccess();
    }
  });
})();
