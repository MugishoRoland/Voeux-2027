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
})();
