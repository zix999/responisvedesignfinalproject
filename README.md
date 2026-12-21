# Max Kuksyuk — portfolio

A responsive, mobile-first portfolio: a main page with three case-study cards, and one articles page holding the three case studies.

## How to view

No build step. Open `index.html` in a browser (or serve the folder, e.g. `python3 -m http.server`). Live version: GitHub Pages, branch `main`, folder `/ (root)`.

```
index.html          main page (hero, cases, about me)
articles.html       the three case studies (#influence, #clocked, #ads)
css/styles.css      all styles, mobile-first
js/main.js          typing headline, rotating "Listening" line
assets/img/         photos (jpg + webp), logos, icons
assets/fonts/       Martel Bold
```

## Breakpoints

| Breakpoint | Why it is there |
| --- | --- |
| base (under 700px) | One column. Cards, job list and contacts stack and the photo comes first. |
| `min-width: 700px` | Three cards in a row need about 230px each to hold three tags and a button. Below that the tag row wraps badly. Also switches to two columns for About me, the case intro and the results. |
| `min-width: 1921px` | Ultrawide screens: the page stays 1920px wide, centred, with an outline on both sides. |
| container query, card under 260px | A card reacts to its own width: smaller title, full-width button. |

Breakpoints come from content, not from device names.

## Techniques

- **Layout:** CSS Grid for the cards (with `subgrid`, so photos have equal height and buttons line up) and for the gallery; Flexbox for buttons, tags, job rows and the footer.
- **Fluid sizing:** one custom property, `--u`, scales every size with the screen. It is floored so body text never drops under 14px.
- **Responsive media:** `<picture>` with WebP and JPEG, `srcset` and `sizes` on the hero photos, `object-fit: cover`, `width`/`height` attributes, `loading="lazy"`.
- **Advanced:** container queries, accessibility (skip link, focus styles, alt text, landmarks, reduced motion), touch UX (44px targets, colour shown without hover).
