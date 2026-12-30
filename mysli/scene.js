import * as T from 'three';import{RoundedBoxGeometry as RB}from'three/addons/geometries/RoundedBoxGeometry.js';import{RoomEnvironment}from'three/addons/environments/RoomEnvironment.js';
const W=1080,H=1920,out=document.getElementById('o'),x2=out.getContext('2d');
const TL=await(await fetch('sim.json')).json(),D=new Float32Array(await(await fetch('balls.bin')).arrayBuffer()),{N,F}=TL;
let sd=9;const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296};
const gl=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});gl.setSize(W,H,false);gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;gl.toneMapping=T.ACESFilmicToneMapping;
const S=new T.Scene();S.background=new T.Color('#070a18');S.environment=new T.PMREMGenerator(gl).fromScene(new RoomEnvironment(),.04).texture;
const M=(c,r=.7,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,...o});
const add=(g,m,x=0,y=0,z=0,p=S,sh=true)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=sh;p.add(o);return o};
const bx=(a,b,c,r=.04)=>new RB(a,b,c,4,r),sp=(r,...a)=>new T.SphereGeometry(r,40,28,...a);
// pokoj
for(let i=0;i<9;i++)add(bx(.375,.1,7,.01),M(['#7a4a2c','#84522f','#6f4327'][i%3],.55),-1.52+i*.38,-.05,1.8);
const wall=M('#34407c',.95);add(new T.BoxGeometry(3.6,5.6,.1),wall,0,2.8,-1.56);add(new T.BoxGeometry(.1,5.6,3.2),wall,-1.76,2.8,0);add(new T.BoxGeometry(.1,5.6,3.2),wall,1.76,2.8,0);
add(bx(3.4,.14,.05,.02),M('#e9e6f5',.6),0,.07,-1.49);
// okno z ksiezycem
{const c=new OffscreenCanvas(512,640),g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,640);q.addColorStop(0,'#0c1446');q.addColorStop(1,'#33509c');g.fillStyle=q;g.fillRect(0,0,512,640);for(let i=0;i<70;i++){g.globalAlpha=.3+rnd()*.7;g.fillStyle='#fff';g.beginPath();g.arc(rnd()*512,rnd()*640,1+rnd()*3,0,7);g.fill()}g.globalAlpha=1;g.fillStyle='#fff6d4';g.shadowColor='#fff2b8';g.shadowBlur=60;g.beginPath();g.arc(340,200,78,0,7);g.fill();g.shadowBlur=0;g.fillStyle='#ead9a4';for(const[a,b,r]of[[315,180,16],[365,225,12],[350,165,8]]){g.beginPath();g.arc(a,b,r,0,7);g.fill()}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;add(new T.PlaneGeometry(1.15,1.45),new T.MeshBasicMaterial({map:t}),-.75,3.25,-1.5,S,false);const f=M('#f1eefc',.5);for(const[a,b,x,y]of[[1.3,.09,0,.74],[1.3,.09,0,-.74],[.09,1.5,-.6,0],[.09,1.5,.6,0],[.05,1.45,0,0],[1.15,.05,0,0]])add(bx(a,b,.09,.02),f,-.75+x,3.25+y,-1.48)}
{const p=add(bx(.8,1,.05,.02),M('#ffb84d',.6),.85,3.2,-1.49);const c=new OffscreenCanvas(320,400),g=c.getContext('2d');g.fillStyle='#ffb84d';g.fillRect(0,0,320,400);g.fillStyle='#2b2f55';await document.fonts.load('800 92px A');for(const[z,a,b]of[[90,60,330],[140,115,245],[210,150,170]]){g.font=`800 ${z}px A`;g.fillText('z',a,b)}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;add(new T.PlaneGeometry(.74,.93),M('#ffffff',.6,{map:t}),.85,3.2,-1.46)}
// lozko
add(bx(1.75,1.5,.14,.07),M('#8a5a38',.5),0,.9,-1.42);add(bx(1.66,.42,2.4,.06),M('#8a5a38',.5),0,.24,-.25);add(bx(1.56,.36,2.3,.12),M('#f4f1ff',.9),0,.62,-.25);
add(bx(1.05,.34,.55,.16),M('#ffffff',.9),0,.98,-1.12);const bl=add(bx(1.68,.42,1.65,.18),M('#ff6b57',.9),0,.93,.14);add(bx(1.7,.2,.32,.1),M('#ffd9c9',.9),0,1.09,-.62);const body=add(sp(.5),M('#ff6b57',.9),0,1.0,.05);body.scale.set(.95,.5,1.35);
// szafka, zegar, lampka
add(bx(.52,.78,.52,.04),M('#8a5a38',.5),1.3,.4,-1.15);add(sp(.03),M('#f2c66b',.3),1.3,.5,-.87);
{const c=new OffscreenCanvas(256,128),g=c.getContext('2d');g.fillStyle='#120808';g.fillRect(0,0,256,128);g.fillStyle='#ff4030';g.font='800 92px A';window.clk=()=>{};const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;await document.fonts.load('800 92px A');g.textAlign='center';g.fillText('3:07',128,97);add(bx(.4,.22,.16,.04),M('#22243a',.4),1.22,.9,-1.0);add(new T.PlaneGeometry(.34,.17),new T.MeshBasicMaterial({map:t}),1.22,.9,-.915,S,false)}
const shade=add(new T.CylinderGeometry(.13,.21,.26,32,1,true),M('#ffe2a8',.8,{emissive:'#ffb347',emissiveIntensity:1.1,side:2}),1.42,1.33,-1.25);add(new T.CylinderGeometry(.02,.08,.42,20),M('#d9d4ee',.4),1.42,1.0,-1.25);
// postac
const hd=new T.Group();hd.position.set(0,1.42,-.85);S.add(hd);const skin=M('#ffc79e',.6);add(sp(.42),skin,0,0,0,hd).scale.set(1.02,.96,.95);
for(const s of[-1,1])add(sp(.09),skin,s*.42,-.03,0,hd);const hair=M('#4a2a1c',.8);const hc=add(sp(.435,0,6.3,0,1.25),hair,0,.035,-.03,hd);hc.rotation.x=-.42;for(const[a,b,r]of[[-.16,.42,.4],[0,.47,0],[.15,.42,-.45]]){const h=add(new T.ConeGeometry(.075,.24,14),hair,a,b,.0,hd);h.rotation.z=r}
add(sp(.05),M('#f5a97f',.6),0,-.05,.41,hd);const eyes=[];for(const s of[-1,1]){const g=new T.Group();g.position.set(s*.155,.065,.325);hd.add(g);const w=add(sp(.125),M('#ffffff',.15),0,0,0,g);w.scale.z=.6;const p=add(sp(.056),M('#15131f',.1),0,0,.055,g);add(sp(.016),new T.MeshBasicMaterial({color:'#fff'}),.02,.025,.105,g,false);const lid=add(sp(.133,0,6.3,0,Math.PI/2),M('#f6b88d',.6),0,0,0,g);lid.scale.z=.72;const lo=add(sp(.133,0,6.3,Math.PI/2,Math.PI/2),M('#f6b88d',.6),0,0,0,g);lo.scale.z=.72;const br=add(new T.CapsuleGeometry(.018,.13,6,12),hair,s*.155,.25,.36,hd);br.rotation.z=Math.PI/2;const lash=add(new T.TorusGeometry(.10,.012,8,24,Math.PI),M('#6b3d28',.8),s*.155,.075,.425,hd);lash.rotation.z=Math.PI;eyes.push({g,p,lid,lo,br,s,lash})}
const mouth=add(sp(.07),M('#7a2230',.6),0,-.2,.355,hd);const smile=add(new T.TorusGeometry(.075,.014,8,24,Math.PI),M('#8a3a2a',.7),0,-.17,.385,hd);smile.rotation.z=Math.PI;
const hp=new T.Group();hd.add(hp);const hb=add(new T.TorusGeometry(.49,.038,16,60,Math.PI),M('#f7f4ff',.3),0,.02,0,hp);for(const s of[-1,1]){const c=add(new T.CylinderGeometry(.165,.165,.12,40),M('#f7f4ff',.3),s*.475,-.02,0,hp);c.rotation.z=Math.PI/2;const r=add(new T.TorusGeometry(.125,.018,12,40),M('#7ef0d0',.3,{emissive:'#36e0b4',emissiveIntensity:2.2}),s*.54,-.02,0,hp);r.rotation.y=Math.PI/2}
// mysli = kulki z buzkami
const face=k=>{const c=new OffscreenCanvas(1024,512),g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,1024,512);for(const cx of[256,768]){g.fillStyle='#17141f';for(const s of[-1,1]){g.beginPath();g.ellipse(cx+s*52,232,20,30,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(cx+s*52+6,222,7,0,7);g.fill();g.fillStyle='#17141f';if(k){g.save();g.translate(cx+s*52,185);g.rotate(s*.45);g.fillRect(-34,-6,68,12);g.restore()}}g.beginPath();g.ellipse(cx,298,k?34:20,k?26:22,0,0,7);g.fill()}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
const COL=['#ff4d5e','#ffb020','#ffe14a','#3ddc84','#35b8ff','#9a6bff','#ff7ad1'];const sets=[0,1].map(k=>{const ids=[...Array(N).keys()].filter(i=>(i%2)==k);const m=new T.InstancedMesh(new T.SphereGeometry(1,22,15),new T.MeshPhysicalMaterial({map:face(k),roughness:.3,clearcoat:.6,emissive:'#ffffff',emissiveIntensity:0}),ids.length);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;ids.forEach((id,j)=>m.setColorAt(j,new T.Color(COL[(id*5+id%3)%7])));S.add(m);return{m,ids}});
const ph=[...Array(N)].map(()=>[rnd(),rnd(),rnd()]);
// swiatlo
const moon=new T.DirectionalLight('#7f9dff',2.2);moon.position.set(-2.5,6.5,5);moon.castShadow=true;moon.shadow.mapSize.set(2048,2048);Object.assign(moon.shadow.camera,{left:-3.5,right:3.5,top:4,bottom:-3.5,near:1,far:14});moon.shadow.normalBias=.02;S.add(moon);
const lamp=new T.PointLight('#ffb25e',9,7,1.7);lamp.position.set(1.25,1.6,-.7);S.add(lamp);const key=new T.PointLight('#ffe6cf',7,8,1.6);key.position.set(.3,3.3,2.2);S.add(key);S.add(new T.HemisphereLight('#5a6fe0','#20142e',.38));
const cam=new T.PerspectiveCamera(60,W/H,.05,60);const cl=(v)=>Math.max(0,Math.min(1,v)),sm=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)},mix=(a,b,k)=>a+(b-a)*k;
const fit=(s,size,mx=940)=>{x2.font=`800 ${size}px A`;const w=x2.measureText(s).width;return w>mx?size*mx/w:size};
const line=(s,y,size,c='#fff',a=1)=>{size=fit(s,size);x2.globalAlpha=a;x2.font=`800 ${size}px A`;x2.textAlign='center';x2.lineJoin='round';x2.lineWidth=size*.18;x2.strokeStyle='#0a0d20';x2.strokeText(s,W/2,y);x2.fillStyle=c;x2.fillText(s,W/2,y);x2.globalAlpha=1};
const m4=new T.Matrix4(),q=new T.Quaternion(),v=new T.Vector3(),sc=new T.Vector3();
window.render=(i,th)=>{const t=i/TL.fps,C=TL.calm,Wk=TL.wake,f=Math.min(i,F-1),c=Math.max(0,t-C),woke=t>=Wk;
 const pan=sm(5,9.6,t)*(1-sm(C,C+.4,t)),calm=sm(C,C+1.6,t)*(woke?0:1);
 for(const{m,ids}of sets){ids.forEach((id,j)=>{const o=(f*N+id)*7;const r=TL.r[id];if(t<TL.t[id]||D[o+3]==0&&D[o+6]==0){m.setMatrixAt(j,m4.makeScale(0,0,0));return}
  let x=D[o],y=D[o+1],z=D[o+2],s=r;q.set(D[o+3],D[o+4],D[o+5],D[o+6]);if(c>0){const[a,b,d]=ph[id],e=Math.max(0,c-.15-a*1.3);y+=.55*e*e*(.7+b)+.12*Math.sin(e*2+a*9);const R=.10*e;x+=Math.sin(e*1.4+d*6.3)*R;z+=Math.cos(e*1.4+d*6.3)*R;s*=1-sm(.7+b*.5,1.7+b*.6,e)}
  m.setMatrixAt(j,m4.compose(v.set(x,y,z),q,sc.setScalar(Math.max(1e-5,s))))});m.instanceMatrix.needsUpdate=true;m.material.emissive.set('#5a78ff');m.material.emissiveIntensity=.35*calm;}
 // twarz
 const close=woke?0:sm(C+1.3,C+3.2,t),first=t<TL.thoughts[1][0];let bk=0;for(const b of[1.3,3.1,4.7,C-.05])if(Math.abs(t-b)<.09)bk=1-Math.abs(t-b)/.09;if(t<.18||0)bk=0;
 const lidv=Math.max(close,bk,.0),wide=woke?1.22:1+.22*pan+(t<.5?.18:0);
 eyes.forEach(e=>{e.g.scale.setScalar(wide*(1-.08*close));e.lid.rotation.x=mix(-1.25,.10,lidv);e.lo.rotation.x=mix(.95,-.0,lidv);const px=Math.sin(t*(2+pan*13))*.035*(1-close),py=(t<.4?.05:woke?.0:.02*Math.sin(t*3.1+pan*t*9));e.p.position.set(px,py,.055);e.p.visible=e.g.children[2].visible=lidv<.75;e.p.scale.setScalar(1-.35*pan-(woke?.3:0));e.br.position.y=.25+.05*pan+(woke?.06:0)+(t<.6?.05:0)-.02*close;e.br.rotation.z=Math.PI/2+e.s*(-.35*pan+.1*close);e.lash.visible=close>.96});
 mouth.visible=close<.5;smile.visible=close>=.5;mouth.scale.set(1+.5*pan,.35+pan*1.1+(woke?.5:0)+.12*Math.abs(Math.sin(t*14))*(t<C?1:0),.5);
 let hb0=0;if(t<C)for(const a of TL.hits)if(t>=a&&t-a<.35)hb0=Math.max(hb0,.06*Math.sin(Math.min(1,(t-a)/.05)*1.57)*Math.exp(-(t-a)*11));
 const jig=pan*.018;hd.position.set(jig*Math.sin(t*61),1.42+jig*Math.sin(t*77)+.012*Math.sin(t*1.8)*calm-hb0,-.85);hd.scale.set(1+hb0*.9,1-hb0*1.6,1+hb0*.9);hd.rotation.z=.05*Math.sin(t*2.1)*pan+.10*close;hd.rotation.x=-.05*close;
 const hd0=sm(C-.28,C,t);hp.visible=t>C-.28&&!woke;hp.position.y=mix(1.5,0,hd0);hp.scale.setScalar(1+.10*Math.exp(-c*9)*Math.cos(c*32)*(c>0?1:0));body.scale.y=.5+.035*Math.sin(t*1.8)*calm;
 // kamera i nastroj
 const z=sm(.6,6.3,t)*(1-sm(C+1.6,Wk-.6,t));cam.position.set(pan*.02*Math.sin(t*50),mix(2.05,3.45,z),mix(2.75,6.9,z));cam.lookAt(0,mix(1.72,1.85,z),mix(-.85,-.2,z));cam.updateProjectionMatrix();
 S.environmentIntensity=mix(.13,.08,calm);moon.intensity=mix(.95,.80,calm);key.intensity=mix(2.3,1.0,calm);lamp.intensity=mix(8.5,1.3,calm);shade.material.emissiveIntensity=mix(1.5,.25,calm);gl.toneMappingExposure=1.05;
 gl.render(S,cam);x2.drawImage(gl.domElement,0,0);
 if(th){line('My brain',300,220);line('at 3 AM',500,220,'#ffe14a');return}
 if(t<C-.1){line('My brain at 3 AM',250,84);let k=0;TL.thoughts.forEach((a,j)=>{if(t>=a[0])k=j});const a=TL.thoughts[k],p=t-a[0],s=1+(k?.25*Math.exp(-p*14):0);line(a[2],385,(k>3?120:92)*s,'#ffe14a')}
 else if(c>.5&&c<2.6)line('Headphones on.',330,104,'#fff',sm(.5,.8,c)*(1-sm(2.3,2.6,c)));
 else if(c>=2.8&&!woke){const a=sm(2.8,3.3,c);line('QBINAURAL',310,130,'#8ff5d8',a);line('Sleep sounds for loud brains',400,58,'#fff',a)}
 else if(woke&&t>Wk+.2)line('Did I lock the door?',385,92,'#ffe14a');
};window.ready=document.fonts.load('800 50px A').then(()=>true);
