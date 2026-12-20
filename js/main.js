/* ============ intro + scroll anims ============ */
function intro(){
 const tl=gsap.timeline();
 tl.to('#load',{opacity:0,duration:.8,onComplete:()=>$('#load').remove()})
  .to('#h1 .rv>span',{y:0,duration:1.4,stagger:.18,ease:'expo.out'},'-=.3')
  .from('#nb,#snd,#menu2,.coord,.row,#hero .meta',{opacity:0,y:20,duration:1,stagger:.08},'-=.9');
 if(!RM){const rg=$('#h1');tl.to({},{duration:.5,onStart(){for(let i=0;i<8;i++)setTimeout(()=>{$$('#h1 em').forEach(e=>e.style.letterSpacing=(Math.random()*.15)+'em')},i*60);setTimeout(()=>$$('#h1 em').forEach(e=>e.style.letterSpacing=''),520)}},'<')}
 $$('section:not(#hero) .rv>span').forEach(s=>gsap.to(s,{y:0,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:s,start:'top 88%'}}));
 $$('.intro,.facts>div,.tl>div,.card,.ent').forEach(e=>gsap.from(e,{opacity:0,y:50,duration:1,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 90%'}}));
 if(!RM){gsap.to('#h1',{yPercent:-25,opacity:.2,scrollTrigger:{trigger:'#hero',scrub:true,start:'top top',end:'bottom top'}});
  if(!MOB)gsap.to('.portrait',{yPercent:-15,scrollTrigger:{trigger:'#about',scrub:true}});
  if(!MOB)gsap.to('.card:nth-child(2)',{yPercent:-12,scrollTrigger:{trigger:'#proj',scrub:true}});
  gsap.to('.card h3',{x:30,scrollTrigger:{trigger:'#proj',scrub:true}});}
 // glitch on scroll velocity
 const rgbs=$$('h2 .rv>span');ScrollTrigger.create({onUpdate:s=>{const v=Math.min(Math.abs(s.getVelocity())/4000,1);document.documentElement.style.setProperty('--x',v);$$('h2').forEach(h=>h.style.transform=`skewX(${v*s.direction*-6}deg)`)}});
 // RGB-split headline
 $$('h1 .rv>span,h2 .rv>span').forEach(s=>{});
}
let pct=0;const lt=$('#lt'),bar=$('#bar i');
const iv=setInterval(()=>{pct=Math.min(100,pct+Math.random()*14+4);bar.style.width=pct+'%';lt.textContent='CALIBRATING SIGNAL '+(pct|0)+'%';if(pct>=100){clearInterval(iv);setTimeout(intro,300)}},120);

/* failsafe: never leave the visitor stuck on the loader or with hidden headings */
setTimeout(()=>{const l=document.getElementById('load');if(l){l.remove();document.body.classList.add('no-js-fallback')}},9000);
addEventListener('error',()=>{const l=document.getElementById('load');if(l)l.style.display='none';document.body.classList.add('no-js-fallback')});
