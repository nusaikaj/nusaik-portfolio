(() => {
'use strict';
const $ = (s,ctx=document)=>ctx.querySelector(s);
const $$ = (s,ctx=document)=>[...ctx.querySelectorAll(s)];
const projects = window.PORTFOLIO?.projects || {};
const motionOK = !matchMedia('(prefers-reduced-motion: reduce)').matches;
const showToast=(text)=>{const el=$('#toast'); if(!el) return; el.textContent=text; el.classList.add('visible');clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>el.classList.remove('visible'),3000)};
const header=$('#siteHeader'),progress=$('#pageProgress'),backTop=$('#backTop');
const updateScroll=()=>{const d=document.documentElement;const max=d.scrollHeight-innerHeight; if(progress) progress.style.width=(max>0?scrollY/max*100:0)+'%'; header?.classList.toggle('is-scrolled',scrollY>20);backTop?.classList.toggle('visible',scrollY>500)};
addEventListener('scroll',updateScroll,{passive:true});updateScroll();
backTop?.addEventListener('click',()=>scrollTo({top:0,behavior:motionOK?'smooth':'instant'}));
const nav=$('#navItems'),toggle=$('#menuToggle');toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))});$$('#navItems a').forEach(a=>a.addEventListener('click',()=>{nav?.classList.remove('open');toggle?.setAttribute('aria-expanded','false')}));
$$('#year').forEach(e=>e.textContent=new Date().getFullYear());
if('IntersectionObserver'in window && motionOK){const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}}),{rootMargin:'0px 0px -35px 0px',threshold:.08});$$('.fade-up').forEach(e=>obs.observe(e));}else $$('.fade-up').forEach(e=>e.classList.add('visible'));
$('#copyEmail')?.addEventListener('click', async e=>{const email=e.currentTarget.dataset.email;try{if(navigator.clipboard&&isSecureContext){await navigator.clipboard.writeText(email);showToast('Email copied to clipboard')}else{const ta=document.createElement('textarea');ta.value=email;ta.style.position='fixed';ta.style.opacity='0';document.body.append(ta);ta.select();document.execCommand('copy');ta.remove();showToast('Email copied to clipboard')}}catch(_){showToast('Email: '+email)}});
const portrait=$('#portraitTilt'); if(portrait && motionOK && matchMedia('(hover:hover)').matches){portrait.addEventListener('pointermove',e=>{const r=portrait.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;portrait.style.setProperty('--portraitY',(x*19).toFixed(1)+'deg');portrait.style.setProperty('--portraitX',(-y*13).toFixed(1)+'deg')});portrait.addEventListener('pointerleave',()=>{portrait.style.setProperty('--portraitY','0deg');portrait.style.setProperty('--portraitX','0deg')})}
// Interactive architecture preview
let miniId='apiwatch',miniIndex=0;
const miniTabs=$$('#miniProjectTabs button');
const renderMini=()=>{const p=projects[miniId];if(!p)return;const holder=$('#miniSteps');holder.replaceChildren();p.steps.forEach((step,i)=>{const b=document.createElement('button');b.className=i===miniIndex?'active':'';b.type='button';b.setAttribute('aria-pressed',String(i===miniIndex));b.innerHTML=`<span class="step-dot">0${i+1}</span><span></span>`;b.lastElementChild.textContent=step[1];b.addEventListener('click',()=>{miniIndex=i;renderMini()});holder.append(b)});$('#miniCounter').textContent=`0${miniIndex+1} / 04 — TRACE STEP`;$('#miniSymbol').textContent='0'+(miniIndex+1);$('#miniTitle').textContent=p.steps[miniIndex][1];$('#miniDesc').textContent=p.steps[miniIndex][2];miniTabs.forEach(b=>{const active=b.dataset.mini===miniId;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))})};
if($('#miniSteps')){miniTabs.forEach(b=>b.addEventListener('click',()=>{miniId=b.dataset.mini;miniIndex=0;renderMini()}));$('#miniPrev').addEventListener('click',()=>{miniIndex=(miniIndex+3)%4;renderMini()});$('#miniNext').addEventListener('click',()=>{miniIndex=(miniIndex+1)%4;renderMini()});renderMini()}
// Logo helper: use bundled brand symbols when available and the full-color Devicon SVG online.
const logoUrl=s=>s[5]?`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${s[5]}`:null;
function skillLogo(skill,size='regular'){
 const wrap=document.createElement('span');wrap.className='logo-slot';wrap.style.display='grid';wrap.style.placeItems='center';wrap.style.width='100%';wrap.style.height='100%';
 const fallback=document.createElement('span');fallback.className='fallback-logo';fallback.textContent=skill[7];fallback.style.color=skill[1]==='ml'?'#c4adff':skill[1]==='data'?'#9cbfff':skill[1]==='db'?'#ffce96':'#bdfa99';
 const url=logoUrl(skill),local=skill[6]?`assets/${skill[6]}`:null;
 if(!url && !local){fallback.classList.add('show');wrap.append(fallback);return wrap}
 const img=document.createElement('img');img.loading='lazy';img.alt=skill[0]+' logo';let triedLocal=false;
 img.addEventListener('error',()=>{if(!triedLocal&&local){triedLocal=true;img.src=local;img.style.filter='invert(88%) sepia(15%) saturate(870%) hue-rotate(35deg)'}else{img.remove();fallback.classList.add('show')}});
 img.src=url||local;wrap.append(img,fallback);return wrap;
}
// Rotating, pointer-draggable skill universe, category filters and inspector.
const orbit=$('#orbitSpace'),orbitNodes=$('#orbitNodes');
if(orbit && orbitNodes){
 const catalogue=window.PORTFOLIO.skills; const selectedSet=['Python','JavaScript','Pandas','NumPy','Power BI','Scikit-learn','NLP','MySQL','MongoDB','AWS','Plotly','Flutter'];
 let filtered=catalogue.filter(s=>selectedSet.includes(s[0])),nodes=[],angle=.22,pitch=.11,dragging=false,paused=!motionOK,hovered=false,visible=true,last=0,selected='Python';
 const disp=$('#inspectorIcon');
 const inspect=skill=>{selected=skill[0];disp.replaceChildren(skillLogo(skill,'large'));$('#inspectorName').textContent=skill[0];$('#inspectorGroup').textContent=skill[2];$('#inspectorDesc').textContent=skill[3];$('#inspectorUsed').textContent=skill[4];nodes.forEach(({skill:s,node})=>node.classList.toggle('selected',s[0]===selected))};
 const redraw=()=>{const w=orbit.clientWidth,h=orbit.clientHeight,n=nodes.length;if(!n||!w||!h)return;const radius=Math.min(w*.34,h*.34,224);nodes.forEach(({node},i)=>{const t=i/n*Math.PI*2+angle,lat=Math.sin(i*2.39996323)*.46;const x=Math.cos(t)*Math.cos(lat)*radius,y=Math.sin(lat)*radius*.9,z=Math.sin(t)*Math.cos(lat)*radius;const yy=y*Math.cos(pitch)-z*Math.sin(pitch),zz=y*Math.sin(pitch)+z*Math.cos(pitch),persp=600/(600-zz);const scale=Math.max(.68,Math.min(1.26,persp));node.style.transform=`translate(-50%,-50%) translate3d(${x*persp}px,${yy*persp}px,0) scale(${scale})`;node.style.zIndex=String(500+Math.round(zz));node.style.opacity=(.55+(zz/radius+1)*.215).toFixed(2)})};
 const drawNodes=()=>{orbitNodes.replaceChildren();nodes=[];const displayed=innerWidth<620&&filtered.length>9?filtered.slice(0,9):filtered;displayed.forEach(skill=>{const button=document.createElement('button');button.type='button';button.className='orbit-node';button.dataset.cat=skill[1];button.setAttribute('aria-label',`View ${skill[0]} skill details`);button.append(skillLogo(skill));const tag=document.createElement('span');tag.className='orbit-node-tag';tag.textContent=skill[0];button.append(tag);button.addEventListener('click',()=>inspect(skill));button.addEventListener('pointerenter',()=>hovered=true);button.addEventListener('pointerleave',()=>hovered=false);orbitNodes.append(button);nodes.push({skill,node:button})});inspect(displayed.find(s=>s[0]===selected)||displayed[0]);redraw()};
 $$('#skillFilters button').forEach(button=>button.addEventListener('click',()=>{const cat=button.dataset.category;filtered=cat==='all'?catalogue.filter(s=>selectedSet.includes(s[0])):catalogue.filter(s=>s[1]===cat);$$('#skillFilters button').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});drawNodes()}));
 let ox=0,oy=0,oa=0,op=0;
 orbit.addEventListener('pointerdown',e=>{if(e.button!==0||e.target.closest('.orbit-node'))return;dragging=true;ox=e.clientX;oy=e.clientY;oa=angle;op=pitch;orbit.classList.add('dragging');try{orbit.setPointerCapture(e.pointerId)}catch(_){}});
 orbit.addEventListener('pointermove',e=>{if(!dragging)return;angle=oa+(e.clientX-ox)*.008;pitch=Math.max(-.7,Math.min(.7,op+(e.clientY-oy)*.005));redraw()});const stop=()=>{dragging=false;orbit.classList.remove('dragging')};orbit.addEventListener('pointerup',stop);orbit.addEventListener('pointercancel',stop);orbit.addEventListener('lostpointercapture',stop);
 $('#orbitBack').addEventListener('click',()=>{angle-=.48;redraw()});$('#orbitForward').addEventListener('click',()=>{angle+=.48;redraw()});const pauseBtn=$('#orbitPause');const setPause=()=>{pauseBtn.textContent=paused?'Play':'Pause';pauseBtn.setAttribute('aria-label',paused?'Resume orbit animation':'Pause orbit animation')};pauseBtn.addEventListener('click',()=>{paused=!paused;setPause()});setPause();
 if('IntersectionObserver' in window)new IntersectionObserver(es=>visible=es[0].isIntersecting,{rootMargin:'200px'}).observe(orbit);
 const tick=t=>{const dt=Math.min(35,t-(last||t));last=t;if(visible){if(!paused&&!dragging&&!hovered){angle+=dt*.00021;}redraw()}requestAnimationFrame(tick)};
 drawNodes();if(motionOK)requestAnimationFrame(tick);addEventListener('resize',drawNodes,{passive:true});
}
})();
