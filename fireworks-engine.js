(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.FireworksEngine=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  function createShell(startX,startY,targetX,targetY,pattern='bloom',color='#62f5ff'){
    const distance=Math.hypot(targetX-startX,targetY-startY),duration=clamp(distance/8,28,88);
    return{x:startX,y:startY,px:startX,py:startY,startX,startY,targetX,targetY,pattern,color,duration,elapsed:0,exploded:false,trail:[]};
  }
  function stepShell(shell,dt=1){if(shell.exploded)return shell;shell.elapsed+=dt;const t=clamp(shell.elapsed/shell.duration,0,1),ease=1-Math.pow(1-t,2);shell.px=shell.x;shell.py=shell.y;shell.x=shell.startX+(shell.targetX-shell.startX)*ease;shell.y=shell.startY+(shell.targetY-shell.startY)*ease-Math.sin(t*Math.PI)*Math.min(70,Math.abs(shell.targetX-shell.startX)*.12);shell.trail.push({x:shell.x,y:shell.y,life:1});if(shell.trail.length>18)shell.trail.shift();if(t>=1){shell.x=shell.targetX;shell.y=shell.targetY;shell.exploded=true;}return shell;}
  function createBurst(shell,count=72,rng=Math.random){const sparks=[];for(let i=0;i<count;i++){const t=i/count*Math.PI*2,jitter=(rng()-.5)*.08;let vx,vy,speed=2.2+rng()*3.1;
      if(shell.pattern==='ring'){speed=4.1+(rng()-.5)*.32;vx=Math.cos(t+jitter)*speed;vy=Math.sin(t+jitter)*speed;}
      else if(shell.pattern==='heart'){const x=16*Math.pow(Math.sin(t),3),y=-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t));const scale=.31+(rng()-.5)*.018;vx=x*scale;vy=y*scale;}
      else if(shell.pattern==='willow'){speed=1.7+rng()*2.4;vx=Math.cos(t+jitter)*speed;vy=Math.sin(t+jitter)*speed-1.1;}
      else if(shell.pattern==='star'){const q=i/count*10,k=Math.floor(q),u=q-k,a1=-Math.PI/2+k*Math.PI/5,a2=-Math.PI/2+(k+1)*Math.PI/5,r1=k%2===0?5.4:2.15,r2=(k+1)%2===0?5.4:2.15;vx=Math.cos(a1)*r1*(1-u)+Math.cos(a2)*r2*u;vy=Math.sin(a1)*r1*(1-u)+Math.sin(a2)*r2*u;}
      else if(shell.pattern==='flower'){const r=1.15+4.15*Math.abs(Math.cos(3*t));vx=Math.cos(t+jitter)*r;vy=Math.sin(t+jitter)*r;}
      else if(shell.pattern==='spiral'){const progress=i/Math.max(1,count-1),angle=t*2.4+jitter,r=1+4.5*progress;vx=Math.cos(angle)*r;vy=Math.sin(angle)*r;}
      else if(shell.pattern==='chrysanthemum'){const lanes=6,spokes=Math.ceil(count/lanes),spoke=Math.floor(i/lanes),lane=i%lanes,angle=spoke/spokes*Math.PI*2+(rng()-.5)*.025,r=1.55+lane*.72;vx=Math.cos(angle)*r;vy=Math.sin(angle)*r;}
      else{vx=Math.cos(t+jitter)*speed;vy=Math.sin(t+jitter)*speed;}
      const gentle=['star','flower','spiral'].includes(shell.pattern),long= shell.pattern==='willow'||shell.pattern==='chrysanthemum';sparks.push({x:shell.x,y:shell.y,px:shell.x,py:shell.y,vx,vy,life:(long?.9:.74)+rng()*.45,decay:shell.pattern==='willow'?.0055:shell.pattern==='chrysanthemum'?.0068:.008+rng()*.004,gravity:shell.pattern==='willow'?.026:gentle?.034:.045,drag:shell.pattern==='willow'?.992:shell.pattern==='spiral'?.989:.985,color:shell.color,size:.7+rng()*1.9,pattern:shell.pattern,twinkle:rng()*6});}return sparks;}
  function stepSpark(spark,dt=1){const f=dt;spark.px=spark.x;spark.py=spark.y;spark.vx*=Math.pow(spark.drag,f);spark.vy=spark.vy*Math.pow(spark.drag,f)+spark.gravity*f;spark.x+=spark.vx*f;spark.y+=spark.vy*f;spark.life-=spark.decay*f;return spark;}
  function comboAfter(current,elapsedMs,windowMs=1000){return elapsedMs<windowMs?Math.max(1,current+1):1;}
  return{clamp,createShell,stepShell,createBurst,stepSpark,comboAfter};
});
