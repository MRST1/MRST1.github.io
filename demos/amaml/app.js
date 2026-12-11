(() => {
'use strict';
const COLORS = document.documentElement.dataset.theme === 'light'
  ? ['#bd4249','#217db4','#948000','#8246b4','#18836a','#a85e16','#6d8630','#ac5684']
  : ['#f36f72','#58b3ff','#ead447','#c27bf5','#4bdcb4','#ffa657','#aecc78','#e49ed8'];
const $ = x => document.getElementById(x);
const canvas=$('arena'), ctx=canvas.getContext('2d');
let data=null,playing=false,playhead=0,lastTS=0,currentIndex=0,hovered=-1,shownGen=-1;
const burstSprite=new Image();burstSprite.src='collision-burst.svg';
const STYLES = getComputedStyle(document.documentElement);
const canvasColor = (name, fallback) => STYLES.getPropertyValue(name).trim() || fallback;
const ARENA_PALETTE = {
  bg: canvasColor('--arena-bg', '#232323'),
  outline: canvasColor('--arena-outline', '#78746c'),
  grid: canvasColor('--arena-grid', 'rgba(245,245,244,.09)'),
  highlight: canvasColor('--arena-highlight', '#f5f5f4')
};
const maxReplay=()=>Math.min(90, data?.frames?.at(-1)?.[0]||0);
function assignment(gen,host){const maxGen=Math.max(0,Math.ceil(maxReplay()/(data?.generation_time||1))-1);const row=(data?.traveler_assignments||[]).find(x=>x.generation===Math.min(gen,maxGen));return row?.hosts?.[host]??host}
function travelerRows(gen,origin){return (data?.traveler_probes||[]).filter(p=>p.generation===gen&&p.traveler_origin===origin)}
let w=600,h=600,drawScale=1,margin=26;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
function fmt(x){return Number(x).toFixed(1)}
function colorFor(i){return COLORS[i%COLORS.length]}
function scenarioMap(gen,fam){let rows=(data.probes||[]).filter(p=>p.generation===gen && p.family===fam);if(!rows.length){rows=(data.probes||[]).filter(p=>p.generation===0&&p.family===fam)}return rows}
function wedge(val,max,label){const ang=Math.min(359.99,Math.max(.01,val));const start=-90-ang/2,end=-90+ang/2;const x=a=>24+21*Math.cos(a*Math.PI/180), y=a=>24+21*Math.sin(a*Math.PI/180);const large=ang>180?1:0;
return `<div class="angle-icon"><svg viewBox="0 0 48 48" aria-label="${label} ${Math.round(val)} degrees"><circle cx="24" cy="24" r="22" class="angle-ring"/><path d="M24,24 L${x(start)},${y(start)} A21,21 0 ${large},1 ${x(end)},${y(end)} Z" class="angle-wedge"/><path d="M14,24 L33,24 M24,14 L24,34" class="angle-cross" stroke-width="2" stroke-linecap="round"/><circle cx="24" cy="24" r="3" class="angle-dot"/></svg><span>${label} <strong>${Number(val).toFixed(1)}°</strong></span></div>`}
// One plane represents each 5-drone squad: four local squads + one visiting
// cross-pollinator squad. Fill color shows the policy's family of origin.
const littlePlane='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 1.2 C12.8 1.2 13.3 2.4 13.3 3.4 L13.6 9.2 L21 14.8 L21 17.3 L13.7 14.9 L13.7 19.6 L16.2 21.8 L16.2 23 L12 21.6 L7.8 23 L7.8 21.8 L10.3 19.6 L10.3 14.9 L3 17.3 L3 14.8 L10.4 9.2 L10.7 3.4 C10.7 2.4 11.2 1.2 12 1.2Z"/></svg>';
function squadDiagram(host,origin){
  const residents=Array(4).fill(`<span class="squad-plane resident-plane" style="--plane-color:${colorFor(host)}">${littlePlane}</span>`).join('');
  return `<div class="squad-diagram" role="img" aria-label="Four resident squads from Family ${host+1} and one visiting squad from Family ${origin+1}"><span class="squad-prefix">SQUADS</span>${residents}<span class="squad-plus">+</span><span class="squad-plane visiting-plane" style="--plane-color:${colorFor(origin)}">${littlePlane}</span><span class="squad-visitor-label">F${origin+1}</span></div>`;
}
function updateCards(gen){
  if(!data||shownGen===gen)return;
  shownGen=gen;
  const container=$('familyCards');
  const open=Array.from(container.children).map((el,i)=>el.classList.contains('expanded')?i:-1).filter(i=>i>=0);
  container.innerHTML='';
  for(let f=0;f<data.family_count;f++){
    const rows=scenarioMap(gen,f), selected=rows.find(r=>r.scenario==='Busy corridor')||rows[0]||{angle_a:45,angle_b:120,angle_c:90};
    const origin=assignment(gen,f), visitor=travelerRows(gen,origin);
    const card=document.createElement('div');card.className='family-card';
    if(open.includes(f))card.classList.add('expanded');
    card.style.setProperty('--family',colorFor(f));card.tabIndex=0;
    card.setAttribute('role','button');card.setAttribute('aria-label',`Expand family ${f+1} scenario angles`);
    const detail=rows.map(r=>{
      const v=visitor.find(a=>a.scenario===r.scenario);
      return `<div class="scenario"><span>${r.scenario}</span><span><b>${Number(r.angle_a).toFixed(1)}° / ${Number(r.angle_b).toFixed(1)}° / ${Number(r.angle_c).toFixed(1)}°</b>${v?`<small>Visitor: ${Number(v.angle_a).toFixed(1)}° / ${Number(v.angle_b).toFixed(1)}° / ${Number(v.angle_c).toFixed(1)}°</small>`:''}</span></div>`;
    }).join('');
    const previous=(data.exchanges||[]).find(x=>x.generation===gen&&x.host_family===f);
    const update=previous?`<span class="visitor-update">Last visit: ${previous.host_trial_decisions} host trials · ${previous.traveler_train_decisions} traveler decisions</span>`:'';
    card.innerHTML=`<div class="family-top"><div><div class="family-name">Family ${f+1}</div><div class="family-subtitle">Policy snapshot ${gen} · A/B/C</div>${squadDiagram(f,origin)}<div class="visitor-caption"><span class="visitor-dot" style="--origin:${colorFor(origin)}"></span> Visiting policy: F${origin+1}</div></div><div class="diagrams">${wedge(selected.angle_a,90,'A')}${wedge(selected.angle_b,180,'B')}${wedge(selected.angle_c,150,'C')}</div></div><div class="scenario-list"><div class="scenario-heading">Resident angles / visiting policy angles</div>${detail||'No probe data available'}${update}</div>`;
    card.addEventListener('click',()=>card.classList.toggle('expanded'));
    card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();card.classList.toggle('expanded')}});
    container.appendChild(card);
  }
}
function resize(){const rect=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);w=rect.width;h=rect.height;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);render()}
function world(pt){const arena=data.arena_size, s=Math.min(w,h);drawScale=(s-2*margin)/(arena*1.13);const startX=w/2-arena*drawScale/2,startY=h/2-arena*drawScale/2;return[startX+pt[0]*drawScale,startY+(arena-pt[1])*drawScale]}
function droneRole(i){const size=data.family_size||25, squadSize=data.squad_size||5;
  return Math.floor((i%size)/squadSize)}
function drawImpacts(){
  if(!$('bursts')?.checked)return;
  (data.collisions||[]).forEach(e=>{
    if(e.length<5)return;
    const age=playhead-e[0];if(age<0||age>1.2)return;
    const pt=world([e[3],e[4]]),alpha=Math.min(1,age/.15+.25)*Math.min(1,(1.2-age)/.35);
    const r=15+age*12;
    ctx.save();ctx.globalAlpha=Math.max(0,alpha);
    if(burstSprite.complete&&burstSprite.naturalWidth){ctx.drawImage(burstSprite,pt[0]-r,pt[1]-r,r*2,r*2)}
    else{ctx.fillStyle='#ff6d43';ctx.beginPath();ctx.arc(pt[0],pt[1],r*.5,0,2*Math.PI);ctx.fill()}
    ctx.restore();
  });
}
// v2 encodes a per-aircraft respawn serial. Legacy v1 files are guarded by
// a speed sanity check so older recordings cannot draw implausible jumps.
function isDiscontinuity(a,b,i){
  const p=a[1][i],q=b[1][i];
  if(p.length>=6&&q.length>=6&&p[5]!==q[5])return true;
  const elapsed=Math.max(0,b[0]-a[0]);
  const travel=Math.hypot(q[0]-p[0],q[1]-p[1]);
  return travel > 2+Math.max(0,data.max_speed||8)*elapsed*1.75;
}
function interpolate(frameA,frameB,u){
  const a=frameA[1],b=frameB[1];
  return a.map((p,i)=>{
    const q=b[i];
    if(isDiscontinuity(frameA,frameB,i))return (u>=1?q:p).slice();
    let angle=q[2]-p[2];
    angle=((angle+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;
    return [p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u,
      p[2]+angle*u,p[3]+(q[3]-p[3])*u,p[4]+(q[4]-p[4])*u,
      p[5]??0];
  });
}
function lookup(t){
  const frames=data.frames;
  while(currentIndex<frames.length-2&&frames[currentIndex+1][0]<t)currentIndex++;
  while(currentIndex>0&&frames[currentIndex][0]>t)currentIndex--;
  const a=frames[currentIndex],b=frames[Math.min(currentIndex+1,frames.length-1)];
  const u=clamp((t-a[0])/(b[0]-a[0]||1),0,1);
  return {states:interpolate(a,b,u),frame:u>=1?b:a};
}
function render(){if(!ctx)return;ctx.clearRect(0,0,w,h);ctx.fillStyle=ARENA_PALETTE.bg;ctx.fillRect(0,0,w,h);if(!data)return;const A=world([0,0]),B=world([data.arena_size,data.arena_size]);ctx.strokeStyle=ARENA_PALETTE.outline;ctx.lineWidth=1;ctx.setLineDash([5,5]);ctx.strokeRect(A[0],B[1],B[0]-A[0],A[1]-B[1]);ctx.setLineDash([]);
for(let i=0;i<=4;i++){let t=data.arena_size*i/4,p1=world([t,0]),p2=world([t,data.arena_size]);ctx.strokeStyle=ARENA_PALETTE.grid;ctx.beginPath();ctx.moveTo(p1[0],p1[1]);ctx.lineTo(p2[0],p2[1]);const p3=world([0,t]),p4=world([data.arena_size,t]);ctx.moveTo(p3[0],p3[1]);ctx.lineTo(p4[0],p4[1]);ctx.stroke()}
const {states,frame}=lookup(playhead);const n=states.length;
if($('trails').checked){
  for(let i=0;i<n;i++){
    ctx.beginPath();
    const first=Math.max(0,currentIndex-15);
    for(let k=first;k<=currentIndex;k++){
      const f=data.frames[k],p=world(f[1][i]);
      if(k===first||isDiscontinuity(data.frames[k-1],f,i))ctx.moveTo(p[0],p[1]);
      else ctx.lineTo(p[0],p[1]);
    }
    const a=data.frames[currentIndex],b=data.frames[Math.min(currentIndex+1,data.frames.length-1)];
    const p=world(states[i]);
    if(isDiscontinuity(a,b,i))ctx.moveTo(p[0],p[1]);
    else ctx.lineTo(p[0],p[1]);
    ctx.strokeStyle=colorFor(Math.floor(i/data.family_size))+'70';
    ctx.lineWidth=i===hovered?2.5:1.2;
    ctx.stroke();
  }
}
if($('destinations').checked){states.forEach((s,i)=>{const pt=world([s[3],s[4]]);ctx.strokeStyle=colorFor(Math.floor(i/data.family_size))+'66';ctx.beginPath();ctx.arc(...pt,2,0,2*Math.PI);ctx.stroke()})}
states.forEach((s,i)=>{
 const [x,y]=world(s),r=i===hovered?5.2:3.3,ang=-s[2];
 const host=Math.floor(i/data.family_size),role=droneRole(i);
 ctx.save();ctx.translate(x,y);ctx.rotate(ang);
 ctx.fillStyle=colorFor(host);ctx.beginPath();ctx.moveTo(r*1.45,0);ctx.lineTo(-r,.8*r);ctx.lineTo(-r,-.8*r);ctx.closePath();ctx.fill();ctx.restore();
 if(role===4){
   const origin=assignment(frame[2],host);
   ctx.strokeStyle=colorFor(origin);ctx.lineWidth=2.1;
   ctx.beginPath();ctx.arc(x,y,r+4,0,2*Math.PI);ctx.stroke();
   ctx.strokeStyle=ARENA_PALETTE.highlight;ctx.lineWidth=.75;
   ctx.beginPath();ctx.arc(x,y,r+6,0,2*Math.PI);ctx.stroke();
 }else if(role===1 && data.cross_pollination_enabled){
   ctx.strokeStyle=colorFor(assignment(frame[2],host));ctx.lineWidth=.85;
   ctx.strokeRect(x-r-2,y-r-2,2*(r+2),2*(r+2));
 }
 if(i===hovered){ctx.strokeStyle=ARENA_PALETTE.highlight;ctx.lineWidth=1.25;ctx.beginPath();ctx.arc(x,y,r+8,0,2*Math.PI);ctx.stroke()}
});
drawImpacts();
$('simTime').textContent=`t = ${fmt(playhead)} s`;$('generation').textContent='GEN '+Math.min(Math.ceil(maxReplay()/data.generation_time)||1,frame[2]+1)+' / '+(Math.ceil(maxReplay()/data.generation_time)||1);$('collisions').textContent=data.collisions.filter(x=>x[0]<=playhead).length;$('scrub').value=100*playhead/(maxReplay()||1);$('scrubLabel').textContent=`${Math.round(playhead)} / ${Math.round(maxReplay())} s`;updateCards(frame[2])}
function animate(ts){
  if(!lastTS)lastTS=ts;
  const dt=Math.min(.15,(ts-lastTS)/1000);lastTS=ts;
  if(playing&&data){
    const last=maxReplay();
    playhead+=dt*Number($('speed').value);
    if(playhead>=last){
      if($('loop').checked&&last>0){playhead=playhead%last;currentIndex=0}
      else{playhead=last;playing=false;$('play').textContent='▶ Play'}
    }
  }
  render();requestAnimationFrame(animate);
}
function setup(){const last=maxReplay();$('modeLabel').textContent=data.mode==='island'?'Adaptive family policies':'Fixed-angle traffic controller';$('methodNote').textContent=`Recorded Python simulation • ${data.summary.self_drive==='predictive'?'Predictive':'Direct'} self-drive • No online learning during playback • Balázs-inspired controller, approximate`;$('scenarioLabel').textContent=data.stress?'STRESS • '+data.max_speed+' m/s':'STANDARD • '+data.max_speed+' m/s';$('play').addEventListener('click',()=>{if(!playing&&playhead>=last){playhead=0;currentIndex=0}playing=!playing;$('play').textContent=playing?'Ⅱ Pause':'▶ Play'});$('restart').addEventListener('click',()=>{playhead=0;currentIndex=0;playing=false;$('play').textContent='▶ Play';render()});$('scrub').addEventListener('input',e=>{playhead=last*Number(e.target.value)/100;currentIndex=0;render()});canvas.addEventListener('mousemove',e=>{const r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,states=lookup(playhead).states;let best=18,bestId=-1;states.forEach((s,i)=>{const p=world(s);const d=Math.hypot(p[0]-x,p[1]-y);if(d<best){best=d;bestId=i}});hovered=bestId;$('hoverInfo').textContent=hovered<0?'Hover a drone to inspect its flight':`Drone ${hovered} · Family ${1+Math.floor(hovered/data.family_size)} · ${droneRole(hovered)===4?'Traveler policy from F'+(assignment(lookup(playhead).frame[2],Math.floor(hovered/data.family_size))+1):droneRole(hovered)===1?'Visitor-guided trial':'Resident squad'} · Goal ${states[hovered][3].toFixed(0)}, ${states[hovered][4].toFixed(0)}`});canvas.addEventListener('mouseleave',()=>{hovered=-1;$('hoverInfo').textContent='Hover a drone to inspect its flight'});window.addEventListener('resize',resize);resize();requestAnimationFrame(animate)}
Promise.resolve(window.AMAML_REPLAY_DATA ?? fetch('data/demo.json').then(r=>{if(!r.ok)throw Error(`HTTP ${r.status}`);return r.json()})).then(j=>{if(!j.frames?.length)throw Error('No replay frames');data=j;setup()}).catch(err=>{$('familyCards').innerHTML=`<div class="placeholder">Replay could not be loaded (${err.message}). Check <code>data/demo-data.js</code>; or serve this folder using <code>python3 -m http.server</code>.</div>`;console.error(err)});
})();
