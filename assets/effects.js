const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const fine = matchMedia('(pointer: fine)');
const gallery = document.querySelector('#gallery');
let enabled = !reduced.matches;
let returnFocus;
const layer = document.createElement('div');
layer.className = 'effect-layer';
layer.setAttribute('aria-hidden', 'true');
document.body.append(layer);
const progress = document.createElement('div');
progress.className = 'scroll-progress';
progress.setAttribute('aria-hidden', 'true');
document.body.append(progress);
const toolbar = document.createElement('div');
toolbar.className = 'lab-tools';
toolbar.innerHTML = '<button id="effects-toggle" aria-pressed="false">Effects off</button><button id="surprise">Surprise me ↗</button>';
document.querySelector('.hero-copy .button').after(toolbar);
const dialog = document.createElement('dialog');
dialog.className = 'lab-dialog';
dialog.setAttribute('aria-labelledby', 'popup-title');
dialog.innerHTML = '<div class="dialog-top"><span class="eyebrow">A CLOSER LOOK</span><button class="close-popup" aria-label="Close preview">✕</button></div><h2 id="popup-title"></h2><p class="popup-description"></p><div class="popup-frame"></div><a class="button popup-link">Open full experiment ↗</a>';
document.body.append(dialog);
function sync() {
  enabled = enabled && !reduced.matches;
  document.body.classList.toggle('effects-on', enabled);
  if (!enabled) document.querySelectorAll('.thumb').forEach(n => n.style.transform = '');
  const b = toolbar.querySelector('#effects-toggle');
  b.textContent = enabled ? 'Effects on' : 'Effects off';
  b.setAttribute('aria-pressed', String(enabled));
}
sync();
reduced.addEventListener('change', sync);
toolbar.querySelector('#effects-toggle').onclick = () => { enabled = !enabled; sync(); };
function burst(x, y) {
  if (!enabled || reduced.matches) return;
  const count = fine.matches ? 5 : 0;
  for (let i = 0; i < count; i++) {
    const dot = document.createElement('i');
    dot.className = 'spark';
    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;
    layer.append(dot);
    const angle = Math.PI * 2 * i / count;
    const distance = 30 + Math.random() * 65;
    dot.animate([
      { transform: 'translate(0, 0) scale(1)', opacity: 1 },
      { transform: `translate(${Math.cos(angle)*distance}px, ${Math.sin(angle)*distance}px) rotate(100deg) scale(0)`, opacity: 0 }
    ], { duration: 650, easing: 'cubic-bezier(.1,.7,.3,1)' }).finished.finally(() => dot.remove());
  }
}
document.addEventListener('click', e => {
  if (e.target.closest('button, .button')) burst(e.clientX, e.clientY);
});
function close() { dialog.close(); }
dialog.querySelector('.close-popup').onclick = close;
dialog.addEventListener('click', e => { if (e.target === dialog) {const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();} });
dialog.addEventListener('close', () => {
  dialog.querySelector('.popup-frame').replaceChildren();
  document.body.classList.remove('popup-open');
  returnFocus?.focus();
});
async function openPreview(slug, trigger) {
  const items = await fetch('/data/experiments.json?v=20261223-study-theme-4').then(r => r.json());
  const item = items.find(x => x.slug === slug);
  if (!item || dialog.open) return;
  returnFocus = trigger;
  dialog.querySelector('#popup-title').textContent = item.title;
  dialog.querySelector('.popup-description').textContent = item.description;
  dialog.querySelector('.dialog-top .eyebrow').textContent = `${item.category.toUpperCase()} / ${item.difficulty.toUpperCase()} TO ADD`;
  dialog.dataset.study = slug;
  dialog.querySelector('.popup-link').href = `/experiments/${slug}/`;
  const frame = document.createElement('iframe');
  frame.title = `${item.title} interactive preview`;
  frame.src = `/experiments/${slug}/?embed=1`;
  dialog.querySelector('.popup-frame').replaceChildren(frame);
  document.body.classList.add('popup-open');
  dialog.showModal();
  dialog.querySelector('.close-popup').focus();
}
toolbar.querySelector('#surprise').onclick = async e => {
  const trigger = e.currentTarget;
  const items = await fetch('/data/experiments.json?v=20261223-study-theme-4').then(r => r.json());
  openPreview(items[Math.floor(Math.random()*items.length)].slug, trigger);
};
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) if (entry.isIntersecting) {
    entry.target.classList.add('revealed');
    observer.unobserve(entry.target);
  }
}, { threshold: .08 });
function decorate() {
  for (const card of gallery.querySelectorAll('.card:not([data-decorated])')) {
    card.dataset.decorated = 'true';
    const unit = document.createElement('div');
    unit.className = 'card-unit';
    card.before(unit);
    unit.append(card);
    const b = document.createElement('button');
    b.className = 'quick-preview';
    const title = card.querySelector('h3').textContent;
    b.textContent = 'Preview study ↗';
    b.setAttribute('aria-label', `Quick preview: ${title}`);
    b.onclick = e => openPreview(new URL(card.href).pathname.split('/')[2], e.currentTarget);
    unit.append(b);
    observer.observe(unit);
    const thumb = card.querySelector('.thumb');
    card.addEventListener('pointermove', e => {
      if (!enabled || !fine.matches || e.pointerType === 'touch') return;
      const r = thumb.getBoundingClientRect();
      thumb.style.setProperty('--pointer-x', `${(e.clientX-r.left)/r.width*100}%`);
    });
    card.addEventListener('pointerleave', () => thumb.style.transform = '');
  }
}
new MutationObserver(decorate).observe(gallery, { childList: true });
decorate();
let ticking = false;
addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const max = document.documentElement.scrollHeight-innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? scrollY/max : 0})`;
    ticking = false;
  });
}, { passive: true });
const hero = document.querySelector('.hero-art');
hero.addEventListener('pointermove', e => {
  if (!enabled || !fine.matches || e.pointerType === 'touch') return;
  const r = hero.getBoundingClientRect();
  hero.style.setProperty('--look-x', `${((e.clientX-r.left)/r.width-.5)*18}px`);
  hero.style.setProperty('--look-y', `${((e.clientY-r.top)/r.height-.5)*12}px`);
});
hero.addEventListener('pointerleave', () => {hero.style.setProperty('--look-x','0px');hero.style.setProperty('--look-y','0px');});

// Keep every preview control visible; the outer dialog owns vertical scrolling.
addEventListener('message',event=>{
  const frame=dialog.querySelector('iframe');
  if(event.origin!==location.origin||!frame||event.source!==frame.contentWindow)return;
  if(event.data?.type!=='aap-study-height')return;
  const height=Number(event.data.height);
  if(Number.isFinite(height)&&height>0&&height<6000)frame.style.height=`${Math.max(240,height)}px`;
});
