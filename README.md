# Abhishek Nashirkar — Portfolio

Static site (HTML/CSS/JS + GSAP via CDN), deployable on GitHub Pages as-is. No build step.

- `index.html`, `css/style.css`, `js/main.js` — the site
- `assets/img/` — optimized WebP copies of the photos in `gallary/`, `profile/`, `cerificates/` (originals kept)
- `resueme/Solar_Energy_Engineer_Abhishek.pdf` — resume used by the Download/Preview buttons (**replace with the updated resume, same file name**)

## Contact form
Set `data-endpoint` on `<form id="cf">` to a Formspree (or similar) endpoint to send messages directly.
Until then the form validates and opens the visitor's email app — it never shows a fake "sent" message.

## Deploy
GitHub repo → Settings → Pages → Deploy from branch `main` / root.
