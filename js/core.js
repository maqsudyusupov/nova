/* ============ core ============ */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,MOB=matchMedia('(max-width:800px)').matches||!matchMedia('(hover:hover)').matches;
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
document.title=CFG.name+' — an independent mind in a digital universe';
gsap.registerPlugin(ScrollTrigger);
const mouse={x:0,y:0,px:0,py:0};
addEventListener('pointermove',e=>{mouse.px=e.clientX;mouse.py=e.clientY;mouse.x=e.clientX/innerWidth*2-1;mouse.y=-(e.clientY/innerHeight*2-1);$('#cx').textContent='x:'+(e.clientX|0)+' y:'+(e.clientY|0)});
const cur=$('#cur');let cx=0,cy=0;
(function c(){cx+=(mouse.px-cx)*.2;cy+=(mouse.py-cy)*.2;cur.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(c)})();
document.addEventListener('pointerover',e=>{cur.classList.toggle('h',!!e.target.closest('a,button,.card,input,label,.ent h4'))});
// magnetic
$$('[data-h],.btn').forEach(b=>{});
document.addEventListener('pointermove',e=>{if(MOB)return;$$('.btn,#snd,#menu2,#nb button').forEach(b=>{const r=b.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);const d=Math.hypot(dx,dy);b.style.transform=d<80?`translate(${dx*.25}px,${dy*.25}px)`:''})});
// Lenis
let lenis=null;
if(!RM&&window.Lenis){lenis=new Lenis({lerp:.09});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
const lock=v=>{v?lenis&&lenis.stop():lenis&&lenis.start();document.body.style.overflow=v?'hidden':''};
const go=id=>{const el=$(id);lenis?lenis.scrollTo(el,{duration:1.6}):el.scrollIntoView({behavior:RM?'auto':'smooth'})};
