# Pulimoodu Residents Association website (`pulimood.in`)

Static website for **പുളിമൂട് റസിഡന്‍സ് അസോസിയേഷന്‍ / Pulimoodu Residents Association** (`Reg. No. T-1706/98`), Statue / Pulimoodu, Thiruvananthapuram. Plain HTML, CSS, and JavaScript. No build step, no CDN, no trackers, no forms. Hosted on GitHub Pages.

## Folder structure

```
index.html, rent-buy.html, neighbourhood.html, articles.html,
association.html, notices.html, contact.html, privacy.html, 404.html
assets/css/site.css                      All styling; green/blue colour tokens & @font-face Meera
assets/fonts/Meera-Regular.woff2         Self-hosted SMC Meera v7.0.3 Malayalam font
assets/js/theme-init.js                  Applies saved theme before first paint (light default)
assets/js/site.js                        Header, footer, theme toggle, lightbox, data-driven blocks
assets/img/pra-logo.png                  Official PRA emblem
assets/img/pulimoodu-map.jpg             Area layout map (review pending — see CLAUDE.md)
data/site.js                             Name, reg. no., menu, address, phone, WhatsApp, email, hours
data/content.js                          Facts, strengths, nearby landmarks, map, listings, articles, notices, FAQ
CNAME, .nojekyll, robots.txt, sitemap.xml
```

## Common edits

| To do this | Edit |
| --- | --- |
| Change phone, WhatsApp, email, address, hours, menu | `data/site.js` |
| Post a plot/house for sale or rent | `data/content.js`, `listings` (`asOf` and `items`; leave `items` empty if none) |
| Publish a member article or literary work | `data/content.js`, `articles` (newest first; copyright rests with PRA) |
| Post a notice | `data/content.js`, `notices` (newest first) |
| Add approved office bearers | `data/content.js`, `officeBearers` |
| Add association-owned photos | Save optimized AVIF/WebP images into `assets/img/` and add them to `gallery` in `data/content.js` |
| Update FAQs or landmarks | `data/content.js`, `faq` / `nearby` |
| Change colours | Token blocks at the top of `assets/css/site.css` |
| Add a page | Copy `contact.html`, update title/description/canonical/OG/content, add to `data/site.js` `nav` and `sitemap.xml` |

## Notes

- Malayalam text is rendered in self-hosted **Meera** (`assets/fonts/Meera-Regular.woff2`) with Malayalam system fallbacks; English text uses crisp system fonts via `unicode-range`.
- Light is the default theme; visitor choice is stored locally under `pra-theme`.
