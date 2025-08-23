# MahaBOCW Website (Static)

A clean, responsive static website scaffold suitable for a public information portal. Includes accessible navigation, mobile menu, basic sections, and placeholder pages.

## Structure

```
mahabocw-site/
  index.html
  about.html
  schemes.html
  news.html
  downloads.html
  faq.html
  gallery.html
  contact.html
  assets/
    css/
      styles.css
    js/
      main.js
    img/
```

## Run locally

From the project root, start a static server:

```bash
# Option A: Python 3
python3 -m http.server 8000 --bind 127.0.0.1
# Visit http://127.0.0.1:8000/

# Option B: Node (if you have it)
npx serve . --listen 8000 --single
```

## Notes
- Pure static build: no framework, no bundler.
- Accessible, keyboard-friendly navigation with ARIA attributes.
- Mobile menu toggle and FAQ accordion provided via `assets/js/main.js`.
- Customize branding, colors, and content as needed in `assets/css/styles.css` and page HTML files.