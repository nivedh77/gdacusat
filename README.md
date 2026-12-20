# GDA CUSAT Teen Game Jam

This is the event site for the **GDA CUSAT Teen Game Jam**, a free one-day game-making meetup at **CUSAT campus** for teenagers aged **13-19 years**. It uses plain HTML, CSS, and vanilla JavaScript, so there is nothing to install or build.

## Event info

- **Date and time:** 6 December 2026, 10 AM to 6 PM
- **Where:** CUSAT campus (hosted by GDA CUSAT)
- **Theme:** Tiny Worlds
- **Who:** Up to 40 teenagers, in teams of 2-3 participants
- **Entry:** Free
- **Schedule:** Check-in, team formation, theme briefing, game building, lunch, showcase, and awards
- **Sign-up:** Register through the link in bio (the form on the page runs locally as a quick preview)

## Running it locally

Double-click `index.html` to open it straight in your browser.

If you want to run a local server instead, run this from the project folder:

```bash
python -m http.server
```

Then open `http://localhost:8000` in your browser.

## Editing event details

There are no comments in the source files, so all event details are kept together in the `const EVENT = { ... }` object at the top of `script.js`. Update any value there and the page picks it up automatically.

## Folder layout

- `index.html` has the page sections, schedule, registration form, and Konami code dialog.
- `styles.css` handles the pixel styling, layout variations, and mobile/desktop breakpoints.
- `script.js` runs the `EVENT` config, countdown/status readout, mobile menu, scroll highlighting, form validation, and Konami easter egg.
- `assets/` holds the GDA CUSAT logo (`assets/gda-cusat-logo.png`).
- `screenshots/` contains the `1440x900` desktop and `390x844` mobile screenshots.
