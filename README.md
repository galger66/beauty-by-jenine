# Beauty by Jenine

Static website for Beauty by Jenine. Hosted on GitHub Pages.

## Quick start

1. Create a new GitHub repository (public).
2. Upload all the files in this folder (or clone and push).
3. Go to **Settings → Pages**.
4. Under “Build and deployment”, choose **Deploy from a branch**.
5. Select branch `main` (or `master`) and folder `/ (root)`.
6. Save. Your site will be live at `https://YOUR-USERNAME.github.io/REPO-NAME/` within a minute or two.

## Configuration you still need to do

### Appointment booking
- Open `book.html`.
- Replace the URL in the booking button:
  ```html
  href="https://calendly.com/REPLACE-WITH-YOUR-LINK"
  ```
  with your real Calendly, Acuity, Square, or other scheduling link.

### Skincare question form → phone notification
1. Sign up at [formspree.io](https://formspree.io) (free tier works).
2. Create a new form and copy its endpoint (looks like `https://formspree.io/f/abcxyz`).
3. In `ask.html`, replace `YOUR_FORM_ID` in the form `action` attribute with your real endpoint.
4. To get SMS on your phone:
   - In Formspree, set up a **webhook**, or
   - Use Zapier / Make.com to watch the form and send an SMS via Twilio (or any SMS service).
5. Never put API keys, phone numbers, or Twilio credentials in this repository.

The form includes basic validation, a honeypot field for spam, and a success message.

## Testing on iPhone
- Open the live GitHub Pages URL in Safari.
- Add to Home Screen for an app-like experience.
- Check navigation, booking button, and form.

## Progressive Web App (PWA)

The site includes full PWA support:

- `manifest.json` — app name, theme color, standalone display, icons
- `sw.js` — service worker that caches pages and assets for faster loads and basic offline viewing
- Icons in the `icons/` folder (192×192, 512×512, and Apple touch icon)
- Meta tags for iOS “Add to Home Screen” and theme color

After deploying to GitHub Pages (HTTPS required for service workers), open the site on an iPhone in Safari and choose **Share → Add to Home Screen**. It will open in standalone mode without browser chrome.

To update the cache after making changes, edit the `CACHE_NAME` constant in `sw.js` (e.g. change `v1` to `v2`).

## Push Notifications

Client-side push support is implemented:

- Service worker handles `push` and `notificationclick` events.
- “Enable Updates” button on the home page requests permission and creates a push subscription.
- The subscription object is logged to the console (ready to be sent to a backend).

**Important — what you must still configure (outside this public repo):**

1. Generate a VAPID key pair (public + private). Tools: `web-push` npm package or online generators.
2. Replace `YOUR_VAPID_PUBLIC_KEY_HERE` in `script.js` with your **public** key only.
3. Keep the **private** key on a secure backend (never commit it).
4. When a user subscribes, POST the subscription JSON to your backend (or a service like OneSignal, Firebase, or a small serverless function).
5. Use a library such as `web-push` on the backend to send messages with the private key.

Until the VAPID public key and a sending backend are connected, the button will show a configuration message and no real notifications will be delivered.

iOS note: Web Push works for installed PWAs on iOS 16.4 and later.

## Files
- `index.html` — Home
- `tips.html` — Tips hub (sample content)
- `products.html` — Products I use (sample content)
- `book.html` — Appointment booking
- `ask.html` — Question form
- `styles.css` — All styling
- `script.js` — Mobile menu + form handling + push opt-in
- `manifest.json` — PWA manifest
- `sw.js` — Service worker
