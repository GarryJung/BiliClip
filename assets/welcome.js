(() => {
  'use strict';
  const canvas=document.querySelector('canvas.confetti-field');
  const mascot=document.querySelector('.welcome-mascot-button');
  if(!canvas||!mascot)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const ctx=canvas.getContext('2d');if(!ctx)return;
  let width=0,height=0,frame=0,last=0,particles=[],visible=true;
  const colors=['#00aeec','#fb7299','#ffc85e','#74ceb8','#a89ae4'];
  const resize=()=>{const r=canvas.getBoundingClientRect();width=r.width;height=r.height;const dpr=Math.min(devicePixelRatio||1,2);canvas.width=width*dpr;canvas.height=height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);};
  new ResizeObserver(resize).observe(canvas);resize();
  function launch(){
    if(reduced.matches||!visible)return;
    document.querySelectorAll('.party-popper').forEach(popper=>{
      popper.getAnimations().forEach(animation=>animation.cancel());
      popper.animate([
        {opacity:1,translate:'0 0',rotate:'-12deg'},
        {opacity:1,translate:'0 7px',rotate:'-20deg',offset:.12},
        {opacity:1,translate:'0 -4px',rotate:'-6deg',offset:.28},
        {opacity:1,translate:'0 0',rotate:'-12deg',offset:.55},
        {opacity:0,translate:'0 4px',rotate:'-12deg'}
      ],{duration:1100,easing:'ease-out'});
    });
    // Two angled cannons: momentum lifts each piece before gravity takes over.
    const count=width<600?130:210;
    for(let i=0;i<count;i++){
      const side=i%2,angle=(-Math.PI/2)+(side?-1:1)*(.28+Math.random()*.65);
      const speed=280+Math.random()*350;
      particles.push({x:side?width*.94:width*.06,y:height*.64,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,w:4+Math.random()*6,h:7+Math.random()*10,rotation:Math.random()*6.28,spin:(Math.random()-.5)*12,phase:Math.random()*6.28,color:colors[i%5],kind:i%9===0?'ribbon':i%5===0?'disc':'paper',age:-Math.random()*.35,life:3.3+Math.random()*2});
    }
    particles=particles.slice(-440);
    if(!frame){last=0;frame=requestAnimationFrame(draw);}
  }
  function draw(now){
    const dt=last?Math.min((now-last)/1000,.04):.016;last=now;
    ctx.clearRect(0,0,width,height);
    particles=particles.filter(p=>p.age<p.life&&p.y<height+40);
    for(const p of particles){
      p.age+=dt;if(p.age<0)continue;
      p.vx*=Math.pow(.986,dt*60);p.vy+=245*dt;
      p.x+=(p.vx+Math.sin(p.age*4+p.phase)*16)*dt;p.y+=p.vy*dt;p.rotation+=p.spin*dt;
      ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rotation);ctx.globalAlpha=Math.min(1,(p.life-p.age)/.8);
      const flip=Math.cos(p.age*9+p.phase);ctx.scale(1,Math.abs(flip)<.15?.15:flip);ctx.fillStyle=p.color;ctx.strokeStyle=p.color;
      if(p.kind==='ribbon'){ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(-5,-12);ctx.bezierCurveTo(12,-5,-12,5,5,15);ctx.stroke();}
      else if(p.kind==='disc'){ctx.beginPath();ctx.ellipse(0,0,p.w/2,p.w/2,0,0,Math.PI*2);ctx.fill();}
      else{ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);ctx.fillStyle='#ffffff66';ctx.fillRect(-p.w/2,-p.h/2,1,p.h);}
      ctx.restore();
    }
    frame=particles.length?requestAnimationFrame(draw):0;
  }
  mascot.addEventListener('click',launch);
  document.addEventListener('visibilitychange',()=>{visible=!document.hidden;if(!visible){cancelAnimationFrame(frame);frame=0;particles=[];ctx.clearRect(0,0,width,height);}});
  reduced.addEventListener('change',()=>{if(reduced.matches){cancelAnimationFrame(frame);frame=0;particles=[];ctx.clearRect(0,0,width,height);}});
  requestAnimationFrame(launch);
})();
