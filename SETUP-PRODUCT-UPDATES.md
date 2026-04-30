# Product & innovation updates + 10% discount

The site no longer promises a **weekly newsletter**. Visitors join a list for **new products and innovations only**, and still get discount code **NEWSLETTER10** for Square checkout.

---

## How emailing “only when something new drops” works

**The website does not send emails by itself.** It only collects addresses (when you connect Mailchimp or an API). **Who** sends and **when** is decided by the client in Mailchimp (or their tool):

1. **Create a Mailchimp audience** (or segment) named something like *Exact Fit – Product updates*.
2. **Wire the homepage form** to that list (same steps as before: form `action` = Mailchimp POST URL, `data-use-form-action="true"`). See `index.html` → form `id="newsletterForm"`.
3. **When there’s real news** (new size, new SKU, patent, big innovation), the client logs into Mailchimp and sends a **regular email campaign** to that audience only—no automation required. They simply **don’t send** until there’s something worth announcing.
4. Optional: In Mailchimp, **do not** set up a weekly RSS or recurring campaign for this list, so nothing goes out on a schedule by accident.

**Summary:** The promise on the site is kept by **process** (the client only hits “Send” when there’s news), not by special software on the static site.

---

## Part 1: Collect emails (Mailchimp)

Same technical setup as a newsletter form:

1. Client creates **Mailchimp** → **Audience** → **Signup forms** → **Embedded forms** → copy the form **`action`** URL.
2. In **`index.html`**, on the form with `id="newsletterForm"`, set:
   - `action="https://...list-manage.com/subscribe/post?..."`
   - `method="post"`
   - `data-use-form-action="true"`
3. Keep `name="EMAIL"` on the email input.

After submit, Mailchimp shows its confirmation/thank-you page. Edit that page (or the confirmation email) to mention **NEWSLETTER10** and that emails are **only for new products and innovations**.

---

## Part 2: Custom API (optional)

In `js/newsletter.js`, set `NEWSLETTER_SUBMIT_URL` to your endpoint. Your server can add the email to Mailchimp with a tag like `product-updates` and the client still sends campaigns manually when ready.

---

## Part 3: Testing without Mailchimp

Leave `action="#"` and no `data-use-form-action="true"`. Emails are stored in the browser under `exactfit_product_update_emails` (localStorage) and the success message still shows **NEWSLETTER10**. Not for production.

---

## Part 4: 10% discount (Square)

Unchanged: In the client’s **Square** dashboard, create a discount code **NEWSLETTER10** for 10% off. Customers enter it at checkout on the Square store.

---

## Checklist

- [ ] Mailchimp audience created for “product / innovation” updates only (no weekly automation unless you want it).
- [ ] Form on `index.html` connected to Mailchimp (`action` + `data-use-form-action="true"`).
- [ ] Mailchimp thank-you / confirmation mentions **NEWSLETTER10** and “we’ll email you when there’s something new.”
- [ ] Square coupon **NEWSLETTER10** = 10% off.
- [ ] Client knows: **send campaigns manually** when there’s a real product or innovation to announce.
