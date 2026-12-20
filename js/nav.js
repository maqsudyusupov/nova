/* ============ nav ============ */
let menuOpen=false;const ov=$('#ov');
function toggleMenu(){menuOpen=!menuOpen;lock(menuOpen);$('#mb').textContent=menuOpen?'Close ✕':'Menu';
 if(menuOpen){gsap.set(ov,{visibility:'visible'});gsap.to(ov,{clipPath:'circle(150% at 95% 5%)',duration:1,ease:'power3.inOut'});gsap.fromTo('#ov a',{y:60,opacity:0},{y:0,opacity:1,stagger:.07,delay:.35,duration:.7,ease:'expo.out'})}
 else gsap.to(ov,{clipPath:'circle(0% at 95% 5%)',duration:.8,ease:'power3.inOut',onComplete:()=>ov.style.visibility='hidden'})}
$('#mb').textContent='Menu';$('#mb').onclick=toggleMenu;$('#menu2').onclick=toggleMenu;
$('#nav-m').onclick=()=>go('#play');$('#nav-m').textContent='Playground';
$('#logo').onclick=()=>go('#hero');
$$('#ov a').forEach(a=>a.onclick=e=>{e.preventDefault();toggleMenu();setTimeout(()=>go(a.getAttribute('href')),500)});
