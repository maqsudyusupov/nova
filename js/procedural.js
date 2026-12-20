/* ============ portrait + dithered orb (original procedural) ============ */
(function(){const c=$('#pc'),g=c.getContext('2d');c.width=300;c.height=400;let t=0;
 (function f(){t+=.01;const im=g.createImageData(300,400);for(let y=0;y<400;y+=2)for(let x=0;x<300;x+=2){const v=Math.sin(x*.03+t)+Math.sin(y*.04-t*1.3)+Math.sin((x+y)*.02+t*.7);const k=(v+3)/6;const on=k>((x/2+y/2)%4)/4*.8+.1;if(on){for(let dy=0;dy<2;dy++)for(let dx=0;dx<2;dx++){const i=((y+dy)*300+x+dx)*4;im.data[i]=233;im.data[i+1]=225;im.data[i+2]=255;im.data[i+3]=255}}}g.putImageData(im,0,0);if(!RM)setTimeout(()=>requestAnimationFrame(f),60)})()})();
(function(){const c=$('#dith'),g=c.getContext('2d');let t=0,run=true;new IntersectionObserver(e=>run=e[0].isIntersecting).observe(c);
 const P=[...Array(1400)].map(()=>({a:Math.random()*6.28,r:Math.pow(Math.random(),.6),s:Math.random()*.6+.2,z:Math.random()}));
 (function f(){requestAnimationFrame(f);if(!run)return;t+=RM?0:.008;g.fillStyle='#050609';g.fillRect(0,0,420,420);
 P.forEach(p=>{const a=p.a+t*p.s*2,R=40+p.r*160,x=210+Math.cos(a)*R*(1+.1*Math.sin(t+p.z*6)),y=210+Math.sin(a)*R*.55*(1+p.z*.3)+Math.sin(a*2+t)*10;const d=Math.hypot(x-210,y-210);
 g.fillStyle=d<70?'#F5F3FF':p.z>.7?'#00CFFF':p.z>.4?'#7545FF':'#315BFF';g.fillRect(Math.round(x/3)*3,Math.round(y/3)*3,3,3)});
 const gr=g.createRadialGradient(210,210,0,210,210,80);gr.addColorStop(0,'#fff');gr.addColorStop(.4,'#E9E1FF');gr.addColorStop(1,'transparent');g.globalAlpha=.9;g.fillStyle=gr;g.beginPath();g.arc(210,210,80,0,7);g.fill();g.globalAlpha=1})()})();
