(()=>{
  const dialog=document.querySelector('#tile-dialog');
  if(!dialog || typeof dialog.showModal!=='function')return;
  const data=window.portfolioTiles;
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
  const title=dialog.querySelector('#expanded-title');
  const category=dialog.querySelector('.expanded-category');
  const art=dialog.querySelector('.expanded-art');
  const description=dialog.querySelector('.expanded-description');
  const tags=dialog.querySelector('.expanded-tags');
  const links=dialog.querySelector('.expanded-links');
  const note=dialog.querySelector('.expanded-note');
  const closeButton=dialog.querySelector('.expanded-close');
  let origin=null, motion=null, closing=false;
  function transformFrom(tile){
    const a=tile.getBoundingClientRect(),b=dialog.getBoundingClientRect();
    return `translate(${a.left+a.width/2-b.left-b.width/2}px,${a.top+a.height/2-b.top-b.height/2}px) scale(${a.width/b.width},${a.height/b.height})`;
  }
  function open(tile,id){
    const entry=data[id];if(!entry||dialog.open)return;
    origin=tile;closing=false;
    title.textContent=entry.title;category.textContent=entry.category;art.src=entry.image;art.alt='';description.textContent=entry.description;
    tags.replaceChildren(...entry.tags.map(t=>{const span=document.createElement('span');span.textContent=t;return span}));tags.hidden=!entry.tags.length;
    links.replaceChildren(...entry.links.map(item=>{
      const a=document.createElement('a');a.className='expanded-link';
      a.href=item.placeholder||!item.url?`placeholder.html?tile=${encodeURIComponent(id)}&link=${encodeURIComponent(item.label)}`:item.url;
      if(/^https?:\/\//i.test(a.href)&&!item.placeholder&&/^https?:\/\//i.test(item.url||'')){a.target='_blank';a.rel='noopener noreferrer'}
      const label=document.createElement('span');label.textContent=item.label;a.append(label);
      const arrow=document.createElement('span');arrow.className='expanded-link-arrow';arrow.setAttribute('aria-hidden','true');arrow.textContent='↗';a.append(arrow);
      if(item.placeholder||!item.url){a.classList.add('is-placeholder');a.title='Placeholder destination — add your real link in tile-content.js'}
      return a;
    }));
    note.hidden=!entry.links.some(l=>l.placeholder||!l.url);
    document.documentElement.classList.add('tile-open');tile.setAttribute('aria-expanded','true');dialog.showModal();dialog.scrollTop=0;closeButton.focus({preventScroll:true});
    if(!reduce.matches&&dialog.animate){motion=dialog.animate([{transform:transformFrom(tile),opacity:.55},{transform:'none',opacity:1}],{duration:300,easing:'cubic-bezier(.2,.75,.2,1)'});}
  }
  function finishClose(){if(dialog.open)dialog.close();}
  function close(){
    if(!dialog.open||closing)return;closing=true;
    if(motion)motion.cancel();
    if(!origin||reduce.matches||!dialog.animate){finishClose();return;}
    motion=dialog.animate([{transform:'none',opacity:1},{transform:transformFrom(origin),opacity:.1}],{duration:200,easing:'cubic-bezier(.4,0,.6,1)',fill:'forwards'});
    motion.onfinish=finishClose;
  }
  dialog.addEventListener('close',()=>{if(motion)motion.cancel();document.documentElement.classList.remove('tile-open');if(origin){origin.setAttribute('aria-expanded','false');origin.focus({preventScroll:true})}origin=null;closing=false});
  dialog.addEventListener('cancel',e=>{e.preventDefault();close()});
  closeButton.addEventListener('click',close);
  dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()});
  for(const tile of document.querySelectorAll('[data-tile]')){
    tile.setAttribute('aria-haspopup','dialog');tile.setAttribute('aria-controls','tile-dialog');tile.setAttribute('aria-expanded','false');
    tile.addEventListener('click',e=>{if(e.button!==0||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||!data[tile.dataset.tile])return;e.preventDefault();open(tile,tile.dataset.tile)});
    tile.addEventListener('keydown',e=>{if(e.key===' '){e.preventDefault();open(tile,tile.dataset.tile)}});
  }
})();
