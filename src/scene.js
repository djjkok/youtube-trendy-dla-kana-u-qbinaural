const W=1080,H=1920,cv=new OffscreenCanvas(W,H),g=cv.getContext('webgl2',{preserveDrawingBuffer:true,antialias:false});
g.getExtension('EXT_color_buffer_float');g.getExtension('EXT_float_blend');
const out=document.getElementById('o'),x=out.getContext('2d');
let s0=7;const rnd=()=>{s0=(s0*1664525+1013904223)>>>0;return s0/4294967296};
// ---------- geometria: głowa jako pole odległości, próbkowana w poziomice ----------
const el=(p,c,r)=>{const a=(p[0]-c[0])/r[0],b=(p[1]-c[1])/r[1],d=(p[2]-c[2])/r[2],k=Math.hypot(a,b,d),
 q=Math.hypot(a/r[0],b/r[1],d/r[2]);return q<1e-6?-Math.min(...r):k*(k-1)/q};
const su=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k/4};
const ss=(a,b,k)=>-su(-a,b,k);
function head(P){const p=[Math.abs(P[0]),P[1],P[2]];
 let d=el(p,[0,.38,-.08],[.60,.62,.70]);
 d=su(d,el(p,[0,-.12,.14],[.45,.60,.50]),.18);
 d=su(d,el(p,[0,-.56,.34],[.20,.15,.20]),.16);
 d=su(d,el(p,[.27,-.08,.44],[.16,.12,.14]),.12);
 d=su(d,el(p,[0,.24,.58],[.34,.07,.09]),.12);
 d=ss(d,el(p,[.20,.11,.68],[.12,.075,.10]),.08);
 d=su(d,el(p,[.20,.10,.565],[.085,.05,.06]),.03);
 d=su(d,el(p,[0,-.02,.66],[.055,.20,.10]),.07);
 d=su(d,el(p,[0,-.13,.72],[.095,.06,.09]),.05);
 d=su(d,el(p,[0,-.315,.62],[.15,.032,.06]),.035);
 d=su(d,el(p,[0,-.385,.61],[.125,.036,.06]),.035);
 const ny=Math.max(-1.35,Math.min(-.4,p[1]));
 d=su(d,Math.hypot(p[0],p[1]-ny,p[2]+.12)-.27,.16);
 d=su(d,el(p,[.45,-1.62,-.14],[.95,.36,.36]),.3);
 return d}
function phones(P){const p=[Math.abs(P[0]),P[1],P[2]];
 const q=Math.hypot(p[1]-.08,p[2]+.02)-.27,w=Math.abs(p[0]-.70)-.09;
 let d=Math.min(Math.max(q,w),0)+Math.hypot(Math.max(q,0),Math.max(w,0))-.035;
 if(p[1]>.1){const r=Math.hypot(p[0]/.76,(p[1]-.1)/1.0);d=Math.min(d,Math.max(Math.abs(r-1)*.85-.03,Math.abs(p[2]+.02)-.09))}
 return d}
const nor=(f,p)=>{const e=.004,n=[0,1,2].map(i=>{const a=[...p],b=[...p];a[i]+=e;b[i]-=e;return f(a)-f(b)}),l=Math.hypot(...n)||1;return n.map(v=>v/l)};
const pts=[];// x y z nx ny nz kind seed
function surf(f,N,box,step,kind){let k=0;while(k<N){const p=box.map(([a,b])=>a+rnd()*(b-a));
  p[1]=Math.round(p[1]/step)*step; if(Math.abs(f(p))>.03)continue;
  let n;for(let i=0;i<4;i++){n=nor(f,p);const h=Math.hypot(n[0],n[2]);if(h<.12)break;const d=f(p)/h;p[0]-=n[0]/h*d;p[2]-=n[2]/h*d}
  if(Math.abs(f(p))>.004)continue; if(kind==0&&phones(p)<.0)continue;
  pts.push(...p,...n,kind,rnd());k++}}
surf(head,150000,[[-1.4,1.4],[-1.75,1.05],[-.85,.9]],.026,0);
surf(phones,42000,[[-.9,.9],[-.3,1.2],[-.4,.35]],.016,1);
const gy=(a,b,c)=>Math.sin(a*13+2.2*Math.sin(b*9+c*4))*Math.sin(b*15+2*Math.sin(c*11+a*5))+.6*Math.sin(c*17+2*Math.sin(a*10-b*7));
for(let i=0;i<60000;i++){let u=rnd()*2-1,a=rnd()*6.2832,r=Math.sqrt(1-u*u),n=[r*Math.cos(a),u,r*Math.sin(a)];
 const v=gy(...n);if(Math.abs(v)>.10+rnd()*.35)continue;const m=1-.10*Math.exp(-Math.pow(n[0]/.09,2))-.03*Math.abs(v);
 pts.push(n[0]*.43*m,.46+n[1]*.35*m,-.04+n[2]*.52*m,...n,2,rnd())}
for(const s of[-1,1])for(let j=0;j<22;j++)for(let i=0;i<1700;i++)pts.push(i/1700,j/21*2-1,s,0,0,0,3,rnd());
const NP=pts.length/8;
// ---------- shadery ----------
const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,'#version 300 es\nprecision highp float;\n'+s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw g.getShaderInfoLog(o);return o};
const pr=(v,f)=>{const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,v));g.attachShader(p,sh(g.FRAGMENT_SHADER,f));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw g.getProgramInfoLog(p);return p};
const COM=`uniform float t,T,phi,d,aL,aR,b,flat_,zm,oy,th;const vec3 CL=vec3(.16,.62,1.),CR=vec3(1.,.27,.22),CB=vec3(1.,.80,.42);`;
const pP=pr(COM+`layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec2 k;out vec3 c;
void main(){float ya=.26*sin(6.2831853*t/T);mat3 R=mat3(cos(ya),0,-sin(ya),0,1,0,sin(ya),0,cos(ya));
 vec3 q=p,N=n;float a=1.,sz=2.2;vec3 col=vec3(0);vec3 o=vec3(0,.44,0);
 float melt=1.-flat_;
 if(k.x<2.5){
  float r=length(p-o);float w=cos(phi-r*7.);
  q+=n*b*melt*w*(k.x>1.5?.030:.020)*(k.x>1.5?1.:exp(-r*.7));
  q=R*q;N=R*n;vec3 V=normalize(vec3(0,0,6.)-q);float f=dot(N,V);
  float rim=pow(1.-abs(f),2.);
  float lt=smoothstep(.25,-1.,q.x)*aL,rt=smoothstep(-.25,1.,q.x)*aR;
  if(k.x<.5){a=(f<0.?.03:.12+1.0*rim);
   col=vec3(.30,.36,.46)*.55+CL*lt*1.5+CR*rt*1.5+vec3(1.,.66,.26)*b*(.6+.4*w*melt)*exp(-r*2.2)*1.6;
   a*=smoothstep(-1.75,-1.05,p.y);}
  else if(k.x<1.5){a=(f<0.?.03:.22+.9*rim);float s=p.x<0.?aL:aR;col=mix(vec3(.4),p.x<0.?CL:CR,.85)*(.35+1.5*s);}
  else{a=(f<0.?.12:.55);float s=.5*(aL+aR);
   col=(CL*aL*smoothstep(.45,-.45,p.x)+CR*aR*smoothstep(-.45,.45,p.x))*.40*(1.-b)+vec3(.05)+vec3(1.,.62,.20)*b*(2.3+1.5*w*melt);sz=2.4+.7*b;if(th>0.){float m=smoothstep(.30,.02,abs(p.x));col=mix(p.x<0.?vec3(.10,.55,1.4)*2.6:vec3(1.5,.22,.14)*2.6,vec3(1.,.72,.34)*5.,m)*(f<0.?.5:1.);}}
 }else{ // wiązki fal: od krawędzi do ucha i dalej do mózgu
  float s=p.z,u=p.x;float amp=s<0.?aL:aR;float X=mix(2.1,.12,u);
  float fan=smoothstep(.8,2.1,X);float K=s<0.?15.:16.5;
  float ph=X*K+6.2831853*t*(s<0.?2.4:2.4)+p.y*.9*fan*3.;
  float y=mix(.44,.08,smoothstep(.15,.75,X))+p.y*(.05+.95*fan);
  float A=mix(.03,.12,smoothstep(.2,.85,X))*(1.+th*.6);
  q=vec3(s*X,y+A*sin(ph),.10+.25*p.y*cos(ph)*A*4.);
  if(X<.85)q=R*q;
  col=s<0.?CL:CR;a=amp*(X<.80?.55:.95)*smoothstep(.12,.42,X)*(.45+.55*sin(ph+p.y*3.)*sin(ph+p.y*3.))*(1.-.45*abs(p.y));a+=.03*step(.8,X);sz=2.3;
 }
 float z=6.2-q.z;vec2 s2=vec2(q.x,q.y-.02)*vec2(1920./1080.,1.)*3.35/z*.93;
 s2*=zm;gl_Position=vec4(s2.x,s2.y-.115+oy,0,1);gl_PointSize=sz*5.8/z*1.05*mix(1.,zm,.6);c=col*a;}`,
`in vec3 c;out vec4 o;void main(){vec2 u=gl_PointCoord*2.-1.;float r=dot(u,u);if(r>1.)discard;o=vec4(c*(1.-r)*.62,1);}`);
const QV=`out vec2 u;void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*2.;u=p;gl_Position=vec4(p*2.-1.,0,1);}`;
const pB=pr(QV,COM+`in vec2 u;out vec4 o;void main(){vec2 p=(u-vec2(.5,.535+oy*.5))*vec2(1.125,2.)/zm;
 float r=length(p);vec3 c=vec3(.006,.009,.017)+vec3(.010,.018,.034)*exp(-r*1.6);
 float rl=length(p-vec2(-.42,-.09)),rr=length(p-vec2(.42,-.09));
 c+=CL*aL*.055*exp(-rl*3.4)+CR*aR*.055*exp(-rr*3.4);
 float k=9.+min(d,14.)*1.4;float w=.5+.5*cos(phi-r*k);w=pow(w,14.);w=mix(w,.15,flat_);
 c+=vec3(1.,.70,.28)*b*w*.32*smoothstep(.22,.5,r)*exp(-r*1.25);
 c+=vec3(1.,.55,.16)*b*.05*exp(-r*4.);o=vec4(c,1);}`);
const pG=pr(QV,`in vec2 u;out vec4 o;uniform sampler2D s;uniform vec2 dir;void main(){vec3 c=vec3(0);float W=0.;for(int i=-12;i<=12;i++){float w=exp(-float(i*i)/50.);c+=texture(s,u+dir*float(i)).rgb*w;W+=w;}o=vec4(c/W,1);}`);
const pF=pr(QV,`in vec2 u;out vec4 o;uniform sampler2D s,b1,b2;uniform float t;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+t)*43758.5);}
void main(){vec3 c=texture(s,u).rgb+texture(b1,u).rgb*.50+texture(b2,u).rgb*.50;c=max(c-.012,0.);c=1.-exp(-c*1.55);c=mix(vec3(dot(c,vec3(.3,.6,.1))),c,1.18);c=max(c,0.);c+=(h(gl_FragCoord.xy)-.5)*.014;o=vec4(c,1);}`);
const fbo=(w,h)=>{const x=g.createTexture();g.bindTexture(g.TEXTURE_2D,x);g.texImage2D(g.TEXTURE_2D,0,g.RGBA16F,w,h,0,g.RGBA,g.HALF_FLOAT,null);
 for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);
 const f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,x,0);return{x,f,w,h}};
const S=fbo(W,H),A1=fbo(270,480),A2=fbo(270,480),B1=fbo(90,160),B2=fbo(90,160);
const va=g.createVertexArray();g.bindVertexArray(va);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(pts),g.STATIC_DRAW);
[[3,0],[3,12],[2,24]].forEach(([n,o],i)=>{g.enableVertexAttribArray(i);g.vertexAttribPointer(i,n,g.FLOAT,false,32,o)});
const ve=g.createVertexArray();
const to=f=>{g.bindFramebuffer(g.FRAMEBUFFER,f?f.f:null);g.viewport(0,0,f?f.w:W,f?f.h:H)};
const U=(p,o)=>{g.useProgram(p);for(const k in o){const l=g.getUniformLocation(p,k);Array.isArray(o[k])?g.uniform2f(l,...o[k]):g.uniform1f(l,o[k])}};
const tex=(p,n,i,f)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,f.x);g.uniform1i(g.getUniformLocation(p,n),i)};
const quad=()=>{g.bindVertexArray(ve);g.drawArrays(g.TRIANGLES,0,3)};
const blur=(src,dst,dir)=>{to(dst);U(pG,{dir});tex(pG,'s',0,src);quad()};
const sm=(a,b,v)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)};
// ---------- napisy (strefa bezpieczna Shorts: góra 12%, dół 25%, prawa 11%) ----------
const BL='#6cc0ff',RD='#ff8478',GD='#ffd98a',WH='#ffffff';
function line(s,y,size,col=WH,w=800,a=1){x.globalAlpha=a;x.font=`${w} ${size}px A`;x.textAlign='center';x.fillStyle=col;x.shadowColor='rgba(0,0,0,.75)';x.shadowBlur=26;x.fillText(s,W/2,y);x.shadowBlur=0;x.globalAlpha=1}
const bar=d=>{const X=v=>150+740*Math.log(v/3)/Math.log(40/3),y=1395;x.lineCap='round';
 for(const[e,c,w]of[[40,'rgba(255,255,255,.28)',10],[Math.max(3.01,d),GD,14]]){x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(X(3),y);x.lineTo(X(e),y);x.stroke()}
 x.font='800 46px A';x.textAlign='center';x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=18;for(const v of[5,10,20,30,40]){x.fillStyle=d>=v-.5?GD:'rgba(255,255,255,.75)';x.fillText(v,X(v),y+70)}x.shadowBlur=0};
const CAP=[
 [0,2.2,()=>{line('Hearing test',330,126);line('for your brain',455,120,GD)},'Headphones on'],
 [2.2,3.4,()=>{line('Left ear',330,126,BL);line('One steady tone',440,68)}],
 [3.4,4.6,()=>{line('Right ear',330,126,RD);line('One steady tone',440,68)}],
 [4.6,7,()=>{line('Both: it pulses',335,96);line('Your brain adds the pulse',445,72,GD)}],
 [7,18.8,(t,d)=>{line('Stop when the pulse is gone',300,60);line(Math.round(d)+' Hz',462,176,GD);bar(d)}],
 [18.8,22.3,()=>{line('What was your number?',335,78);line('Follow @qbinaural',445,82,GD)}]];
let TH={};
function render(i,TL){const t=i/TL.fps,d=TL.d[i],aL=TL.aL[i],aR=TL.aR[i],b=Math.min(aL,aR),flat_=sm(9,26,d);
 const o={t,T:TL.T,phi:TL.phi[i],d,aL,aR,b,flat_,zm:1,oy:0,th:0,...TH};
 g.disable(g.BLEND);to(S);U(pB,o);quad();
 g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);U(pP,o);g.bindVertexArray(va);g.drawArrays(g.POINTS,0,NP);g.disable(g.BLEND);
 blur(S,A1,[1/270*.8,0]);blur(A1,A2,[0,1/480*.8]);blur(A2,B1,[1/90*.8,0]);blur(B1,B2,[0,1/160*.8]);
 to(null);U(pF,{t:i%97});tex(pF,'s',0,S);tex(pF,'b1',1,A2);tex(pF,'b2',2,B2);quad();
 x.drawImage(cv,0,0);
 if(TH.th)return;
 for(const[a,e,f,sub]of CAP)if(t>=a&&t<e){f(t,d);if(sub)line(sub,1395,64)}
}

// ---------- miniatura ----------
function bolt(x0,y0,x1,y1,am,col,w,dep=0){let P=[[x0,y0],[x1,y1]];
 for(let k=0,a=am;k<6;k++,a*=.55){const Q=[P[0]];for(let i=1;i<P.length;i++){const[A,B]=[P[i-1],P[i]],dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy)||1,o=(rnd()-.5)*2*a;Q.push([(A[0]+B[0])/2-dy/l*o,(A[1]+B[1])/2+dx/l*o],B)}P=Q}
 for(const[lw,c,bl]of[[w*2.6,col,40],[w,'#fff',12]]){x.lineWidth=lw;x.strokeStyle=c;x.globalAlpha=lw>w?.45:.95;x.shadowColor=col;x.shadowBlur=bl;x.beginPath();P.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke()}
 if(dep<2)for(let j=0;j<3;j++){const p=P[10+Math.floor(rnd()*44)];bolt(p[0],p[1],p[0]+(rnd()-.5)*230,p[1]+(rnd()-.5)*230,am*.45,col,w*.45,dep+1)}}
function thumb(TL){TH={zm:1.22,oy:-.09,th:1};render(Math.round(.05*TL.fps),TL);TH={};
 s0=21;x.save();x.globalCompositeOperation='lighter';x.lineJoin='round';
 const cy=930;bolt(165,1140,515,cy,85,'#2f9bff',8);bolt(915,1140,565,cy,85,'#ff4a36',8);
 const G=x.createRadialGradient(540,cy,0,540,cy,400);G.addColorStop(0,'rgba(255,240,205,.95)');G.addColorStop(.13,'rgba(255,205,120,.65)');G.addColorStop(.4,'rgba(255,150,50,.16)');G.addColorStop(1,'rgba(255,120,30,0)');
 x.globalAlpha=1;x.shadowBlur=0;x.fillStyle=G;x.fillRect(0,cy-400,W,800);x.restore();
 const v=x.createLinearGradient(0,0,0,640);v.addColorStop(0,'rgba(2,4,12,.85)');v.addColorStop(1,'rgba(2,4,12,0)');x.fillStyle=v;x.fillRect(0,0,W,640);
 line('Test your',345,190);line('brain',592,275,'#ffd34d')}
