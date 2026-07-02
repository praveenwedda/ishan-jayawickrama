# Ishan Jayawickrama's Tourism Business — Website

A modern, animation-rich promotional website for a Sri Lanka inbound tourism business.
Built with plain HTML, CSS and vanilla JavaScript — **no build step, no dependencies**.

## Run it

Just open `index.html` in a browser, or serve the folder for best results (so image
lazy-loading and fonts behave):

```bash
# Python 3
python3 -m http.server 8000
# then visit http://localhost:8000

# or Node
npx serve .
```

## What's inside

| File | Purpose |
|------|---------|
| `index.html` | All page content & sections |
| `css/styles.css` | Design system, layout, animations |
| `js/main.js` | Interactions & animations (no libraries) |

## Sections

- **Hero** — layered SVG landscape with scroll parallax, floating particles, animated sun, split-text headline reveal, and count-up stats.
- **Marquee** — scrolling ribbon of iconic Sri Lankan highlights.
- **Why Sri Lanka** — feature cards with 3D tilt on hover.
- **Sample Experiences** — 6 photo cards (Sigiriya, Yala, Ella train, whales, Galle, food).
- **Destinations** — hover-zoom photo gallery.
- **Signature Journeys** — sample itineraries with pricing.
- **Traveller Voices** — auto-playing testimonial slider.
- **Contact** — validated enquiry form with interest chips.

## Signature animations

Custom cursor, magnetic buttons, scroll-reveal, parallax, 3D card tilt, marquee drift,
particle system, animated preloader (drawing SVG), and a testimonial carousel.
All motion respects `prefers-reduced-motion`.

## Customising

- **Images**: replace the Unsplash URLs in `index.html` with your own Sri Lanka photos
  (put them in an `images/` folder and point `src` there). Each image already has a
  graceful gradient fallback if it fails to load.
- **Contact form**: currently front-end only (shows a success message). To receive real
  enquiries, point the form at a backend or a service like Formspree / Netlify Forms —
  see the `form.addEventListener("submit", ...)` handler in `js/main.js`.
- **Brand details**: update email, phone, WhatsApp and social links in `index.html`.
- **Colours & fonts**: tweak the CSS variables at the top of `css/styles.css`.
