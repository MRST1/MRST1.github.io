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
  const media=dialog.querySelector('.expanded-media');
  const subprojectGrid=dialog.querySelector('.expanded-subprojects');
  const closeButton=dialog.querySelector('.expanded-close');
  let origin=null, motion=null, closing=false;
  function transformFrom(tile){
    const a=tile.getBoundingClientRect(),b=dialog.getBoundingClientRect();
    return `translate(${a.left+a.width/2-b.left-b.width/2}px,${a.top+a.height/2-b.top-b.height/2}px) scale(${a.width/b.width},${a.height/b.height})`;
  }
  // Return a working destination or the pre-existing, clearly marked placeholder page.
  function makeLink(item, tileId, subprojectId=null){
    const a=document.createElement('a');a.className='expanded-link';
    const query=`tile=${encodeURIComponent(tileId)}&link=${encodeURIComponent(item.label)}` +
      (subprojectId ? `&subproject=${encodeURIComponent(subprojectId)}` : '');
    a.href=item.placeholder||!item.url ? window.portfolioSiteUrl(`placeholder.html?${query}`) : window.portfolioSiteUrl(item.url);
    if((/^https?:\/\//i.test(item.url||'') || /\.pdf(?:[?#]|$)/i.test(item.url||''))&&!item.placeholder){a.target='_blank';a.rel='noopener noreferrer';}
    const label=document.createElement('span');label.textContent=item.label;a.append(label);
    const arrow=document.createElement('span');arrow.className='expanded-link-arrow';arrow.setAttribute('aria-hidden','true');arrow.textContent='↗';a.append(arrow);
    if(item.placeholder||!item.url){a.classList.add('is-placeholder');a.title='Destination not configured yet — edit it in Portfolio Studio';}
    return a;
  }
  function buildSubprojects(id,projects){
    subprojectGrid.replaceChildren(...projects.map((project,index)=>{
      const card=document.createElement('article');card.className='swarm-subtile';
      const eyebrow=document.createElement('p');eyebrow.className='swarm-subtile-category';eyebrow.textContent=project.category||'';
      const heading=document.createElement('h3');heading.className='swarm-subtile-heading';heading.textContent=project.title;
      const paragraph=document.createElement('p');paragraph.className='swarm-subtile-description';paragraph.textContent=project.description||'';
      const tags=document.createElement('div');tags.className='swarm-subtile-tags';
      tags.replaceChildren(...(project.tags||[]).map(value=>{const span=document.createElement('span');span.textContent=value;return span;}));
      const buttons=document.createElement('div');buttons.className='swarm-subtile-links';
      buttons.replaceChildren(...(project.links||[]).map(link=>makeLink(link,id,project.id||String(index))));
      card.append(eyebrow,heading,paragraph,tags,buttons);
      return card;
    }));
  }
  function open(tile,id){
    const entry=data[id];if(!entry||dialog.open)return;
    origin=tile;closing=false;
    const split=Array.isArray(entry.subprojects)&&entry.subprojects.length>0;
    dialog.classList.toggle('expanded-tile--split',split);
    dialog.classList.toggle('expanded-tile--guides',id==='guides');
    dialog.classList.toggle('expanded-tile--demos',id==='demos');
    title.textContent=entry.title;category.textContent=entry.category;
    const hasDescription=Boolean((entry.description||'').trim());
    description.textContent=entry.description||'';
    description.hidden=!hasDescription;
    if(hasDescription)dialog.setAttribute('aria-describedby','expanded-description');
    else dialog.removeAttribute('aria-describedby');
    media.hidden=split;
    tags.hidden=split;
    links.hidden=split;
    subprojectGrid.hidden=!split;
    if(split){
      buildSubprojects(id,entry.subprojects);
      note.hidden=!entry.subprojects.some(sub=>(sub.links||[]).some(link=>link.placeholder||!link.url));
    }else{
      subprojectGrid.replaceChildren();
      art.src=window.portfolioSiteUrl(entry.expandedImage||entry.image);art.alt=entry.imageAlt||'';
      let credit=media.querySelector('.expanded-image-credit');
      if(!credit){credit=document.createElement('p');credit.className='expanded-image-credit';media.append(credit);}
      credit.replaceChildren();credit.hidden=!entry.imageCredit;
      if(entry.imageCredit){
        const label=document.createElement(entry.imageCreditUrl?'a':'span');label.textContent=entry.imageCredit;
        if(entry.imageCreditUrl){label.href=entry.imageCreditUrl;label.target='_blank';label.rel='noopener noreferrer';}
        credit.append(label);
      }
      tags.replaceChildren(...(entry.tags||[]).map(t=>{const span=document.createElement('span');span.textContent=t;return span}));
      tags.hidden=!(entry.tags||[]).length;
      links.replaceChildren(...(entry.links||[]).map(item=>makeLink(item,id)));
      note.hidden=!(entry.links||[]).some(l=>l.placeholder||!l.url);
    }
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
