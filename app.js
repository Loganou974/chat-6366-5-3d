{
const $=i=>document.getElementById(i),H=.72,cv=$('gl'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let cur=0,tab='3',ghost=true,ng=0,yaw=-Math.PI/4,pit=.82,zoom=1,lift=0,n=0,cy=2,rad=8,tgt=null;
const mem={get(){try{return +localStorage.getItem('chat6366')||0}catch(e){return 0}},set(v){try{localStorage.setItem('chat6366',v)}catch(e){}}};
// --- géométrie
// sommets : position 3, normale 3, bords 4, couleur 3, état 1, occlusion 1
let V=new Float32Array(1<<20),vi=0,AO=1,OC=new Set(),LY=0,CUL=false,BAS=false,TAG=0,TAGS=null;
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],norm=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)};
const NO=[1,1,1,1],UN=[1,1,1,1];
function vert(p,m,e,c,f,o=AO){if(vi+15>V.length){const b=new Float32Array(V.length*2);b.set(V);V=b}V[vi]=p[0];V[vi+1]=p[1];V[vi+2]=p[2];V[vi+3]=m[0];V[vi+4]=m[1];V[vi+5]=m[2];V[vi+6]=e[0];V[vi+7]=e[1];V[vi+8]=e[2];V[vi+9]=e[3];V[vi+10]=c[0];V[vi+11]=c[1];V[vi+12]=c[2];V[vi+13]=f;V[vi+14]=o;vi+=15;if(TAGS)TAGS.push(TAG)}
// l : traits de bord à dessiner [ab, bc, cd, da] ; o : occlusion aux quatre coins ; inv : face tournée vers l'intérieur
function quad(a,b,c,d,mid,k,f,l,o,inv){let m=norm(cross(sub(c,a),sub(d,b)));const g=[0,1,2].map(i=>(a[i]+b[i]+c[i]+d[i])/4);if(dot(m,sub(g,mid))<0!=!!inv)m=m.map(v=>-v);
 const q=[[a,0,0],[b,1,0],[c,1,1],[d,0,1]];for(const i of[0,1,2,0,2,3]){const[p,u,v]=q[i];vert(p,m,[l[3]?u:1,l[0]?v:1,l[1]?1-u:1,l[2]?1-v:1],k,f,o?o[i]:AO)}}
// cases occupées, étage par étage : sert aux ombres de contact et à ne pas dessiner ce qui est caché
function occ(l){const S=new Set();for(const[q,pos]of l)for(const e of q.c){if(e.w||pos&&pos[e[10]-1]>=k)continue;const y=q.y+e[9];S.add(e[0]+'.'+e[1]+'.'+y);if(e[5]>=2)S.add(e[0]+'.'+e[1]+'.'+(y+1))}return S}
STEPS.forEach((s,i)=>s.num=i);
const plein=e=>e[4]==1&&e[5]==1&&!e[6]&&!e[7]&&!e.w,COIN=[1,.8,.64,.52];
// cylindre vertical creux sous une brique
function tube(x,z,y0,y1,R,k,f){const N=12,n=k.map(v=>v*.5);for(let i=0;i<N;i++){const[a,b]=[i,i+1].map(j=>[Math.cos(j/N*6.2832),Math.sin(j/N*6.2832)]),P=(a,y,q=R)=>[x+a[0]*q,y,z+a[1]*q],m=a=>[a[0],0,a[1]],B=[0,-1,0],r=R*.62;
 vert(P(a,y0),m(a),NO,k,f,.85);vert(P(b,y0),m(b),NO,k,f,.85);vert(P(b,y1),m(b),NO,k,f,.35);vert(P(a,y0),m(a),NO,k,f,.85);vert(P(b,y1),m(b),NO,k,f,.35);vert(P(a,y1),m(a),NO,k,f,.35);
 for(const[p,q]of[[P(a,y0),.0],[P(b,y0),0],[P(b,y0,r),0],[P(a,y0),0],[P(b,y0,r),0],[P(a,y0,r),0]])vert(p,B,NO,k,f,1);if(R>.2){vert([x,y0+.002,z],B,NO,n,f,.4);vert(P(a,y0+.002,r),B,NO,n,f,.4);vert(P(b,y0+.002,r),B,NO,n,f,.4)}else{vert([x,y0,z],B,NO,k,f,1);vert(P(a,y0,r),B,NO,k,f,1);vert(P(b,y0,r),B,NO,k,f,1)}}}
const D={r:[1,0],l:[-1,0],f:[0,1],b:[0,-1]};
const SH=[1,.84,1.1,.92,.76];
function piece(e,y0,off,f,own){const[r,c,kc,d,ti,to,bi,bo,st,dy,id,sh]=e,k=COL[kc].map(v=>Math.min(1,v*SH[sh%5]+(sh%5==2?.03:0))),x=e.px??c-9,z=r-10+off,y=y0+dy*H,[dx,dz]=D[d],Y=LY+dy,pl=plein(e);
 const ce=(o,l)=>(r+dz*o+dx*l)+'.'+(c+dx*o-dz*l),cle=(o,l)=>ce(o,l)+':'+dy+':'+id,nb=(o,l)=>id>0&&own.has(cle(o,l)),oc=(o,l,h)=>OC.has(ce(o,l)+'.'+(Y+h));
 const C4=[[-1,0],[0,1],[1,0],[0,-1]],I=C4.map(q=>nb(...q)),s=I.map(v=>v?.5:.465),W=e.w||1,t=.11,si=s.map((v,i)=>v-(I[i]?0:t));
 const pt=(s,o,l,h)=>{const a=o<0?-s[0]:s[2],b=(l<0?-s[3]:s[1])*W;return[x+dx*a-dz*b,y+h*H,z+dz*a+dx*b]},P=(o,l,h)=>pt(s,o,l,h),K4=[[-1,-1],[-1,1],[1,1],[1,-1]];
 const A=K4.map(([o,l])=>P(o,l,o<0?bi:bo)),B=K4.map(([o,l])=>P(o,l,o<0?ti:to)),m=[x,y+(ti+to+bi+bo)/4*H,z],L=I.map(v=>!v);
 quad(...B,m,k,f,L,pl?K4.map(([o,l])=>COIN[oc(o,0,1)+oc(0,l,1)+oc(o,l,1)]):0);
 const cache=CUL&&oc(0,0,-1);
 if(bi!=bo||e.w||BAS)quad(...A,m,k,f,L);else if(!cache){const h=bi+.62,n=k.map(v=>v*.72),a=K4.map(([o,l])=>pt(si,o,l,bi)),b=K4.map(([o,l])=>pt(si,o,l,h));
  for(let i=0;i<4;i++){if(I[i])continue;const j=(i+1)%4;quad(A[i],A[j],a[j],a[i],[x,y+bi*H+1,z],k,f,[1,0,1,0]);quad(a[i],a[j],b[j],b[i],[x,y+(bi+.3)*H,z],n,f,[0,0,0,0],[.8,.8,.3,.3],1)}
  quad(...b,[x,y+h*H+1,z],n,f,[0,0,0,0],[.34,.34,.34,.34])}
 for(let i=0;i<4;i++){if(e.w&&(i==1||I[i]))continue;if(I[i]&&pl&&own.has(cle(...C4[i])+'p'))continue;const j=(i+1)%4,v=!I[i]&&oc(...C4[i],0),q=oc(...C4[i],-1);quad(A[i],A[j],B[j],B[i],m,k,f,[1,L[j],1,L[(i+3)%4]],v?[.3,.3,.6,.6]:q?[.6,.6,1,1]:[.85,.85,1,1])}
 if(st&&!(CUL&&oc(0,0,1))){const t=y+ti*H,h=t+.24,R=.29,N=BAS?8:14;for(let i=0;i<N;i++){const a=i/N*6.2832,b=(i+1)/N*6.2832,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
  const p=[x+ca*R,t,z+sa*R],q=[x+cb*R,t,z+sb*R],p2=[p[0],h,p[2]],q2=[q[0],h,q[2]],na=[ca,0,sa],nb=[cb,0,sb],up=[0,1,0],rim=[0,1,1,1];
  vert(p,na,NO,k,f,.3);vert(q,nb,NO,k,f,.3);vert(q2,nb,NO,k,f,1);vert(p,na,NO,k,f,.3);vert(q2,nb,NO,k,f,1);vert(p2,na,NO,k,f,1);
  vert([x,h,z],up,NO,k,f,1);vert(p2,up,rim,k,f,1);vert(q2,up,rim,k,f,1)}}}
// tubes sous une pièce : gros entre quatre plots, fins sous les pièces d'un plot de large
function tubes(g,y0,off,f){const S=new Map(g.filter(e=>e[6]==e[7]&&!e.w).map(e=>[e[0]+'.'+e[1],e])),a=(r,c)=>S.has(r+'.'+c),gros=(r,c)=>a(r,c)&&a(r+1,c)&&a(r,c+1)&&a(r+1,c+1);
 for(const e of S.values()){const[r,c]=e;if(CUL&&OC.has(r+'.'+c+'.'+(LY+e[9]-1)))continue;const y=y0+(e[9]+e[6])*H,k=COL[e[2]].map(v=>Math.min(1,v*SH[(e[11]||0)%5])),T=(x,z,R)=>tube(x-9,z-10+off,y+.05,y+.62*H,R,k,f);
  if(gros(r,c))T(c+.5,r+.5,.31);if(a(r,c+1)&&!gros(r,c)&&!gros(r-1,c))T(c+.5,r,.12);if(a(r+1,c)&&!gros(r,c)&&!gros(r,c-1))T(c,r+.5,.12)}}
function ball(y,off,z0,cup,f){const R=cup?.6:.46,N=16,M=10,k=COL.O,u=NO,pt=(i,j)=>{const a=i/N*6.2832,b=(j/M*(cup?.62:1)-.5)*3.1416;return[Math.cos(b)*Math.cos(a),Math.sin(b),Math.cos(b)*Math.sin(a)]};
 for(let i=0;i<N;i++)for(let j=0;j<M;j++){const q=[pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1)];for(const t of[0,1,2,0,2,3])vert([-.42+q[t][0]*R,y+q[t][1]*R,z0+off+q[t][2]*R],q[t],u,k,f)}}
// rang de chute de chaque pièce, de l'arrière vers l'avant ; un bloc à assembler tombe d'un coup
function ranks(s){const N=s.g.length,o=s.g.map((g,i)=>[i,g.reduce((a,e)=>a+e[0]+e[1]*.05+e[9]*100,0)/(g.length||1)]).sort((a,b)=>a[1]-b[1]),R=[];o.forEach(([i],j)=>R[i]=s.ball||N<2?0:j/(N-1));return R}
// micro-étapes : ordre de pose des pièces d'une couche ; k = nombre de pièces posées
function order(s){const o=s.g.map((g,i)=>i).filter(i=>s.g[i].length);if(s.ball)return o;const w=s.g.map(g=>g.reduce((a,e)=>a+e[0]+e[1]*.05+e[9]*100,0)/(g.length||1));return o.sort((a,b)=>w[a]-w[b])}
const mi=()=>G.m&&STEPS[cur].p!='f',nb=()=>order(STEPS[cur]).length;
// plots de côté : centres [y, z] sur la face droite d'une pièce de rotule
function knobs(x0,C,f,x1=x0+.23,R=.27){const N=10,k=COL.O;for(const[y,z]of C)for(let i=0;i<N;i++){const[a,b]=[i,i+1].map(j=>[Math.cos(j/N*6.2832),Math.sin(j/N*6.2832)]),P=(a,x)=>[x,y+a[0]*R,z+a[1]*R],n=a=>[0,a[0],a[1]],X=[1,0,0],rim=[.05,1,1,1];
 vert(P(a,x0),n(a),NO,k,f);vert(P(b,x0),n(b),NO,k,f);vert(P(b,x1),n(b),NO,k,f);vert(P(a,x0),n(a),NO,k,f);vert(P(b,x1),n(b),NO,k,f);vert(P(a,x1),n(a),NO,k,f);vert([x1,y,z],X,NO,k,f);vert(P(a,x1),X,rim,k,f);vert(P(b,x1),X,rim,k,f)}}
// dessous creux d'une 2x2 couchée, avec son tube central
function creux(x,y,z,f){const h=1.5*H,w=.965,t=.13,k=COL.O,n=k.map(v=>v*.42),o=x+.48,P=(a,b,q)=>[q,y+b*h,z+a*w],p=(a,b,q)=>[q,y+b*(h-t),z+a*(w-t)],M=[x+.3,y,z],K=[[-1,-1],[1,-1],[1,1],[-1,1]];
 for(let i=0;i<4;i++){const a=K[i],b=K[(i+1)%4];quad(P(...a,x),P(...b,x),p(...b,x),p(...a,x),M,k,f,[1,0,1,0]);quad(p(...a,x),p(...b,x),p(...b,o),p(...a,o),M,n,f,[0,1,0,1])}
 quad(p(-1,-1,o),p(1,-1,o),p(1,1,o),p(-1,1,o),[o+1,y,z],n,f,[0,0,0,0]);knobs(o,[[y,z]],f,x+.03,.33)}
function step(s,y0,off,f0,st,pos){let f=f0;LY=s.y;const R=st?ranks(s):0,own=new Set();for(const e of s.c){const q=e[0]+'.'+e[1]+':'+e[9]+':'+e[10];own.add(q);if(plein(e))own.add(q+'p')}
 s.g.forEach((g,i)=>{const q=pos?pos[i]:0;if(pos&&q>=k||!g.length||BAS)return;tubes(g,y0+s.y*H,off,pos?(q==k-1?1:2):R?1+.45*(R[i]||0):f)});
 for(const e of s.c){const q=pos?pos[e[10]-1]:0;if(pos&&q>=k)continue;TAG=s.num*100+e[10];piece(e,y0+s.y*H,off,pos?(q==k-1?1:2):R?1+.45*(R[e[10]-1]||0):f,own)}if(s.ball){const u=s.ball=='cup',z=off+(u?1.5:-.5),y=y0+s.y*H,m=y+(u?-.5:.5)*H,Q=[[m-.5,z-.5],[m-.5,z+.5],[m+.5,z-.5],[m+.5,z+.5]],ff=i=>pos?(i==k-1?1:2):f;
 [[-1.535,[[y+.5*H,z-.5]]],[-1.535,[[y+.5*H,z+.5]]],[-.8,Q],[-.08,Q]].forEach(([x,C],i)=>{if(pos&&i>=k)return;TAG=s.num*100+i+1;knobs(x,C,ff(i));if(i>1)creux(x-.675,m,z,ff(i))})}if(pos&&k<s.g.length)return;if(s.ball)TAG=s.num*100+4;if(s.ball=='cup')ball(y0+(s.y+1)*H+.68,off,1.5,1,f);if(s.ball=='ball')ball(y0-.3,off,-.5,0,f)}
// --- WebGL
const gl=cv.getContext('webgl',{antialias:true,alpha:true});let pr,om,buf,bufA,fbo,tex;const TO=matchMedia('(max-width:700px)').matches?1280:1792,ATT=[['p',3],['m',3],['u',4],['c',3],['f',1],['o',1]];
if(!gl)$('err').hidden=false;else{const N=ATT.map(a=>a[0]);pr=compile(gl,VS,FS,N);om=compile(gl,VS,FS_OMBRE,N);buf=gl.createBuffer();bufA=gl.createBuffer();ATT.forEach((a,i)=>gl.enableVertexAttribArray(i));gl.enable(gl.DEPTH_TEST);
 tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,TO,TO,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const[a,b]of[['MIN_FILTER','NEAREST'],['MAG_FILTER','NEAREST'],['WRAP_S','CLAMP_TO_EDGE'],['WRAP_T','CLAMP_TO_EDGE']])gl.texParameteri(gl.TEXTURE_2D,gl['TEXTURE_'+a],gl[b]);
 fbo=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);const rb=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,rb);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,TO,TO);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,rb);gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
function lie(b){gl.bindBuffer(gl.ARRAY_BUFFER,b);let o=0;ATT.forEach(([a,s],i)=>{gl.vertexAttribPointer(i,s,gl.FLOAT,false,60,o);o+=s*4})}
let GV=new Float32Array(0),gk=-2,mvp=null,nA=0;
const part=p=>STEPS.filter(q=>q.p==p);
// chat complet : sert à la dernière étape et à l'aperçu
function complet(ft,cul=true){CUL=cul;OC=occ(part('b').map(q=>[q]));for(const q of part('b'))step(q,0,0,2);OC=occ(part('h').map(q=>[q]));for(const q of part('h'))step(q,7.45*H,2,ft)}
function apercu(){if(!gl)return;vi=0;complet(2);nA=vi/15;gl.bindBuffer(gl.ARRAY_BUFFER,bufA);gl.bufferData(gl.ARRAY_BUFFER,V.subarray(0,vi),gl.STATIC_DRAW);draw()}
// chat complet pièce par pièce, en version légère, pour l'accueil
function fabrique(){vi=0;BAS=true;TAGS=[];complet(2,false);const r={data:V.slice(0,vi),tags:TAGS};BAS=false;TAGS=null;vi=0;return r}
function build(){vi=0;const s=STEPS[cur],av=STEPS.filter((q,i)=>q.p==s.p&&i<cur).map(q=>[q]);let top=0,bot=0;
 if(s.p=='f'){complet(1);top=22*H}
 else{let pos=0;if(mi()){pos=[];order(s).forEach((i,j)=>pos[i]=j)}CUL=false;OC=occ([...(ghost?av:[]),[s,pos]]);step(s,0,0,1,!pos,pos);top=(s.y+2)*H;if(!ghost)bot=s.y*H}
 const A=V.slice(0,vi);n=vi/15;
 // le fantôme ne change pas d'une brique à l'autre : on le garde
 const key=ghost&&s.p!='f'?cur:-1;if(key!=gk){vi=0;if(key>=0){CUL=true;OC=occ(av);for(const[q]of av)step(q,0,0,0)}GV=V.slice(0,vi);gk=key}ng=GV.length/15;
 cy=(top+bot)/2;rad=s.p=='f'?11.8:s.p=='b'?7.8:Math.max(8.2,Math.hypot(7,top/2));
 if(gl){gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,A.byteLength+GV.byteLength,gl.STATIC_DRAW);gl.bufferSubData(gl.ARRAY_BUFFER,0,A);gl.bufferSubData(gl.ARRAY_BUFFER,A.byteLength,GV)}}
const mul=(a,b)=>{const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)o[j*4+i]+=a[k*4+i]*b[j*4+k];return o};
// même orientation pour le modèle et l'aperçu
function camera(c,rad,asp,room,zm){const F=.5,fy=1/Math.tan(F/2),dist=rad/Math.sin(F/2)/Math.min(asp,room)*zm*.92,cp=Math.cos(pit),dir=[Math.sin(yaw)*cp,Math.sin(pit),Math.cos(yaw)*cp],rt=[Math.cos(yaw),0,-Math.sin(yaw)],up=cross(dir,rt),eye=c.map((v,i)=>v+dir[i]*dist);
 const vw=[rt[0],up[0],dir[0],0,rt[1],up[1],dir[1],0,rt[2],up[2],dir[2],0,-dot(rt,eye),-dot(up,eye),-dot(dir,eye),1],N=Math.max(1,dist-40),Z=dist+60,P=[fy/asp,0,0,0,0,fy,0,0,0,0,(Z+N)/(N-Z),-1,0,0,2*Z*N/(N-Z),0];
 return{M:mul(P,vw),eye,S:norm(dir.map((v,i)=>v*.62+up[i]*.62-rt[i]*.5))}}
function soleil(S,c,R){const a=norm(cross(Math.abs(S[1])>.98?[0,0,1]:[0,1,0],S)),b=cross(S,a),q=(v,g)=>v.map(x=>x*g);const X=q(a,1/R),Y=q(b,1/R),Z=q(S,-1/(R*1.6));return new Float32Array([X[0],Y[0],Z[0],0,X[1],Y[1],Z[1],0,X[2],Y[2],Z[2],0,-dot(X,c),-dot(Y,c),-dot(Z,c),1])}
function uni(U,M,SM,a){gl.uniformMatrix4fv(U.M,false,M);if(U.SM)gl.uniformMatrix4fv(U.SM,false,SM);gl.uniform1f(U.L,STEPS[cur].p=='f'?7:mi()?2.4:4);gl.uniform1f(U.T,a?1:T);gl.uniform1f(U.Q,a?1:sq)}
function draw(){if(!gl||tab!='3')return;const r=Math.min(devicePixelRatio||1,2),w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
 if(cv.width!=(w*r|0)||cv.height!=(h*r|0)){cv.width=w*r|0;cv.height=h*r|0}
 const f=STEPS[cur].p=='f',c=[shk*(Math.random()-.5),cy+shk*(Math.random()-.5),0],C=camera(c,rad,w/h,Math.max(.5,(h-140)/h),zoom),SM=soleil(C.S,[0,cy,0],f?14.5:Math.max(11.5,rad+2.5));mvp=C.M;
 lie(buf);gl.disable(gl.BLEND);gl.depthFunc(gl.LESS);
 gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.viewport(0,0,TO,TO);gl.clearColor(1,1,1,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(om.p);uni(om.U,SM,SM);gl.drawArrays(gl.TRIANGLES,0,n+ng);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 const U=pr.U;gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(pr.p);gl.bindTexture(gl.TEXTURE_2D,tex);gl.uniform1i(U.D,0);
 const lu=hex(FOND[Fond.i][0][3]),mc=hex(FOND[Fond.i][0][1]);gl.uniform3fv(U.CI,lu.map(v=>.55+v*.45));gl.uniform3fv(U.SO,mc.map(v=>.3+v*.5));
 uni(U,C.M,SM);gl.uniform3fv(U.S,C.S);gl.uniform3fv(U.E,C.eye);gl.uniform1f(U.K,mi()?1:0);gl.uniform1f(U.W,wh);gl.uniform1f(U.Z,1/TO);gl.uniform1f(U.A,1);gl.drawArrays(gl.TRIANGLES,0,n);
 // fantôme : profondeur d'abord, couleur translucide ensuite, pour ne voir que l'enveloppe
 if(ng){gl.colorMask(false,false,false,false);gl.drawArrays(gl.TRIANGLES,n,ng);gl.colorMask(true,true,true,true);gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthFunc(gl.LEQUAL);gl.uniform1f(U.A,.56);gl.drawArrays(gl.TRIANGLES,n,ng);gl.depthFunc(gl.LESS);gl.disable(gl.BLEND)}
 // aperçu du chat fini, en haut à droite
 const on=!f&&G.ap;if(on&&nA){const p=$('cadre'),q=p.offsetWidth,x=(p.offsetLeft)*r,y=cv.height-(p.offsetTop+q)*r,A=camera([1.1,8,0],12.4,1,1,1);gl.enable(gl.SCISSOR_TEST);gl.viewport(x,y,q*r,q*r);gl.scissor(x,y,q*r,q*r);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);lie(bufA);uni(U,A.M,SM,1);gl.uniform3fv(U.E,A.eye);gl.uniform1f(U.K,0);gl.uniform1f(U.W,0);gl.uniform1f(U.Z,0);gl.uniform1f(U.A,1);gl.drawArrays(gl.TRIANGLES,0,nA);gl.disable(gl.SCISSOR_TEST)}}
// --- boucle d'animation : elle ne tourne que s'il se passe quelque chose
let T=1,dur=1,sq=1,sv=0,wh=0,shk=0,spin=0,dance=0,run=0,prev=0;
function tick(t){const dt=Math.max(.001,Math.min(.05,(t-prev)/1000||.016));prev=t;
 if(T<1){T=Math.min(1,T+dt/dur);if(one&&T>=.35)T=1;if(T==1&&!still&&mi()){sv-=.35;const c=where();if(c)FX.burst(c[0],c[1],[css(c[2]),'#fff'],9,.45)}else if(T==1&&!still){sv-=STEPS[cur].p=='f'?2.6:.9;if(STEPS[cur].p=='f'){shk=.35;SFX.boum()}}}
 if(tgt){const k=1-Math.pow(.00002,dt);yaw+=(tgt[0]-yaw)*k;pit+=(tgt[1]-pit)*k;if(Math.abs(tgt[0]-yaw)+Math.abs(tgt[1]-pit)<.004){[yaw,pit]=tgt;tgt=null}}
 if(spin>0){const k=Math.min(spin,dt*5.2);yaw+=k;spin-=k}
 if(dance>0){dance-=dt;const b=(8-dance)*Math.PI*4;yaw+=Math.sin(b/4)*dt*2.6;sq=1+Math.sin(b)*.07;sv=0;if(Math.random()<dt*3)FX.heart(cv.clientWidth/2,cv.clientHeight*.45);if(dance<=0){dance=0;sq=1;show0()}}
 else{sv+=((1-sq)*260-sv*13)*dt;sq=Math.max(.7,Math.min(1.35,sq+sv*dt));if(Math.abs(1-sq)+Math.abs(sv)<.004){sq=1;sv=0}}
 wh=Math.max(0,wh-dt*2.6);shk=shk<.01?0:shk*Math.pow(.002,dt);draw();
 const fx=FX.busy();FX.tick(dt);
 run=T<1||tgt||spin>0||dance>0||sq!=1||sv||wh||shk||fx||FX.busy()?requestAnimationFrame(tick):0}
function wake(){if(!run){prev=performance.now();run=requestAnimationFrame(tick)}}
let one=false;
function go(){const s=STEPS[cur],m=mi();one=m||s.p=='f'||!!s.ball;dur=still?.001:m?.75:s.p=='f'?1.9:s.ball?1.4:Math.min(2.6,.75+s.g.length*.07);T=still?1:0;
 if(m){SFX.drop([still?0:.35*dur]);SFX.tone(SFX.note((k-1)%15),.35*dur,.16,.07,'triangle')}
 else if(tab=='3'&&!still)SFX.drop(s.p=='f'?[]:(s.ball?[0]:ranks(s)).map(d=>(d*.65+.35)*dur).sort((a,b)=>a-b));else SFX.hush();wake()}
// centre à l'écran de la brique en cours
function where(){const s=STEPS[cur],g=s.g[order(s)[k-1]];if(!g||!mvp||tab!='3')return;const a=i=>g.reduce((t,e)=>t+e[i],0)/g.length,v=[a(1)-9,(s.y+1+a(9))*H,a(0)-10,1],o=[0,1,3].map(i=>v.reduce((t,x,j)=>t+x*mvp[j*4+i],0));return[(o[0]/o[2]+1)/2*cv.clientWidth,(1-o[1]/o[2])/2*cv.clientHeight,g[0][2]]}
function view(y,p){while(yaw-y>Math.PI)yaw-=2*Math.PI;while(y-yaw>Math.PI)yaw+=2*Math.PI;zoom=1;if(still){yaw=y;pit=p}else tgt=[y,p];SFX.tap();wake()}
// --- plan vu de dessus
const css=k=>`rgb(${COL[k].map(v=>v*255|0)})`;
const FR={b:[5,15,5,18],h:[5,15,3,15]};
function cells(x,s,X,Y,S,r0,c0,gh){const own=new Map(),O=!gh&&mi()?order(s):0,on=O?new Set(O.slice(0,k).map(i=>i+1)):0;for(const e of s.c)if(!on||on.has(e[10]))own.set(e[0]+'.'+e[1],e);const T=[...own.values()];
 for(const e of T){const a=X+(e[1]-c0)*S,b=Y+(e[0]-r0)*S;x.fillStyle=`rgb(${COL[e[2]].map(v=>Math.min(255,v*255*(gh?1:SH[(e[11]||0)%5]))|0)})`;x.fillRect(a,b,S+.5,S+.5);x.strokeStyle=e[2]=='K'?'#999':'#2a1a08aa';x.lineWidth=1.2;
  if(e[8]){x.beginPath();x.arc(a+S/2,b+S/2,S*.27,0,7);x.stroke()}
  else if(e[4]!=e[5]){const[dx,dz]=D[e[3]],m=[a+S/2,b+S/2],q=S*.27;x.lineWidth=2;x.beginPath();x.moveTo(m[0]-dx*q,m[1]-dz*q);x.lineTo(m[0]+dx*q,m[1]+dz*q);x.lineTo(m[0]+dx*q*.2-dz*q*.6,m[1]+dz*q*.2+dx*q*.6);x.moveTo(m[0]+dx*q,m[1]+dz*q);x.lineTo(m[0]+dx*q*.2+dz*q*.6,m[1]+dz*q*.2-dx*q*.6);x.stroke()}}
 x.strokeStyle='#160c02';x.lineWidth=Math.max(2,S*.1);x.lineCap='round';x.beginPath();
 for(const e of T){const a=X+(e[1]-c0)*S,b=Y+(e[0]-r0)*S,df=(i,j)=>{const o=own.get((e[0]+i)+'.'+(e[1]+j));return!o||o[10]!=e[10]||!e[10]};
  if(df(-1,0)){x.moveTo(a,b);x.lineTo(a+S,b)}if(df(1,0)){x.moveTo(a,b+S);x.lineTo(a+S,b+S)}if(df(0,-1)){x.moveTo(a,b);x.lineTo(a,b+S)}if(df(0,1)){x.moveTo(a+S,b);x.lineTo(a+S,b+S)}}x.stroke();
 if(O){x.strokeStyle='#006bff';x.lineWidth=Math.max(4,S*.2);x.beginPath();const g=s.g[O[k-1]];for(const e of g){const a=X+(e[1]-c0)*S,b=Y+(e[0]-r0)*S,no=(i,j)=>!g.some(o=>o[0]==e[0]+i&&o[1]==e[1]+j);if(no(-1,0)){x.moveTo(a,b);x.lineTo(a+S,b)}if(no(1,0)){x.moveTo(a,b+S);x.lineTo(a+S,b+S)}if(no(0,-1)){x.moveTo(a,b);x.lineTo(a,b+S)}if(no(0,1)){x.moveTo(a+S,b);x.lineTo(a+S,b+S)}}x.stroke()}return T}
function plan(){if(tab!='p')return;const s=STEPS[cur],p=$('plan'),r=Math.min(devicePixelRatio||1,2),w=p.clientWidth,h=p.clientHeight;p.width=w*r;p.height=h*r;const x=p.getContext('2d');x.scale(r,r);
 const[r0,r1,c0,c1]=FR[s.p],S=Math.min((w-50)/(c1-c0+1),(h-150)/(r1-r0+1),48),X=(w-S*(c1-c0+1))/2-12,Y=80+(h-150-S*(r1-r0+1))/2,pv=STEPS[cur-1];
 if(ghost&&pv&&pv.p==s.p){x.globalAlpha=.5;cells(x,pv,X,Y,S,r0,c0,1);x.globalAlpha=1}
 const T=cells(x,s,X,Y,S,r0,c0);
 x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.font='500 14px Fredoka,sans-serif';const mx=X+S*(9.5-c0);x.fillText('Arrière',mx,Y-13);x.fillText('Avant',mx,Y+S*(r1-r0+1)+14);
 for(let q=r0;q<=r1;q++){const k=T.filter(e=>e[0]==q).length;if(k)x.fillText(k,X+S*(c1-c0+1)+15,Y+(q-r0+.5)*S)}}
// liste des pièces de la couche
const li=(i,n,d)=>`<li><button data-i="${i}" aria-label="${n} fois ${nom(STEPS[cur],i)}">${d}<b>x${n}</b></button></li>`;
function parts(s){if(s.ball)return li(0,2,isoP(0))+li(2,1,dess([[0,0,1],[0,1,1],[1,0,1],[1,1,1]],'O'))+li(3,1,isoP(s.ball=='cup'?3:4));const m=new Map();for(const[gi,g]of(s.g||[]).entries()){if(!g.length)continue;let best='';let B;let q=g.map(e=>[e[0],e[1],e[8]?1:e[4]!=e[5]?2:0]);
  for(let t=0;t<4;t++){q=q.map(([a,b,c])=>[b,-a,c]);const a0=Math.min(...q.map(v=>v[0])),b0=Math.min(...q.map(v=>v[1])),z=q.map(([a,b,c])=>[a-a0,b-b0,c]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]),w=Math.max(...z.map(v=>v[1])),k=String(w).padStart(2,'0')+z.join('|');if(k>best){best=k;B=z}}
  const k=g[0][2]+best;m.has(k)?m.get(k).n++:m.set(k,{n:1,z:B,c:g[0][2],i:gi})}
 return[...m.values()].sort((a,b)=>b.z.length-a.z.length).map(({n,z,c,i})=>li(i,n,dess(z,c))).join('')}
function dess(z,c){const w=Math.max(...z.map(v=>v[1]))+1,h=Math.max(...z.map(v=>v[0]))+1,u=13,has=(a,b)=>z.some(v=>v[0]==a&&v[1]==b);let d='';for(const[a,b]of z){if(!has(a-1,b))d+=`M${b*u} ${a*u}h${u}`;if(!has(a+1,b))d+=`M${b*u} ${a*u+u}h${u}`;if(!has(a,b-1))d+=`M${b*u} ${a*u}v${u}`;if(!has(a,b+1))d+=`M${b*u+u} ${a*u}v${u}`}
 const ln=c=='K'?'#aaa':'#2a1a08';return`<svg width="${w*u+4}" height="${h*u+4}" viewBox="-2 -2 ${w*u+4} ${h*u+4}" aria-hidden="true">${z.map(([a,b,t])=>`<rect x="${b*u}" y="${a*u}" width="${u+.4}" height="${u+.4}" fill="${css(c)}"/>`+(t==1?`<circle cx="${b*u+u/2}" cy="${a*u+u/2}" r="3.6" fill="none" stroke="${ln}"/>`:t==2?`<path d="M${b*u+3} ${a*u+u-3}L${b*u+u-3} ${a*u+3}" stroke="${ln}"/>`:'')).join('')}<path d="${d}" style="stroke:var(--cerne)" stroke-width="2" stroke-linecap="round" fill="none"/></svg>`}
// pièces de la rotule en perspective : 0 = 1x1 à plot latéral, 2 = plaque, 3 = à coupelle, 4 = à boule
function isoP(t){const S=t?13:21,pl=t>0,w=pl?.72:1,d=pl?2:1,h=pl?2:.75,P=(x,y,z)=>[(x-z)*.866*S,((x+z)*.5-y)*S],T=a=>a.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' '),L='stroke="#2a1a08" stroke-width="1.4" stroke-linejoin="round"',A='#f0902a',B='#c96d12',C='#a4560b',
 pg=(a,f)=>`<polygon points="${T(a)}" fill="${f}" ${L}/>`,cir=(f,e)=>{const a=[];for(let i=0;i<20;i++)a.push(f(Math.cos(i*.31416)*.28,Math.sin(i*.31416)*.28,e));return a},
 plot=f=>{let o='';for(let i=0;i<=6;i++)o+=`<polygon points="${T(cir(f,i*.04))}" fill="${B}" stroke="${i<6?C:'#2a1a08'}" stroke-width="1.2"/>`;return o+`<polygon points="${T(cir(f,.24))}" fill="${A}" ${L}/>`};
 let o='';const c=P(w/2,0,d/2);if(t==4)o+=`<circle cx="${c[0]}" cy="${c[1]+S*.62}" r="${S*.5}" fill="${B}" ${L}/>`;
 o+=pg([P(0,h,0),P(w,h,0),P(w,h,d),P(0,h,d)],A)+pg([P(0,0,d),P(w,0,d),P(w,h,d),P(0,h,d)],B)+pg([P(w,0,0),P(w,0,d),P(w,h,d),P(w,h,0)],C);
 if(pl)for(const[y,z]of[[1.5,.5],[.5,.5],[1.5,1.5],[.5,1.5]])o+=plot((a,b,e)=>P(w+e,y+a,z+b));else o+=plot((a,b,e)=>P(w+e,h/2+a,.5+b))+plot((a,b,e)=>P(.5+a,h+e,.5+b));
 if(t==3){const q=P(w/2,h,d/2),R=S*.62,y=q[1]-R*.95;o+=`<path d="M${q[0]-R} ${y}A${R} ${R} 0 0 0 ${q[0]+R} ${y}Z" fill="${B}" ${L}/><ellipse cx="${q[0]}" cy="${y}" rx="${R}" ry="${R*.42}" fill="${C}" ${L}/>`}
 const x0=-d*.866*S-2,x1=(w+.26)*.866*S+3,y0=-h*S-(t==3?S*.9:t?2:S*.3)-2,y1=(w+d)*.5*S+(t==4?S*.55:0)+4;return`<svg width="${(x1-x0).toFixed(0)}" height="${(y1-y0).toFixed(0)}" viewBox="${x0.toFixed(1)} ${y0.toFixed(1)} ${(x1-x0).toFixed(1)} ${(y1-y0).toFixed(1)}" aria-hidden="true">${o}</svg>`}
// explication affichée quand on touche une brique
function expl(s,i){const g=s.g[i],n=g.length;if(s.ball)return i<2?"Petite brique avec un plot dessus et un plot sur le côté. Le plot de côté tient la 2x2 couchée.":i<3?"Une 2x2 orange ordinaire, la même que dans les autres couches. Couche-la : son creux s'emboîte sur les plots de côté des deux 1x1.":s.ball=='cup'?"Une 2x2 couchée avec une coupelle, à placer vers le haut. Elle s'emboîte sur la 2x2 précédente et recevra la boule de la tête.":"Une 2x2 couchée avec une boule, à placer vers le bas. Elle s'emboîte sur la 2x2 précédente et ira dans la coupelle du corps.";
 const pl=g.filter(e=>e[8]).length;
 if(g.some(e=>e[6]!=e[7]))return"Plots sur le dessus, dessous en biais. Le côté en biais dépasse dans le vide.";
 if(g.some(e=>e[4]!=e[5]))return pl?"Un plot d'un côté, une pente de l'autre. La pente descend vers l'extérieur de la pièce, comme sur la 3D.":"Petite pente, sans plot dessus. Vérifie son sens sur la 3D.";
 if(!pl)return"Pièce lisse, sans plot dessus : rien ne se pose par-dessus.";
 const R=g.map(e=>e[0]),C=g.map(e=>e[1]),q=(Math.max(...R)-Math.min(...R)+1)*(Math.max(...C)-Math.min(...C)+1);
 return q!=n?(n==3?"Brique en L, trois plots.":"Brique en T, quatre plots."):n==1?"La plus petite brique, un seul plot.":`Brique droite, ${n} plots.`}
// nom d'une pièce, puis bande défilante dans l'ordre de pose, orientée comme sur le plan
function nom(s,i){const g=s.g[i],c=NOM[g[0][2]];if(s.ball)return['1x1 à plot latéral','1x1 à plot latéral','2x2 à coucher sur le côté','2x2 à '+(s.ball=='cup'?'coupelle':'boule')][i]+', '+c;
 const R=g.map(e=>e[0]),C=g.map(e=>e[1]),a=Math.max(...R)-Math.min(...R)+1,b=Math.max(...C)-Math.min(...C)+1,t=Math.min(a,b)+'x'+Math.max(a,b);
 return(g.some(e=>e[6]!=e[7])?'pente inversée '+t:g.some(e=>e[4]!=e[5])?'pente '+t:a*b!=g.length?(g.length==3?'angle de 3':'T de 4'):g.every(e=>!e[8])?'lisse '+t:t)+', '+c}
function bande(s){return order(s).map((i,j)=>{const g=s.g[i],a=Math.min(...g.map(e=>e[0])),b=Math.min(...g.map(e=>e[1]));return`<li><button data-k="${j+1}" aria-label="Brique ${j+1}, ${nom(s,i)}">${s.ball?(i==2?dess([[0,0,1],[0,1,1],[1,0,1],[1,1,1]],'O'):isoP(i<2?0:s.ball=='cup'?3:4)):dess(g.map(e=>[e[0]-a,e[1]-b,e[8]?1:e[4]!=e[5]?2:0]),g[0][2])}</button></li>`}).join('')}
// --- progression : plots posés, trophées, décors
const TOT=STEPS.map(s=>s.c.filter(e=>e[8]).length),ALL=TOT.reduce((a,b)=>a+b),NP=STEPS.reduce((a,s)=>a+s.g.length,0);
const DECOR=[['Forêt','#1f6b38'],['Lagon','#0b6b78'],['Couchant','#a3452a'],['Nuit','#232a5c'],['Lave','#571a16'],['Bonbon','#a63a70'],['Or','#7d5c0c']];
const CUP=[[1,'Première couche','<path d="M10 24h28v14H10zM14 18h7v6h-7zM27 18h7v6h-7z"/>'],[8,'Foulard noué','<path d="M8 14h32v8H28l4 18-8-6-6 6 2-18H8z"/>'],[14,'Il te regarde','<path d="M9 16h10v18H9zM29 16h10v18H29zM21 36h6v5h-6z"/>'],[20,'Crâne fermé','<path d="M8 36h32v5H8zM11 28h26v6H11zM15 20h18v6H15zM20 12h8v6h-8z"/>'],[23,'Tout ouïe','<path d="M8 40V10l14 14v16zM40 40V10L26 24v16z"/>'],[24,'Chat complet','<path d="M8 40V9l9 8h14l9-8v31zM15 24v6h5v-6zM28 24v6h5v-6z" fill-rule="evenodd"/>']];
let G={done:0,son:true,decor:0,ap:true,m:false,k:1},k=1;try{Object.assign(G,JSON.parse(localStorage.getItem('chat6366-jeu')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('chat6366-jeu',JSON.stringify(G))}catch(e){}};
const pts=d=>TOT.slice(0,d).reduce((a,b)=>a+b,0);let shown=pts(G.done),busyT=0;
const medal=(i,on)=>`<svg class="medal${on?'':' off'}" viewBox="0 0 48 48" aria-hidden="true"><rect x="1" y="1" width="46" height="46" rx="12"/><g>${CUP[i][2]}</g></svg>`;
function decor(i){G.decor=i;const h=DECOR[i][1];Fond.i=i;Fond.peint();document.body.style.setProperty('--green',h);save();draw()}
function count(to){const a=shown,t0=performance.now();shown=to;const el=$('pts');if(still){el.textContent=to;return}const f=t=>{const k=Math.max(0,Math.min(1,(t-t0)/700));el.textContent=Math.round(a+(to-a)*(1-(1-k)**3));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
function pump(el,c){el.classList.remove(c);void el.offsetWidth;el.classList.add(c)}
const mid=()=>[cv.parentNode.clientWidth/2,cv.parentNode.clientHeight*.46],PAL=['#f0a02c','#fff','#d11a1a','#f2d28c','#7a3f1f','#ff9aa8'];
const colsOf=s=>{const a=[...new Set(s.c.map(e=>e[2]))].map(css);return a.length?a:PAL};
const MOTS=['Clac !','Bien emboîté','Solide','Pile dessus','Net et précis','Ça prend forme'];
function valide(){if(busyT)return;const s=STEPS[cur],was=G.done,gain=pts(cur+1)-pts(was);SFX.wake();G.done=Math.max(was,cur+1);save();
 const[x,y]=mid();SFX.win(cur);try{navigator.vibrate&&navigator.vibrate([18,40,28])}catch(e){}
 if(!still){T=1;sv-=4.2;wh=.75;shk=.45;FX.burst(x,y,colsOf(s),54);FX.ring(x,y);wake()}
 $('toast').innerHTML=`<b>${MOTS[cur%MOTS.length]}</b>${gain?`<span>+${gain} plots</span>`:''}`;pump($('toast'),'go');count(pts(G.done));pump($('score'),'bump');label();
 const won=CUP.map((c,i)=>i).filter(i=>was<CUP[i][0]&&G.done>=CUP[i][0]);
 busyT=setTimeout(()=>{busyT=0;if(won.length)prize(won[won.length-1]);else suite()},still?300:1050)}
const suite=()=>{if(cur<STEPS.length-1)set(cur+1);else label()};
function prize(i){const fin=i==5;$('card').innerHTML=`<div class="rays"></div>${medal(i,1)}<h2>${CUP[i][1]}</h2><p>${fin?`${ALL} plots et ${NP} pièces posés, en ${STEPS.length} étapes. Ton chat est fini.`:`Tu as posé ${pts(G.done)} plots sur ${ALL}.`} Nouveau décor : ${DECOR[i+1][0]}.</p><div class="two"><button id="use" style="background:${DECOR[i+1][1]};color:#fff">Mettre ce décor</button><button id="cont">${fin?'Voir le chat':'Continuer'}</button></div>`;
 open('card');const[x,y]=mid();SFX.fan(fin);if(!still){FX.burst(x,y*.8,PAL,fin?120:80,1.25);FX.ring(x,y*.8,'#ffe08a',260);wake()}
 if(fin)feu();$('use').onclick=()=>{decor(i+1);SFX.pop();close();suite()};$('cont').onclick=()=>{SFX.tap();close();suite()};$('cont').focus({preventScroll:true})}
function feu(){SFX.miaou(1.3);if(still)return;view(0,.2);spin=0;const W=cv.parentNode.clientWidth,h=cv.parentNode.clientHeight;for(let i=0;i<7;i++)setTimeout(()=>{const x=W*(.15+Math.random()*.7),y=h*(.12+Math.random()*.4);FX.burst(x,y,PAL,46,.9);FX.ring(x,y,PAL[i%6],110);SFX.boum();wake()},500+i*420);setTimeout(()=>{FX.rain(W,PAL,90);wake()},700)}
let last=null;function open(id){last=document.activeElement;for(const k of['card','cups'])$(k).hidden=k!=id;$('veil').hidden=false}
function close(){$('veil').hidden=true;if(last&&last.isConnected)last.focus({preventScroll:true})}
let sure=0;function cups(){sure=0;$('cups').innerHTML=`<h2>Trophées</h2><ul>${CUP.map((c,i)=>{const on=G.done>=c[0];return`<li>${medal(i,on)}<span><b>${c[1]}</b>${on?'Obtenu':c[0]==24?'À la fin du montage':`Après ${c[0]} écran${c[0]>1?'s':''} sur 24`}</span></li>`}).join('')}</ul><h3>Décors</h3><div class="dec">${DECOR.map((d,i)=>{const on=!i||G.done>=CUP[i-1][0];return`<button data-d="${i}" ${on?'':'disabled'} aria-pressed="${G.decor==i}" style="background:${d[1]}">${d[0]}</button>`}).join('')}</div><div class="two"><button id="raz">Tout recommencer</button><button id="fin">Fermer</button></div>`;
 open('cups');$('fin').onclick=()=>{SFX.tap();close()};$('fin').focus({preventScroll:true});for(const b of $('cups').querySelectorAll('[data-d]'))b.onclick=()=>{SFX.wake();decor(+b.dataset.d);SFX.pop();for(const k of $('cups').querySelectorAll('[data-d]'))k.setAttribute('aria-pressed',k==b)};
 $('raz').onclick=()=>{if(!sure){sure=1;$('raz').textContent='Effacer la progression ?';return}G.done=0;decor(0);count(0);close();set(0)}}
const ICO={pause:['Mettre en pause','<path d="M5.500 4H10v16H5.500zM14 4h4.500v16H14z"/>'],lecture:['Poser les briques toutes seules','<path d="M6.500 3.500L20.500 12l-14 8.500z"/>'],rejouer:['Rejouer la pose','<path class="t" d="M4.600 12a7.600 7.600 0 1 0 2.600-5.700"/><path d="M3 2.500v8l7.500-2.300z"/>']};
function icone(b,n){if(b.dataset.n==n)return;const[l,d]=ICO[n];b.dataset.n=n;b.title=l;b.setAttribute('aria-label',l);b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`}
function label(){const m=mi();$('mk').textContent=m?`Brique ${k} sur ${nb()}`:STEPS[cur].p=='f'?'':`${nb()} pièces. Touche une brique pour l'identifier.`;icone($('play'),m?(auto?'pause':'lecture'):'rejouer');$('prev').disabled=!cur&&(!m||k<2);if(m&&k<nb()){$('next').textContent='Brique suivante';$('next').classList.remove('todo');return}const d=cur<G.done,f=STEPS[cur].p=='f';$('next').textContent=f?(d?(dance?'Stop':'Faire danser le chat'):'Le chat est fini !'):d?'Étape suivante':"C'est posé !";$('next').classList.toggle('todo',!d)}
const show0=()=>{SFX.hush();label()};
function danser(){SFX.wake();if(dance>0){dance=0;sq=1;show0();return}tab='3';show();T=1;SFX.hush();if(still){SFX.miaou();return}view(0,.15);SFX.danse();dance=8;label();wake()}
function caresse(e){const b=cv.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;SFX.wake();if(STEPS[cur].p=='f'&&G.done>=24){SFX.ronron();if(Math.random()<.4)SFX.miaou(.1);if(!still)for(let i=0;i<6;i++)FX.heart(x,y)}else{SFX.pop();if(!still)FX.burst(x,y,colsOf(STEPS[cur]),8,.5)}if(!still){sv-=3;wake()}}
// --- interface
function show(){ferme();const s=STEPS[cur],f=s.p=='f';if(f&&tab=='p')tab='3';$('bar').value=cur;$('num').textContent=`${cur+1} sur ${STEPS.length}`;$('bar').setAttribute('aria-valuetext','Étape '+s.n);
 $('tit').textContent='Étape '+s.n;$('txt').textContent=s.t;
 const m=mi();k=m?Math.max(1,Math.min(nb(),k)):1;$('mic').disabled=f;$('mic').setAttribute('aria-pressed',m);$('txt').hidden=m&&!s.ball;$('cols').className=m?'strip':'';$('cols').innerHTML=m?bande(s):parts(s);if(m)roule(false);else $('cols').scrollLeft=0;
 if(!$('tn').hidden)$('img').src=`img/${s.i}.jpg`;$('tp').disabled=f;$('solo').disabled=f;
 for(const[a,b]of[['t3','3'],['tp','p'],['tn','n']])$(a).setAttribute('aria-pressed',tab==b);$('solo').setAttribute('aria-pressed',ghost);
 cv.hidden=tab!='3';cadre();$('ctl').hidden=tab!='3';$('plan').hidden=tab!='p';$('pic').hidden=tab!='n';mem.set(cur);dance=0;label();build();go();plan()}
// --- aperçu
function cadre(){const v=tab=='3'&&STEPS[cur].p!='f'&&!!gl;$('cadre').hidden=!v||!G.ap;$('ap').hidden=!v;$('ap').className=G.ap?'ouvert':'';$('ap').innerHTML=G.ap?'':`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5c5 0 8.500 3.500 10.500 7-2 3.500-5.500 7-10.500 7S3.500 15.500 1.500 12C3.500 8.500 7 5 12 5zm0 2.500a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9zm0 2.300a2.200 2.200 0 1 1 0 4.400 2.200 2.200 0 0 1 0-4.400z" fill-rule="evenodd"/></svg>`;$('ap').setAttribute('aria-expanded',G.ap)}
$('ap').onclick=()=>{SFX.wake();SFX.tap();G.ap=!G.ap;save();cadre();draw()};
// --- brique par brique
let auto=0,lock=0;
const halte=()=>{if(auto){clearInterval(auto);auto=0;label()}};
function roule(doux){const c=$('cols'),l=c.children[k-1];if(!l)return;[...c.children].forEach((e,i)=>{e.className=i==k-1?'on':i<k?'past':'';e.firstChild.setAttribute('aria-current',i==k-1)});
 clearTimeout(lock);lock=setTimeout(()=>lock=0,doux?600:150);c.scrollTo({left:l.offsetLeft+l.offsetWidth/2-c.clientWidth/2,behavior:doux&&!still?'smooth':'auto'})}
const ferme=()=>{$('bul').hidden=true;$('bul').dataset.i=''};
function bulle(i,n){const s=STEPS[cur],b=$('bul');if(!b.hidden&&b.dataset.i==i+'-'+n){ferme();return}b.dataset.i=i+'-'+n;const t=nom(s,i);b.innerHTML=`<b>${t[0].toUpperCase()+t.slice(1)}</b> ${expl(s,i)}${n>1?` Il en faut ${n}.`:''}`;b.hidden=false;b.style.bottom=$('cols').parentNode.clientHeight-$('cols').offsetTop+8+'px'}
function pose(i,src){ferme();i=Math.max(1,Math.min(nb(),i));if(i==k)return;const av=i==k+1;k=i;G.k=k;save();build();if(av)go();else{T=1;SFX.hush();SFX.clic(0,.7);wake()}plan();label();
 if(src!='doigt')roule(true);else[...$('cols').children].forEach((e,j)=>e.className=j==k-1?'on':j<k?'past':'')}
$('cols').addEventListener('scroll',()=>{if(!mi())return;const c=$('cols');if(lock){clearTimeout(lock);lock=setTimeout(()=>lock=0,130);return}
 const x=c.scrollLeft+c.clientWidth/2;let b=1,d=1e9;[...c.children].forEach((e,i)=>{const q=Math.abs(e.offsetLeft+e.offsetWidth/2-x);if(q<d){d=q;b=i+1}});if(b!=k){halte();pose(b,'doigt')}},{passive:true});
$('cols').addEventListener('touchstart',()=>{SFX.wake();halte();clearTimeout(lock);lock=0},{passive:true});
$('cols').addEventListener('wheel',e=>{if(!mi()||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;e.preventDefault();SFX.wake();halte();if(!lock||Date.now()-wt>110){wt=Date.now();pose(k+Math.sign(e.deltaY))}},{passive:false});let wt=0;
$('cols').onclick=e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();SFX.wake();if(b.dataset.k){const q=+b.dataset.k;halte();if(q!=k)pose(q);else SFX.tap();bulle(order(STEPS[cur])[q-1],1)}else{SFX.tap();bulle(+b.dataset.i,+b.querySelector('b').textContent.slice(1))}};
addEventListener('click',()=>ferme());
$('mic').onclick=()=>{SFX.wake();SFX.pop();halte();G.m=!G.m;k=1;G.k=1;save();show()};
function lecture(){if(auto){halte();return}if(k>=nb()){k=1;build();plan();roule(true)}go();auto=setInterval(()=>{if(k>=nb()||!mi())halte();else pose(k+1)},still?900:620);label()}
const set=(i,q)=>{halte();cur=Math.max(0,Math.min(STEPS.length-1,i|0));k=q||1;G.k=k;save();show()};
const avance=()=>{if(mi()&&k<nb()){SFX.wake();halte();pose(k+1)}else if(cur>=G.done)valide();else if(STEPS[cur].p=='f')danser();else nav(cur+1)};
const recule=()=>{if(mi()&&k>1){SFX.wake();halte();pose(k-1)}else if(cur)nav(cur-1,999)};
const nav=(i,q)=>{if(busyT){clearTimeout(busyT);busyT=0}SFX.wake();SFX.tap();set(i,q)};
$('prev').onclick=recule;$('next').onclick=avance;$('bar').oninput=e=>{SFX.wake();SFX.clic();set(+e.target.value)};
$('cup').onclick=()=>{SFX.wake();SFX.pop();cups()};$('veil').onclick=e=>{if(e.target==$('veil')&&!$('cups').hidden)close()};
const son=()=>{SFX.set(G.son);$('snd').setAttribute('aria-pressed',G.son);$('snd').setAttribute('aria-label',G.son?'Couper le son':'Activer le son');$('snd').classList.toggle('mute',!G.son)};// thème : celui de l'appareil, sauf choix fait avec le bouton
const theme=()=>{const d=sombre();$('lune').classList.toggle('nuit',d);$('lune').setAttribute('aria-label',d?'Passer en mode clair':'Passer en mode sombre');Fond.peint()};
$('lune').onclick=()=>{G.sombre=!document.documentElement.classList.contains('sombre');save();SFX.wake();SFX.tap();theme()};matchMedia('(prefers-color-scheme:dark)').addEventListener('change',theme);
const mo=new MutationObserver(theme);mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});theme();
$('snd').onclick=()=>{G.son=!G.son;SFX.wake();son();save();SFX.pop()};son();
$('t3').onclick=()=>{tab='3';show()};$('tp').onclick=()=>{tab='p';show()};$('tn').onclick=()=>{tab='n';show()};
$('v0').onclick=()=>view(-Math.PI/4,.82);$('v1').onclick=()=>view(0,1.55);$('v2').onclick=()=>view(0,.12);$('v3').onclick=()=>view(Math.PI,.4);
$('solo').onclick=()=>{ghost=!ghost;show()};$('play').onclick=()=>{SFX.wake();mi()?lecture():go()};
addEventListener('keydown',e=>{if(!$('veil').hidden){if(e.key=='Escape'&&!$('cups').hidden)close();return}if(e.target.id=='bar')return;if(e.key=='ArrowRight'){if(mi()&&k<nb())avance();else if(cur<STEPS.length-1)nav(cur+1)}if(e.key=='ArrowLeft')recule()});
const pt=new Map();let pinch=0,mv=0;
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pt.set(e.pointerId,[e.clientX,e.clientY]);tgt=null;pinch=0;mv=pt.size>1?99:0};
cv.onpointermove=e=>{const o=pt.get(e.pointerId);if(!o)return;pt.set(e.pointerId,[e.clientX,e.clientY]);
 mv+=Math.abs(e.clientX-o[0])+Math.abs(e.clientY-o[1]);if(pt.size==1){yaw-=(e.clientX-o[0])*.009;pit=Math.max(-1.3,Math.min(1.55,pit+(e.clientY-o[1])*.009))}
 else{const[a,b]=[...pt.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom=Math.max(.35,Math.min(2,zoom*pinch/d));pinch=d}draw()};
cv.onpointerup=e=>{if(pt.has(e.pointerId)&&mv<8)caresse(e);pt.delete(e.pointerId);pinch=0};cv.onpointercancel=e=>{pt.delete(e.pointerId);pinch=0};
cv.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(.35,Math.min(2,zoom*Math.exp(e.deltaY*.001)));draw()},{passive:false});
const ro=new ResizeObserver(()=>{Fond.peint();draw();plan()});ro.observe($('stage'));let fw=0;const rs=new ResizeObserver(()=>{const w=$('cols').clientWidth;if(mi()&&w!=fw)roule(false);fw=w});rs.observe($('cols'));
FX.cv=$('fx');Fond.vue=()=>[yaw,pit];Fond.init($('fond'),still);$('pts').textContent=shown;$('all').textContent=ALL;decor(Math.min(6,Math.max(0,G.decor|0)));set(mem.get(),G.k);setTimeout(apercu,120);
window.EBS={H,mul,cross,dot,norm,soleil,fabrique,infos:{nom:'Chat 6366-5',pieces:NP,etapes:STEPS.length},etape:()=>cur||G.done?cur+1:0,entre(){plan();go()}};
}
