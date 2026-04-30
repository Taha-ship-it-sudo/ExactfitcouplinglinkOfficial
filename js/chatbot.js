/**
 * Exact Fit 24/7 assistant – answers product, installation, pricing, and company questions.
 */
(function () {
  var toggle = document.getElementById('chatToggle');
  var panel = document.getElementById('chatPanel');
  var messages = document.getElementById('chatMessages');
  var input = document.getElementById('chatInput');
  var sendBtn = document.getElementById('chatSend');
  var quickBtns = document.getElementById('chatQuick');

  var faqAnswers = [
    { keywords: ['what is', 'what are', 'product', 'exact fit', 'coupling', 'snap-lock'], answer: 'Exact Fit is a 2-Part Snap-Lock Coupling – a solvent weld coupling for DWV (drain, waste, vent) pipe. It creates a permanent, butt-to-butt connection without reducing inside diameter. Use it when pipes are stationary: remodels, additions, or cutting in a Wye or Tee. It\'s faster and easier than rubber couplings and designed by a master plumber. Proudly made in the USA.' },
    { keywords: ['size', 'sizes', 'inch', '4"', '3"', '2"', '1.5"', 'diameter', 'available'], answer: 'We offer 4", 3", 2", and 1.5" sizes. ABS and PVC in each size. 4" and 3" come 1 per package; 2" and 1.5" come in 3-packs. Check the Shop page for SKUs and pricing.' },
    { keywords: ['abs', 'pvc', 'material', 'plastic'], answer: 'We sell the same 2-Part Snap-Lock design in both ABS and PVC. Choose the material that matches your existing pipe. SKUs: ABS (EX4A, EX3A, EX2A3, EX15A3), PVC (EX4P, EX3P, EX2P3, EX15P3).' },
    { keywords: ['price', 'pricing', 'cost', 'msrp', 'how much'], answer: 'MSRP (effective July 1, 2025): 4" ABS $31.11, 3" ABS $30.93; 2" ABS 3-pack $34.83, 1.5" ABS 3-pack $33.89. PVC: 4" $32.10, 3" $31.91; 2" 3-pack $35.99, 1.5" 3-pack $35.01. Join product updates on the homepage to get 10% off with code NEWSLETTER10.' },
    { keywords: ['install', 'installation', 'how to', 'steps', 'install it', 'use it'], answer: 'Installation: (1) Apply code-approved adhesive on the fitting and pipe, (2) Measure and cut pipe to fit, dry fit first, (3) Adhere pipe into the fitting, (4) Dry fit one half of the coupling between the two pipes, (5) Apply adhesive to pipes and all 5 areas on the coupling halves, (6) Install first half, then the second half and snap lock (arrows face each other). Channel lock pliers help. Watch our installation video in the How It Works section and download the two-part PDF (How to install – Part one and Part two) from the download buttons there.' },
    { keywords: ['adhesive', 'glue', 'cement', 'solvent'], answer: 'Use code-approved solvent cement/adhesive for the pipe material (ABS or PVC). Apply to the fitting hub and pipe ends, and to all 5 areas on both halves of the Exact Fit coupling as shown in our instructions.' },
    { keywords: ['dwv', 'drain', 'waste', 'vent', 'pressure', 'not for pressure'], answer: 'Exact Fit is for DWV (drain, waste, vent) applications only. It is not for pressure applications. Our product is UPC listed (IAPMO IGC 342-2023, listing part P-165318).' },
    { keywords: ['code', 'compliant', 'certified', 'upc', 'listed'], answer: 'Yes. Our coupling is UPC listed – IAPMO IGC 342-2023, listing part # P-165318. It is for code-compliant DWV use. DWV only, not for pressure.' },
    { keywords: ['buy', 'purchase', 'order', 'shop', 'where to buy'], answer: 'Order on our website: click Shop or Buy Now. You can add items to the cart, enter discount code NEWSLETTER10 for 10% off (after joining product updates on the homepage), and complete checkout. We\'ll contact you to confirm payment and shipping. For bulk or wholesale, call 1-888-89-EXACT.' },
    { keywords: ['discount', '10%', 'newsletter', 'coupon', 'promo', 'product updates', 'updates'], answer: 'On the homepage, scroll to “New products & innovations” and add your email. You’ll get code NEWSLETTER10 for 10% off at checkout, and Exact Fit will only email you when there’s a new product or innovation—not a weekly newsletter.' },
    { keywords: ['ship', 'shipping', 'delivery', 'when will i get'], answer: 'Shipping and delivery are handled after you place an order – we\'ll contact you to confirm payment and shipping details. For specific delivery questions or bulk orders, call 1-888-89-EXACT.' },
    { keywords: ['contact', 'phone', 'call', 'number', 'reach'], answer: 'Call 1-888-89-EXACT (toll-free) or (805) 205-9109 (direct). Exact Fit Inc, 223 Granada Dr, Suite B, San Luis Obispo, CA 93401. Hours: Mon–Fri 8:00 AM – 4:30 PM Pacific. Use the Contact section on this site for more.' },
    { keywords: ['hours', 'open', 'when are you', 'business hours'], answer: 'We\'re open Mon–Fri 8:00 AM – 4:30 PM (Pacific). Closed Sat–Sun. This chat is available 24/7 for questions.' },
    { keywords: ['video', 'youtube', 'watch', 'instructional'], answer: 'We have an installation video in the "How It Works" section on the homepage. You can watch it there or on YouTube. It walks through the steps for installing the 2-Part Snap-Lock Coupling.' },
    { keywords: ['pdf', 'instructions', 'download', 'document'], answer: 'In the How It Works section we have the step-by-step installation text plus two PDFs to download: How to install – Part one and How to install – Part two. Scroll to How It Works and use the download buttons, or watch the installation video there.' },
    { keywords: ['wye', 'tee', 'combo', 'fitting'], answer: 'Exact Fit is great for cutting in a Wye, Tee, or Combo to existing pipe – you don\'t need flexible rubber couplings. Measure from face of hub to face of pipe, cut the pipe to fit, then use the Exact Fit coupling to make a permanent solvent-weld connection.' },
    { keywords: ['remodel', 'addition', 'repair'], answer: 'Yes – Exact Fit is ideal for remodels and additions where pipes are stationary. It\'s a permanent, butt-to-butt solvent weld that doesn\'t reduce inside diameter. Faster and easier than alternatives when you don\'t need flexibility.' },
    { keywords: ['rubber', 'flexible', 'fernco', 'comparison'], answer: 'Exact Fit is a rigid solvent-weld coupling, not a flexible rubber coupling. Use it when pipes don\'t need to move – you get a permanent bond and full inside diameter. For flexible connections, other products may be used; for fixed DWV repairs and wyes/tees, Exact Fit is often faster and more durable.' },
    { keywords: ['made in', 'usa', 'america', 'where made'], answer: 'Exact Fit couplings are proudly made in the USA.' },
    { keywords: ['patent', 'patents'], answer: 'Our product is covered by U.S. patents #10774964, 11022243, and 11624462.' },
    { keywords: ['prop 65', 'california', 'warning'], answer: 'This product may contain chemicals known to the State of California to cause cancer, birth defects, or other reproductive harm. A Prop 65 notice is in our footer.' },
    { keywords: ['warranty', 'return', 'refund', 'problem'], answer: 'For warranty, returns, refunds, or any issue with your order, please call 1-888-89-EXACT. Our team will help you.' },
    { keywords: ['wholesale', 'bulk', 'contractor', 'distributor'], answer: 'We offer wholesale pricing. For bulk orders, contractor pricing, or distribution inquiries, call 1-888-89-EXACT (toll-free) or (805) 205-9109 (direct). Our team can go over options and availability.' },
    { keywords: ['hello', 'hi', 'hey', 'thanks', 'thank you'], answer: 'Hi! I\'m here to help with anything about Exact Fit couplings – sizes, installation, pricing, ordering, or the company. What would you like to know?' }
  ];

  var defaultAnswer = 'I\'m not sure about that specific detail. For the best answer, call our team at 1-888-89-EXACT (Mon–Fri 8AM–4:30PM) or email us through the site. You can also browse the Shop and How It Works for installation and pricing info. What else can I help with?';

  function getAnswer(text) {
    if (!text || !text.trim()) return defaultAnswer;
    var lower = text.toLowerCase().trim();
    for (var i = 0; i < faqAnswers.length; i++) {
      var row = faqAnswers[i];
      for (var j = 0; j < row.keywords.length; j++) {
        if (lower.indexOf(row.keywords[j]) !== -1) return row.answer;
      }
    }
    return defaultAnswer;
  }

  function addMsg(content, isUser) {
    var div = document.createElement('div');
    div.className = 'chat-msg ' + (isUser ? 'user' : 'bot');
    div.textContent = content;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }

  function send() {
    var text = (input && input.value) ? input.value.trim() : '';
    if (!text) return;
    addMsg(text, true);
    if (input) input.value = '';
    setTimeout(function () {
      addMsg(getAnswer(text), false);
    }, 400);
  }

  if (toggle && panel) {
    toggle.addEventListener('click', function () {
      panel.classList.toggle('hidden');
      if (!panel.classList.contains('hidden') && input) input.focus();
    });
  }
  if (sendBtn && input) {
    sendBtn.addEventListener('click', send);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') send();
    });
  }
  if (quickBtns) {
    quickBtns.addEventListener('click', function (e) {
      var btn = e.target;
      if (btn.tagName === 'BUTTON' && btn.dataset.msg) {
        addMsg(btn.dataset.msg, true);
        setTimeout(function () {
          addMsg(getAnswer(btn.dataset.msg), false);
        }, 400);
      }
    });
  }
})();
