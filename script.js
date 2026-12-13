// Register service worker for PWA offline support
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch((err) => {
      console.log('Service worker registration failed:', err);
    });
  });
}

// Push notification opt-in
const pushBtn = document.getElementById('enable-push');
if (pushBtn && 'serviceWorker' in navigator && 'PushManager' in window) {
  pushBtn.addEventListener('click', async () => {
    try {
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') {
        alert('Notifications were not allowed. You can enable them later in your browser settings.');
        return;
      }

      const registration = await navigator.serviceWorker.ready;

      // CONFIGURATION POINT — replace with your real VAPID public key
      // Generate keys with a tool or your backend; never put the private key in this file.
      const vapidPublicKey = 'YOUR_VAPID_PUBLIC_KEY_HERE';

      if (vapidPublicKey === 'YOUR_VAPID_PUBLIC_KEY_HERE') {
        alert('Push is not yet configured. See the README for how to add your VAPID public key and connect a backend.');
        return;
      }

      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(vapidPublicKey)
      });

      // In a real setup you would POST this subscription to your secure backend
      // so it can send notifications later. Example placeholder:
      console.log('Push subscription ready:', JSON.stringify(subscription));
      alert('Notifications enabled! (Backend still needs to be connected to actually send messages.)');
      pushBtn.hidden = true;
    } catch (err) {
      console.error(err);
      alert('Could not enable notifications. Please try again later.');
    }
  });
}

function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

// Mobile navigation
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.main-nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    toggle.textContent = open ? '✕' : '☰';
  });
}

// Question form: client-side validation + success handling
const form = document.getElementById('question-form');
const success = document.getElementById('form-success');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Basic validation
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const question = form.question.value.trim();
    if (!name || !email || !question) {
      alert('Please fill in all fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        form.reset();
        form.hidden = true;
        success.hidden = false;
      } else {
        alert('Something went wrong. Please try again or check that the form service is configured.');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Question';
      }
    } catch (err) {
      alert('Network error. Please try again later.');
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Question';
    }
  });
}
