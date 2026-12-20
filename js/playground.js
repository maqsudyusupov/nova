/* ============ playground ============ */
const pcv=$('#pcv'),px=pcv.getContext('2d'),stage=$('#stage');let W=0,H=0,cur2='particles',state={};
const pm={x:-999,y:-999,down:false};
function rs(){const r=stage.getBoundingClientRect(),d=Math.min(devicePixelRatio,2);W=pcv.width=r.width*d;H=pcv.height=r.height*d;px.setTransform(d,0,0,d,0,0);W=r.width;H=r.height;init(cur2)}
const pos2=e=>{const r=pcv.getBoundingClientRect();pm.x=e.clientX-r.left;pm.y=e.clientY-r.top};
pcv.addEventListener('pointermove',pos2);pcv.addEventListener('pointerdown',e=>{pos2(e);pm.down=true;if(cur2==='gravity')addBody(pm.x,pm.y)});pcv.addEventListener('pointerleave',()=>{pm.x=pm.y=-999;pm.down=false});addEventListener('pointerup',()=>pm.down=false);
const EX={
 particles:{n:'Particle Universe',hint:'MOVE / TOUCH TO DISTURB — HOLD TO ATTRACT',ui:`<label>Force <input type="range" id="p-f" min="1" max="20" value="8"></label>`,
  init(){const n=MOB?1500:4000;state.p=[...Array(n)].map(()=>{const x=Math.random()*W,y=Math.random()*H;return{x,y,hx:x,hy:y,vx:0,vy:0,c:Math.random()}})},
  draw(){const F=+$('#p-f').value;px.fillStyle='rgba(2,3,10,.25)';px.fillRect(0,0,W,H);state.p.forEach(p=>{const dx=p.x-pm.x,dy=p.y-pm.y,d=Math.hypot(dx,dy)+1;if(d<140){const f=(140-d)/140*F*(pm.down?-1:1)*.4;p.vx+=dx/d*f;p.vy+=dy/d*f}p.vx+=(p.hx-p.x)*.015;p.vy+=(p.hy-p.y)*.015;p.vx*=.93;p.vy*=.93;p.x+=p.vx;p.y+=p.vy;px.fillStyle=p.c>.66?'#00CFFF':p.c>.33?'#7545FF':'#E9E1FF';px.fillRect(p.x,p.y,1.6,1.6)})}},
 gravity:{n:'Gravity',hint:'CLICK / TAP TO LAUNCH ORBITING BODIES',ui:`<label>Gravity <input type="range" id="g-g" min="1" max="30" value="10"></label><button class="btn" id="g-c" data-h>Clear</button>`,
  init(){state.b=[];for(let i=0;i<8;i++){const a=i*.8,r=70+i*28;state.b.push({x:W/2+Math.cos(a)*r,y:H/2+Math.sin(a)*r,vx:-Math.sin(a)*Math.sqrt(1000/r)*3.1,vy:Math.cos(a)*Math.sqrt(1000/r)*3.1,h:200+i*20,t:[]})}},
  draw(){const G=+$('#g-g').value/10;px.fillStyle='rgba(2,3,10,.18)';px.fillRect(0,0,W,H);const cx=W/2,cy=H/2;
   const gr=px.createRadialGradient(cx,cy,0,cx,cy,36);gr.addColorStop(0,'#fff');gr.addColorStop(.4,'#7545FF');gr.addColorStop(1,'transparent');px.fillStyle=gr;px.fillRect(cx-40,cy-40,80,80);
   state.b=state.b.filter(b=>{for(let k=0;k<3;k++){const dx=cx-b.x,dy=cy-b.y,d=Math.max(Math.hypot(dx,dy),20),f=1000*G*.0105/(d*d);b.vx+=dx/d*f;b.vy+=dy/d*f;b.x+=b.vx*.33;b.y+=b.vy*.33}
    px.fillStyle=`hsl(${b.h},100%,65%)`;px.beginPath();px.arc(b.x,b.y,3,0,7);px.fill();return Math.hypot(b.x-cx,b.y-cy)>14&&Math.abs(b.x-cx)<W*2&&Math.abs(b.y-cy)<H*2})}},
 art:{n:'Generative Art',hint:'DRAG THE SLIDERS — EVERY SETTING IS A NEW CREATURE',ui:`<label>Petals <input type="range" id="a-n" min="2" max="14" value="5"></label><label>Layers <input type="range" id="a-l" min="10" max="120" value="60"></label><label>Twist <input type="range" id="a-t" min="0" max="100" value="30"></label><label>Hue <input type="range" id="a-h" min="150" max="330" value="230"></label>`,
  init(){state.t=0},
  draw(){const n=+$('#a-n').value,L=+$('#a-l').value,tw=+$('#a-t').value/100,h=+$('#a-h').value;state.t+=RM?0:.006;px.fillStyle='#02030a';px.fillRect(0,0,W,H);px.save();px.translate(W/2,H/2);px.globalCompositeOperation='lighter';
   for(let i=0;i<L;i++){const k=i/L,R=Math.min(W,H)*.45*k;px.strokeStyle=`hsla(${h+k*80},100%,${50+k*20}%,.35)`;px.lineWidth=1;px.beginPath();for(let a=0;a<=6.284;a+=.03){const r=R*(.6+.4*Math.cos(n*a+state.t*3+k*tw*10));const x=Math.cos(a+k*tw*3)*r,y=Math.sin(a+k*tw*3)*r;a?px.lineTo(x,y):px.moveTo(x,y)}px.closePath();px.stroke()}px.restore()}},
 glitch:{n:'Glitch Lab',hint:'TYPE ANYTHING — MOVE POINTER TO SPLIT THE SIGNAL',ui:`<label>Text <input type="text" id="x-t" value="NØVA" maxlength="14"></label><label>Chaos <input type="range" id="x-c" min="0" max="100" value="40"></label>`,
  init(){},draw(){}},
 audio:{n:'Audio Visualizer',hint:'MICROPHONE ONLY AFTER YOU CLICK — OR UPLOAD A TRACK',ui:`<button class="btn" id="m-b" data-h>Enable microphone</button><label class="btn" data-h for="m-f" style="padding:8px 16px">Upload audio</label><input type="file" id="m-f" accept="audio/*" hidden><span class="meta" id="m-s">IDLE</span>`,
  init(){state.t=0},
  draw(){px.fillStyle='rgba(2,3,10,.3)';px.fillRect(0,0,W,H);const an=state.an;state.t+=.01;const N=96,d=an?new Uint8Array(an.frequencyBinCount):null;if(an)an.getByteFrequencyData(d);
   let e=0;px.save();px.translate(W/2,H/2);const R=Math.min(W,H)*.2;for(let i=0;i<N;i++){const v=d?d[i*2]/255:(.1+.05*Math.sin(i*.4+state.t*3));e+=v;const a=i/N*6.283-1.57,l=R*(.1+v*1.6);px.strokeStyle=`hsl(${190+v*110},100%,${50+v*25}%)`;px.lineWidth=3;px.beginPath();px.moveTo(Math.cos(a)*R,Math.sin(a)*R);px.lineTo(Math.cos(a)*(R+l),Math.sin(a)*(R+l));px.stroke()}
   px.fillStyle=`rgba(117,69,255,${.2+e/N})`;px.beginPath();px.arc(0,0,R*(.9+e/N*.5),0,7);px.fill();px.restore()}}
};
function addBody(x,y){const cx=W/2,cy=H/2,dx=x-cx,dy=y-cy,d=Math.hypot(dx,dy)||1,v=Math.sqrt(1000/d)*3.1*Math.sqrt(+$('#g-g').value)/3.16;state.b.push({x,y,vx:-dy/d*v,vy:dx/d*v,h:Math.random()*160+180})}
function init(k){state={};$('#ui').innerHTML=EX[k].ui;$('#hint').textContent=EX[k].hint;$('#gt').hidden=k!=='glitch';pcv.style.visibility=k==='glitch'?'hidden':'visible';EX[k].init();
 if(k==='gravity')$('#g-c').onclick=()=>state.b=[];
 if(k==='audio'){const setup=(src,lbl)=>{if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)();state.an=ac.createAnalyser();state.an.fftSize=512;src.connect(state.an);$('#m-s').textContent=lbl};
  $('#m-b').onclick=async()=>{if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)();try{const s=await navigator.mediaDevices.getUserMedia({audio:true});await ac.resume();setup(ac.createMediaStreamSource(s),'LISTENING (MIC)')}catch(e){$('#m-s').textContent='MIC DENIED / UNAVAILABLE'}};
  $('#m-f').onchange=e=>{const f=e.target.files[0];if(!f)return;const a=new Audio(URL.createObjectURL(f));a.loop=true;if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)();ac.resume();setup(ac.createMediaElementSource(a),'PLAYING '+f.name.slice(0,22).toUpperCase());a.connect?.(ac.destination);state.an.connect(ac.destination);a.play()}}}
$('#tabs').innerHTML=Object.entries(EX).map(([k,v],i)=>`<button class="tab ${i?'':'on'}" data-k="${k}" data-h>0${i+1} ${v.n}</button>`).join('');
$('#tabs').onclick=e=>{const b=e.target.closest('.tab');if(!b)return;$$('.tab').forEach(t=>t.classList.toggle('on',t==b));cur2=b.dataset.k;init(cur2)};
// glitch (DOM) loop
function glitchTick(){const t=$('#x-t')?.value||'',c=+($('#x-c')?.value||0)/100;const sp=(pm.x>0?(pm.x/W-.5):0);
 const g0=$('#g0'),g1=$('#g1'),g2=$('#g2');[g0,g1,g2].forEach(g=>g.textContent=t);
 const j=()=>Math.random()<c*.3?(Math.random()-.5)*c*60:0;
 g0.style.cssText=`color:#00CFFF;mix-blend-mode:screen;transform:translate(${-sp*50-c*8+j()}px,${j()/3}px);clip-path:inset(${Math.random()*c*60}% 0 ${Math.random()*c*60}% 0)`;
 g1.style.cssText=`color:#ff3b8d;mix-blend-mode:screen;transform:translate(${sp*50+c*8+j()}px,${-j()/3}px);clip-path:inset(${Math.random()*c*60}% 0 ${Math.random()*c*60}% 0)`;
 g2.style.cssText=`color:#F5F3FF;position:relative;transform:skewX(${j()/6}deg);letter-spacing:${(Math.sin(performance.now()/700)*c*.1).toFixed(3)}em`}
let pv=false;new IntersectionObserver(e=>pv=e[0].isIntersecting).observe(stage);
(function loop(){requestAnimationFrame(loop);if(!pv||document.hidden)return;if(cur2==='glitch')glitchTick();else EX[cur2].draw()})();
addEventListener('resize',rs);rs();
