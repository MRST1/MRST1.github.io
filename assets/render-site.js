/* Presentation and page renderer for assets/site-content.js.
   Never edit this file to change a title, picture, or link. */
(()=>{
  'use strict';
  // Local visual editor preview: never changes the published site files.
  // The editor writes a local preview draft to localStorage on the same origin.
  if(new URLSearchParams(location.search).get('editPreview')==='1'){
    try{
      const draft=localStorage.getItem('portfolio-v5-preview');
      if(draft)window.PORTFOLIO_CONTENT=JSON.parse(draft);
    }catch(error){console.warn('Preview draft could not be loaded',error);}
  }
  const all=window.PORTFOLIO_CONTENT;
  if(!all) {console.error('Missing assets/site-content.js');return;}
  const base=document.body.dataset.base || '';
  const isAbsolute = value => /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(value) || value.startsWith('/');
  const siteUrl = value => !value ? '' : isAbsolute(value) ? value : base + value.replace(/^\.\//,'');
  const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
  const setText=(selector,value)=>{const n=document.querySelector(selector);if(n&&value!==undefined)n.textContent=value;};
  const updateImage=(node,path,alt)=>{if(!node)return;node.src=siteUrl(path||'assets/burt.svg');node.alt=alt||'';};
  const setLink=(node,label,url)=>{if(!node)return;if(label!==undefined)node.textContent=label;if(url)node.href=siteUrl(url);};
  window.portfolioSiteUrl=siteUrl;
  // The modal script uses the same centralized dataset as the homepage.
  window.portfolioTiles={...all.projects,...all.resources};
  window.portfolioPresentations=all.presentations;

  function common(){
    const site=all.site;
    setText('.skip',site.skipLabel);
    const mark=document.querySelector('.brand-mark');if(mark)mark.textContent=site.initials;
    const brand=document.querySelector('.brand');if(brand){for(const node of [...brand.childNodes])if(node.nodeType===Node.TEXT_NODE)node.remove();brand.append(document.createTextNode(site.name));}
    const nav=document.querySelectorAll('.site-header .nav a');
    if(nav[0])setLink(nav[0],site.nav.projects, 'index.html#projects');
    if(nav[1])setLink(nav[1],site.nav.resources, 'index.html#resources');
    if(nav[2])setLink(nav[2],site.nav.github, site.githubUrl);
    setText('.site-footer span',site.footer);
    setLink(document.querySelector('.site-footer a'),site.nav.github,site.githubUrl);
    const back=document.querySelector('.back');if(back)back.textContent=site.backLabel;
    // Heading still useful when Javascript disabled, but JS is source of truth.
    const page=document.body.dataset.page || 'home';
    const name=page==='home'?site.browserTitle:page==='presentations'?site.presentationHeading:(all.projects[document.body.dataset.key]||all.resources[document.body.dataset.key]||{}).title;
    document.title=`${name||site.browserTitle} | ${site.name}`;
  }

  function home(){
    setText('#project-title',all.site.projectsHeading);
    setText('#projects-intro',all.site.projectsIntro);
    const grid=document.querySelector('#projects .tile-grid');
    if(grid){
      const cards=all.projectOrder.map(id=>{
        const item=all.projects[id];if(!item)return null;
        const card=el('a','project-tile');card.href=siteUrl('projects/'+id+'.html');card.dataset.tile=id;
        card.append(el('h2','tile-title',item.title));
        const img=el('img','tile-art');updateImage(img,item.image,item.imageAlt);img.width=360;img.height=220;img.loading='lazy';if(/\.(?:webp|jpe?g|png)(?:[?#]|$)/i.test(item.image||''))img.classList.add('tile-art--photo');card.append(img);
        const arrow=el('span','tile-arrow','+');arrow.setAttribute('aria-hidden','true');card.append(arrow);return card;
      }).filter(Boolean);
      grid.replaceChildren(...cards);
    }
    const resourceGrid=document.querySelector('#resources .resource-grid');
    if(resourceGrid){
      resourceGrid.replaceChildren(...all.resourceOrder.map(id=>{
        const item=all.resources[id];if(!item)return null;
        const group=el('div','resource-group');group.append(el('h2','',item.heading||item.title));
        const card=el('a','resource-tile');card.href=siteUrl(item.destination || item.fallbackDestination || `sections/${id}.html`);
        card.setAttribute('aria-label',`Browse ${item.title.toLowerCase()}`);
        if(!item.destination)card.dataset.tile=id;
        const img=el('img');updateImage(img,item.image,item.imageAlt);img.width=360;img.height=220;img.loading='lazy';card.append(img);
        card.append(el('span','resource-caption',item.caption));
        const arrow=el('span','tile-arrow',item.destination?'↗':'+');arrow.setAttribute('aria-hidden','true');card.append(arrow);
        group.append(card);return group;
      }).filter(Boolean));
    }
    setText('.expanded-note',all.site.labels.placeholderNote);
  }

  function detail(){
    const id=document.body.dataset.key;
    const entry=all.projects[id]||all.resources[id];if(!entry)return;
    setText('.detail .eyebrow',entry.category);
    setText('.detail h1',entry.title);
    setText('.detail-intro',entry.detail?.intro || entry.description);
    updateImage(document.querySelector('.detail-hero img'),entry.expandedImage || entry.image,entry.imageAlt||'');
    const hero=document.querySelector('.detail-hero');
    if(hero){
      const existing=hero.querySelector('.detail-image-credit');if(existing)existing.remove();
      if(entry.imageCredit){
        const caption=el('p','detail-image-credit');
        const credit=el(entry.imageCreditUrl?'a':'span','',entry.imageCredit);
        if(entry.imageCreditUrl){credit.href=entry.imageCreditUrl;credit.target='_blank';credit.rel='noopener noreferrer';}
        caption.append(credit);hero.append(caption);
      }
    }
    // Project videos live on their own pages, with delayed loading to keep the
    // homepage light and avoid requesting large assets until visitors interact.
    const existingDemo=document.querySelector('.project-demo-video');
    if(existingDemo)existingDemo.remove();
    if(entry.demoVideo?.src){
      const videoInfo=entry.demoVideo;
      const section=el('section','project-demo-video');section.id='demo';
      section.append(el('h2','project-demo-heading',videoInfo.title||'Demonstration'));
      if(videoInfo.description)section.append(el('p','project-demo-description',videoInfo.description));
      const player=el('video','project-demo-player');player.controls=true;
      player.preload='none';player.playsInline=true;
      player.setAttribute('aria-label',videoInfo.title||'Project demonstration video');
      if(videoInfo.poster)player.poster=siteUrl(videoInfo.poster);
      const source=el('source');source.src=siteUrl(videoInfo.src);source.type='video/mp4';
      player.append(source,document.createTextNode('Your browser does not support embedded MP4 video.'));
      section.append(player);
      const anchor=document.querySelector('.detail-content');
      if(anchor)anchor.before(section);
      // The section is inserted dynamically, so re-apply a Demo fragment link
      // after the element exists (also works for direct links from the homepage).
      if(location.hash==='#demo')requestAnimationFrame(()=>section.scrollIntoView({block:'start'}));
    }
    const content=document.querySelector('.detail-content');
    if(content){
      if(Array.isArray(entry.subprojects)&&entry.subprojects.length){
        content.replaceChildren(...entry.subprojects.map((project,i)=>{
          const card=el('section','detail-card');card.append(el('h2','',project.title),el('p','',project.description));
          const row=el('div','detail-project-links');
          for(const link of (project.links||[])){
            const query=`tile=${encodeURIComponent(id)}&subproject=${encodeURIComponent(project.id||String(i))}&link=${encodeURIComponent(link.label)}`;
            const a=el('a','detail-link'+(link.placeholder||!link.url?' is-placeholder':''),link.label+' ↗');
            a.href=siteUrl(link.placeholder||!link.url?`placeholder.html?${query}`:link.url);
            if(/^https?:/i.test(link.url||'')&&!link.placeholder){a.target='_blank';a.rel='noopener noreferrer';}
            row.append(a);
          }
          card.append(row);return card;
        }));
      } else {
        content.replaceChildren(...(entry.detail?.sections || []).map(section=>{
          const card=el('section','detail-card');card.append(el('h2','',section.heading),el('p','',section.body));
          if(section.link?.url){const a=el('a','detail-link',section.link.label);a.href=siteUrl(section.link.url);if(/^https?:/i.test(a.href)){a.target='_blank';a.rel='noopener noreferrer';}card.append(a);}
          return card;
        }));
      }
    }
    setText('.detail-note',entry.detail?.note||'');
  }

  // Video pages intentionally contain one panel only: title, description, video.
  function videoOnly(){
    const id=document.body.dataset.key;
    const videoData=all.projects[id]?.demoVideo;
    if(!videoData)return;
    setText('#video-title',videoData.title);
    setText('#video-description',videoData.description);
    const player=document.querySelector('#video-player');
    if(!player)return;
    player.setAttribute('aria-label',videoData.title||'Video demonstration');
    if(videoData.poster)player.poster=siteUrl(videoData.poster);
    const source=player.querySelector('source');
    if(source && videoData.src){
      source.src=siteUrl(videoData.src);
      source.type='video/mp4';
    }
  }

  function presentations(){
    setText('.presentation-main .section-title',all.site.presentationHeading);
    setText('.presentation-intro',all.site.presentationIntro);
  }

  function placeholder(){
    const labels=all.site.labels;
    setText('.detail .eyebrow',labels.linkPlaceholderCategory);
    setText('#placeholder-title',labels.linkPlaceholderTitle);
    setText('.detail-intro',labels.linkPlaceholderDescription);
    const p=new URLSearchParams(location.search);
    const item=window.portfolioTiles[p.get('tile')];const label=p.get('link');
    const child=item?.subprojects?.find(s=>s.id===p.get('subproject'));
    if(child?.links?.some(l=>l.label===label))setText('#placeholder-title',child.title+' — '+label);
    else if(item?.links?.some(l=>l.label===label))setText('#placeholder-title',item.title+' — '+label);
  }

  common();
  const page=document.body.dataset.page||'home';
  if(page==='home')home();
  if(page==='detail')detail();
  if(page==='video')videoOnly();
  if(page==='presentations')presentations();
  if(page==='placeholder')placeholder();
})();
