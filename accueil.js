// Page d'accueil : le modèle dans sa boîte. Au clic, toutes ses pièces s'envolent et laissent place aux instructions.
{
const $=i=>document.getElementById(i),{H,mul,cross,dot,norm,soleil,fabrique,infos}=EBS,ac=$('accueil'),cv=$('agl'),calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
const C0=[1.3,0,1],BX=9.3,BZ=7.7,BH=6.7;let gl,P,O,buf,nv=0,tex,om,t0=0,tc=0,ouvert=true,anim=0,mx=0,my=0,revele=false;
const VA=`attribute vec3 p,m,c,q;attribute vec4 u;attribute float f,o,r;uniform mat4 M,SM;uniform vec3 VU;uniform float X,Y,Q,J,BY;varying float h,g,ao;varying vec3 n,k,wp,sp;varying vec4 v;
float al(float s){return fract(sin(r*91.7+s*47.3)*43758.5453);}
vec3 tour(vec3 a,vec3 x,float t){float c=cos(t),s=sin(t);return a*c+cross(x,a)*s+x*dot(x,a)*(1.-c);}
void main(){n=m;k=c;v=u;g=f;h=1.;ao=mix(o,1.,clamp(X*6.,0.,.85));bool b=f>2.5;vec3 z=p;if(!b)z.y+=Y;if(X<=0.&&!b&&z.y<.02)h=0.;
if(X>0.){vec3 w=q;if(!b)w.y+=Y;vec3 d=w-vec3(1.3,3.5,1.),V;float S=(1.-exp(-1.5*X))/1.5,a;vec3 x;
 if(b){vec3 e=normalize(vec3(d.x,0.,d.z)+.001);V=e*(20.+6.*al(1.))+vec3(0.,11.+5.*al(2.),0.);x=normalize(vec3(e.z,.15*(al(3.)-.5),-e.x));a=(3.+2.*al(4.))*X;}
 else{vec3 e=normalize(normalize(d+.001)+(vec3(al(1.),al(2.),al(3.))-.5)*1.1);V=e*(15.+30.*al(4.))+vec3(0.,13.,0.);if(al(5.)>.7)V+=VU*(26.+30.*al(6.));x=normalize(vec3(al(7.),al(8.),al(9.))-.5);a=(al(10.)*2.-1.)*13.*X;}
 z=tour(z-w,x,a)+w+V*S+vec3(0.,-15.*X*X,0.);n=tour(m,x,a);}
z.y*=Q;z.xz=(z.xz-vec2(1.3,1.))/sqrt(Q)+vec2(1.3,1.);float c1=cos(J),s1=sin(J);z.xy=vec2((z.x-1.3)*c1-z.y*s1+1.3,(z.x-1.3)*s1+z.y*c1);z.y+=BY;
wp=z;vec4 s=SM*vec4(z,1.);sp=s.xyz*.5+.5;gl_Position=M*vec4(z,1.);}`;
const FA=FS.replace('void main(){','uniform sampler2D TX;void main(){').replace('vec3 c=k;','vec3 c=k;if(g>2.5)c*=texture2D(TX,v.xy).rgb;').replace('br=smoothstep','br=g>2.5?0.:smoothstep').replace('vec3 x=a*(','if(g>2.5)l=1.;vec3 x=a*(').replace('float nh=max(dot(N,H),0.);x+=(','float nh=max(dot(N,H),0.);x+=(g>2.5?.15:1.)*(');
const ATT=[['p',3],['m',3],['u',4],['c',3],['f',1],['o',1],['q',3],['r',1]],ST=19;
// illustration imprimée sur la boîte
function imprime(){const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d'),F='Fredoka,"Trebuchet MS",sans-serif';x.fillStyle='#fff';x.fillRect(0,0,1024,512);x.fillStyle='#fff1d6';x.fillRect(0,0,1024,372);
 x.fillStyle='#ffe0a8';for(let i=0;i<14;i++)for(let j=0;j<5;j++){x.beginPath();x.arc(40+i*74,38+j*74,22,0,7);x.fill()}
 x.fillStyle='#f08a1c';x.fillRect(0,262,1024,110);x.fillStyle='#d8700c';x.fillRect(0,262,1024,9);for(let i=0;i<14;i++){x.fillStyle='#f08a1c';x.fillRect(22+i*74,244,38,20)}
 x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.font='600 118px '+F;x.lineWidth=26;x.strokeStyle='#fff1d6';x.strokeText(infos.nom,512,128);x.fillStyle='#2a1a08';x.fillText(infos.nom,512,128);
 x.fillStyle='#fff';x.font='600 54px '+F;x.fillText(`${infos.pieces} pièces, ${infos.etapes} étapes`,512,322);return c}
function boite(){const D=[],hx=BX,hz=BZ,e=.32,[cx,,cz]=C0,cr=[1,1,1],ka=[.86,.66,.42],or=[.94,.52,.12],W=[.5,.9,.5,.9];
 const q=(a,b,c,d,n,uv,col,ce,r)=>{const t=uv||[W,W,W,W].map(v=>[v[0],v[1]]),P=[a,b,c,d];for(const i of[0,1,2,0,2,3])D.push(...P[i],...n,t[i][0],t[i][1],1,1,...col,3,1,...ce,r)};
 const art=[[0,.722],[1,.722],[1,0],[0,0]];
 // murs : axe u le long du mur, n vers l'extérieur
 [[[0,0,1],[1,0,0],hz,hx],[[0,0,-1],[-1,0,0],hz,hx],[[1,0,0],[0,0,-1],hx,hz],[[-1,0,0],[0,0,1],hx,hz]].forEach(([n,u,d,w],i)=>{const P=(s,y,k)=>[cx+n[0]*(d-k)+u[0]*s*w,y,cz+n[2]*(d-k)+u[2]*s*w],ce=[cx+n[0]*d,BH/2,cz+n[2]*d],r=.11+i*.2,m=n.map(v=>-v);
  q(P(-1,0,0),P(1,0,0),P(1,BH,0),P(-1,BH,0),n,i<2?art:[[.2,.722],[.8,.722],[.8,0],[.2,0]],cr,ce,r);q(P(-1,0,e),P(1,0,e),P(1,BH,e),P(-1,BH,e),m,0,ka,ce,r);q(P(-1,BH,0),P(1,BH,0),P(1,BH,e),P(-1,BH,e),[0,1,0],0,ka,ce,r);
  for(const s of[-1,1])q(P(s,0,0),P(s,0,e),P(s,BH,e),P(s,BH,0),u.map(v=>v*s),0,ka,ce,r);
  if(i){const a=i==1?1.05:.42,L=i==1?5:4.1,F=(s,l,h)=>{const p=P(s*(1-.1*l),BH,0);return[p[0]+n[0]*Math.cos(a)*L*l-n[0]*Math.sin(a)*h,p[1]+Math.sin(a)*L*l+Math.cos(a)*h,p[2]+n[2]*Math.cos(a)*L*l-n[2]*Math.sin(a)*h]},up=[-n[0]*Math.sin(a),Math.cos(a),-n[2]*Math.sin(a)];
   q(F(-1,0,.1),F(1,0,.1),F(1,1,.1),F(-1,1,.1),up,0,ka,ce,r);q(F(-1,0,-.1),F(1,0,-.1),F(1,1,-.1),F(-1,1,-.1),up.map(v=>-v),0,or,ce,r);q(F(-1,1,-.1),F(1,1,-.1),F(1,1,.1),F(-1,1,.1),[n[0]*Math.cos(a),Math.sin(a),n[2]*Math.cos(a)],0,ka,ce,r)}});
 q([cx-hx,.02,cz-hz],[cx+hx,.02,cz-hz],[cx+hx,.02,cz+hz],[cx-hx,.02,cz+hz],[0,1,0],0,ka,[cx,-2,cz],.95);q([cx-hx,0,cz-hz],[cx+hx,0,cz-hz],[cx+hx,0,cz+hz],[cx-hx,0,cz+hz],[0,-1,0],0,ka,[cx,-2,cz],.95);return D}
function prepare(){gl=cv.getContext('webgl',{antialias:true,alpha:true});if(!gl)return;const N=ATT.map(a=>a[0]);P=compile(gl,VA,FA,N);O=compile(gl,VA,FS_OMBRE,N);
 const{data,tags}=fabrique(),n=data.length/15,C=new Map();for(let i=0;i<n;i++){let c=C.get(tags[i]);if(!c)C.set(tags[i],c=[1e9,1e9,1e9,-1e9,-1e9,-1e9]);for(let j=0;j<3;j++){const v=data[i*15+j];if(v<c[j])c[j]=v;if(v>c[j+3])c[j+3]=v}}
 const B=boite(),A=new Float32Array(n*ST+B.length);for(let i=0;i<n;i++){A.set(data.subarray(i*15,i*15+15),i*ST);const c=C.get(tags[i]);for(let j=0;j<3;j++)A[i*ST+15+j]=(c[j]+c[j+3])/2;A[i*ST+18]=(tags[i]*.6180339)%1}A.set(B,n*ST);nv=A.length/ST;
 buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,A,gl.STATIC_DRAW);let o=0;ATT.forEach(([,s],i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,s,gl.FLOAT,false,ST*4,o);o+=s*4});gl.enable(gl.DEPTH_TEST);
 om=ombres(gl,1280);tex=gl.createTexture();peinture();if(document.fonts)document.fonts.load('600 50px Fredoka').then(()=>{if(gl)peinture()}).catch(()=>{})}
function peinture(){gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,imprime());gl.generateMipmap?0:0;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.generateMipmap(gl.TEXTURE_2D);gl.activeTexture(gl.TEXTURE0)}
const borne=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),rebond=x=>x<=0?0:x>=1?1:1-Math.pow(2,-9*x)*Math.cos(x*13),sortie=x=>1-Math.pow(1-borne(x),3);
const CHARGE=.62; // secondes de tremblement avant l'explosion
// temps de vol : départ sec, ralenti, puis reprise
const vol=t=>t<=0?0:t<.13?t*1.7:t<.62?.221+(t-.13)*.24:.3386+(t-.62)*1.25;
// image complète pour un temps t depuis l'ouverture et c depuis le clic (ou -1)
function image(t,c){if(!gl)return;const r=Math.min(devicePixelRatio||1,2),w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;if(cv.width!=(w*r|0)||cv.height!=(h*r|0)){cv.width=w*r|0;cv.height=h*r|0}
 const large=w>900,asp=w/h,F=.5,ty=Math.tan(F/2),b=c-CHARGE,ch=c>=0?borne(c/CHARGE):0,X=c>=0?vol(b):0;
 const by=calme?0:(1-rebond((t-.15)/1.1))*26+Math.sin(t*1.3)*.22*(c<0?1:0),sort=calme?1:rebond((t-1)/1),Y=(1-sort)*-15.5+(c<0?Math.sin(t*2.1)*.25+.1:0)-ch*(b<0?2.2*ch:0);
 const yaw=-.38+Math.sin(t*.45)*.17+mx*.28+(b>0?sortie(b/1.4)*.55:0),pit=.27-my*.12+(b>0?sortie(b/1.4)*.08:0),cp=Math.cos(pit),dir=[Math.sin(yaw)*cp,Math.sin(pit),Math.cos(yaw)*cp],rt=[Math.cos(yaw),0,-Math.sin(yaw)],up=cross(dir,rt);
 const room=large?.86:borne((h-(ac.querySelector('.haut').offsetHeight+ac.querySelector('.bas').offsetHeight)*.92)/h,.3,1),dist=Math.max(13.6/(ty*asp*(large?.52:1)),11.6/(ty*room))*(b>0?1-.1*sortie(b/.5):1),sk=b>0?Math.max(0,.9-b*1.6):0;
 const ct=[C0[0]+sk*(Math.random()-.5),8.3+sk*(Math.random()-.5),C0[2]],eye=ct.map((v,i)=>v+dir[i]*dist),fy=1/ty,N=Math.max(.5,dist-70),Z=dist+120,hb=ac.querySelector('.haut').offsetHeight,bb=ac.querySelector('.bas').offsetHeight,dx=large?.44:0,dy=large?0:-(hb-bb)/h;
 const vw=[rt[0],up[0],dir[0],0,rt[1],up[1],dir[1],0,rt[2],up[2],dir[2],0,-dot(rt,eye),-dot(up,eye),-dot(dir,eye),1],PJ=[fy/asp,0,0,0,0,fy,0,0,-dx,-dy,(Z+N)/(N-Z),-1,0,0,2*Z*N/(N-Z),0],M=mul(PJ,vw),S=norm(dir.map((v,i)=>v*.55+up[i]*.7-rt[i]*.5)),SM=soleil(S,[1.3,8,1],b>0?30:18);
 const pose=(p,M)=>{gl.useProgram(p.p);const U=p.U;gl.uniformMatrix4fv(U.M,false,M);if(U.SM)gl.uniformMatrix4fv(U.SM,false,SM);if(U.VU)gl.uniform3fv(U.VU,dir);gl.uniform1f(U.X,X);gl.uniform1f(U.Y,Y);gl.uniform1f(U.Q,b<0?1-.13*ch*ch+(c<0?Math.sin(t*2.6)*.006:0):1);gl.uniform1f(U.J,b<0&&c>=0?Math.sin(c*58)*.055*ch:c<0?Math.sin(t*1.1)*.012:0);gl.uniform1f(U.BY,by);return U};
 gl.bindFramebuffer(gl.FRAMEBUFFER,om.fbo);gl.viewport(0,0,om.T,om.T);gl.clearColor(1,1,1,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);pose(O,SM);gl.drawArrays(gl.TRIANGLES,0,nv);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);const U=pose(P,M);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,om.tex);gl.uniform1i(U.D,0);gl.uniform1i(U.TX,1);gl.uniform3fv(U.S,S);gl.uniform3fv(U.E,eye);gl.uniform3fv(U.CI,[1,.95,.86]);gl.uniform3fv(U.SO,[.42,.5,.68]);gl.uniform1f(U.K,0);gl.uniform1f(U.Z,1/om.T);gl.uniform1f(U.A,1);gl.uniform1f(U.W,b>0?Math.max(0,.55-b*3):ch*ch*.3);gl.drawArrays(gl.TRIANGLES,0,nv)}
function boucle(t){if(!ouvert){anim=0;return}anim=requestAnimationFrame(boucle);if(document.hidden)return;const s=(t-t0)/1000,c=tc?(t-tc)/1000:-1;image(Math.max(0,s),c);if(c>=CHARGE&&!revele)boum();if(c>CHARGE+3.1)ferme()}
function boum(){revele=true;ac.classList.add('boum');SFX.boum();SFX.boum(.07);SFX.fan(true);SFX.miaou(.12);for(let i=0;i<34;i++)SFX.clic(.15+Math.random()*1.9,.5);try{navigator.vibrate&&navigator.vibrate([60,30,90])}catch(e){}
 setTimeout(()=>{ac.classList.add('ouvre');app(true)},820)}
// l'application reste inerte tant que l'accueil la recouvre
function app(on){for(const q of document.querySelectorAll('header,main,footer'))q.inert=!on;Fond.off=!on;if(on){Fond.vif();EBS.entre()}}
function ouvre(){if(tc)return;SFX.wake();if(calme||!gl){ouvert=false;ac.classList.add('ouvre');app(true);setTimeout(ferme,450);return}
 tc=performance.now();ac.classList.add('charge');for(let i=0;i<16;i++)SFX.clic(i*.038,.3+i*.05);SFX.tone(70,0,.62,.3,'sawtooth',240)}
function ferme(){ouvert=false;ac.hidden=true;fond.off=true;cancelAnimationFrame(anim);anim=0;if(gl)gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);$('accueilBtn').focus({preventScroll:true})}
function affiche(){ac.hidden=false;ac.className='';tc=0;revele=false;ouvert=true;t0=performance.now();fond.off=false;SFX.hush();app(false);const e=EBS.etape();$('ouvrir').textContent=e?`Reprendre, étape ${e}`:'Ouvrir la boîte';if(gl&&!calme){if(!anim)anim=requestAnimationFrame(boucle)}else image(3,-1);fond.vif()}
// titre en briques
const TEINTES=[['#f08a1c','#f59d35','#e67c10'],['#fff6e6','#ffffff','#f6ead2'],['#d8262b','#e33a3a','#c81d24']];
$('titre').innerHTML='Epic Brick Solver'.split(' ').map((m,i)=>`<span class="mot" aria-hidden="true">${[...m.toUpperCase()].map((l,j)=>{const a=Math.random()*6.283,v=70+Math.random()*60;return`<i style="--c:${TEINTES[i][(j*2)%3]};--e:${i==1?'#2a1a08':'#fff'};--d:${(.1+i*.16+j*.055).toFixed(2)}s;--x:${(Math.cos(a)*v).toFixed(0)}vw;--y:${(Math.sin(a)*v-20).toFixed(0)}vh;--r:${(Math.random()*900-450).toFixed(0)}deg">${l}</i>`}).join('')}</span>`).join('')+'<span class="lu">Epic Brick Solver</span>';
const fond=Object.assign(Object.create(Fond),{i:7,libre:true,vue:()=>[mx*.25,-.1+my*.1],r:0,t0:0,off:false});fond.init($('afond'),calme);
try{prepare()}catch(e){console.warn(e);gl=null}
$('ouvrir').onclick=ouvre;cv.onclick=ouvre;$('accueilBtn').onclick=()=>{SFX.wake();SFX.tap();affiche()};
addEventListener('pointermove',e=>{if(!ouvert||tc||e.pointerType=='touch')return;mx+=((e.clientX/innerWidth*2-1)-mx)*.12;my+=((e.clientY/innerHeight*2-1)-my)*.12});
addEventListener('resize',()=>{if(ouvert&&calme)image(3,-1);fond.peint()});
EBS.image=image;affiche();
}
