// Shaders : briques en plastique éclairées avec ombres portées, et décors animés
const VS=`attribute vec3 p,m,c;attribute vec4 u;attribute float f,o;uniform mat4 M,SM;uniform float L,T,Q;varying float h,g,ao;varying vec3 n,k,wp,sp;varying vec4 v;
void main(){n=m;k=c;v=u;g=f;ao=o;h=1.;vec3 q=p;if(f>.5&&f<1.5){float d=(f-1.)/.45*.65,a=clamp((T-d)/.35,0.,1.);h=T<d?0.:1.;q.y+=L*(1.-a*a);}
q.y*=Q;q.xz*=1./sqrt(Q);wp=q;vec4 s=SM*vec4(q,1.);sp=s.xyz*.5+.5;gl_Position=M*vec4(q,1.);}`;
const FS_OMBRE=`precision highp float;varying float h;void main(){if(h<.5)discard;vec4 e=fract(gl_FragCoord.z*vec4(1.,255.,65025.,16581375.));gl_FragColor=e-e.yzww*vec4(1./255.,1./255.,1./255.,0.);}`;
const FS=`precision highp float;varying vec3 n,k,wp,sp;varying vec4 v;varying float g,h,ao;uniform vec3 S,E,CI,SO;uniform float W,K,A,Z;uniform sampler2D D;
float prof(vec2 q){return dot(texture2D(D,q),vec4(1.,1./255.,1./65025.,1./16581375.));}
float ombre(float nl){if(Z<.5||sp.x<.01||sp.x>.99||sp.y<.01||sp.y>.99)return 1.;float b=.0022+.005*(1.-nl),t=0.,e=Z;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)t+=step(sp.z-b,prof(sp.xy+vec2(float(i),float(j))*e));return t/9.;}
void main(){if(h<.5)discard;
 vec3 c=k;if(g<.5)c=mix(vec3(dot(c,vec3(.33))),c,.6)*.74+CI*.07;if(K>.5&&g>1.5)c=mix(c,vec3(dot(c,vec3(.33))),.22)*.9;
 vec3 a=pow(c,vec3(2.2)),N=normalize(n),V=normalize(E-wp),H=normalize(S+V);float nl=max(dot(N,S),0.),s=nl>0.?ombre(nl):0.;
 float b=min(min(v.x,v.y),min(v.z,v.w)),u=g>.5&&g<1.5?K:0.,l=smoothstep(.014,.05+u*.08,b),br=smoothstep(.05,.08,b)*(1.-smoothstep(.08,.15,b));
 vec3 x=a*(mix(SO,CI,N.y*.5+.5)*.62*ao+vec3(1.,.95,.86)*1.05*nl*s*mix(.75,1.,ao));
 float nh=max(dot(N,H),0.);x+=(pow(nh,70.)*.38+pow(nh,10.)*.05)*(s*.85+.15)*ao;x+=CI*pow(1.-max(dot(N,V),0.),4.)*.22*ao;x*=1.+br*.28;
 float mx=max(x.r,max(x.g,x.b))+1e-4;x=mix(1.-exp(-1.7*x),x/mx*(1.-exp(-1.7*mx)),.8);vec3 o=pow(x,vec3(1./2.2));
 o=mix(u>.5?vec3(0.,.42,1.):o*.3,o,l);if(g>.5)o=mix(o,vec3(1.),W);gl_FragColor=vec4(o,min(1.,A*(g<.5&&l<.5?1.35:1.)));}`;
// Décors : [haut, milieu, bas, lueur], rayons/caustiques/soleil/aurore, particules vitesse/taille/force, étoiles
const FOND=[
 [['#4f9a78','#256b4b','#0c3324','#d9f5b4'],[.9,0,0,0],[-.05,.5,.9],0],
 [['#4cc0c0','#157f8e','#06324e','#c4fff2'],[.35,1,0,0],[.16,.8,.55],0],
 [['#5d3f86','#d8735a','#6d2848','#ffd79a'],[.15,0,1,0],[.03,.9,.4],0],
 [['#0b1038','#2c3480','#150e36','#86f0d4'],[0,0,0,1],[-.02,.4,.35],1],
 [['#240b18','#6e1d1c','#d1481c','#ffae5c'],[0,0,0,0],[.4,.34,1.2],0],
 [['#a17fd6','#cf6fa3','#d98f86','#ffe3f0'],[.1,0,.2,0],[.05,1.7,.5],0],
 [['#5c3a12','#b07f22','#4c2e0a','#fff0b8'],[1,0,0,0],[-.07,.45,1.1],0],
 // accueil
 [['#0a2350','#125a8c','#06102b','#ffdf9e'],[.75,0,0,0],[-.06,.55,1],1]];
const FS_FOND=`precision highp float;uniform vec2 R;uniform float t,yw,pt;uniform vec3 a,b,c,g,m;uniform vec4 w;uniform float et,nu;
float h1(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float no(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float s=0.,q=.5;for(int i=0;i<4;i++){s+=q*no(p);p=p*2.03+7.1;q*=.5;}return s;}
void main(){vec2 p=(gl_FragCoord.xy*2.-R)/min(R.x,R.y);float cp=cos(pt*.6),sp=sin(pt*.6);
 vec3 F=-vec3(sin(yw)*cp,sp,cos(yw)*cp),X=vec3(cos(yw),0.,-sin(yw)),Y=cross(X,F)*-1.;Y=vec3(-sin(yw)*sp,cp,-cos(yw)*sp);
 vec3 d=normalize(F+X*p.x*.55+Y*p.y*.55);float y=d.y+.35;
 vec3 o=mix(b,a,smoothstep(0.,.9,y));o=mix(o,c,smoothstep(.1,-.85,y));
 float q=fb(d*2.1+vec3(0.,t*.03,t*.02)),f=fb(d*3.1+q*1.9+vec3(t*.025,0.,-t*.02));
 o=mix(o,g,smoothstep(.38,.86,f)*.5);o=mix(o,c,smoothstep(.55,.18,q)*.35);
 o+=g*exp(-dot(p*vec2(.8,1.),p)*1.5)*.2;
 if(w.x>0.){float e=atan(p.x+.9,2.3-p.y);float s=no(vec3(e*13.,t*.1,1.))*no(vec3(e*31.,t*.07,4.));o+=g*s*w.x*.55*smoothstep(-1.4,1.2,p.y);}
 if(w.y>0.){vec2 z=d.xz/(abs(d.y)+.55)*3.2+vec2(t*.06);float s=0.;for(int i=0;i<3;i++){z+=vec2(sin(z.y*1.7+t*.5),cos(z.x*1.5-t*.4))*.6;s+=abs(sin(z.x)*cos(z.y));}o+=g*pow(1.-s/3.,5.)*w.y*.75;}
 if(w.z>0.){vec3 s=normalize(vec3(.72,-.05,-.7));float e=max(dot(d,s),0.);o+=g*(pow(e,9.)*.4+smoothstep(.972,.99,e)*.28)*w.z;}
 if(w.w>0.){float e=d.y+.18+.16*fb(vec3(d.xz*2.2,t*.05)),s=exp(-e*e*26.)*(.35+no(vec3(atan(d.x,d.z)*14.,t*.25,2.)));o+=mix(g,vec3(.62,.45,1.),smoothstep(-.1,.25,e))*s*w.w*.75;}
 if(et>0.)for(int i=0;i<2;i++){vec2 z=(p+vec2(yw*1.1,-pt*.9))*(9.+float(i)*8.);vec2 i2=floor(z),r=fract(z)-.5;float s=h2(i2+float(i)*31.);r-=(vec2(h2(i2+3.),h2(i2+9.))-.5)*.7;if(s>.72)o+=vec3(.85,.92,1.)*smoothstep(.09,.0,length(r))*(.55+.45*sin(t*(1.+s*2.)+s*40.));}
 for(int i=0;i<4;i++){float I=float(i);vec2 z=(p+vec2(yw*.9,-pt*.8)*(.5+I*.22))*(1.3+I*.75)+vec2(sin(t*.13+I)*.3,-t*m.x*(.5+I*.28));vec2 i2=floor(z),r=fract(z)-.5;float s=h2(i2+I*17.);r-=(vec2(h2(i2+5.),h2(i2+11.))-.5)*.5;
  float e=(.05+.13*h2(i2+2.))*m.y,D=length(r);if(s>.45)o+=mix(g,vec3(1.),.3)*(smoothstep(e,e*.55,D)*.35+exp(-D*D/(e*e)*1.6)*.35)*m.z*(.45+.55*sin(t*(.4+s)+s*30.))*.55;}
 o*=1.-.3*smoothstep(.7,1.9,length(p));if(nu>.5)o=pow(o,vec3(1.25))*.5;o+=(h2(gl_FragCoord.xy+t)-.5)/160.;gl_FragColor=vec4(o,1.);}`;
const compile=(gl,v,f,noms)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);gl.attachShader(p,o)}(noms||[]).forEach((a,i)=>gl.bindAttribLocation(p,i,a));gl.linkProgram(p);
 const U={};for(let i=0,N=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<N;i++){const a=gl.getActiveUniform(p,i).name;U[a]=gl.getUniformLocation(p,a)}return{p,U}};
// carte d'ombres
const ombres=(gl,T)=>{const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,T,T,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const[a,b]of[['MIN_FILTER','NEAREST'],['MAG_FILTER','NEAREST'],['WRAP_S','CLAMP_TO_EDGE'],['WRAP_T','CLAMP_TO_EDGE']])gl.texParameteri(gl.TEXTURE_2D,gl['TEXTURE_'+a],gl[b]);
 const fbo=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);const rb=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,rb);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,T,T);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,rb);gl.bindFramebuffer(gl.FRAMEBUFFER,null);return{tex,fbo,T}};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
// Décor animé, 30 images par seconde, en pause après une minute sans toucher l'écran
const Fond={i:0,vue:()=>[0,0],t0:0,dernier:0,fige:false,
 init(cv,fige){this.cv=cv;this.fige=fige;const gl=this.gl=cv.getContext('webgl',{alpha:false,antialias:false});if(!gl)return;
  try{this.P=compile(gl,'attribute vec2 q;void main(){gl_Position=vec4(q,0.,1.);}',FS_FOND,['q'])}catch(e){console.warn(e);this.gl=null;return}
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  const vif=this.vif=()=>{this.dernier=performance.now();this.lance()};for(const e of['pointerdown','keydown','wheel','touchmove'])addEventListener(e,vif,{passive:true});document.addEventListener('visibilitychange',()=>{if(!document.hidden)vif()});vif()},
 vif(){},
 lance(){if(this.off)return;if(this.fige||!this.gl){this.peint();return}if(this.r)return;const f=t=>{if(this.off||document.hidden||t-this.dernier>6e4){this.r=0;return}this.r=requestAnimationFrame(f);if(t-this.t0<31)return;this.t0=t;this.peint()};this.r=requestAnimationFrame(f)},
 peint(){const gl=this.gl;if(!gl)return;const c=this.cv,w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;const e=Math.min(1,700/Math.max(w,h));const W=w*e|0,Hh=h*e|0;if(c.width!=W||c.height!=Hh){c.width=W;c.height=Hh}
  const[C,x,m,s]=FOND[this.i],U=this.P.U,[y,p]=this.vue();gl.viewport(0,0,W,Hh);gl.useProgram(this.P.p);gl.uniform2f(U.R,W,Hh);gl.uniform1f(U.t,this.fige?20:20+performance.now()/1000%3600);gl.uniform1f(U.yw,y);gl.uniform1f(U.pt,p);
  ['a','b','c','g'].forEach((n,i)=>gl.uniform3fv(U[n],hex(C[i])));gl.uniform4fv(U.w,x);gl.uniform3fv(U.m,m);gl.uniform1f(U.et,s);gl.uniform1f(U.nu,!this.libre&&document.documentElement.classList.contains('sombre')?1:0);gl.drawArrays(gl.TRIANGLES,0,3)}};
