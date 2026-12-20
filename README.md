# GDA CUSAT Teen Game Jam

A responsive, single-page promotional website for **GDA CUSAT Teen Game Jam**, a free one-day game-making event hosted by **GDA CUSAT** at **CUSAT campus** for teenagers ages **13-19 years**. Built with plain HTML, CSS, and vanilla JavaScript — no frameworks, no backend, and no build step.

## Event Details

- **Event:** GDA CUSAT Teen Game Jam
- **Date & Time:** 6 December 2026, 10 AM to 6 PM
- **Venue:** CUSAT campus
- **Host / Organiser:** GDA CUSAT
- **Theme:** Tiny Worlds
- **Teams & Capacity:** 2-3 participants per team, 40 teenagers total
- **Age Group & Entry:** 13-19 years, Free
- **Activities:** Check-in, team formation, theme briefing, game building, lunch, showcase, awards
- **Registration:** Register through the link in bio (includes a client-side preview form on `#register`)

## Files

- `index.html` — Semantic page structure (`#home`, `#about`, `#age-group`, `#details`, `#programme`, `#register`, footer, and Konami easter egg dialog) with inline 8-bit pixel SVG icons and stepped pixel section dividers.
- `styles.css` — Mobile-first 8-bit pixel styling (`Press Start 2P` + `DM Sans`, alternating flat navy section shades with yellow and hot pink accents, 3px borders, hard offset shadows, responsive breakpoints at 600px and 900px, desktop `scroll-snap-type: y proximity`, and `prefers-reduced-motion` support).
- `script.js` — Top-level `EVENT` configuration object, past-safe event countdown/status readout, mobile menu & scroll-tracking navigation, IntersectionObserver scroll reveal, registration form validation, and the Konami-code easter egg.
- `assets/` — Contains the GDA CUSAT logo (`assets/gda-cusat-logo.png`).
- `screenshots/` — Desktop (`1440x900`) and mobile (`390x844`) viewport captures.

## How to Run

1. **Direct file open:** Double-click `index.html` or open it in any modern browser.
2. **Local static server:** From this folder, run:

   ```bash
   python -m http.server
   ```

   Then open `http://localhost:8000` in your browser.

## Editing Event Details

All official event data lives in the `const EVENT = { ... }` object at the top of `script.js`. Edit those fields to update bound text across the page automatically.
