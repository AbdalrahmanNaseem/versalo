# Versalo landing page

A fictional Shopify translation product, built with plain HTML, CSS and JavaScript. No dependencies, build tools, backend, or analytics scripts are required. The demo signup validates inputs locally and queues the requested event; it does not create an actual account or store personal information.

## Run locally

Open `index.html`, or use `python3 -m http.server 8000` and visit `http://localhost:8000`.

## Publish free with GitHub Pages

1. Create a **public** repository called `versalo`.
2. In `index.html`, replace all three occurrences of `https://your-username.github.io/versalo/` with your actual public page URL, retaining the trailing slash. This sets canonical, Open Graph URL and the absolute Open Graph image URL.
3. Upload the files in this directory to the repository root (not to a nested folder).
4. Repository Settings > Pages > Build and deployment > Deploy from a branch > `main` / `(root)` > Save.
5. Open the published HTTPS URL and the `og-image.png` URL. Verify both return successfully.
6. Run the published URL at https://pagespeed.web.dev/ in Mobile mode. Record the actual Performance score; do not claim 90+ until measured.

## QA checklist

- Exact headline, three benefits, Starter $19/month, name/email form.
- Empty and whitespace-only name rejected; empty, malformed and incomplete public email rejected.
- Valid name and email show success without reload; `window.dataLayer` has exactly one `{event: "generate_lead", plan: "starter"}` for this completed submission. No event on invalid submissions; repeat submission blocked.
- Mobile 390px: `document.documentElement.scrollWidth === document.documentElement.clientWidth`.
- Required SEO metadata present; deployed canonical and social image URLs must be correct.
- Verify with Chrome DevTools, console and PageSpeed Insights after deployment.

Local Chromium checks passed at 320, 390, 768 and 1440px. HTML/CSS/JS were loaded together into the test browser because local URL navigation was restricted in the testing environment. Public hosting and PageSpeed remain unverified.
