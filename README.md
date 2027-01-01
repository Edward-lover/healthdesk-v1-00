# HealthDesk installable web app

## Run this starter website

Open this folder in Visual Studio Code. In its terminal, run `python -m http.server 8000`, then open `http://localhost:8000`. The pages, local demo appointment flow, and installable app files are included. Demo appointments are stored only in the current browser tab. Sign-in, registration, medical records, and administration are placeholders until connected to a real backend. Do not use the demo for real patient information.

For Vercel, deploy the files at the site root. The live site and this starter are separate projects until you deploy or merge them.

These files add an installable web app to the existing HealthDesk website. The live home page already displays an Install HealthDesk button. The original website pages and clinic features remain in your existing project.

## Add to the website

1. Copy `manifest.json`, `service-worker.js`, `pwa.js`, `offline.html`, `icon-192.png`, and `icon-512.png` into the folder served at the website root. For a plain HTML Vercel project this is usually the folder containing `home.html` and `index.html`.
2. Add these lines inside the `<head>` of each HTML page, including `home.html` and `login.html`.

```html
<link rel="manifest" href="/manifest.json">
<meta name="theme-color" content="#14654e">
<link rel="apple-touch-icon" href="/icon-192.png">
<script src="/pwa.js" defer></script>
```

3. Deploy the website to Vercel as usual. Open the deployed site in Chrome or Edge and use the browser's install option. On iPhone or iPad, use Safari's Share menu and Add to Home Screen.

The manifest opens `/home.html`. If your app uses a different route, change `start_url` accordingly. These files assume the site is hosted at the domain root.

## Existing app behavior

Keep your existing install button handler if it already works. If your project already registers a service worker or has a manifest, merge the relevant changes into the existing files before deploying to avoid duplicate registrations. The supplied worker stores only the generic offline notice. Appointments and medical records require an internet connection and are not cached by this worker.

The icons use a green clinic cross and desk mark. Replace both PNGs with your own branding if desired, retaining their dimensions. `make-icons.py` can regenerate the supplied icons and is not needed for deployment.

## Check after deployment

Open `https://your-domain/manifest.json` and both icon files in the browser. Then open the home page, refresh, and use the browser's install option. The installed app should open the HealthDesk home page in its own window. When offline, opening a page after the worker has installed should show the offline notice.
