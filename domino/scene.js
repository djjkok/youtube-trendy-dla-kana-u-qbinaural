import * as T from 'three';import{RoundedBoxGeometry}from'three/addons/geometries/RoundedBoxGeometry.js';import{RoomEnvironment}from'three/addons/environments/RoomEnvironment.js';
const W=1080,H=1920,out=document.getElementById('o'),x2=out.getContext('2d');
const TL=await(await fetch('timeline.json')).json(),N=TL.h.length,h=TL.h,X=TL.x,HL=h[N-1];
let sd=5;const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296};
const gl=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});gl.setSize(W,H,false);gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=.80;
const S=new T.Scene();S.environment=new T.PMREMGenerator(gl).fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.38;
const SKY=new T.Color('#9fd3f2');S.fog=new T.Fog('#cfe8f3',1,10);
{const c=new OffscreenCanvas(4,512),g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,512);q.addColorStop(0,'#3f9be0');q.addColorStop(.55,'#a9dbf5');q.addColorStop(1,'#e4f3f7');g.fillStyle=q;g.fillRect(0,0,4,512);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;S.background=t}
const sun=new T.DirectionalLight('#fff0d2',4.0);sun.castShadow=true;sun.shadow.mapSize.set(3072,3072);sun.shadow.radius=3;S.add(sun,sun.target);S.add(new T.HemisphereLight('#cfeaff','#5f8a45',.55));
const mat=(c,r=.35,m=0)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m});
// podloze: siatka w skali logarytmicznej, zawsze czytelna
const uS={value:1};const gm=mat('#4f9e35',.95);gm.onBeforeCompile=s=>{s.uniforms.uS=uS;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wp;').replace('#include <begin_vertex>','#include <begin_vertex>\nwp=(modelMatrix*vec4(position,1.)).xyz;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 wp;uniform float uS;float ck(float c){vec2 q=wp.xz/c;vec2 f=fwidth(q)+1e-5;vec2 i=2.*(abs(fract((q-.5*f)*.5)-.5)-abs(fract((q+.5*f)*.5)-.5))/f;return .5-.5*i.x*i.y;}').replace('#include <color_fragment>','#include <color_fragment>\nfloat l=log(uS*.9)/log(4.),k=floor(l),fr=l-k;float g=mix(ck(pow(4.,k)),ck(pow(4.,k+1.)),smoothstep(.2,.8,fr));diffuseColor.rgb*=mix(.84,1.10,g);')};
const ground=new T.Mesh(new T.PlaneGeometry(1,1),gm);ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;S.add(ground);
const add=(g,m,p,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
// domino
const DW=.52,dom=[];const pip=[[],[[0,0]],[[-1,-1],[1,1]],[[-1,-1],[0,0],[1,1]],[[-1,-1],[1,1],[-1,1],[1,-1]],[[-1,-1],[1,1],[-1,1],[1,-1],[0,0]],[[-1,-1],[1,1],[-1,1],[1,-1],[-1,0],[1,0]]];
const box=new RoundedBoxGeometry(TL.A,1,DW,5,.022),pg=new T.CylinderGeometry(.042,.042,.012,24),white=mat('#ffffff',.3);
for(let n=0;n<N;n++){const g=new T.Group();g.position.x=X[n];g.scale.setScalar(h[n]);const c=new T.Color().setHSL(((n*.137)+.0)%1,.95,.47);
 add(box,new T.MeshPhysicalMaterial({color:c,roughness:.28,clearcoat:.7,clearcoatRoughness:.15}),g,-TL.A/2,.5,0);
 for(const s of[-1,1]){const fx=s<0?-TL.A-.001:.001;const b=add(new T.BoxGeometry(.012,.014,DW*.78),white,g,fx,.5,0);
  for(const[hf,k]of[[.25,n%6+1],[.75,(n*5+2)%6+1]])for(const[a,b2]of pip[k]){const p=add(pg,white,g,fx,hf+b2*.13,a*.14);p.rotation.z=Math.PI/2}}
 S.add(g);dom.push(g)}
// rekwizyty skali
const props=[];const P=(x,z,ry=0,s=1)=>{const g=new T.Group();props.push([g,s]);g.position.set(x,0,z);g.rotation.y=ry;g.scale.setScalar(s);S.add(g);return g};
const at=(n,k=1)=>[X[n],-h[n]*k];const cyl=(a,b,c,s=32)=>new T.CylinderGeometry(a,b,c,s),bx=(a,b,c)=>new T.BoxGeometry(a,b,c),sph=r=>new T.SphereGeometry(r,28,20);
{let[x,z]=at(1,.75);const c=P(x,z);for(let i=0;i<5;i++)add(cyl(.012,.012,.0022),mat('#e8b93a',.25,.9),c,(i%2)*.0015,.0012+i*.0024,0)}
{let[x,z]=at(3,.85);const c=P(x,z,.5);add(cyl(.041,.038,.095),mat('#f4f4f0',.25),c,0,.0475,0);const t=add(new T.TorusGeometry(.024,.006,12,28),mat('#f4f4f0',.25),c,.045,.05,0);add(cyl(.036,.036,.002),mat('#4a2814',.2),c,0,.0945,0)}
{let[x,z]=at(5,.8);const c=P(x,z);add(sph(.11),mat('#ff7a1a',.7),c,0,.11,0)}
const person=(x,z,col,ry=0)=>{const c=P(x,z,ry);const sk=mat('#e2a77f',.7),j=mat('#2b3a63',.8),t=mat(col,.8);for(const s of[-1,1]){add(new T.CapsuleGeometry(.075,.66,6,14),j,c,0,.42,s*.1);const a=add(new T.CapsuleGeometry(.05,.5,6,12),t,c,0,1.15,s*.25);a.rotation.x=-s*.14}add(new T.CapsuleGeometry(.17,.38,8,18),t,c,0,1.14,0);add(sph(.125),sk,c,0,1.62,0);add(new T.SphereGeometry(.135,24,14,0,6.3,0,1.5),mat('#3b2417',.9),c,0,1.64,0);return c};
{let[x,z]=at(8,1);person(x-.1,z,'#e8453c',.9);person(x+.62,z-.1,'#ffffff',.9)}
const car=(x,z,col,ry=0)=>{const c=P(x,z,ry);add(new RoundedBoxGeometry(4.3,.75,1.8,4,.2),mat(col,.25,.3),c,0,.75,0);add(new RoundedBoxGeometry(2.3,.7,1.6,4,.22),mat('#1c2733',.1,.5),c,-.15,1.35,0);for(const a of[-1.35,1.35])for(const s of[-.85,.85]){const w=add(cyl(.36,.36,.24),mat('#161616',.8),c,a,.36,s);w.rotation.x=Math.PI/2}return c};
{let[x,z]=at(11,1.15);car(x,z,'#2f7bff',.15)}
const tree=(x,z,s=1)=>{const c=P(x,z,rnd()*6,s);add(cyl(.22,.32,2.4,10),mat('#7a5230',.9),c,0,1.2,0);const l=mat(new T.Color().setHSL(.30+rnd()*.06,.5,.30),.9);for(const[a,b,d,r]of[[0,4,0,1.7],[.9,3.3,.4,1.2],[-.8,3.4,-.5,1.25]])add(new T.IcosahedronGeometry(r,2),l,c,a,b,d);return c};
const house=(x,z,col,ry=0,s=1)=>{const c=P(x,z,ry,s);add(bx(8,5,7),mat(col,.8),c,0,2.5,0);const sh=new T.Shape([[-4.7,0],[4.7,0],[0,3.6]].map(p=>new T.Vector2(...p)));const r=add(new T.ExtrudeGeometry(sh,{depth:8,bevelEnabled:false}),mat(['#b5452f','#8b3a2b','#c4593a'][Math.floor(rnd()*3)],.8),c,0,5,-4);add(bx(1,1.8,1),mat('#8d8d8d',.9),c,2.2,8,1.6);
 for(const s of[-1,1])for(const a of[-2.3,2.3]){add(bx(1.5,1.6,.12),mat('#dff2ff',.1,.2),c,a,2.9,s*3.52);add(bx(.12,1.6,1.5),mat('#dff2ff',.1,.2),c,s*4.02,2.9,a*.8)}add(bx(1.3,2.4,.12),mat('#5a3a22',.7),c,0,1.2,3.52);return c};
tree(at(12)[0],at(12,1.2)[1]);tree(at(12)[0]+4,at(12,1.6)[1],1.2);house(at(14)[0],-h[14]*1.15,'#fff1d6');tree(at(14)[0]+9,-h[14]*1.0,1.5);
const tower=(x,z,w,ht,col)=>{const c=P(x,z);add(bx(w,ht,w),mat(col,.5),c,0,ht/2,0);const g=mat('#9fc9e8',.12,.6);for(let y=3;y<ht-2;y+=3.4)add(bx(w+.15,1.7,w*.86),g,c,0,y,0),add(bx(w*.86,1.7,w+.15),g,c,0,y,0)};
tower(X[17]-4,-h[17]*1.05,13,34,'#e9e2d5');tower(X[17]+16,-h[17]*1.35,14,46,'#c9d3dc');tower(X[18]+6,-h[18]*1.15,17,58,'#e6cfc0');
for(const p of props){let n=0;while(n<N-1&&X[n+1]<=p[0].position.x+1e-6)n++;p.push(n)}
// wioska w strefie upadku
const vil=[];const cols=['#fff1d6','#ffd9c7','#d9ecff','#fff7a8','#e6ffd9','#f7d9ff'];const XL=X[N-1];
for(let i=0;i<5;i++)for(let j=0;j<3;j++){const a=XL+15+i*15.5,z=(j-1)*14.5;vil.push([house(a+rnd()*2,z,cols[(i*3+j)%6],[0,Math.PI/2,Math.PI][Math.floor(rnd()*3)],.95),a])}
for(let i=0;i<26;i++){const a=XL+9+rnd()*76,z=(rnd()-.5)*42;const ok=vil.every(([g])=>Math.hypot(g.position.x-a,g.position.z-z)>6.8);if(ok)vil.push([tree(a,z,.8+rnd()*.5),a])}
for(let i=0;i<5;i++)vil.push([car(XL+22+i*14,7.2*(i%2?1:-1),['#ff3b30','#ffcc00','#ffffff','#34c759','#222222'][i],rnd()*.1),XL+22+i*14]);
for(let i=0;i<70;i++){const a=rnd()*Math.PI*2,r=80+rnd()*330;const x=XL+42+Math.cos(a)*r,z=Math.sin(a)*r;if(Math.abs(z)>34&&!(z>0&&z<420)||x>XL+110&&Math.abs(z)>60)tree(x,z,1.6+rnd()*1.8)}
// pyl
const DN=900,dp=[];for(let i=0;i<DN;i++){const e=rnd()*4;let a,z,vx,vz;const L=HL,w=HL*DW/2;if(e<1.7){a=rnd()*L;z=w;vx=(rnd()-.5)*.4;vz=1}else if(e<3.2){a=rnd()*L;z=-w;vx=(rnd()-.5)*.4;vz=-1}else{a=L;z=(rnd()*2-1)*w;vx=1;vz=(rnd()-.5)*.5}dp.push([XL+a,z,vx,vz,.35+rnd(),rnd(),4+rnd()*9])}
const dg=new T.BufferGeometry(),da=new Float32Array(DN*3),dz=new Float32Array(DN),dal=new Float32Array(DN);dg.setAttribute('position',new T.BufferAttribute(da,3));dg.setAttribute('sz',new T.BufferAttribute(dz,1));dg.setAttribute('al',new T.BufferAttribute(dal,1));
const dm=new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:'attribute float sz,al;varying float a;void main(){a=al;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=sz*2300./-p.z;}',fragmentShader:'varying float a;void main(){vec2 u=gl_PointCoord*2.-1.;float r=dot(u,u);if(r>1.)discard;vec3 c=mix(vec3(.80,.72,.60),vec3(.97,.93,.85),.5-.5*u.y);gl_FragColor=vec4(c,a*(1.-r)*(1.-r));}'});
const dust=new T.Points(dg,dm);dust.frustumCulled=false;S.add(dust);
const cam=new T.PerspectiveCamera(46,W/H,.01,100);const sm=(a,b,v)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)},mix=(a,b,k)=>a+(b-a)*k;
const line=(s,y,size,c='#fff')=>{x2.font=`800 ${size}px A`;x2.textAlign='center';x2.lineJoin='round';x2.lineWidth=size*.17;x2.strokeStyle='#10202e';x2.strokeText(s,W/2,y);x2.fillStyle=c;x2.fillText(s,W/2,y)};
const lab=v=>v<1?Math.round(v*100)+' cm':v<10?v.toFixed(1)+' m':Math.round(v)+' m';
window.render=(i,th)=>{const t=i/TL.fps,u=TL.u[i],s=h[0]*Math.pow(1.5,u),fx=X[0]+(X[N-1]-X[0])*(s-h[0])/(HL-h[0]);
 dom.forEach((g,n)=>g.rotation.z=-TL.ang[i][n]);
 const k=sm(15.8,19,u),tl=t-TL.Tend,la=TL.ang[i][N-1];
 // kamera: z boku i od tylu -> na finale przed wioske
 const az=mix(-.70,.86,k),r=mix(3.9,2.75,k),cy=mix(1.45,1.35,k);const tx=mix(mix(.25,.85,sm(0,4,u)),.46,k),ty=mix(.80,.50,k);
 let sh=tl>0?Math.exp(-tl*3.2)*.028:0;const hitN=u-Math.floor(u);if(u>11&&u<18.99)sh+=Math.exp(-hitN*9)*.006*(u-10)/8;
 cam.position.set(fx+s*(tx+Math.sin(az)*r+sh*Math.sin(t*71)),s*(cy+sh*Math.sin(t*93+1)),s*(Math.cos(az)*r));cam.lookAt(fx+s*tx,s*(ty+sh*.6*Math.sin(t*83)),0);
 cam.near=s*.05;cam.far=s*90;cam.updateProjectionMatrix();S.fog.near=s*14;S.fog.far=s*85;uS.value=s;
 ground.scale.setScalar(s*400);ground.position.x=fx;
 const D=s*3.1;Object.assign(sun.shadow.camera,{left:-D,right:D,top:D,bottom:-D,near:s*.1,far:s*14});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=s*.004;sun.shadow.bias=-.0004;
 sun.target.position.set(fx+s*.5,0,0);sun.position.set(fx+s*(.5-2.2),s*5.2,s*3.4);
 for(const[g,s1,n]of props)if(n!=null){const v=sm(n-6.2,n-5.2,u);g.visible=v>0&&u<n+7;g.scale.setScalar(Math.max(1e-4,v*s1))}
 // splaszczanie wioski pod plyta
 const ta=Math.tan(Math.PI/2-la);for(const[g,a]of vil){const c=la>1e-3?(a-XL-3)*ta:1e9;if(g.userData.s==null)g.userData.s=g.scale.x;g.scale.y=g.userData.s*Math.max(.004,Math.min(1,c/(9*g.userData.s)))}
 dust.visible=tl>0;if(tl>0){dp.forEach((p,j)=>{const e=1-Math.exp(-tl*2.6*p[4]);da[j*3]=p[0]+p[2]*e*34*p[4];da[j*3+1]=1+e*p[6]*1.9;da[j*3+2]=p[1]+p[3]*e*32*p[4];dz[j]=5+e*17*(.5+p[5]);dal[j]=.80*Math.min(1,tl*14)*Math.exp(-tl*.75)});for(const q of['position','sz','al'])dg.attributes[q].needsUpdate=true}
 gl.render(S,cam);x2.drawImage(gl.domElement,0,0);
 if(th){line('4 cm',330,230);line('vs village',520,150,'#ffd92e');return}
 if(t<3){line('Can a 4 cm domino',300,96);line('flatten a village?',412,96,'#ffd92e')}
 else if(tl<0){line(lab(h[Math.min(N-1,Math.floor(u+1e-6))]),400,190,'#ffd92e')}
 else if(tl>.25){line('89 m',390,190,'#ffd92e');line('Yes.',540,130)}
 x2.globalAlpha=.75;x2.font='800 38px A';x2.fillStyle='#fff';x2.shadowColor='rgba(0,0,0,.6)';x2.shadowBlur=10;x2.fillText('@qbinaural',W/2,1500);x2.shadowBlur=0;x2.globalAlpha=1
};window.ready=document.fonts.load('800 50px A').then(()=>true);
