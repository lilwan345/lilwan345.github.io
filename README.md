# lilwan345.github.io

This is my portfolio: **[lilwan345.github.io](https://lilwan345.github.io)**

It has my case studies (Knovus.ai, Amazon revenue analytics, the Olist
marketplace risk project and a Text-to-SQL agent), the side projects I've
shipped (Beacon, Tommy's Roster, AI Purity Test, tinytools, Cyberdeck), what I'm
building now (Lowball, Walkout), plus my experience and how to
reach me.

## How it's built

- It's one hand-written page: `index.html`, `assets/style.css` and
  `assets/main.js`. No framework, no build step, and no trackers or cookies.
- The page itself is plain black and white, the color comes from each project's
  own panel.
- Longer explanations sit behind "More details", and those open without
  JavaScript too.
- The Beacon demo loads and plays only when you scroll to it. It stays a still
  picture if you have reduced motion on.
- Images load at the size they're shown (`srcset`), and the full-size version
  is one click away.
- It has a social preview card, structured data, a sitemap and a matching 404
  page.
- I checked it with axe-core (no WCAG 2 A/AA issues) and at
  phone width (no sideways scrolling).

## Run it locally

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```
