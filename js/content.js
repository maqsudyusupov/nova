/* ============ render content ============ */
$('#intro').textContent=CFG.intro;
$('#facts').innerHTML=CFG.facts.map(f=>`<div><b>${f[0]}</b>${esc(f[1])}</div>`).join('');
$('#tl').innerHTML=CFG.timeline.map(f=>`<div><b>${f[0]}</b><br>${esc(f[1])}</div>`).join('');
$('#links').innerHTML=CFG.links.map(l=>`<a class="btn" href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a>`).join('');
const NAV=[['01','Identity','#about'],['02','Laboratory','#projects'],['03','Archive','#archive'],['04','Transmission','#thoughts'],['05','Playground','#play'],['06','Last Signal','#contact']];
$('#ov').innerHTML=NAV.map(n=>`<a href="${n[2]}"><small>${n[0]}</small>${n[1]}</a>`).join('');
// procedural covers
function cover(cv,hue,seed){const w=cv.width=640,h=cv.height=400,g=cv.getContext('2d');g.fillStyle='#050609';g.fillRect(0,0,w,h);
 let s=seed*9301+49297;const r=()=>(s=(s*9301+49297)%233280)/233280;
 for(let i=0;i<14;i++){const x=r()*w,y=r()*h,R=40+r()*140,gr=g.createRadialGradient(x,y,0,x,y,R);gr.addColorStop(0,`hsla(${hue+r()*60-20},100%,60%,.8)`);gr.addColorStop(1,'transparent');g.fillStyle=gr;g.fillRect(0,0,w,h)}
 g.globalCompositeOperation='lighter';g.lineWidth=1;for(let i=0;i<90;i++){g.strokeStyle=`hsla(${hue+i*1.5},100%,70%,.25)`;g.beginPath();g.moveTo(40,h*.1);g.lineTo(w*(.3+r()*.7),h*r());g.stroke()}
 g.globalCompositeOperation='source-over';g.fillStyle='#fff';for(let i=0;i<70;i++)g.fillRect(r()*w,r()*h,1,1)}
$('#proj').innerHTML=CFG.projects.map((p,i)=>`<button class="card" data-i="${i}" aria-label="Open ${esc(p.t)}"><div class="cov"><canvas></canvas></div><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p><div class="tech">${p.y} / ${p.tech.join(' · ')}</div></button>`).join('');
$$('.card canvas').forEach((c,i)=>cover(c,CFG.projects[i].hue,i+3));
$$('.card').forEach(c=>{if(MOB)return;c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`rotateY(${x*14}deg) rotateX(${-y*14}deg)`});c.addEventListener('pointerleave',()=>c.style.transform='')});
const pd=$('#pd');
function openP(i){const p=CFG.projects[i];pd.innerHTML=`<button class="x" id="px" data-h>Close ✕</button><div class="meta">PROJECT ${i+1} / ${p.y} <span class="ph">PLACEHOLDER</span></div><h2>${esc(p.t)}</h2><div class="cov"><canvas></canvas></div><p style="max-width:560px;margin-top:3vh;font:300 24px/1.3 var(--s);font-style:italic">${esc(p.d)}</p><div class="tech">${p.tech.join(' · ')}</div><div class="lk">${p.gh?`<a class="btn" target="_blank" rel="noopener" href="${p.gh}">GitHub</a>`:''}${p.live?`<a class="btn" target="_blank" rel="noopener" href="${p.live}">Live demo</a>`:'<span class="meta" style="align-self:center">NO LIVE DEMO YET — SET live URL</span>'}</div>`;
 cover(pd.querySelector('canvas'),p.hue,i+3);lock(1);gsap.set(pd,{visibility:'visible'});gsap.to(pd,{yPercent:-100,y:0,duration:.9,ease:'expo.out',startAt:{yPercent:100}});
 $('#px').onclick=()=>{gsap.to(pd,{yPercent:100,duration:.7,ease:'expo.in',onComplete:()=>{pd.style.visibility='hidden';lock(0)}})}}
$$('.card').forEach(c=>c.onclick=()=>openP(+c.dataset.i));
// archive
let cat='All';const cats=['All',...new Set(CFG.archive.map(a=>a.c))];
$('#cats').innerHTML=cats.map(c=>`<button data-c="${c}" data-h class="${c=='All'?'on':''}">${c}</button>`).join(' ');
function drawA(){const q=$('#q').value.toLowerCase();$('#ag').innerHTML=CFG.archive.map((a,i)=>({a,i})).filter(({a})=>(cat=='All'||a.c==cat)&&(a.t+a.b+a.c).toLowerCase().includes(q)).map(({a,i})=>`<div class="ent"><span class="meta">FIG.${String(i+1).padStart(2,'0')} — ${a.c}</span><h4>${esc(a.t)}</h4><small>click to expand ↓</small><div class="b">${esc(a.b)}</div></div>`).join('')||'<small>No signal found.</small>';
 $$('.ent h4').forEach(h=>h.onclick=()=>h.parentElement.classList.toggle('o'))}
$('#cats').onclick=e=>{const b=e.target.closest('button');if(!b)return;cat=b.dataset.c;$$('#cats button').forEach(x=>x.classList.toggle('on',x==b));drawA()};$('#q').oninput=drawA;drawA();
// journal + markdown
const md=s=>s.split(/\n\n+/).map(b=>{b=esc(b);if(b.startsWith('# '))return`<h3>${b.slice(2)}</h3>`;return'<p>'+b.replace(/\n# (.*)/g,'</p><h3>$1</h3><p>').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\*(.+?)\*/g,'<em>$1</em>')+'</p>'}).join('');
function drawJ(){const q=$('#aq').value.toLowerCase().replace('#','');$('#al').innerHTML=CFG.articles.map((a,i)=>({a,i})).filter(({a})=>(a.t+a.tags.join(' ')+a.md).toLowerCase().includes(q)).map(({a,i})=>`<button class="art" data-i="${i}"><span class="meta">${a.date}</span><h3>${esc(a.t)}</h3><span class="meta">${a.min} MIN · ${a.tags.map(t=>'#'+t).join(' ')}</span></button>`).join('')||'<small>Nothing transmitted yet.</small>';
 $$('.art').forEach(b=>b.onclick=()=>openA(+b.dataset.i))}
const ad=$('#ad');
function openA(i){const a=CFG.articles[i];ad.innerHTML=`<button class="x" id="ax" data-h>Close ✕</button><div class="meta">${a.date} / ${a.min} MIN READ / ${a.tags.map(t=>'#'+t).join(' ')} <span class="ph">PLACEHOLDER</span></div><h2>${esc(a.t)}</h2><div class="md">${md(a.md)}</div>`;lock(1);gsap.set(ad,{visibility:'visible'});gsap.fromTo(ad,{xPercent:100},{xPercent:0,duration:.9,ease:'expo.out'});
 $('#ax').onclick=()=>gsap.to(ad,{xPercent:100,duration:.7,ease:'expo.in',onComplete:()=>{ad.style.visibility='hidden';lock(0)}})}
$('#aq').oninput=drawJ;drawJ();
addEventListener('keydown',e=>{if(e.key==='Escape'){$('#px')?.click();$('#ax')?.click();if(menuOpen)toggleMenu()}});
