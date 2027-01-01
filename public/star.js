// The living star of bedda.ai: 12,000 particles that become what the page is talking about.
window.beddaStar=()=>{'use strict';
const cv=document.getElementById('c'),gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});
if(!gl){document.documentElement.classList.add('nostar');return}
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const TAU=Math.PI*2,{sin,cos,sqrt,abs,exp,min,max,floor,round,hypot,atan2}=Math;
let seed=5;const rnd=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const gau=()=>sqrt(-2*Math.log(rnd()+1e-9))*cos(TAU*rnd());
const cl=x=>x<0?0:x>1?1:x,sm=x=>{x=cl(x);return x*x*x*(x*(6*x-15)+10)};
const N=min(innerWidth,innerHeight)<600?9000:12000,RS=.9,IGN=.5;
const lin=h=>[0,2,4].map(i=>((parseInt(h.substr(i,2),16)/255+.055)/1.055)**2.4);
const CORAL=lin('f16950'),GOLD=lin('fbbf24'),SAND=lin('fff0dc'),TEAL=lin('2aa98e'),BLUE=lin('7db4f5'),DEEP=lin('8a1f2b');
const GOLD_=GOLD.map(v=>v*.85);const F=()=>new Float32Array(N),mulc=(a,k)=>a.map(v=>v*k),addc=(a,b)=>a.map((v,i)=>v+b[i]);
const ph0=F(),sz=F(),sR=F(),cR=F(),cz=F(),cph=F(),crad=F(),rk=F(),dR=F(),dz=F(),joff=F(),jsg=F(),jx=F(),jy=F(),rj=F(),s0=F(),aoff=F(),teal=new Uint8Array(N),jet=new Uint8Array(N),arc=new Int8Array(N).fill(-1);
// nebula: gas gathered along thin filaments
{let n=0;const nz=(x,y,z,k)=>sin(k*x+1.3*sin(k*.7*z+k))*cos(k*y+1.1*sin(k*.8*x))+sin(k*z+1.2*sin(k*.6*y+2*k));
 while(n<N){let x=gau()*.62,y=gau()*.62,z=gau()*.46;const r=hypot(x,y,z);if(r>1.4)continue;
  const d=.6*(1-abs(nz(x,y,z,2.6))*.75)+.4*(1-abs(nz(y,z,x,5.7))*.75);if(rnd()>cl(d)**5+(r<.3?.05:0))continue;
  cR[n]=hypot(x,y);cz[n]=z;cph[n]=atan2(y,x);crad[n]=r;n++}
 [...crad.keys()].sort((a,b)=>crad[a]-crad[b]).forEach((id,k)=>rk[id]=k/N)}
for(let i=0;i<N;i++){sz[i]=1-2*(i+.5)/N;sR[i]=sqrt(1-sz[i]**2);ph0[i]=(Math.PI*(1+sqrt(5))*(i+.5))%TAU;
 dR[i]=abs(.13+1.12*rk[i]**.8+gau()*.02);dz[i]=gau()*.018*(.5+1.6*dR[i]);teal[i]=rnd()<.62*cl((crad[i]-.4)/.7)?1:0;
 jet[i]=rnd()<.06?1:0;joff[i]=rnd();jsg[i]=rnd()<.5?-1:1;jx[i]=gau();jy[i]=gau();rj[i]=rnd();aoff[i]=rnd();s0[i]=.0066+.0040*rnd();if(!jet[i]&&rnd()<.03)arc[i]=floor(rnd()*5)}
const ARC=[[.5,.5,.32],[-.55,2.2,.26],[.2,3.9,.38],[.85,5.2,.24],[-.2,1.2,.3]];
const ph=Float32Array.from(cph),kA=F(),kB=F(),inS=new Uint8Array(N),inC=new Uint8Array(N).fill(1),off=new Float32Array(3*N),vel=new Float32Array(3*N),buf=new Float32Array(7*N),shp=new Float32Array(3*N);
const starStops=[[0,DEEP],[.35,mulc(CORAL,.8)],[.72,mulc(CORAL,1.15)],[.9,addc(mulc(CORAL,.75),mulc(GOLD,.55))],[1.06,mulc(SAND,1.15)]],diskStops=[[.1,mulc(SAND,1.5)],[.28,mulc(SAND,1.1)],[.5,mulc(CORAL,1.25)],[.9,mulc(CORAL,.75)],[1.3,mulc(DEEP,.8)]];
const lut=(st,hi)=>{const o=new Float32Array(3*257);for(let i=0;i<257;i++){const t=i/256*hi;let k=0;while(k<st.length-2&&t>st[k+1][0])k++;const f=cl((t-st[k][0])/(st[k+1][0]-st[k][0]));for(let c=0;c<3;c++)o[3*i+c]=st[k][1][c]*(1-f)+st[k+1][1][c]*f}return o};
const L_S=lut(starStops,1.1),L_D=lut(diskStops,1.4);
// state
let u=still?.66:.0,mode='star',goal=null,t=0,spin=0,cspin=0,yaw=.34,pit=.30,vy=0,vp=0,shape=null,next=null,shW=0,flash=0,ignited=false,voice=0,view=1,asp=1;
const HOLD={nebula:1.0,disk:.335,star:.66};let aim=0,shock=null,well=null;const camY=1.1/hypot(6.1,1.1),camX=6.1/hypot(6.1,1.1),DIST=hypot(6.1,1.1),FL=1/Math.tan(Math.atan(18/70));
const shc=new Float32Array(3*N),pA=new Float32Array(3*N),cA=new Float32Array(3*N);let bl=1;const INK={c:'#f16950',g:'#fbbf24',t:'#2aa98e',s:'#fff0dc'};
const DRAW={
 search(g){g.lineWidth=30;g.strokeStyle=INK.c;g.beginPath();g.arc(265,150,112,0,TAU);g.stroke();g.lineWidth=40;g.lineCap='round';g.strokeStyle=INK.g;g.beginPath();g.moveTo(352,237);g.lineTo(440,325);g.stroke();g.lineWidth=9;g.strokeStyle=INK.t;g.beginPath();g.ellipse(265,150,40,92,0,0,TAU);g.moveTo(178,150);g.lineTo(352,150);g.stroke()},
 page(g){g.lineWidth=16;g.lineJoin='round';g.strokeStyle=INK.c;g.beginPath();g.moveTo(180,15);g.lineTo(355,15);g.lineTo(420,80);g.lineTo(420,345);g.lineTo(180,345);g.closePath();g.moveTo(355,15);g.lineTo(355,80);g.lineTo(420,80);g.stroke();g.fillStyle=INK.g;g.fillRect(215,95,100,22);g.fillStyle=INK.s;[150,188,226].forEach((y,i)=>g.fillRect(215,y,[170,150,170][i],13));g.fillStyle=INK.t;g.fillRect(215,270,96,38)},
 picture(g){g.lineWidth=16;g.lineJoin='round';g.strokeStyle=INK.s;g.strokeRect(100,30,400,300);g.fillStyle=INK.g;g.beginPath();g.arc(385,115,38,0,TAU);g.fill();g.fillStyle=INK.c;g.beginPath();g.moveTo(125,305);g.lineTo(235,120);g.lineTo(345,305);g.fill();g.fillStyle=INK.t;g.beginPath();g.moveTo(290,305);g.lineTo(382,190);g.lineTo(475,305);g.fill()},
 devices(g){g.lineWidth=16;g.lineJoin='round';g.lineCap='round';g.strokeStyle=INK.c;g.strokeRect(85,60,330,200);g.beginPath();g.moveTo(45,300);g.lineTo(400,300);g.stroke();g.fillStyle='#000';g.clearRect(425,95,135,240);g.strokeStyle=INK.g;g.strokeRect(440,110,105,210);g.fillStyle=INK.t;g.fillRect(125,100,150,20);g.fillRect(462,150,60,14);g.fillStyle=INK.s;g.fillRect(205,145,170,20);g.fillRect(125,190,110,20);g.fillRect(478,185,45,14);g.fillRect(462,220,50,14)},
 word(g){g.fillStyle=INK.c;g.font='800 185px '+getComputedStyle(document.body).fontFamily;g.textAlign='center';g.textBaseline='middle';g.fillText('bedda',300,170)}};
function makeShape(kind){const w=600,h=360,k=document.createElement('canvas');k.width=w;k.height=h;const g=k.getContext('2d',{willReadFrequently:true});DRAW[kind](g);
 const d=g.getImageData(0,0,w,h).data,px=[];for(let i=0;i<w*h;i++)if(d[4*i+3]>200)px.push(i);
 const L=v=>((v/255+.055)/1.055)**2.4;
 for(let i=0;i<N;i++){const p=px[floor(rnd()*px.length)];shp[3*i]=((p%w+rnd())/w-.5)*2.5;shp[3*i+1]=(.5-(floor(p/w)+rnd())/h)*1.5;shp[3*i+2]=gau()*.05;for(let c=0;c<3;c++)shc[3*i+c]=L(d[4*p+c])*.66}}
const CH=[28,41,37,62,100];
function step(dt){
 t+=dt;if(next!==shape){if(shape&&next){for(let i=0;i<N;i++){const m=sm(bl*1.45-.45*rj[i]);for(let c=0;c<3;c++){pA[3*i+c]=pA[3*i+c]*(1-m)+shp[3*i+c]*m;cA[3*i+c]=cA[3*i+c]*(1-m)+shc[3*i+c]*m}}shape=next;makeShape(shape);bl=0}else if(shape===null||shW<.35){shape=next;if(shape){makeShape(shape);pA.set(shp);cA.set(shc);bl=1}}}bl=min(1,bl+dt/.9);let sp=still?1/40:1/13;
 if(mode==='cycle')u+=sp*dt*(u>.52&&u<.78?.75:1);
 else{const g=HOLD[mode];let left=g-u;if(left<-1e-4)left+=1;if(left>1e-4)u+=min(left,dt*(still?1/12:1/4.2))}
 if(u>=1){u-=1;if(mode==='nebula')u=1e-6,HOLD.nebula=1e-6;ignited=false}if(mode!=='nebula')HOLD.nebula=1;
 if(u>IGN-.012&&u<.75&&!ignited){ignited=true;flash=1}
 flash*=exp(-dt/.55);const om=.55*(1+2*voice);spin+=om*dt;cspin+=.05*dt;
 yaw+=vy*dt;pit+=vp*dt;const fr=exp(-dt*2.2);vy*=fr;vp*=fr;pit=max(-1.3,min(1.3,pit));
 shW+=((shape&&next===shape?1:0)-shW)*(1-exp(-dt*(shape&&next===shape?1.7:4)));if(shape===null&&shW<.002)shW=0;yaw+=(.34+aim-yaw)*(1-exp(-dt*1.6));
 const ca=cos(pit),sa=sin(pit),cb=cos(yaw),sb=sin(yaw),a=t*.62;let sr=0;
 if(shock){shock.r+=dt*1.9;shock.a*=exp(-dt*1.5);if(shock.r>4)shock=null}
 const damp=exp(-dt*2.6);
 for(let i=0;i<N;i++){
  const a1=sm((u-.08-.15*rk[i])/.17),a2=sm((u-.335-.10*rk[i])/.085),x3=1-cl((u-.80-.03*rj[i])/.17),a3=1-x3*x3*sqrt(x3),s=a2*(1-a3);
  const br=1+.05*flash*sin((1-flash)*9)+.05*voice;
  let R=cR[i]*(1-a1)+dR[i]*a1,k7=a1**.7,z=cz[i]*(1-k7)+dz[i]*k7;R=R*(1-a2)+sR[i]*RS*br*a2;z=z*(1-a2)+sz[i]*RS*br*a2;R=R*(1-a3)+cR[i]*a3;z=z*(1-a3)+cz[i]*a3;
  if(a1<1)ph[i]+=.05*(1-a1)*dt;if(a1>0&&a2<1)ph[i]+=1.0*(R+.12)**-1.5*a1*(1-a2)*dt*(1+voice);
  let an=ph[i];
  if(a2>0&&a3<1){const tg=ph0[i]+spin*(1-.12*sz[i]*sz[i]);if(!inS[i]){inS[i]=1;kA[i]=TAU*round((an-tg)/TAU)}an=an*(1-a2)+(tg+kA[i])*a2;if(a2===1)ph[i]=an}else inS[i]=0;
  if(a3>0){const tg=cph[i]+cspin;if(!inC[i]){inC[i]=1;kB[i]=TAU*round((an-tg)/TAU)}an=an*(1-a3)+(tg+kB[i])*a3;if(a3===1)ph[i]=an}else if(a1>0)inC[i]=0;
  let x=R*cos(an),y=R*sin(an),jd=0,fr=0;
  if(jet[i]){const d=a1*(1-a2);if(d>.02){jd=d*sm((u-.24)/.06);fr=(t*.42+joff[i])%1;const zj=jsg[i]*(.08+1.42*fr),Rj=.02+.07*abs(zj);x=x*(1-jd)+Rj*jx[i]*jd;y=y*(1-jd)+Rj*jy[i]*jd;z=z*(1-jd)+zj*jd}}
  let w=0;if(arc[i]>=0){w=s*sm((u-IGN)/.06);if(w>0){const h=ARC[arc[i]],q=(t*.28+aoff[i])%1,sp=sin(Math.PI*q),lo=h[1]+spin+h[2]*(2*q-1),la=h[0]+.25*h[2]*sp,rr=RS*(1+(.9+2*voice)*h[2]*sp);
   x=x*(1-w)+(rr*cos(la)*cos(lo)+jx[i]*.012)*w;y=y*(1-w)+(rr*cos(la)*sin(lo)+jy[i]*.012)*w;z=z*(1-w)+rr*sin(la)*w}}
  // tilt (spin axis z is up), then to view axes: X right, Y up, Z to the viewer
  let y1=y*ca-z*sa,z1=y*sa+z*ca,X=x*cb+z1*sb,zz=-x*sb+z1*cb,Y=zz*camX+y1*camY,Z=-y1*camX+zz*camY;
  const rad=hypot(X,Y,Z)+1e-6,face=Z/rad,mu=face>0?face:0;
  const sx=sR[i]*cos(ph0[i]),sy=sR[i]*sin(ph0[i]),gr=(sin(9*sx+3*a)+sin(9*sy-2*a)+sin(10*sz[i]+3*a)+sin(5*sz[i]-4*sx+2*a))/4;
  const nk=max(.35,min(1.3,1.35-.6*crad[i]));let r,g,b,q=teal[i]?TEAL:CORAL,k=teal[i]?.8*nk:.7*nk;const nr=q[0]*k,ng=q[1]*k,nb=q[2]*k;
  let li=3*floor(cl(R/1.4)*256);r=nr*(1-a1)+L_D[li]*a1;g=ng*(1-a1)+L_D[li+1]*a1;b=nb*(1-a1)+L_D[li+2]*a1;
  if(jd){r=r*(1-jd)+BLUE[0]*1.2*jd;g=g*(1-jd)+BLUE[1]*1.2*jd;b=b*(1-jd)+BLUE[2]*1.2*jd}
  if(a2>0){let c0,c1,c2;if(arc[i]>=0){c0=CORAL[0]*1.5;c1=CORAL[1]*1.5;c2=CORAL[2]*1.5}else if(face<0){c0=DEEP[0]*.45;c1=DEEP[1]*.45;c2=DEEP[2]*.45}else{li=3*floor(cl((mu+.10*gr+.12*voice)/1.1)*256);c0=L_S[li];c1=L_S[li+1];c2=L_S[li+2]}
   const e=1+1.3*flash+.6*voice;r=r*(1-a2)+c0*e*a2;g=g*(1-a2)+c1*e*a2;b=b*(1-a2)+c2*e*a2}
  if(a3>0){r=r*(1-a3)+nr*a3;g=g*(1-a3)+ng*a3;b=b*(1-a3)+nb*a3}
  let S=s0[i]*(1+.3*max(1-a1,a3))*(1-s)+s0[i]*(arc[i]>=0?.8:.6+1.0*mu**1.3*(1+.4*gr))*s;if(jd)S=S*(1-jd)+s0[i]*sin(Math.PI*fr)*jd;
  if(shW>0){const m=sm(shW*1.45-.45*rj[i]);if(m>0){const v=sin(Math.PI*m)*.35,e=sin(t*1.7+i)*.006;const q=bl<1?sm(bl*1.45-.45*rj[i]):1,u0=1-q,tx=pA[3*i]*u0+shp[3*i]*q,ty=pA[3*i+1]*u0+shp[3*i+1]*q,tz=pA[3*i+2]*u0+shp[3*i+2]*q;X=X*(1-m)+(tx+e)*m-Y*v;Y=Y*(1-m)+(ty+cos(t*1.3+i*2)*.006)*m+X*v;Z=Z*(1-m)+tz*m;
   r=r*(1-m)+(cA[3*i]*u0+shc[3*i]*q)*m;g=g*(1-m)+(cA[3*i+1]*u0+shc[3*i+1]*q)*m;b=b*(1-m)+(cA[3*i+2]*u0+shc[3*i+2]*q)*m;S=S*(1-m)+s0[i]*.95*m}}
  // touch: forces, with inertia, and a spring that brings every particle home
  const o=3*i;let ox=off[o],oy=off[o+1],oz=off[o+2],vx=vel[o],vY=vel[o+1],vz=vel[o+2];
  if(well){const dx=well.x-X-ox,dy=well.y-Y-oy,dz2=.35-Z-oz,d2=dx*dx+dy*dy+dz2*dz2+.05,f=3.2*dt/(d2*sqrt(d2)+.12);vx+=dx*f-dy*f*.5;vY+=dy*f+dx*f*.5;vz+=dz2*f}
  if(shock){const dx=X+ox-shock.x,dy=Y+oy-shock.y,dz2=Z+oz-.5,d=hypot(dx,dy,dz2)+.05,e=(d-shock.r)/.16;if(abs(e)<3){const f=shock.a*exp(-e*e)*16*dt/d;vx+=dx*f;vY+=dy*f;vz+=dz2*f}}
  const sg=well?1.5:7;vx=(vx-ox*sg*dt)*damp;vY=(vY-oy*sg*dt)*damp;vz=(vz-oz*sg*dt)*damp;ox+=vx*dt;oy+=vY*dt;oz+=vz*dt;
  off[o]=ox;off[o+1]=oy;off[o+2]=oz;vel[o]=vx;vel[o+1]=vY;vel[o+2]=vz;
  const hot=min(.5,hypot(vx,vY,vz)*.16);const j=7*i;buf[j]=X+ox;buf[j+1]=Y+oy;buf[j+2]=Z+oz;buf[j+3]=S;buf[j+4]=r+hot*SAND[0];buf[j+5]=g+hot*SAND[1]*.8;buf[j+6]=b+hot*SAND[2]*.6}
}
// drawing
const VS=`#version 300 es
layout(location=0) in vec4 p;layout(location=1) in vec3 c;uniform vec4 v;uniform vec2 g;uniform float hx;out vec3 C;out float P;
void main(){float d=${DIST.toFixed(4)}-p.z;gl_Position=vec4(p.xy*v.xy+vec2(hx*d,v.w*d),(d-3.)/5.*d*2.-d,d);float s=p.w*2.*v.z/d*g.x;P=max(s,g.y);gl_PointSize=P;C=c*min(1.,s*s/(P*P));}`;
const FS=`#version 300 es
precision mediump float;in vec3 C;in float P;uniform float k;out vec4 o;
void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q);if(k>0.){float a=max(0.,1.-r);o=vec4(pow(C,vec3(.4545))*a*a*k,1.);return;}
float a=clamp((1.-r)*P*.5,0.,1.);if(a<.35)discard;o=vec4(pow(min(C,vec3(1.)),vec3(.4545)),a);}`;
const sh=(ty,s)=>{const x=gl.createShader(ty);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));return x};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
const U=n=>gl.getUniformLocation(pr,n),uv=U('v'),ug=U('g'),uk=U('k'),uh=U('hx');gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,buf.byteLength,gl.DYNAMIC_DRAW);
gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,28,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,28,16);
let UP=.0,HX=0;let W=0,H=0,sx=1,sy=1;
function fit(){const q=min(devicePixelRatio||1,2);W=innerWidth;H=cv.clientHeight||innerHeight;const wide=W>=900;cv.width=W*q;cv.height=H*q;HX=wide?.42:0;UP=wide?.02:.42;const m=wide?min(W*.62,H*.86):min(W*.98,H*.56);sx=FL*m/W;sy=FL*m/H;view=FL*m*q/2;gl.viewport(0,0,cv.width,cv.height)}
function draw(){gl.clearColor(.0275,.0745,.1059,1);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.bufferSubData(gl.ARRAY_BUFFER,0,buf);gl.uniform4f(uv,sx,sy,view,UP);gl.uniform1f(uh,HX);const q=min(devicePixelRatio||1,2);
 gl.enable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.uniform1f(uk,0);gl.uniform2f(ug,1.05,1.1*q);gl.drawArrays(gl.POINTS,0,N);
 gl.disable(gl.DEPTH_TEST);gl.blendFunc(gl.ONE,gl.ONE);gl.uniform1f(uk,.05);gl.uniform2f(ug,7,2);gl.drawArrays(gl.POINTS,0,N>>1)}
// screen point to the plane through the centre
const world=(x,y)=>({x:(x/W*2-1-HX)*DIST/sx,y:(1-y/H*2-UP)*DIST/sy});
addEventListener('pointerdown',e=>{if(still||e.target.closest('a,button'))return;shock={...world(e.clientX,e.clientY),r:0,a:1}});
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!still)aim=(e.clientX/W-.5)*.5});
let last=0,on=true,dead=false;function loop(n){if(on)requestAnimationFrame(loop);const dt=min(.04,(n-last)/1000||.016);last=n;step(dt);draw()}
document.addEventListener('visibilitychange',()=>{const v=!document.hidden;if(v&&!on&&!dead){on=true;last=performance.now();requestAnimationFrame(loop)}else if(!v)on=false});
addEventListener('resize',fit);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)next=e.target.dataset.shape||null}),{rootMargin:'-49% 0px -50% 0px'});document.querySelectorAll('[data-stage]').forEach(e=>io.observe(e));
window.__star={run(sec){for(let k=0;k<sec*30;k++)step(1/30);draw()},time(){const a=performance.now();for(let k=0;k<30;k++)step(1/60);return(performance.now()-a)/30}};
fit();requestAnimationFrame(loop);
return()=>{on=false;dead=true;io.disconnect()};
};
