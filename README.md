# Fidato's Work — landing page

A static, single-page landing site for Fidato's Work, a faceless "done-with-you" voice-to-card content studio. Built with plain HTML, CSS, and JavaScript — no build step, no dependencies.

## Files

```
web2/
├─ index.html          # Landing page
├─ thanks.html         # Form confirmation page
├─ assets/
│  ├─ styles.css       # All styling (design tokens at the top)
│  ├─ main.js          # Nav, reveal animations, waveforms, form handling
│  ├─ favicon.svg
│  ├─ og.png           # Social share image (1200×630)
│  └─ og-source.html   # Editable source used to render og.png (noindex)
├─ netlify.toml        # Netlify publish directory + headers
└─ README.md
```

## Preview locally

From this folder:

```bash
python -m http.server 8080
```

Then open <http://localhost:8080>. The inquiry form is wired for Netlify, so it will show a "preview only" notice when submitted from `localhost`.

## Deploy to Netlify

**Option A — drag and drop**

1. Go to <https://app.netlify.com/drop>.
2. Drag this entire folder (the one containing `index.html`) onto the page.
3. Netlify publishes it immediately and gives you a `*.netlify.app` URL.

**Option B — Git (recommended)**

1. Push this folder to a GitHub/GitLab repository.
2. In Netlify: **Add new site → Import an existing project**, pick the repo.
3. Build command: leave empty. Publish directory: `.` (already set in `netlify.toml`).
4. Deploy.

If the Git repository root is the parent folder (with `web2` inside it), set Netlify's **Base directory** to `web2` — `publish = "."` in `netlify.toml` is relative to that base.

After the first deploy, add your custom domain under **Domain settings**.

## Inquiry form (Netlify Forms)

The form is marked with `data-netlify="true"` and named `pilot-inquiry`. Netlify detects it at deploy time — no backend needed.

- Submissions appear in the Netlify dashboard under **Forms → pilot-inquiry**.
- Add an email notification under **Forms → Settings → Form notifications** so replies reach you.
- The form posts to `/thanks.html` as a no-JavaScript fallback; with JavaScript enabled it submits inline and shows a success state.
- Spam protection uses Netlify's honeypot field (`bot-field`).

## Customizing

- **Colors and type:** edit the custom properties in `:root` at the top of `assets/styles.css`.
- **Copy:** edit `index.html`; section IDs (`#problem`, `#process`, `#offerings`, `#faq`, `#contact`) match the navigation.
- **Social preview:** `assets/og.png` is included. After the domain is live, change the `og:image` and `twitter:image` values in `index.html` to absolute URLs (e.g. `https://yourdomain.com/assets/og.png`).
- **Contact email:** the page intentionally uses the form as the only contact route. Add an email address to the footer if you want a direct alternative.

## Notes

- Accessible landmarks, skip link, visible focus states, labeled form fields, and reduced-motion support are included.
- The palette is high-contrast: deep slate `#15191C`, warm paper `#F7F3EA`, muted clay `#9B4B2B`.
- No external JS libraries; the only external request is Google Fonts (Fraunces + Inter).
