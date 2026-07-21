(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.FireworksAudio=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const launchProfile=()=>({whistleStart:980,whistleEnd:210,gain:.045});
  const burstProfile=(size=1,combo=1)=>({boomGain:.12+size*.2,snapHz:720+size*510,crackleCount:Math.round(2+size*3+Math.min(combo,12)*.45)});
  function create(){let ctx,master,ambience,enabled=false;
    const AC=()=>window.AudioContext||window.webkitAudioContext;
    function noiseBuffer(seconds=.5){const b=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*seconds),ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b;}
    function boot(){if(ctx)return;ctx=new(AC())();master=ctx.createGain();master.gain.value=.68;master.connect(ctx.destination);const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();source.buffer=noiseBuffer(2);source.loop=true;filter.type='lowpass';filter.frequency.value=310;gain.gain.value=.012;source.connect(filter).connect(gain).connect(master);source.start();ambience=gain;}
    async function setEnabled(on){if(on){boot();await ctx.resume();enabled=true;master.gain.setTargetAtTime(.68,ctx.currentTime,.04);}else if(ctx){enabled=false;master.gain.setTargetAtTime(0,ctx.currentTime,.04);}return enabled;}
    function launch(duration=.45){if(!enabled)return;const p=launchProfile(),o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;o.type='sine';o.frequency.setValueAtTime(p.whistleStart,t);o.frequency.exponentialRampToValueAtTime(p.whistleEnd,t+duration);g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(p.gain,t+.05);g.gain.exponentialRampToValueAtTime(.001,t+duration);o.connect(g).connect(master);o.start(t);o.stop(t+duration+.02);}
    function oneNoise(type,freq,gain,duration,delay=0){const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain(),t=ctx.currentTime+delay;s.buffer=noiseBuffer(duration+.05);f.type=type;f.frequency.value=freq;f.Q.value=.7;g.gain.setValueAtTime(gain,t);g.gain.exponentialRampToValueAtTime(.001,t+duration);s.connect(f).connect(g).connect(master);s.start(t);s.stop(t+duration+.03);}
    function burst(size=1,combo=1){if(!enabled)return;const p=burstProfile(size,combo);oneNoise('lowpass',170,p.boomGain,.48);oneNoise('bandpass',p.snapHz,.18+size*.08,.13,.015);for(let i=0;i<p.crackleCount;i++)oneNoise('highpass',1200+Math.random()*1500,.025+Math.random()*.035,.035,.08+Math.random()*.48);}
    function tick(freq=620){if(!enabled)return;const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;o.type='triangle';o.frequency.value=freq;g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.001,t+.055);o.connect(g).connect(master);o.start(t);o.stop(t+.07);}
    return{setEnabled,isEnabled:()=>enabled,getContext:()=>ctx,launch,burst,tick};
  }
  return{launchProfile,burstProfile,create};
});
