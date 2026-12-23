const search = document.createElement('dialog');
search.className = 'search-dialog';
search.setAttribute('aria-labelledby','search-title');
search.innerHTML = `<div class="search-top"><h2 id="search-title">Find your study.</h2><button aria-label="Close search">×</button></div><label for="study-search">Search the collection</label><input type="search" id="study-search" placeholder="Try vinyl, motion or audio…" autocomplete="off"><div class="search-results" aria-live="polite"></div>`;
document.body.append(search);
const trigger = document.querySelector('#open-search');
const input = search.querySelector('input');
let studies=[];
function render(){
 const query=input.value.toLowerCase().trim();
 const matches=studies.filter(item=>`${item.slug} ${item.title} ${item.description} ${item.category}`.toLowerCase().includes(query));
 const results=search.querySelector('.search-results');results.replaceChildren();
 if(!matches.length){const empty=document.createElement('p');empty.textContent='No studies found. Try another word.';results.append(empty);return;}
 for(const item of matches){const link=document.createElement('a');link.href=`/experiments/${item.slug}/`;const title=document.createElement('strong');title.textContent=item.title;const category=document.createElement('span');category.textContent=item.category+' ↗';link.append(title,category);results.append(link);}
}
trigger.onclick=async()=>{if(!studies.length){try{studies=await fetch('/data/experiments.json?v=20261223-two-column-look').then(r=>r.json());}catch{studies=[];}}input.value='';render();search.showModal();input.focus();};
input.oninput=render;
search.querySelector('button').onclick=()=>search.close();
search.addEventListener('close',()=>trigger.focus());
search.addEventListener('click',e=>{if(e.target===search){const r=search.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)search.close();}});

input.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();search.close();}});
const collectionLink=document.querySelector('.collection-link');
collectionLink.setAttribute('aria-expanded','false');
collectionLink.onclick=()=>{const shown=document.body.classList.toggle('filters-visible');collectionLink.setAttribute('aria-expanded',String(shown));};

const about = document.createElement('dialog');
about.className='search-dialog';
about.setAttribute('aria-labelledby','about-title');
about.innerHTML='<div class="search-top"><h2 id="about-title">Aap Idea Lab</h2><button aria-label="Close about">×</button></div><p>Twelve independent experiments in sound, motion and digital presence for Aap.</p><p>Choose a study to try its live controls. Audio begins when you press play. Use the Effects switch for a quieter experience.</p><a href="/SUGGESTIONS.md">Read the field notes ↗</a>';
document.body.append(about);
let aboutTrigger;
document.querySelectorAll('a[href="#about"]').forEach(link=>link.onclick=event=>{event.preventDefault();aboutTrigger=link;about.showModal();});
about.querySelector('button').onclick=()=>about.close();
about.addEventListener('close',()=>aboutTrigger?.focus());
