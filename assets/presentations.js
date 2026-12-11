(()=>{
  const grid=document.querySelector('#presentation-grid');
  const dialog=document.querySelector('#presentation-dialog');
  const viewer=dialog.querySelector('.presentation-viewer');
  const title=dialog.querySelector('#presentation-title');
  const description=dialog.querySelector('#presentation-description');
  const links=dialog.querySelector('.expanded-links');
  const note=dialog.querySelector('.presentation-note');
  const closeButton=dialog.querySelector('.expanded-close');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let origin=null,motion=null,closing=false;
  function element(tag,cls,value){const el=document.createElement(tag);if(cls)el.className=cls;if(value!==undefined)el.textContent=value;return el;}
  function safeUrl(value){if(!value)return null;try{const u=new URL(value,document.baseURI);return ['https:','http:','file:'].includes(u.protocol)?u.href:null}catch{return null}}
  function fromTile(tile){const a=tile.getBoundingClientRect(),b=dialog.getBoundingClientRect();return `translate(${a.left+a.width/2-b.left-b.width/2}px,${a.top+a.height/2-b.top-b.height/2}px) scale(${a.width/b.width},${a.height/b.height})`;}
  function open(tile,entry){
    if(dialog.open)return;
    origin=tile;closing=false;title.textContent=entry.title;description.textContent=entry.description||'';
    dialog.querySelector('.expanded-category').textContent=entry.sample?'Sample presentation':'Presentation';
    viewer.replaceChildren();links.replaceChildren();
    const url=safeUrl(entry.embedUrl);
    // The iframe does not exist at all until the user activates this tile.
    if(url){const frame=document.createElement('iframe');frame.title=entry.title+' — presentation viewer';frame.allowFullscreen=true;frame.src=url;viewer.append(frame);}
    else viewer.append(element('p','','No presentation embed has been configured yet.'));
    for(const item of entry.links||[]){const href=safeUrl(item.url);if(!href)continue;const a=element('a','expanded-link');a.href=href;a.target='_blank';a.rel='noopener noreferrer';a.append(element('span','',item.label),element('span','expanded-link-arrow','↗'));links.append(a);}
    if(url&&!entry.sample){const a=element('a','expanded-link');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.append(element('span','','Open presentation separately'),element('span','expanded-link-arrow','↗'));links.append(a);}
    note.textContent=entry.sample?'Local sample viewer — not an actual PowerPoint deck.':'If the embedded viewer is blocked, try opening the presentation separately.';note.hidden=!url;
    document.documentElement.classList.add('tile-open');tile.setAttribute('aria-expanded','true');dialog.showModal();dialog.scrollTop=0;closeButton.focus({preventScroll:true});
    if(!reduced.matches&&dialog.animate)motion=dialog.animate([{transform:fromTile(tile),opacity:.55},{transform:'none',opacity:1}],{duration:300,easing:'cubic-bezier(.2,.75,.2,1)'});
  }
  function close(){if(!dialog.open||closing)return;closing=true;if(motion)motion.cancel();
    // Remove the browsing context immediately, even if the close animation is running.
    viewer.replaceChildren();
    if(!origin||reduced.matches||!dialog.animate){dialog.close();return;}
    motion=dialog.animate([{transform:'none',opacity:1},{transform:fromTile(origin),opacity:.1}],{duration:200,easing:'cubic-bezier(.4,0,.6,1)',fill:'forwards'});motion.onfinish=()=>dialog.close();
  }
  dialog.addEventListener('close',()=>{viewer.replaceChildren();if(motion)motion.cancel();document.documentElement.classList.remove('tile-open');if(origin){origin.setAttribute('aria-expanded','false');origin.focus({preventScroll:true})}origin=null;closing=false;});
  dialog.addEventListener('cancel',e=>{e.preventDefault();close()});closeButton.addEventListener('click',close);
  dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()});
  for(const entry of window.portfolioPresentations||[]){
    const tile=element('button','project-tile presentation-tile');tile.type='button';tile.setAttribute('aria-haspopup','dialog');tile.setAttribute('aria-controls','presentation-dialog');tile.setAttribute('aria-expanded','false');
    const image=element('img','tile-art');image.src=safeUrl(entry.image)||'../assets/presentations.svg';image.alt='';image.width=360;image.height=203;image.loading='lazy';
    const arrow=element('span','tile-arrow','+');arrow.setAttribute('aria-hidden','true');
    tile.append(element('span','tile-title',entry.title),image,element('span','presentation-summary',entry.summary||''),arrow);tile.addEventListener('click',()=>open(tile,entry));grid.append(tile);
  }
})();
