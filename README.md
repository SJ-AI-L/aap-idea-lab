# Aap Idea Lab

Twelve independent static-web experiments in sound, motion and artist presence. This is an exploratory lab, not the production Aap website.

## Run

Requires Python 3. From the repository root:

```sh
python3 -m http.server 4187
```

Open http://localhost:4187 . No build step, framework or production npm dependency. Serve from the origin root because modules and data use root-relative paths. Opening index.html directly via file:// will not work.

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

All local art is original procedural SVG/Canvas; code and original art are MIT. No existing Aap site source, logo file, imagery or song files were copied. Three.js is MIT. Apple preview URLs are remotely streamed evaluation references; this repository does not grant music rights. Replace them with approved same-origin audio and approved final brand assets before commercial integration. Timed captions are original demo copy, not transcribed lyrics. No analytics, accounts, API keys or tracking.

Audio pauses when the tab is hidden. Sticky playback persists across sections, not full page navigations. Reduced motion stops ongoing visual animation. Mobile limits canvas density and uses a flat record until 3D is explicitly requested. Preview availability and CORS depend on Apple. Repository is kept private by default while these are exploratory brand concepts.
