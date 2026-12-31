// Sons (synthétisés, aucun fichier) et particules
const SFX={on:true,ctx:null,bus:null,run:null,
 wake(){if(!this.ctx){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{this.ctx=new A()}catch(e){return}
   const c=this.ctx,cp=c.createDynamicsCompressor();this.bus=c.createGain();this.bus.gain.value=this.on?.8:0;this.bus.connect(cp);cp.connect(c.destination);
   const n=c.sampleRate,b=c.createBuffer(1,n,n),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;this.noise=b}
  if(this.ctx.state!='running')this.ctx.resume().catch(()=>{})},
 set(v){this.on=v;if(this.bus)this.bus.gain.value=v?.8:0},
 ok(){return this.ctx&&this.on},
 tone(f,t=0,d=.2,v=.2,type='sine',f2=0,out=this.bus){if(!this.ok())return;const c=this.ctx,a=c.currentTime+t,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,a);if(f2)o.frequency.exponentialRampToValueAtTime(f2,a+d);
  g.gain.setValueAtTime(.0001,a);g.gain.exponentialRampToValueAtTime(v,a+.008);g.gain.exponentialRampToValueAtTime(.0001,a+d);o.connect(g);g.connect(out);o.start(a);o.stop(a+d+.03)},
 hiss(t=0,d=.04,v=.3,f=2500,q=1,out=this.bus){if(!this.ok())return;const c=this.ctx,a=c.currentTime+t,s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=this.noise;b.type='bandpass';b.frequency.value=f;b.Q.value=q;
  g.gain.setValueAtTime(v,a);g.gain.exponentialRampToValueAtTime(.0001,a+d);s.connect(b);b.connect(g);g.connect(out);s.start(a,Math.random()*.8,d+.02)},
 // une brique qui se clipse
 clic(t=0,v=1,out=this.bus){this.hiss(t,.03,.35*v,2600+Math.random()*1600,1.4,out);this.tone(420+Math.random()*160,t,.05,.16*v,'triangle',210,out)},
 // pluie de briques pendant la pose ; une nouvelle pose coupe la précédente
 drop(times){if(!this.ok())return;this.hush();const g=this.ctx.createGain();g.connect(this.bus);this.run=g;let last=-1;for(const t of times)if(t-last>.035){this.clic(t,.55,g);last=t}},
 hush(){if(this.run){this.run.disconnect();this.run=null}},
 tap(){this.tone(620,0,.05,.09,'triangle',480)},
 pop(){this.tone(300,0,.13,.25,'sine',760)},
 GAM:[0,2,4,7,9],
 note(i){return 261.63*2**((this.GAM[i%5]+12*Math.floor(i/5))/12)},
 // validation : la gamme monte au fil du montage
 win(n){this.hiss(0,.07,.6,1500,.8);this.tone(150,0,.16,.5,'sine',60);const b=n%10;[0,1,2,4].forEach((k,i)=>{this.tone(this.note(b+k),.07+i*.075,.32,.17,'triangle');this.tone(this.note(b+k)*2,.07+i*.075,.18,.05)});this.hiss(.36,.25,.07,7500,2)},
 fan(big){const p=big?[[523,0],[659,.13],[784,.26],[1047,.39],[784,.6],[1047,.73],[1319,.95]]:[[523,0],[659,.1],[784,.2],[1047,.32]];for(const[f,t]of p){this.tone(f,t,.5,.17,'triangle');this.tone(f/2,t,.4,.09,'sawtooth');this.tone(f*1.5,t+.02,.3,.05)}for(let i=0;i<8;i++)this.tone(1800+Math.random()*2400,.4+i*.07,.2,.035)},
 boum(t=0){this.hiss(t,.5,.3,500,.6);this.tone(110,t,.35,.3,'sine',40);this.hiss(t+.12,.45,.08,6000,1)},
 miaou(t=0){if(!this.ok())return;const c=this.ctx,a=c.currentTime+t,o=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(480,a);o.frequency.linearRampToValueAtTime(780,a+.16);o.frequency.linearRampToValueAtTime(430,a+.6);
  f.type='bandpass';f.Q.value=3.5;f.frequency.setValueAtTime(800,a);f.frequency.linearRampToValueAtTime(2300,a+.2);f.frequency.linearRampToValueAtTime(700,a+.6);g.gain.setValueAtTime(.0001,a);g.gain.linearRampToValueAtTime(.4,a+.08);g.gain.setValueAtTime(.4,a+.34);g.gain.exponentialRampToValueAtTime(.0001,a+.64);o.connect(f);f.connect(g);g.connect(this.bus);o.start(a);o.stop(a+.7)},
 ronron(d=1.6){if(!this.ok())return;for(let t=0;t<d;t+=.042)this.hiss(t,.036,.2*Math.sin(Math.PI*Math.min(1,t/d+.05)),t%.8<.42?170:125,1.6)},
 danse(){if(!this.ok())return;this.hush();const g=this.ctx.createGain();g.connect(this.bus);this.run=g;const B=.25,M=[0,2,4,2,5,4,2,1,0,2,4,7,5,4,2,0],L=[0,0,3,3,1,1,0,0];for(let i=0;i<32;i++){const t=i*B;if(i%2==0)this.tone(120,t,.14,.42,'sine',48,g);else this.hiss(t,.05,.16,7000,1,g);if(i%4==2)this.hiss(t,.1,.24,1900,.7,g);this.tone(this.note(M[i%16]+5),t,.2,.12,'square',0,g);if(i%2==0)this.tone(this.note(L[(i>>2)%8])/2,t,.24,.2,'triangle',0,g)}}
};
const FX={P:[],R:[],cv:null,
 size(){const c=this.cv,r=Math.min(devicePixelRatio||1,2),w=c.clientWidth,h=c.clientHeight;if(c.width!=(w*r|0)||c.height!=(h*r|0)){c.width=w*r|0;c.height=h*r|0}return[w,h,r]},
 burst(x,y,cols,n=46,p=1){for(let i=0;i<n;i++){const a=Math.random()*6.283,v=(130+Math.random()*330)*p;this.P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-190*p,a:Math.random()*6,w:(Math.random()-.5)*14,s:5+Math.random()*8,c:cols[i%cols.length],l:0,d:.8+Math.random()*.7,k:Math.random()<.5?2:1})}if(this.P.length>420)this.P.splice(0,this.P.length-420)},
 ring(x,y,c='#fff',m=170){this.R.push({x,y,c,m,l:0})},
 heart(x,y){this.P.push({x:x+(Math.random()-.5)*70,y,vx:(Math.random()-.5)*50,vy:-130-Math.random()*70,a:0,w:0,s:9+Math.random()*7,c:'#ff7d9c',l:0,d:1.2,k:0,h:1})},
 rain(w,cols,n){for(let i=0;i<n;i++)this.P.push({x:Math.random()*w,y:-20-Math.random()*160,vx:(Math.random()-.5)*60,vy:60+Math.random()*80,a:Math.random()*6,w:(Math.random()-.5)*10,s:6+Math.random()*7,c:cols[i%cols.length],l:0,d:3.2,k:1+(i&1)})},
 busy(){return this.P.length||this.R.length},
 tick(dt){const[w,h,r]=this.size(),x=this.cv.getContext('2d');x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,w,h);
  this.R=this.R.filter(o=>(o.l+=dt/.5)<1);for(const o of this.R){const e=1-(1-o.l)**3;x.globalAlpha=1-o.l;x.lineWidth=14*(1-o.l)+1;x.strokeStyle=o.c;x.beginPath();x.arc(o.x,o.y,o.m*e,0,7);x.stroke()}
  this.P=this.P.filter(o=>(o.l+=dt)<o.d&&o.y<h+40);for(const o of this.P){if(!o.h)o.vy+=620*dt;o.vx*=1-dt*.9;o.x+=o.vx*dt;o.y+=o.vy*dt;o.a+=o.w*dt;x.globalAlpha=Math.min(1,(o.d-o.l)*3);x.save();x.translate(o.x,o.y);x.rotate(o.a);const s=o.s;x.fillStyle=o.c;
   if(o.h){x.beginPath();x.moveTo(0,s*.9);x.bezierCurveTo(-s*1.5,-s*.2,-s*.7,-s*1.2,0,-s*.4);x.bezierCurveTo(s*.7,-s*1.2,s*1.5,-s*.2,0,s*.9);x.fill()}
   else{x.fillRect(-s*o.k/2,-s/2,s*o.k,s);for(let i=0;i<o.k;i++)x.fillRect((i-o.k/2+.25)*s,-s*.72,s*.5,s*.25);x.fillStyle='#0003';x.fillRect(-s*o.k/2,s*.25,s*o.k,s*.25)}x.restore()}x.globalAlpha=1}
};
