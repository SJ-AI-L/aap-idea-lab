# Aap Idea Lab

Twelve independent static-web experiments in sound, motion and artist presence. This is an exploratory lab, not the production Aap website.

## Run

Requires Python 3. From the repository root:

```sh
python3 tools/serve.py
```

Open http://127.0.0.1:4198 . No build step, framework or production npm dependency. Serve from the origin root because modules and data use root-relative paths. Opening index.html directly via file:// will not work.

Each `/experiments/<name>/` has its own demo, entry module and integration README. Shared code is under `/assets/`; catalogue data is under `/data/`. Start with the gallery, use category filters, and open each demo. Audio starts only from a user gesture. Three.js is fetched only after choosing 3D; internet access is required for it and for Apple previews. Everything else works locally without remote dependencies.

## Picks to try first

- **After hours**: load 3D, then play the record.
- **Feel the frequency**: watch the actual preview spectrum.
- **Make some noise**: build a rhythm using keys 1–4.
- **Take it with you**: type your own line and export a PNG.

`SUGGESTIONS.md` contains 22 proposals for the current live site. `RESEARCH.md` records findings, sources, catalogue uncertainty and the experiment plan. `TESTING.md` records checks and limitations.

## Verification

```sh
npm ci
npx playwright install chromium
npm test
```

Start the local server first. Test dependencies are development-only. Automated checks cover all demos at desktop and mobile widths, navigation, filtering, audio interactions, export and reduced motion. They do not replace physical phone/GPU testing or a music-rights review.

## Assets and commercial integration

Original procedural SVG/Canvas art and code are MIT. The reference-matched gallery and gorilla use the user-supplied image under `assets/reference/`, whose rights remain with its owner; it is excluded from the MIT grant. Inter is locally hosted under SIL OFL (see `assets/fonts/OFL.txt`). No existing Aap site source, logo file, imagery or song files were copied. Three.js is MIT. Apple preview URLs are remotely streamed evaluation references; this repository does not grant music rights. Replace them with approved same-origin audio and approved final brand assets before commercial integration. Timed captions are original demo copy, not transcribed lyrics. No analytics, accounts, API keys or tracking.

Audio pauses when the tab is hidden. Sticky playback persists across sections, not full page navigations. Reduced motion stops ongoing visual animation. Mobile limits canvas density and uses a flat record until 3D is explicitly requested. Preview availability and CORS depend on Apple. Repository is kept private by default while these are exploratory brand concepts.

## Gallery effects

The optional `assets/effects.js` layer adds hero entrances, orbit motion, pointer parallax, scroll reveals, card hover depth, hover animation, click sparks and a reading progress line. Effects can be switched off from the hero and respect reduced motion; continuous orbit effects are disabled on phones. Each experiment has a Quick play modal and the hero has a Surprise me picker. Pop-ups use a native modal dialog with Escape, focus return and iframe removal on close to stop preview audio. The embedded demos stay independently usable as full pages.

Run `node tools/effects-check.mjs` with the local server running to check pop-ups on desktop and mobile.

## Studio visual direction

The refined gallery uses a dark editorial system in `assets/studio.css`, with twelve original SVG study artworks under `assets/artwork/` (MIT). Compact card metadata, integrated preview actions, and matching standalone/modal styling keep the collection consistent. Original `assets/gorilla.svg` is preserved; all twelve experiment routes, streaming data, preview controls, export and synthesis remain available. This is still a concept lab, not final approved Aap branding.

## Neon reference styling

The selected neon design lives in `assets/neon.css`: black-green surfaces, soft illuminated borders, wave contours, and four desktop columns, two at tablet widths, one on small phones. `assets/neon-waves.svg` and `assets/gorilla-neon.svg` are original local SVG presentation assets (MIT); the original gorilla master is preserved. Header search opens study search, the bell opens field notes, and the A avatar opens About. All study previews retain the existing audio and interactive demos.

## Dashboard reference match

The final dashboard follows the supplied Neon Gorilla Music Lab Dashboard reference: compact header, 288px hero region, four study columns on desktop, and three rows of illuminated cards. Collection reveals the category filters; Search finds studies by name, category, description or slug. The bell opens the existing field notes and the A avatar opens an About dialog. Both search and About support Escape and return focus. The long editorial closing section is hidden in this dashboard presentation.

## Exact reference artwork

`assets/reference/neon-dashboard.png` is the supplied 1154×1363 reference, preserved without pixel edits. `assets/reference-art.js` uses SVG viewports to display just its artwork regions in responsive cards and gorilla demos. `assets/reference-match.css` matches the surrounding layout and typography. Card titles, metadata, links, search and preview controls remain live HTML; the website is not a single screenshot. The source image is fetched once and reused from browser cache. The hero has a shaped clip so source header controls are excluded. Original generated SVG studies remain in `assets/artwork/` as alternate assets.

## Preview consistency

Use `npm start` or `python3 tools/serve.py` for development. The server sends no-store headers, and all local asset URLs carry a release version so an already-open browser cannot mix an older gallery module with newer HTML/CSS. Run `python3 tools/version-assets.py <release-id>` after changing shared assets. The current user-selected layout uses larger two-column cards at normal page scale, with one column on small phones. The supplied reference artwork and neon styling are retained. Dialogs remain sized to the actual viewport.

## Matching study pages and pop-ups

`assets/studies.css` and `assets/study-theme.js` apply the gallery’s visual language to all twelve standalone studies and embedded previews. The live stage uses illuminated edges, matching controls and typography, with a reference-art companion card on full pages. Record/tonearm styling, track audition cards, beat pads, captions, poster and portrait controls are themed without replacing their functionality. Embedded studies report their content height to the same-origin parent; the outer dialog scrolls so controls do not get clipped. Close/Escape still destroys the iframe to stop playback and restores focus.
