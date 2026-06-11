# BrassRoots Movement

Single page static site for Portland's New Orleans inspired brass band. No build step. Two design variants share the same content, photos (`assets/`), and JavaScript (`assets/site.js`):

- `index.html`: the **marquee** look (night ink and bulb gold)
- `second-line.html`: the **second line** look (full color: Mardi Gras purple, green, gold, magenta, teal on warm paper)

A floating "Other look" pill on each page links to the other so Brandy can compare. When she picks a winner: make that file `index.html`, delete the other, and remove the `.variant-pill` element and its CSS block from the survivor.

## Design system A ("marquee", index.html)

- **Palette:** night `#14121A` (page), panel `#1E1A26`, bulb gold `#F5B73C`, bulb bright `#FFD06A`, marquee red `#C8472E`, cream `#F4EDDD` (text), muted `#A89F8F`
- **Type:** Anton (display caps, marquee letters) + Archivo (body and utility), Google Fonts
- **Signature element:** the hero is a theater marquee (bulb borders with a subtle twinkle) and upcoming shows render as letter-board rows
- **Motion:** transform and opacity only; reveals via IntersectionObserver; `prefers-reduced-motion` gets a static page
- **Voice:** joyful and punchy. Keep the band's own taglines verbatim. No em dashes or en dashes anywhere; use commas, colons, or parentheses.

## Design system B ("second line", second-line.html)

- **Palette:** paper `#FAF5EC`, ink `#231B2E`, purple `#5E2E91`, green `#1E7D4F`, gold `#F2A93B`, magenta `#D43F8D`, teal `#1FA8A0`
- **Type:** Bricolage Grotesque 800 (display) + Archivo (body)
- **Signature element:** marching striped ribbon dividers (slow background-position animation) and flat color-field sections: gold shows board with hard-shadow rows, purple and green service cards, ink video section, purple contact
- Same motion rules and reduced-motion behavior as variant A

## Content sources

- Copy, services, and pricing come from the band's previous site (starting rates: brass band $800, jazz funeral $650; founded 2010 by Logan Thane Brown).
- Photos in `assets/` were pulled from the previous site and compressed (sips, max 1600px). Originals live on Wix static media.
- Video embeds are click-to-load YouTube facades (IDs in `data-yt` attributes): Portland Mardi Gras Ball 2018, Tableaux on Pirate's Alley Ball 2019, Last Thursday on Alberta, Polka Dot Downtown.
- Contact: brassrootsmvt@gmail.com, 503.453.2733, Instagram @brassrootsmvt, Facebook TheBrassRootsMovement.

## Upcoming shows feed (not yet live)

The shows section currently displays a static "announced on Instagram" row. To make it auto-update from Google Calendar:

1. On the brassrootsmvt@gmail.com account, create (or reuse) a calendar and add gigs to it. In the calendar's settings, enable "Make available to public" with full event details, then copy the Calendar ID from "Integrate calendar."
2. In Google Cloud Console (same account, free tier): create a project, enable the Google Calendar API, create an API key, and restrict the key to this site's domain (HTTP referrer restriction).
3. In `index.html`, set the `CAL_ID` and `API_KEY` constants near the bottom. The letter-board then lists the next six events automatically and falls back to the static row on any failure.

## Pending work

1. Wire the calendar feed (above) once Brandy sets up the public calendar.
2. Deploy to GitHub Pages, then point a custom domain (brassrootsmovement.com or similar) at it. The repo becomes public at that point.
3. Swap or add photos and videos whenever Brandy has new favorites.

## Preview locally

Open `index.html` in a browser, or serve the folder: `python3 -m http.server 8743`
