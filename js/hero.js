/* ============ WebGL hero ============ */
let gl3=null;const cvs=$('#gl');
try{
 const rd=new THREE.WebGLRenderer({canvas:cvs,antialias:!MOB,alpha:true});rd.setPixelRatio(Math.min(devicePixelRatio,MOB?1.5:2));rd.setSize(innerWidth,innerHeight);
 const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(50,innerWidth/innerHeight,.1,100);cam.position.z=6;
 const U={t:{value:0},m:{value:new THREE.Vector2()}};
 const mat=new THREE.ShaderMaterial({uniforms:U,vertexShader:`uniform float t;uniform vec2 m;varying vec3 n;varying vec3 v;
 float h(vec3 p){return sin(p.x*2.1+t)*sin(p.y*2.3-t*.8)*sin(p.z*1.9+t*.6);}
 void main(){vec3 p=position;float d=h(p*1.4+vec3(m,0.))*.3+h(p*3.1)*.08;p+=normal*d;n=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(p,1.);v=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`,
 fragmentShader:`uniform float t;varying vec3 n;varying vec3 v;
 void main(){float f=1.-max(dot(normalize(n),normalize(v)),0.);float fr=pow(f,2.);
 vec3 irid=.5+.5*cos(6.2831*(f*1.4+vec3(0.,.33,.67)+t*.04));
 vec3 base=mix(vec3(.02,.03,.1),vec3(.19,.36,1.),smoothstep(.2,.9,f));
 vec3 c=base+irid*fr*1.1+vec3(.46,.27,1.)*pow(f,5.)*1.2;
 float spec=pow(max(dot(reflect(-normalize(v),normalize(n)),normalize(vec3(.5,.8,.6))),0.),24.);
 gl_FragColor=vec4(c+spec*.7,1.);}`});
 const blob=new THREE.Mesh(new THREE.IcosahedronGeometry(1.5,MOB?20:40),mat);sc.add(blob);
 const N=MOB?1800:6500,pos=new Float32Array(N*3),col=new Float32Array(N*3),pal=[[.19,.36,1],[0,.81,1],[.46,.27,1],[.91,.88,1]];
 for(let i=0;i<N;i++){const r=3+Math.random()*14,a=Math.random()*6.283,b=Math.acos(2*Math.random()-1);pos.set([r*Math.sin(b)*Math.cos(a),r*Math.sin(b)*Math.sin(a)*.7,r*Math.cos(b)-4],i*3);col.set(pal[i%4],i*3)}
 const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pos,3));pg.setAttribute('color',new THREE.BufferAttribute(col,3));
 const pts=new THREE.Points(pg,new THREE.PointsMaterial({size:.035,vertexColors:true,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false}));sc.add(pts);
 const light=document.createElement('div');
 let sy=0;addEventListener('scroll',()=>sy=scrollY/innerHeight,{passive:true});
 let time=0;
 gl3=()=>{time+=RM?.002:.012;U.t.value=time;U.m.value.set(mouse.x,mouse.y);
  blob.rotation.y+=(mouse.x*.6-blob.rotation.y+time*.2)*.03;blob.rotation.x+=(-mouse.y*.4-blob.rotation.x)*.04;
  blob.position.y=Math.sin(time)*.12+sy*2;blob.position.x=Math.max(0,1-sy*1.5)*(innerWidth>800?1.6:0);blob.scale.setScalar(Math.max(.2,1-sy*.45));
  pts.rotation.y=time*.03+mouse.x*.08;pts.rotation.x=mouse.y*.05;pts.position.z=sy*2;
  cvs.style.opacity=Math.max(0,1-Math.max(0,sy-.7)*1.4);rd.render(sc,cam)};
 addEventListener('resize',()=>{rd.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()});
}catch(e){cvs.style.display='none';$('#fb').style.display='block'}
let vis=true;document.addEventListener('visibilitychange',()=>vis=!document.hidden);
gsap.ticker.add(()=>{if(gl3&&vis)gl3()});
