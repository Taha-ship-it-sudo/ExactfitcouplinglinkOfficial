/**
 * Reviews page: submit form + auto-response bot (Exact Fit Team)
 */
(function () {
  var form = document.getElementById('reviewForm');
  var list = document.getElementById('reviewList');
  var nameEl = document.getElementById('reviewName');
  var starsEl = document.getElementById('reviewStars');
  var textEl = document.getElementById('reviewText');

  function starStr(n) {
    n = parseInt(n, 10) || 0;
    var out = '';
    for (var i = 0; i < 5; i++) out += i < n ? '★' : '☆';
    return out;
  }

  function replyFromBot(stars, text) {
    var lower = (text || '').toLowerCase();
    if (stars >= 4) {
      return 'Thank you so much for the kind words! We\'re glad our coupling worked well for you. For more product or technical questions, call us at 1-888-89-EXACT.';
    }
    if (stars <= 2) {
      return 'We\'re sorry your experience wasn\'t perfect. Our team would like to make it right. Please call us at 1-888-89-EXACT so we can help.';
    }
    if (lower.indexOf('install') !== -1 || lower.indexOf('install') !== -1) {
      return 'Thanks for your review! If you need installation tips, check our How It Works section or call 1-888-89-EXACT for step-by-step guidance.';
    }
    if (lower.indexOf('order') !== -1 || lower.indexOf('buy') !== -1 || lower.indexOf('ship') !== -1) {
      return 'Thank you for your feedback! For future orders or shipping questions, visit our Shop page or call 1-888-89-EXACT.';
    }
    return 'Thank you for taking the time to leave a review. We appreciate your business. For any questions, reach out at 1-888-89-EXACT.';
  }

  if (form && list) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (nameEl && nameEl.value.trim()) || 'Guest';
      var stars = starsEl ? starsEl.value : '5';
      var text = (textEl && textEl.value.trim()) || 'No comment.';

      var item = document.createElement('div');
      item.className = 'review-item';
      item.innerHTML =
        '<div class="author">' + escapeHtml(name) + '</div>' +
        '<div class="date">' + new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) + '</div>' +
        '<div class="stars">' + starStr(stars) + '</div>' +
        '<p>' + escapeHtml(text) + '</p>' +
        '<div class="review-reply">' +
          '<div class="reply-author">Exact Fit Team (auto)</div>' +
          '<p>' + escapeHtml(replyFromBot(parseInt(stars, 10), text)) + '</p>' +
        '</div>';
      list.insertBefore(item, list.firstChild);

      form.reset();
    });
  }

  function escapeHtml(s) {
    var div = document.createElement('div');
    div.textContent = s;
    return div.innerHTML;
  }
})();
