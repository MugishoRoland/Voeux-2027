(() => {
  const canvas = document.getElementById('fireworks');
  const ctx = canvas.getContext('2d');
  let w, h, particles = [];
  function resize(){w=canvas.width=window.innerWidth*devicePixelRatio;h=canvas.height=window.innerHeight*devicePixelRatio;canvas.style.width=innerWidth+'px';canvas.style.height=innerHeight+'px';ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0)}
  window.addEventListener('resize',resize); resize();
  function burst(x=Math.random()*innerWidth,y=Math.random()*innerHeight*.65){
    const colors=['#f4d58d','#d8b56d','#fff0c5','#c58b42'];
    for(let i=0;i<65;i++){const a=Math.random()*Math.PI*2,s=1.2+Math.random()*4.2;particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:55+Math.random()*30,max:85,color:colors[Math.floor(Math.random()*colors.length)],r:1+Math.random()*1.5})}
  }
  let frame=0;
  function animate(){requestAnimationFrame(animate);ctx.clearRect(0,0,innerWidth,innerHeight);if(frame++%48===0)burst();particles=particles.filter(p=>p.life>0);for(const p of particles){p.x+=p.vx;p.y+=p.vy;p.vy+=.025;p.vx*=.99;p.life--;ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1}
  animate();
  window.addEventListener('pointerdown',e=>burst(e.clientX,e.clientY));
  // Mélodie traditionnelle « Auld Lang Syne » (domaine public), son de carillon
  const btn=document.getElementById('musicBtn');let audio=null,master=null,timer=null,playing=false;
  const BEAT=.56;
  const F={G3:196,A3:220,C4:261.63,D4:293.66,E4:329.63,G4:392,A4:440,C5:523.25};
  const melody=('G3:1 '+
    'C4:1.5 C4:.5 C4:1 E4:1 D4:1.5 C4:.5 D4:1 E4:1 C4:1.5 C4:.5 E4:1 G4:1 A4:3 A4:1 '+
    'G4:1.5 E4:.5 E4:1 C4:1 D4:1.5 C4:.5 D4:1 E4:1 C4:1.5 A3:.5 A3:1 G3:1 C4:3 A4:1 '+
    'G4:1.5 E4:.5 E4:1 C4:1 D4:1.5 C4:.5 D4:1 A4:1 G4:1.5 E4:.5 E4:1 G4:1 A4:3 C5:1 '+
    'G4:1.5 E4:.5 E4:1 C4:1 D4:1.5 C4:.5 D4:1 E4:1 C4:1.5 A3:.5 A3:1 G3:1 C4:4')
    .split(' ').map(n=>{const [k,d]=n.split(':');return[F[k],Number(d)]});
  const chords={C:[130.81,164.81,196],G:[98,123.47,146.83],F:[87.31,110,130.81]};
  const bars='C G C F C G F C C G C F C G F C'.split(' ');
  function tone(freq,start,length,volume,type){const osc=audio.createOscillator(),gain=audio.createGain();osc.type=type;osc.frequency.value=freq;gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(volume,start+.03);gain.gain.exponentialRampToValueAtTime(.0001,start+length);osc.connect(gain);gain.connect(master);osc.start(start);osc.stop(start+length+.05)}
  function playSong(){
    const begin=audio.currentTime+.1;let t=begin;
    for(const [freq,d] of melody){tone(freq*2,t,d*BEAT+.5,.11,'triangle');tone(freq*4,t,d*BEAT*.6,.018,'sine');t+=d*BEAT}
    bars.forEach((c,i)=>{const start=begin+(1+i*4)*BEAT;chords[c].forEach((f,j)=>tone(f*2,start+j*.07,4*BEAT+.3,.03,'sine'));tone(chords[c][0],start,4*BEAT,.06,'sine')});
    timer=setTimeout(playSong,(t-begin+1.2)*1000);
  }
  function stopSong(){clearTimeout(timer);if(master){master.disconnect();master=null}}
  btn.addEventListener('click',async()=>{if(!audio){audio=new(window.AudioContext||window.webkitAudioContext)()}if(audio.state==='suspended')await audio.resume();playing=!playing;if(playing){master=audio.createGain();master.connect(audio.destination);playSong();btn.textContent='Ⅱ Désactiver la musique'}else{stopSong();btn.textContent='♫ Activer la musique'}btn.setAttribute('aria-pressed',String(playing))});
})();
