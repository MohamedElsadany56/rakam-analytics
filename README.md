# Rakam Analytics | رقم — Landing Page

A static page (HTML, CSS, and JavaScript) with no build steps. Language and light/dark mode follow the visitor's browser: Arabic browsers get Egyptian Arabic, all others get English. Visitors can switch either one, and their choice is remembered.

## Files

* `index.html`: All text content (Arabic directly in the page, and English in `data-en` attributes). Edit copy from here.
* `assets/style.css`: Colors are defined at the top of the file (`:root`). Brand colors: green (`--brand`) and dark blue.
* `assets/app.js`: Animations and logic. Configuration is at the top of the file: WhatsApp number (`CONFIG.whatsapp`), pre-filled WhatsApp messages per business type (`WA_TEXT`), and data for the "Average Weekly Completion" chart (`WEEK` and `MILES`).
* `assets/img/`: Dashboard screenshots: `name.webp` (thumbnail) and `name-full.webp` (full-screen view).

## Adding a Dashboard

1. Place two screenshots in `assets/img/`: `name.webp` and `name-full.webp` (roughly 900px and 1800px wide).
2. In `index.html`, copy an existing `shot-card` block inside `#gallery`, then update the `src`, title, and description. Number `data-i` in order, starting from 0.
3. The `featured` class makes a card two columns wide. With five cards, keep it on exactly one so the grid stays full.
4. No changes are needed in `app.js`: the full-screen viewer picks up the cards automatically.
