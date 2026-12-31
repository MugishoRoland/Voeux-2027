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
  // Instrumental amapiano original, généré par le navigateur
  const btn=document.getElementById('musicBtn');let audio=null,master=null,noise=null,timer=null,playing=false,bar=0,next=0;
  const STEP=60/112/4;
  const hz=m=>440*Math.pow(2,(m-69)/12);
  const prog=[{root:45,chord:[60,64,67,71]},{root:38,chord:[60,64,65,69]},{root:41,chord:[57,60,64,67]},{root:40,chord:[56,59,62,66]}];
  function env(gain,t,peak,length,attack=.005){gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(peak,t+attack);gain.gain.exponentialRampToValueAtTime(.0001,t+length)}
  function tone(freq,t,length,peak,type,glide){const o=audio.createOscillator(),g=audio.createGain();o.type=type;o.frequency.setValueAtTime(glide?freq*glide:freq,t);if(glide)o.frequency.exponentialRampToValueAtTime(freq,t+.07);env(g,t,peak,length);o.connect(g);g.connect(master);o.start(t);o.stop(t+length+.05)}
  function hit(t,length,peak,freq){const src=audio.createBufferSource(),f=audio.createBiquadFilter(),g=audio.createGain();src.buffer=noise;f.type='highpass';f.frequency.value=freq;env(g,t,peak,length);src.connect(f);f.connect(g);g.connect(master);src.start(t);src.stop(t+length+.05)}
  function playBar(t){
    const {root,chord}=prog[bar%4],section=Math.floor(bar/4);
    for(let i=0;i<16;i++){
      const at=t+i*STEP+(i%2?STEP*.12:0);
      hit(at,.05,i%4===2?.11:.05,7000);
      if(i%4===0)tone(48,at,.28,.32,'sine',2.6);
      if(section>0&&(i===4||i===12))hit(at,.09,.14,1800);
    }
    [0,3,10].forEach(i=>chord.forEach(n=>tone(hz(n),t+i*STEP,STEP*3.2,.035,'triangle')));
    if(section>0)[[3,0],[6,12],[8,0],[11,7],[14,12]].forEach(([i,up])=>{const f=hz(root+up);tone(f,t+i*STEP,.34,.3,'sine',1.9);tone(f*2,t+i*STEP,.12,.07,'triangle',1.9)});
    if(section%2===1)[[2,3],[7,2],[9,1],[13,3]].forEach(([i,k])=>tone(hz(chord[k]+12),t+i*STEP,.3,.05,'sine'));
    bar++;
  }
  function schedule(){if(next<audio.currentTime)next=audio.currentTime+.05;while(next<audio.currentTime+1.5){playBar(next);next+=16*STEP}}
  function start(){master=audio.createGain();master.gain.value=.8;const comp=audio.createDynamicsCompressor();master.connect(comp);comp.connect(audio.destination);bar=0;next=audio.currentTime+.1;schedule();timer=setInterval(schedule,200)}
  function stop(){clearInterval(timer);if(master){master.disconnect();master=null}}
  btn.addEventListener('click',async()=>{if(!audio){audio=new(window.AudioContext||window.webkitAudioContext)();noise=audio.createBuffer(1,audio.sampleRate,audio.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}if(audio.state==='suspended')await audio.resume();playing=!playing;if(playing){start();btn.textContent='Ⅱ Désactiver la musique'}else{stop();btn.textContent='♫ Activer la musique'}btn.setAttribute('aria-pressed',String(playing))});
})();
