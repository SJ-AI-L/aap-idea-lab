import {referenceArtwork,referenceRatio} from './reference-art.js?v=20261223-two-column-look';
const items = await fetch('/data/experiments.json?v=20261223-two-column-look').then(r => r.json());
const filters = document.querySelector('.filters');
const gallery = document.querySelector('#gallery');
function render(category) {
  const selection = items.filter(item => category === 'All' || item.category === category);
  gallery.innerHTML = selection.map(item => {
    const number = String(items.indexOf(item) + 1).padStart(2, '0');
    return `<a class="card" href="/experiments/${item.slug}/">
      <div class="thumb" data-art="${item.slug}" style="--crop-ratio:${referenceRatio(item.slug)}">
        ${referenceArtwork(item.slug)}
        <span class="num">STUDY ${number}</span><span class="thumb-open" aria-hidden="true">↗</span>
      </div>
      <div class="card-content"><div class="card-meta"><span>${item.category}</span><span class="difficulty"><i aria-hidden="true"></i>${item.difficulty} to add</span></div>
      <h3>${item.title}</h3><p>${item.description}</p><span class="card-index">EXP. ${number} / 12</span></div>
    </a>`;
  }).join('');
  document.querySelector('#result-count').textContent = `${String(selection.length).padStart(2, '0')} studies`;
}
for (const category of ['All', ...new Set(items.map(item => item.category))]) {
  const button = document.createElement('button');
  button.textContent = category;
  button.setAttribute('aria-pressed', String(category === 'All'));
  button.onclick = () => {
    filters.querySelectorAll('button').forEach(node => node.setAttribute('aria-pressed', 'false'));
    button.setAttribute('aria-pressed', 'true');
    render(category);
  };
  filters.append(button);
}
render('All');
