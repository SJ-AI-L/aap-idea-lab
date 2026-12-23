import {referenceArtwork} from './reference-art.js?v=20261223-study-theme-4';

const hints = {
  presence:['Hold its gaze.','Move your pointer across the portrait, or use the gaze control below.'],
  vinyl:['The listening room.','Start the preview to spin the record. Choose 3D to explore another angle.'],
  spectrum:['Sound, made visible.','Press play and watch the frequencies respond to the actual track preview.'],
  depth:['A little perspective.','Move across the artwork or tap Shift perspective to explore the layers.'],
  type:['Give the words weight.','Scroll the page, then replay the entrance to feel how the typography moves.'],
  magnetic:['Feel the pull.','Move towards the play control. Press it when you are ready to listen.'],
  player:['Stay in the moment.','Scroll through the chapters. The player stays with you throughout the panel.'],
  release:['One source. A new chapter.','A catalogue discovery with a direct route to the music.'],
  previews:['Find your frequency.','Audition either track. Only one preview plays at a time.'],
  captions:['Read the rhythm.','Start the preview to follow the timed listening prompts.'],
  poster:['Make it your own.','Write your line, choose an ink, and download your finished poster.'],
  'beat-pad':['Your rhythm starts here.','Tap a pad or use keys 1–4 to play the four original synthesised sounds.']
};
function node(tag,className,text){const n=document.createElement(tag);if(className)n.className=className;if(text)n.textContent=text;return n;}
export function applyStudyTheme(name){
  const stage=document.querySelector('#stage');
  const embedded=document.body.classList.contains('embed-view');
  document.body.classList.add('study-themed');
  stage.classList.add(`study-${name}`);
  const shell=node('section','study-panel');
  shell.setAttribute('aria-label','Interactive study');
  const top=node('div','study-panel-top');
  const label=node('span','study-panel-label','INTERACTIVE STUDY');
  const indicator=node('span','study-panel-indicator','READY TO EXPLORE');
  top.append(label,indicator);
  stage.before(shell);shell.append(top,stage);
  const status=document.querySelector('#status');
  shell.append(status);
  const bench=node('div','study-workbench');shell.before(bench);bench.append(shell);
  if(!embedded){
    const side=node('aside','study-companion');
    const art=node('div','study-companion-art');art.innerHTML=referenceArtwork(name);
    const copy=node('div','study-companion-copy');
    const pair=hints[name];
    copy.append(node('p','eyebrow','THE IDEA'),node('h2','',pair[0]),node('p','',pair[1]));
    const link=node('a','study-collection-link','Explore all studies ↗');link.href='/#experiments';copy.append(link);
    side.append(art,copy);bench.append(side);
  }
  if(name==='vinyl'){
    const disc=stage.querySelector('.disc');const scene=node('div','record-scene');
    disc.before(scene);scene.append(disc);scene.append(node('div','tonearm'));
  }
  if(name==='depth'){
    const portrait=stage.querySelector('.gorilla');const frame=node('div','depth-sleeve');
    portrait.before(frame);frame.append(portrait,node('span','','PRESENCE / IN LAYERS'));
  }
  if(name==='magnetic'){
    const control=stage.querySelector('button');control.style.cssText='';control.classList.add('magnetic-orb');
  }
  if(name==='player'){
    const cover=node('span','mini-cover','A');stage.querySelector('.mini').prepend(cover);
  }
  if(name==='release'){
    const sleeve=stage.querySelector('.release-art');sleeve.innerHTML=referenceArtwork('release');
  }
  if(name==='previews'){
    for(const [i,row] of [...stage.querySelectorAll('.track-row')].entries()){
      const cover=node('div','track-visual');cover.setAttribute('aria-hidden','true');
      cover.innerHTML='<svg viewBox="0 0 280 120"><circle cx="140" cy="60" r="52" fill="none" stroke="currentColor" opacity=".4"/>'+Array.from({length:29},(_,j)=>{const h=10+Math.abs(Math.sin(j*1.9+i))*52;return `<path d="M${42+j*7} ${60-h/2}v${h}" stroke="currentColor" stroke-width="2"/>`;}).join('')+'</svg>';
      row.prepend(cover);
      const link=row.nextElementSibling;if(link?.tagName==='A')row.append(link);
    }
  }
  if(name==='captions'){
    const caption=stage.querySelector('.caption'),stack=node('div','caption-stack');
    caption.before(stack);stack.append(node('span','caption-ghost','LISTEN CLOSE.'),caption,node('span','caption-ghost','LET IT MOVE.'));
  }
  stage.querySelectorAll('button').forEach((button,i)=>{if(i===0&&!button.classList.contains('magnetic-orb'))button.classList.add('study-primary');});
  if(embedded){
    let lastHeight=0;
    const reportHeight=()=>{
      const height=Math.ceil(document.body.getBoundingClientRect().height);
      if(height===lastHeight)return;
      lastHeight=height;
      parent.postMessage({type:'aap-study-height',height},location.origin);
    };
    new ResizeObserver(reportHeight).observe(document.body);
    document.fonts.ready.then(reportHeight);
    reportHeight();
  }

}
