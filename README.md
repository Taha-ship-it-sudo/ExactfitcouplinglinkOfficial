# Exact Fit Inc – Modern Website

A modernized version of [exactfitcoupling.com](https://www.exactfitcoupling.com/) with clearer layout, reviews, shop, and a 24/7 FAQ chatbot.

## What’s included

- **Homepage** – Welcome, About, How It Works, Where to Buy, and Contact in separate sections, each reachable via nav or section buttons.
- **Reviews page** (`reviews.html`) – Customer reviews and a form to submit new ones. An **auto-response bot** replies to each review as “Exact Fit Team (auto)” with context-aware thank-you or follow-up messages.
- **Shop** (`shop.html`) – Product listing (4" coupling for sale; 2" and 1.5" “coming soon”), **Add to cart**, cart summary, and a **checkout form**. The form is client-side only; you can later connect it to Stripe or another payment provider.
- **24/7 FAQ chatbot** – Floating chat widget on every page. Answers common questions (sizes, installation, code compliance, how to buy, contact, hours) using keyword matching, with no backend required.

## How to run

Open the site with any local server or by opening the files in a browser:

```bash
cd exact-fit-website
# Option 1: Python
python3 -m http.server 8000
# Then visit http://localhost:8000

# Option 2: Node (if you have npx)
npx serve .
# Then visit the URL shown (e.g. http://localhost:3000)
```

Or open `index.html` directly in a browser (some features like localStorage for the cart still work).

## Project structure

```
exact-fit-website/
├── index.html      # Homepage with all sections
├── reviews.html    # Reviews + submit form + reply bot
├── shop.html       # Products, cart, checkout
├── css/
│   └── styles.css  # Global styles
├── js/
│   ├── chatbot.js  # 24/7 FAQ chatbot
│   ├── reviews.js  # Review form + auto-reply bot
│   └── shop.js     # Cart and checkout
└── README.md
```

## Product updates & 10% discount (for the client’s customers)

Visitors join for **new products and innovations only** (no weekly newsletter promise). They still get code **NEWSLETTER10** for the client’s Square store.

**→ [SETUP-PRODUCT-UPDATES.md](SETUP-PRODUCT-UPDATES.md)** explains how to:
- Connect the signup form to **Mailchimp** so addresses go to a list the client owns
- Have the client **email only when there’s news** (manual campaigns—no automation required)
- Set up **NEWSLETTER10** in **Square** for 10% off at checkout

## Customization

- **Payments**: Replace the checkout form submission in `js/shop.js` with a call to your backend that creates a Stripe (or other) checkout session and redirects to payment.
- **Chatbot**: Edit the `faqAnswers` array in `js/chatbot.js` to add or change FAQ answers and keywords.
- **Review bot**: Edit the `replyFromBot()` function in `js/reviews.js` to change auto-reply logic (e.g. by rating or keywords).

### Instructional video

In `index.html`, find the section `id="installation-video"`. Replace **both** occurrences of `YOUR_YOUTUBE_VIDEO_ID` with your YouTube video ID (from a URL like `https://www.youtube.com/watch?v=ABC123`, the ID is `ABC123`). The embed and “Watch on YouTube” link will then use your video.

### Product update signup (Mailchimp or custom endpoint)

Details are in **[SETUP-PRODUCT-UPDATES.md](SETUP-PRODUCT-UPDATES.md)**. Short version:

- **Mailchimp**: Same embedded-form `action` URL on `id="newsletterForm"` in `index.html`, plus `data-use-form-action="true"`. Client sends **manual** campaigns to that list only when there’s a new product or innovation.
- **Custom API**: `NEWSLETTER_SUBMIT_URL` in `js/newsletter.js`.
- **Local only**: `localStorage` key `exactfit_product_update_emails` for testing.

### 10% discount (Square)

The marketing site and **Square** are separate. Customer joins on the homepage (**Product updates**), sees **NEWSLETTER10**, and enters it at checkout on the Square store. Create that coupon in the client’s Square dashboard (see setup doc).

## Business details

- **Phone**: 1-888-89-EXACT (toll-free), (805) 205-9109 (direct)  
- **Address**: 223 Granada Dr, Suite B, San Luis Obispo, CA 93401  
- **Hours**: Mon–Fri 8:00 AM – 4:30 PM; Sat–Sun closed  
