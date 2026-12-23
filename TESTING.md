# Browser verification

18 December 2026, Chromium headless on macOS.

- All 12 experiment pages rendered at 1440×1000 and 390×844 with no horizontal overflow or JavaScript page errors.
- Gallery displayed 12 cards; Audio filter displayed 2; All restored the collection.
- Presence slider changed perspective; JSON release rendered the expected title.
- Poster customisation and PNG download succeeded on both viewport sizes.
- Drum pad click and keyboard 4 triggered the expected synthesised voices.
- Exclusive preview buttons and reduced-motion vinyl behaviour passed deterministic media-control checks (play/pause stubbed for this portion).
- Separate live network check loaded actual Three.js WebGL vinyl successfully and started Wikkelwurm from Apple's remote preview, activating the Web Audio analyser. This does not guarantee future CDN or preview availability.
- Desktop and mobile gallery screenshots visually reviewed. Original artwork, spacing, card grid, filters and typography checked.
- No local production asset exceeds 2 MB. No audio or model files are bundled.

Reproduce: `npm ci`, `npx playwright install chromium`, start `python3 -m http.server 4198`, then `npm test`. Optional remote-dependency check: `node tools/live-check.mjs`. Screenshots/reports are generated into ignored `test-results/`.

Limitations: no physical mid-range phone, Safari or Firefox measurements; no production Lighthouse baseline. Audio, CORS and WebGL depend on browser/platform support and network. Lyrics demo uses original prompts rather than real lyrics; pointer-following gorilla is a 2.5D illustration. Commercial music approval remains outside this prototype.

## Additional gallery effects checks

Desktop 1440px and mobile 390px: all 12 quick-preview controls rendered; embedded vinyl loaded; dialog closed with Escape and the close button; iframe was removed and focus returned to the opener. Surprise picker and filtered quick-preview controls passed. Emulating reduced motion switched Effects off. No page errors or outer-page horizontal overflow. Mobile pop-up screenshot visually reviewed.

## Studio design refinement

All 24 desktop/mobile experiment checks and the gallery popup suite passed after the visual refinement. Additional gallery layouts checked at 360, 390, 768 and 1440px: no horizontal overflow; artwork loaded successfully. Desktop collection and mobile page screenshots visually reviewed. Original gorilla asset preserved; no external production site or catalogue data changed. SVG artwork is local and requires no image CDN.

## Neon reference implementation — 23 December 2026

All 24 desktop/mobile experiment checks passed. The modal suite passed at desktop and mobile sizes, including Escape, focus return, iframe cleanup, filtering and reduced motion. Additional visual layouts checked at 1440, 1154, 900, 768, 390 and 360px: expected four/two/one-column layout, all artwork loaded, no horizontal overflow. Screenshot comparisons used the supplied reference designs; this is a coded interpretation, not a flattened reference screenshot. Original artist catalogue data and base gorilla asset remain unchanged.

## Single-reference dashboard refinement

Compared a rendered 1154×1363 screenshot against the selected dashboard reference. Study grid begins at approximately y334; twelve studies form three desktop rows. Verified 1154, 1440, 768, 390 and 360px layouts, artwork decoding, no horizontal overflow, searchable results, empty search, Escape dismissal and focus return, and About opening/closing. All 24 existing demo checks and the popup suite passed. Category-filter checks now open Collection before selecting a category.

## Reference artwork integration

The supplied reference image now supplies the decorative gorilla and all twelve study-art regions through SVG viewports. No source pixels were retouched. The live title, metadata, preview buttons, search, dialogs and experiments remain HTML/JavaScript. The hero clip excludes screenshot header controls. Inter fonts load locally under SIL OFL.

Verified at 1154, 1440, 768, 390 and 360px: artwork/font loading, no page overflow, no card text/action overlap, search results and Escape/focus return. Desktop and phone renders visually inspected. All 24 demo checks and the popup suite passed, including the perspective control after switching its image to the reference gorilla.

## Visible-browser mismatch correction

Inspected the actual open in-app browser at 701×828. Its document had the reference-match HTML but a cached gallery module still emitted the old `/assets/artwork/` images; the viewport also triggered two-column tablet styling. Added versioned local dependencies, a no-store preview server, and a uniform desktop-panel fit. After a same-tab reload/navigation, verified 12 reference SVG artwork regions, zero old thumbnail images, four columns, and a rendered page height of approximately 825px in the 828px panel. Visually inspected the actual browser screenshot and opened/closed the live vinyl popup there. All 24 desktop/mobile demo checks and the popup suite passed after the changes.

## Layout preference restored

Restored the larger two-column gallery at normal page scale while retaining all 12 reference artwork regions and the neon design. Verified two columns at 1440px and 701px, one at 390px, no overflow, no old thumbnail images, and no desktop-canvas scaling. Reloaded and inspected the user's existing in-app tab at 701px: two 318px columns, reference artwork loaded, normal-size hero and controls.

## Matching pop-up and experiment design

All 24 desktop/mobile demo checks passed after adding the shared study theme. The existing pop-up/Escape/focus/export/pad/media-control checks passed. An additional 24 embedded-route checks at 701px and 390px found no horizontal overflow or duplicate companion panels. All 12 live pop-ups were opened and closed at both widths; iframe heights expanded to contain their content and dialog widths remained within the viewport. The network-dependent check loaded Three.js successfully and played the real Wikkelwurm preview through the analyser. Visually inspected desktop vinyl and phone track-card/beat-pad pages, then verified the styled vinyl pop-up and full standalone page in the user’s actual 701px in-app browser. The gallery retains the selected two-column layout.
