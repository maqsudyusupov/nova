/* ============ sound (off by default): generative drone ============ */
let ac=null,sndOn=false,master;
$('#snd').onclick=()=>{sndOn=!sndOn;$('#snd').classList.toggle('on',sndOn);$('#snd span').textContent='SOUND '+(sndOn?'ON':'OFF');
 if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=0;master.connect(ac.destination);
  [55,82.4,110.2,164.8].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain();o.type=i%2?'sine':'triangle';o.frequency.value=f;g.gain.value=.08/(i+1);l.frequency.value=.05+i*.03;lg.gain.value=g.gain.value*.6;l.connect(lg);lg.connect(g.gain);o.connect(g);g.connect(master);o.start();l.start()})}
 ac.resume();master.gain.linearRampToValueAtTime(sndOn?.5:0,ac.currentTime+1.2)};
