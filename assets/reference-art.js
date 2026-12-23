// Display artwork regions from the user-supplied reference without altering its pixels.
// The surrounding card content and controls remain live HTML.
const regions = {
  presence:[33,335,268,191],vinyl:[316,335,256,191],
  spectrum:[587,335,259,191],depth:[859,335,264,191],
  type:[33,667,268,190],magnetic:[316,667,256,190],
  player:[587,667,259,190],release:[859,667,264,190],
  previews:[33,990,268,208],captions:[316,990,256,208],
  poster:[587,990,259,208],'beat-pad':[859,990,264,208],
  hero:[632,2,375,319],gorilla:[733,51,184,216]
};
export function referenceArtwork(name, accessibleName='') {
  const region=regions[name];
  const label=accessibleName?`role="img" aria-label="${accessibleName}"`:'aria-hidden="true"';
  return `<svg class="reference-art" viewBox="${region.join(' ')}" preserveAspectRatio="none" ${label}><image href="/assets/reference/neon-dashboard.png?v=20261223-two-column-look" x="0" y="0" width="1154" height="1363"/></svg>`;
}
export function referenceRatio(name){const r=regions[name];return `${r[2]} / ${r[3]}`;}
