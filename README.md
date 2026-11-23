# Rakam Analytics | رقم — Landing Page

A static page (HTML, CSS, and JavaScript) with no build steps. Egyptian Arabic by default with an English toggle, plus light and dark modes.

## Files

* `index.html`: All text content (Arabic directly in the page, and English in `data-en` attributes). Edit copy from here.
* `assets/style.css`: Colors are defined at the top of the file (`:root`). Brand colors: green (`--brand`) and dark blue.
* `assets/app.js`: Animations and logic. Configuration is at the top of the file: WhatsApp number (`CONFIG.whatsapp`), pre-filled WhatsApp message (`WA_TEXT`), and data for the "Average Weekly Completion" chart (`WEEK` and `MILES`).
* `assets/img/`: Dashboard screenshots: `name.webp` (thumbnail) and `name-full.webp` (full-screen view).

## Adding a Café or Store Dashboard Later

1. Place two screenshots in `assets/img/`: `cafe.webp` and `cafe-full.webp` (roughly 900px and 1800px wide).
2. In `index.html`, search for `class="shot-card slot` (the two cards labeled "Coming Soon" / "قريبًا"), replace the entire card with a copy of an existing dashboard card, and update the `src`, title, and description. Increment `data-i` sequentially (4 and 5).
3. No changes are needed in `app.js`: the full-screen viewer picks up the cards automatically.
