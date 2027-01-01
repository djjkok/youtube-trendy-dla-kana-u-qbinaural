import * as T from 'three';import{RoundedBoxGeometry as RB}from'three/addons/geometries/RoundedBoxGeometry.js';import{RoomEnvironment}from'three/addons/environments/RoomEnvironment.js';
const W=1080,H=1920,out=document.getElementById('o'),x2=out.getContext('2d');
const TL=await(await fetch('plan.json')).json();
let sd=9;const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296};
const gl=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});gl.setSize(W,H,false);gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;gl.toneMapping=T.ACESFilmicToneMapping;
const S=new T.Scene();S.background=new T.Color('#070a18');S.environment=new T.PMREMGenerator(gl).fromScene(new RoomEnvironment(),.04).texture;
const M=(c,r=.7,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,...o});
const BED=new T.Group(),GYM=new T.Group();S.add(BED,GYM);let P=BED;const add=(g,m,x=0,y=0,z=0,p=P,sh=true)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=sh;p.add(o);return o};
const bx=(a,b,c,r=.04)=>new RB(a,b,c,4,r),sp=(r,...a)=>new T.SphereGeometry(r,40,28,...a);
// pokoj
for(let i=0;i<9;i++)add(bx(.375,.1,7,.01),M(['#7a4a2c','#84522f','#6f4327'][i%3],.55),-1.52+i*.38,-.05,1.8);
const wall=M('#34407c',.95);add(new T.BoxGeometry(3.6,5.6,.1),wall,0,2.8,-1.56);add(new T.BoxGeometry(.1,5.6,3.2),wall,-1.76,2.8,0);add(new T.BoxGeometry(.1,5.6,3.2),wall,1.76,2.8,0);
add(bx(3.4,.14,.05,.02),M('#e9e6f5',.6),0,.07,-1.49);
// okno z ksiezycem
const sky=day=>{const c=new OffscreenCanvas(512,640),g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,640);q.addColorStop(0,day?'#6cc4ff':'#0c1446');q.addColorStop(1,day?'#ffd9a0':'#33509c');g.fillStyle=q;g.fillRect(0,0,512,640);if(!day)for(let i=0;i<70;i++){g.globalAlpha=.3+rnd()*.7;g.fillStyle='#fff';g.beginPath();g.arc(rnd()*512,rnd()*640,1+rnd()*3,0,7);g.fill()}g.globalAlpha=1;g.fillStyle=day?'#fff3b0':'#fff6d4';g.shadowColor=day?'#ffd24d':'#fff2b8';g.shadowBlur=day?120:60;g.beginPath();g.arc(340,day?330:200,day?95:78,0,7);g.fill();const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
const skyN=sky(0),skyD=sky(1),win=add(new T.PlaneGeometry(1.15,1.45),new T.MeshBasicMaterial({map:skyN}),-.75,3.25,-1.5,BED,false);{const f=M('#f1eefc',.5);for(const[a,b,x,y]of[[1.3,.09,0,.74],[1.3,.09,0,-.74],[.09,1.5,-.6,0],[.09,1.5,.6,0],[.05,1.45,0,0],[1.15,.05,0,0]])add(bx(a,b,.09,.02),f,-.75+x,3.25+y,-1.48)}
const poster=new T.Group();poster.position.set(.85,3.1,-1.47);BED.add(poster);{add(bx(.8,1,.05,.02),M('#ffb84d',.6),0,0,0,poster);const c=new OffscreenCanvas(320,400),g=c.getContext('2d');g.fillStyle='#ffb84d';g.fillRect(0,0,320,400);g.fillStyle='#2b2f55';await document.fonts.load('800 92px A');for(const[z,a,b]of[[90,60,330],[140,115,245],[210,150,170]]){g.font=`800 ${z}px A`;g.fillText('z',a,b)}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;add(new T.PlaneGeometry(.74,.93),M('#ffffff',.6,{map:t}),0,0,.03,poster)}
// lozko
add(bx(1.75,1.5,.14,.07),M('#8a5a38',.5),0,.9,-1.42);add(bx(1.66,.42,2.4,.06),M('#8a5a38',.5),0,.24,-.25);add(bx(1.56,.36,2.3,.12),M('#f4f1ff',.9),0,.62,-.25);
add(bx(1.05,.34,.55,.16),M('#ffffff',.9),0,.98,-1.12);const bl=add(bx(1.68,.42,1.65,.18),M('#ff6b57',.9),0,.93,.14);add(bx(1.7,.2,.32,.1),M('#ffd9c9',.9),0,1.09,-.62);const body=add(sp(.5),M('#ff6b57',.9),0,1.0,.05);body.scale.set(.95,.5,1.35);
// szafka, zegar, lampka
add(bx(.52,.78,.52,.04),M('#8a5a38',.5),1.3,.4,-1.15);add(sp(.03),M('#f2c66b',.3),1.3,.5,-.87);
await document.fonts.load('800 92px A');const ctex=tx=>{const c=new OffscreenCanvas(256,128),g=c.getContext('2d');g.fillStyle='#120808';g.fillRect(0,0,256,128);g.fillStyle='#ff4030';g.font='800 92px A';g.textAlign='center';g.fillText(tx,128,97);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};const c321=ctex('3:21'),c700=ctex('6:00');
const clock=new T.Group();clock.position.set(1.22,.9,-1);BED.add(clock);add(bx(.4,.22,.16,.04),M('#22243a',.4),0,0,0,clock);const cface=add(new T.PlaneGeometry(.34,.17),new T.MeshBasicMaterial({map:c321}),0,0,.085,clock,false);
const shade=add(new T.CylinderGeometry(.13,.21,.26,32,1,true),M('#ffe2a8',.8,{emissive:'#ffb347',emissiveIntensity:1.1,side:2}),1.42,1.33,-1.25);add(new T.CylinderGeometry(.02,.08,.42,20),M('#d9d4ee',.4),1.42,1.0,-1.25);
// postac
const hd=new T.Group();hd.position.set(0,1.42,-.85);S.add(hd);const skin=M('#ffc79e',.6);add(sp(.42),skin,0,0,0,hd).scale.set(1.02,.96,.95);
for(const s of[-1,1])add(sp(.09),skin,s*.42,-.03,0,hd);const hair=M('#4a2a1c',.8);const hc=add(sp(.435,0,6.3,0,1.25),hair,0,.035,-.03,hd);hc.rotation.x=-.42;for(const[a,b,r]of[[-.16,.42,.4],[0,.47,0],[.15,.42,-.45]]){const h=add(new T.ConeGeometry(.075,.24,14),hair,a,b,.0,hd);h.rotation.z=r}
add(sp(.05),M('#f5a97f',.6),0,-.05,.41,hd);const eyes=[];for(const s of[-1,1]){const g=new T.Group();g.position.set(s*.155,.065,.325);hd.add(g);const w=add(sp(.125),M('#ffffff',.15),0,0,0,g);w.scale.z=.6;const p=add(sp(.056),M('#15131f',.1),0,0,.055,g);add(sp(.016),new T.MeshBasicMaterial({color:'#fff'}),.02,.025,.105,g,false);const lid=add(sp(.133,0,6.3,0,Math.PI/2),M('#f6b88d',.6),0,0,0,g);lid.scale.z=.72;const lo=add(sp(.133,0,6.3,Math.PI/2,Math.PI/2),M('#f6b88d',.6),0,0,0,g);lo.scale.z=.72;const br=add(new T.CapsuleGeometry(.018,.13,6,12),hair,s*.155,.25,.36,hd);br.rotation.z=Math.PI/2;const lash=add(new T.TorusGeometry(.10,.012,8,24,Math.PI),M('#6b3d28',.8),s*.155,.075,.425,hd);lash.rotation.z=Math.PI;eyes.push({g,p,lid,lo,br,s,lash})}
const mouth=add(sp(.07),M('#7a2230',.6),0,-.2,.355,hd);const smile=add(new T.TorusGeometry(.075,.014,8,24,Math.PI),M('#8a3a2a',.7),0,-.17,.385,hd);smile.rotation.z=Math.PI;
const hp=new T.Group();hd.add(hp);const hb=add(new T.TorusGeometry(.49,.038,16,60,Math.PI),M('#f7f4ff',.3),0,.02,0,hp);for(const s of[-1,1]){const c=add(new T.CylinderGeometry(.165,.165,.12,40),M('#f7f4ff',.3),s*.475,-.02,0,hp);c.rotation.z=Math.PI/2;const r=add(new T.TorusGeometry(.125,.018,12,40),M('#7ef0d0',.3,{emissive:'#36e0b4',emissiveIntensity:2.2}),s*.54,-.02,0,hp);r.rotation.y=Math.PI/2}
// komar
const mos=new T.Group();BED.add(mos);{const dk=M('#4a4456',.5);const b=add(new T.CapsuleGeometry(.045,.16,8,16),dk,0,-.03,-.10,mos);b.rotation.x=1.15;add(sp(.065),dk,0,.03,.03,mos);for(const q of[-1,1]){add(sp(.042),M('#fff',.15),q*.04,.075,.075,mos);add(sp(.02),M('#111',.1),q*.04,.075,.108,mos);for(const z of[-.08,0,.05]){const l=add(new T.CapsuleGeometry(.006,.13,4,8),dk,q*.075,-.07,z,mos);l.rotation.z=q*.7}}const n=add(new T.ConeGeometry(.013,.17,12),M('#e0566a',.4),0,-.01,.16,mos);n.rotation.x=1.9}
const wings=[-1,1].map(q=>{const g=new T.Group();g.position.set(q*.02,.08,-.03);mos.add(g);const w=add(sp(.1),new T.MeshStandardMaterial({color:'#dff4ff',transparent:true,opacity:.55,roughness:.2,emissive:'#8fd0ff',emissiveIntensity:.35}),q*.1,.02,-.03,g,false);w.scale.set(1.1,.08,.55);g.userData.q=q;return g});
// pies
const dlegs=[];const dog=new T.Group();S.add(dog);const fur=M('#d9924a',.85),fl=M('#fff1dc',.85),dk2=M('#5a3420',.85);{const b=add(sp(.27),fur,0,.30,-.08,dog);b.scale.set(1,1.12,1.15);const ch=add(sp(.2),fl,0,.28,.10,dog);ch.scale.set(.9,1.1,.8);for(const q of[-1,1]){const lg=new T.Group();dog.add(lg);dlegs.push(lg);const l=add(new T.CapsuleGeometry(.062,.17,8,16),fur,q*.14,.12,.17,lg);add(sp(.075),fl,q*.14,.04,.20,lg)}}
const tail=new T.Group();tail.position.set(0,.36,-.34);dog.add(tail);{const c=add(new T.CapsuleGeometry(.045,.24,8,16),fur,0,.14,-.05,tail);c.rotation.x=-.4}
const dh=new T.Group();dh.position.set(0,.70,.06);dog.add(dh);{add(sp(.255),fur,0,0,0,dh).scale.set(1.05,.95,.95);const sn=add(sp(.13),fl,0,-.055,.20,dh);sn.scale.set(1.05,.72,1);add(sp(.045),M('#1c1418',.2),0,.005,.325,dh)}
const jaw=new T.Group();jaw.position.set(0,-.09,.16);dh.add(jaw);{const j=add(sp(.1),M('#8c2636',.6),0,-.03,.08,jaw);j.scale.set(.95,.5,1);const t=add(sp(.055),M('#ff8fa0',.5),0,-.045,.14,jaw);t.scale.set(.9,.35,1.3)}
const dears=[-1,1].map(q=>{const g=new T.Group();g.position.set(q*.2,.13,0);dh.add(g);const e=add(sp(.12),dk2,q*.06,-.13,0,g);e.scale.set(.55,1.35,.8);g.userData.q=q;return g});
const deyes=[],dlash=[];for(const q of[-1,1]){deyes.push(add(sp(.042),M('#15131f',.08),q*.10,.06,.225,dh));const l=add(new T.TorusGeometry(.045,.011,8,20,Math.PI),M('#3b2417',.8),q*.10,.065,.236,dh);l.rotation.z=Math.PI;dlash.push(l)}
// swiatlo
const moon=new T.DirectionalLight('#7f9dff',2.2);moon.position.set(-2.5,6.5,5);moon.castShadow=true;moon.shadow.mapSize.set(2048,2048);Object.assign(moon.shadow.camera,{left:-3.5,right:3.5,top:4,bottom:-3.5,near:1,far:14});moon.shadow.normalBias=.02;S.add(moon);
const lamp=new T.PointLight('#ffb25e',9,7,1.7);lamp.position.set(1.25,1.6,-.7);S.add(lamp);const key=new T.PointLight('#ffe6cf',7,8,1.6);key.position.set(.3,3.3,2.2);S.add(key);S.add(new T.HemisphereLight('#5a6fe0','#20142e',.38));
const cam=new T.PerspectiveCamera(60,W/H,.05,60);const cl=(v)=>Math.max(0,Math.min(1,v)),sm=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)},mix=(a,b,k)=>a+(b-a)*k;
const fit=(s,size,mx=940)=>{x2.font=`800 ${size}px A`;const w=x2.measureText(s).width;return w>mx?size*mx/w:size};
const line=(s,y,size,c='#fff',a=1)=>{size=fit(s,size);x2.globalAlpha=a;x2.font=`800 ${size}px A`;x2.textAlign='center';x2.lineJoin='round';x2.lineWidth=size*.18;x2.strokeStyle='#0a0d20';x2.strokeText(s,W/2,y);x2.fillStyle=c;x2.fillText(s,W/2,y);x2.globalAlpha=1};
// ---- silownia ----
P=GYM;
for(let a=0;a<7;a++)for(let b=0;b<8;b++)add(bx(.98,.1,.98,.02),M((a+b)%2?'#3a4160':'#333a57',.85),-3+a,-.05,-1.3+b);
add(new T.BoxGeometry(8,7,.1),M('#1f8a8c',.9),0,3.5,-1.65);add(new T.BoxGeometry(8,.5,.06),M('#ffc145',.7),0,1.05,-1.6);add(bx(8,.14,.06,.02),M('#14233f',.6),0,.07,-1.58);
const tex=(w,h,f)=>{const c=new OffscreenCanvas(w,h),g=c.getContext('2d');f(g);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
// neon 2027
add(bx(1.5,.72,.08,.06),M('#15203c',.5),.72,2.42,-1.55);add(new T.PlaneGeometry(1.42,.66),new T.MeshBasicMaterial({map:tex(710,330,g=>{g.fillStyle='#15203c';g.fillRect(0,0,710,330);g.textAlign='center';g.font='800 250px A';g.shadowColor='#ffb52e';g.shadowBlur=40;g.fillStyle='#ffe07a';g.fillText('2027',355,252);g.fillText('2027',355,252)})}),.72,2.42,-1.5,GYM,false);
// stojak z hantlami
const dumb=(w,rr,c,p,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);const b=add(new T.CylinderGeometry(rr*.28,rr*.28,w,14),M('#dfe5f2',.25,{metalness:.5}),0,0,0,g);b.rotation.z=Math.PI/2;for(const q of[-1,1]){const d=add(new T.CylinderGeometry(rr,rr,w*.3,6),M(c,.5),q*w*.38,0,0,g);d.rotation.z=Math.PI/2}return g};
for(const y of[.55,1.05])add(bx(1.3,.06,.4,.02),M('#14233f',.5),1.15,y,-1.3);for(const x of[.55,1.75])add(bx(.07,1.2,.36,.02),M('#14233f',.5),x,.6,-1.3);
[['#ff5a4d','#7ef0d0','#b58cff'],['#ffc145','#ff8fc0','#6fc8ff']].forEach((r,j)=>r.forEach((c,i)=>dumb(.32,.1,c,GYM,.78+i*.38,.68+j*.5,-1.25)));
add(bx(.86,.85,.7,.05),M('#b3703c',.7),-1.12,.425,-.85);add(bx(.9,.07,.74,.03),M('#8a5230',.7),-1.12,.86,-.85);
// cialo Q
const red=M('#ff6b57',.8),navy=M('#2b3a78',.8),shoe=M('#f4f1ff',.5);const tor=new T.Group();GYM.add(tor);{const a=add(new T.CapsuleGeometry(.25,.2,12,28),red,0,.24,0,tor);a.scale.set(1.08,1,.86);const b=add(sp(.262),navy,0,.06,0,tor);b.scale.set(1.04,.68,.9);add(new T.PlaneGeometry(.26,.26),new T.MeshStandardMaterial({transparent:true,map:tex(128,128,g=>{g.fillStyle='#fff';g.font='800 120px A';g.textAlign='center';g.fillText('Q',64,104)})}),0,.27,.222,tor,false).rotation.x=-.04}
const seg=(r,m)=>add(new T.CylinderGeometry(r,r,1,20),m),up0=new T.Vector3(0,1,0),V=(x,y,z)=>new T.Vector3(x,y,z);const put=(o,a,b)=>{const d=b.clone().sub(a),l=d.length();o.position.copy(a).addScaledVector(d,.5);o.scale.y=l;o.quaternion.setFromUnitVectors(up0,d.normalize())};
const arms=[-1,1].map(q=>({q,a:seg(.07,skin),b:seg(.066,skin),s:add(sp(.085),skin),e:add(sp(.07),skin),h:add(sp(.1),skin)})),legs=[-1,1].map(q=>({q,a:seg(.1,navy),b:seg(.08,skin),k:add(sp(.1),navy),f:add(sp(.13),shoe)}));legs.forEach(l=>l.f.scale.set(.85,.6,1.25));
// sztanga (gryf sie wygina)
const bar=new T.Group();GYM.add(bar);const bg=new T.CylinderGeometry(.032,.032,2.9,16,60);bg.rotateZ(Math.PI/2);const bb=bg.attributes.position.array.slice();add(bg,M('#e3e8f4',.2,{metalness:.6}),0,0,0,bar);const plates=[-1,1].map(q=>{const g=new T.Group();bar.add(g);[[.46,.13,'#ff4d4d',.98],[.46,.13,'#3f7bff',1.13],[.38,.11,'#ffc938',1.26],[.28,.09,'#3ed598',1.37]].forEach(([r,w,c,x])=>{const p=add(new T.CylinderGeometry(r,r,w,48),M(c,.45),q*x,0,0,g);p.rotation.z=Math.PI/2;const k=add(new T.CylinderGeometry(r*.45,r*.45,w+.012,32),M('#1b2038',.5),q*x,0,0,g);k.rotation.z=Math.PI/2});return g});
// opaski
const band=(R,t,p,y,c)=>{const g=new T.Group();g.position.y=y;p.add(g);const a=add(new T.TorusGeometry(R,t,14,60),M(c,.8),0,0,0,g);a.rotation.x=Math.PI/2;a.scale.z=1.5;return g};const qb=band(.345,.036,hd,.262,'#ff3d6e');qb.rotation.x=-.16;const db=band(.212,.026,dh,.135,'#ff3d6e');db.rotation.x=-.12;
// lapa psa z hantelka
const da=new T.Group();da.position.set(.17,.36,.14);dog.add(da);{const l=add(new T.CapsuleGeometry(.06,.17,8,16),fur,0,0,.12,da);l.rotation.x=Math.PI/2;add(sp(.075),fl,0,0,.26,da)}const ddb=dumb(.34,.1,'#ff8fc0',da,0,.02,.33);
// pot, konfetti, snop swiatla
const sw=[...Array(9)].map((_,i)=>({m:add(sp(.03),new T.MeshStandardMaterial({color:'#7fd0ff',roughness:.1,emissive:'#2a8be0',emissiveIntensity:.4})),q:i%2?1:-1,o:i/9,v:.7+rnd()*.7}));
const conf=[...Array(170)].map((_,i)=>({m:add(new T.PlaneGeometry(.055,.085),new T.MeshStandardMaterial({color:['#ff5a4d','#ffe14a','#7ef0d0','#6fc8ff','#ff8fc0'][i%5],side:2,roughness:.6}),0,0,0,GYM,false),q:i%2?1:-1,v:[.3+rnd()*1.9,2.6+rnd()*3.4,-.6+rnd()*1.8],w:[rnd()*9,rnd()*9]}));
const beam=add(new T.CylinderGeometry(.35,1.25,5,48,1,true),new T.MeshBasicMaterial({color:'#bff6e6',transparent:true,opacity:0,side:2,depthWrite:false,blending:T.AdditiveBlending}),0,2.5,0,GYM,false);
const gs=new T.DirectionalLight('#fff0dc',2);gs.position.set(-2.2,6,5);gs.castShadow=true;gs.shadow.mapSize.set(2048,2048);Object.assign(gs.shadow.camera,{left:-3.5,right:3.5,top:4,bottom:-3.5,near:1,far:14});gs.shadow.normalBias=.02;const spot=new T.SpotLight('#d8fff3',0,12,.42,.5,1.2);spot.position.set(0,4.6,4.2);spot.target.position.set(0,.8,0);S.add(gs,spot,spot.target);
const c1=new T.Color('#ffc79e'),c2=new T.Color('#ff6a52'),lc=new T.Color('#f6b88d');
const back=(x)=>{x=cl(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const bubble=(b,t,C)=>{const a=t-b.t;if(a<0)return;const out=cl((t-C)/.16);if(out>=1)return;const k=back(a/.22)*(1+out*.35)*(b.k||1);const sh=3+5*cl((t-5)/2.3);x2.save();x2.globalAlpha=1-out;x2.translate(b.x+Math.sin(t*31+b.x)*sh,b.y+Math.sin(t*27+b.y)*sh);x2.rotate(b.r);x2.scale(k,k);x2.font='800 46px A';const w=x2.measureText(b.s).width+64;x2.fillStyle='#fff';x2.strokeStyle='#0a0d20';x2.lineWidth=7;const d=b.x<540?1:-1;x2.beginPath();x2.roundRect(-w/2,-48,w,96,44);x2.fill();x2.stroke();for(const[x,y,r]of[[.24,66,14],[.32,92,8]]){x2.beginPath();x2.arc(d*w*x,y,r,0,7);x2.fill();x2.lineWidth=5;x2.stroke()}x2.fillStyle=b.s==='GO HOME'?'#e5322d':'#1a1f3d';x2.textAlign='center';x2.fillText(b.s,0,17);x2.restore()};
window.render=(i,th)=>{const t=i/TL.fps,C=TL.calm,c=Math.max(0,t-C),bed=t>=TL.cut,d=Math.max(0,t-TL.cut);BED.visible=bed;GYM.visible=!bed;
 const strain=bed?0:sm(TL.pull,TL.pull+.5,t)*(t<C?1:1-sm(0,.5,c)),clean=sm(TL.clean,TL.clean+.75,t),press=sm(TL.press,TL.top,t),effort=(sm(TL.clean-.2,TL.clean+.3,t)*(1-sm(TL.top-.1,TL.top+.1,t)));const won=!bed&&t>TL.top;
 const jit=strain*.013+effort*.004;const crouch=bed?0:sm(TL.grab-.35,TL.grab,t)*(1-sm(TL.clean,TL.clean+.9,t))+ .35*Math.sin(Math.PI*cl((t-TL.press+.25)/.5))*(t>TL.press-.25?1:0);
 const bounce=t<TL.grab-.3?Math.abs(Math.sin(t*9.5))*.07:won?Math.abs(Math.sin((t-TL.top)*7))*.035:0;
 const slp=bed?1:0;
 if(!bed){const hipY=mix(.52,.33,crouch)+bounce+strain*.025*Math.abs(Math.sin(t*6)),lean=crouch*.38,hz=-.10*crouch;const jx=jit*Math.sin(t*83),jy=jit*Math.sin(t*71);
  tor.position.set(jx,hipY,hz);tor.rotation.x=lean;const sh=V(jx,hipY+.40*Math.cos(lean),hz+.40*Math.sin(lean));
  hd.position.set(jx*1.6,sh.y+.40+jy,sh.z+.05);hd.rotation.set(strain*-.10*Math.abs(Math.sin(t*6))-(won?.10:0)-.10*crouch,0,strain*.035*Math.sin(t*47)+(t<TL.grab-.3?Math.sin(t*9.5)*.08:0));hd.scale.set(1+strain*.02,1-strain*.02,1);
  const by=mix(mix(.46,.90,clean),2.13,press)+effort*.006*Math.sin(t*67)+(won?-.03*Math.exp(-(t-TL.top)*6)*Math.cos((t-TL.top)*26):0),bz=mix(mix(.56,.60,clean),.08,sm(.55,1,press));bar.position.set(0,by,bz);
  const bend=strain*(.055+.012*Math.sin(t*37))+effort*.05+(won?.05+.05*Math.exp(-(t-TL.top)*4)*Math.cos((t-TL.top)*20):0);const pa=bg.attributes.position;const drop=by>.5?bend:0;for(let n=0;n<pa.count;n++){const x=bb[n*3];pa.array[n*3+1]=bb[n*3+1]+bend*(1-(x/.95)**2)*(Math.abs(x)<.95?1:0)-(Math.abs(x)>=.95?bend*(Math.abs(x)-.95)*1.0:0)}pa.needsUpdate=true;plates.forEach((g,k)=>{const q=k?1:-1;g.rotation.z=-q*bend*.35;g.position.y=by>.5?0:0;g.rotation.x=0});
  const hx=mix(.44,.70,press),hk=sm(TL.grab-.35,TL.grab,t);arms.forEach(A=>{const s=V(sh.x+A.q*.27,sh.y-.02,sh.z);const onbar=V(A.q*hx,by+bend*(1-(hx/.95)**2),bz+.03);const flex=V(A.q*(.60),sh.y+.20+.10*Math.sin(t*19),.22);const h=flex.lerp(onbar,hk);const dv=h.clone().sub(s),l=dv.length(),L=Math.max(.60,l*1.015),el=s.clone().lerp(h,.5).add(V(A.q*.9,-.35,.1).normalize().multiplyScalar(Math.sqrt(Math.max(0,L*L-l*l))/2));A.s.position.copy(s);A.e.position.copy(el);A.h.position.copy(h);put(A.a,s,el);put(A.b,el,h)});
  legs.forEach(l=>{const a=V(jx+l.q*.14,hipY+.02,hz),f=V(l.q*(.20+.10*crouch),.10+(t<TL.grab-.3?Math.max(0,Math.sin(t*9.5)*l.q)*.10:0),.04),k=a.clone().lerp(V(f.x,f.y,f.z-.02),.5).add(V(l.q*.13*crouch,0,.20*crouch));l.k.position.copy(k);l.f.position.set(f.x,f.y-.02,f.z+.04);put(l.a,a,k);put(l.b,k,f)})
 }else{hd.position.set(0,1.42+.012*Math.sin(t*1.8),-.85);hd.scale.set(1,1,1);hd.rotation.set(0,0,.10);body.scale.y=.5+.035*Math.sin(t*1.8)}
 // twarz
 const hot=strain*.9+effort*.35;skin.color.copy(c1).lerp(c2,hot*.75);const foc=!bed&&c>.5&&!won?sm(.5,.9,c):0;
 const closed=bed?1:(c>0&&c<.9?sm(0,.15,c)*(1-sm(.7,.9,c)):0),sq=strain*(t<TL.brain?.42+.18*Math.sin(t*23):.10);
 eyes.forEach((e,k)=>{const lv=Math.max(closed,sq,foc*.30);e.g.scale.setScalar((1+.20*(t>TL.brain&&t<C?1:0)+.14*(won?1:0))*(1-.08*lv));e.lid.material.color.copy(lc).lerp(c2,hot*.7);e.lo.material.color.copy(e.lid.material.color);e.lid.rotation.x=mix(-1.25,.10,lv);e.lo.rotation.x=mix(.95,0,Math.max(closed,sq*.8));const vis=lv<.78;e.p.visible=e.g.children[2].visible=vis;let px=0,py=0;if(t>TL.brain&&t<C){px=Math.sin(Math.floor(t*4.5)*2.4)*.05;py=.022}else if(t>2.9&&t<TL.brain&&!bed){px=-.03}e.p.position.set(px,py,.055);e.p.scale.setScalar(t>TL.brain&&t<C?.62:1);
  e.br.position.y=.235-.02*lv-.025*strain*(t<TL.brain?1:0)-.03*foc+(t>TL.brain&&t<C?.02:0);e.br.rotation.z=Math.PI/2+e.s*(t>TL.brain&&t<C?-.35:(strain+foc)*.38);e.lash.visible=lv>.96});
 const hap=bed||t<TL.pull-.1||won;smile.visible=hap&&!won||c>0&&!won&&!bed&&c<1.2;mouth.visible=!smile.visible;mouth.scale.set(won?1.7:strain>.3?1.35+.15*Math.sin(t*21):.8,won?1.5:t>TL.brain&&t<C?1.0+.4*Math.abs(Math.sin(t*15)):strain>.3?.55:.22,.5);
 const hy=sm(C-.28,C,t);hp.visible=t>C-.28;hp.position.y=mix(1.5,0,hy);hp.scale.setScalar(1+.10*Math.exp(-c*9)*Math.cos(c*32)*(c>0?1:0));qb.visible=!bed;
 // pies: cwiczy bez wysilku, potem szczeka opada
 const stun=!bed?sm(TL.press+.1,TL.press+.3,t):0,rp=bed?d*Math.PI*2*1.35:t*Math.PI*2*.8,cu=(.5-.5*Math.cos(rp))*(1-stun);
 if(bed){dog.position.set(-.62,1.12,.52);dog.rotation.y=.34}else{dog.position.set(-1.12,.90,-.80);dog.rotation.y=.30}dog.scale.setScalar(1.02);dog.scale.y=1.02+.025*cu;
 dlegs[1].visible=false;da.rotation.x=mix(.45,-1.0,cu);ddb.visible=!(stun>.5);dh.rotation.set(-.10*cu-(won?.16:0),stun*.45+(t>2.8&&t<4&&!bed?.45:0),0);dh.position.y=.70;jaw.visible=bed||stun>.2;jaw.rotation.x=bed?.25+.12*Math.sin(d*17):stun*.95;dears.forEach(e=>e.rotation.z=e.userData.q*(.12+cu*.18+stun*.55));tail.rotation.z=Math.sin(t*(bed?20:8))*.6;deyes.forEach(e=>{e.visible=true;e.scale.setScalar(1+stun*.5)});dlash.forEach(e=>e.visible=false);
 // spadajaca hantelka psa
 if(stun>.5&&!bed){ddb.visible=true;const a=t-TL.press-.2;ddb.position.set(0,.02-Math.min(.34,3*a*a),.33+Math.min(.1,a*.3))}else ddb.position.set(0,.02,.33);
 mos.visible=bed;if(bed){const e=new T.Vector3(0,.545,0).applyEuler(hd.rotation).add(hd.position);mos.position.copy(e);mos.scale.setScalar(1.35);mos.rotation.set(0,0,0);wings.forEach(w=>w.rotation.z=w.userData.q*1.15)}
 sw.forEach(o=>{const on=strain>.4||effort>.5;const a=((t*1.7+o.o)%1);o.m.visible=on&&!bed;o.m.position.set(hd.position.x+o.q*(.36+a*o.v*.55),hd.position.y+.24+a*.9*o.v-a*a*1.5,hd.position.z+.15);o.m.scale.setScalar(1.15-a*.8)});
 conf.forEach((o,k)=>{const a=t-TL.top-.02;o.m.visible=a>0&&!bed;if(a>0){const dr=1-Math.exp(-a*1.6);o.m.position.set(o.q*(1.7-o.v[0]*dr*1.1),Math.max(.02,.7+o.v[1]*dr*1.05-.55*a*a),-.5+o.v[2]*dr);o.m.rotation.set(a*o.w[0],a*o.w[1],k)}});
 // swiatlo
 const fo=!bed?sm(0,.9,c)*(1-sm(TL.top-.05,TL.top+.15,t)):0;moon.visible=lamp.visible=bed;gs.visible=spot.visible=!bed;S.environmentIntensity=bed?.10:mix(.42,.10,fo);gs.intensity=mix(2.1,.55,fo);spot.intensity=fo*50;beam.material.opacity=fo*.055;key.intensity=bed?1.9:mix(4.5,1.0,fo);moon.intensity=.95;lamp.intensity=6;shade.material.emissiveIntensity=1.1;cface.material.map=c700;gl.toneMappingExposure=1.05;win.material.map=skyN;
 const ring=bed&&d<2.6?Math.exp(-(d%.62)*4):0;clock.position.y=.9+Math.abs(Math.sin(t*34))*.08*ring;clock.rotation.z=ring*.16*Math.sin(t*52);clock.scale.setScalar(1.2);
 // kamera
 if(bed){cam.position.set(0,2.3,mix(4.0,3.75,cl(d/4)));cam.lookAt(0,1.95,-.7)}else{const z=sm(TL.clean-.2,TL.top,t),pu=sm(TL.pull,TL.brain,t)*(1-sm(C,C+.6,t)*.5);const k=strain*.010+(won?.05*Math.exp(-(t-TL.top)*6):0);cam.position.set(k*Math.sin(t*91),mix(1.5,1.55,z)+k*Math.sin(t*73),mix(mix(4.1,3.55,pu),5.0,z));cam.lookAt(0,mix(1.42,1.78,z),0)}cam.updateProjectionMatrix();
 gl.render(S,cam);x2.drawImage(gl.domElement,0,0);
 if(th){line('New year,',330,190);line('new me?',520,220,'#ffe14a');return}
 const pop=t0=>1+.28*Math.exp(-(t-t0)*14);
 if(t<TL.pull){line('JANUARY 1',320,150,'#ffe14a');line('New year, new me!',430,84)}
 else if(t<TL.brain){const u=t-TL.pull;line(u<1.15?'hnnnnnggg':'...it’s glued down?',345,(u<1.15?124:92)*pop(u<1.15?TL.pull:TL.pull+1.15),u<1.15?'#ff9a3c':'#fff')}
 else if(t<C-.05){line('MY BRAIN:',345,140*pop(TL.brain),'#ff5a4d')}
 else if(!bed&&c>.35&&t<TL.clean-.05)line('Headphones on.',345,104,'#fff',sm(.35,.6,c)*(1-sm(1.15,1.35,c)));
 else if(!bed&&t>TL.clean&&t<TL.top){const a=sm(0,.3,t-TL.clean);line('QBINAURAL',310,130,'#8ff5d8',a);line('Brain off. Beast on.',405,70,'#fff',a)}
 else if(won){line('NEW YEAR.',300,140*pop(TL.top),'#ffe14a');line('NEW ME!',435,150*pop(TL.top),'#ffe14a')}
 else if(bed){line('JANUARY 2',320,150*pop(TL.cut),'#ff5a4d');if(t>TL.cta)line((window.CTA||'Subscribe')+' so Q goes back',430,70*pop(TL.cta),'#8ff5d8');else if(t>TL.dog)line('At least the dog didn’t quit',430,66)}
 TL.th.forEach(b=>{if(t<C+.2)bubble(b,t,C)});
 x2.globalAlpha=.85;x2.textAlign='center';x2.font='800 40px A';x2.lineWidth=7;x2.strokeStyle='#0a0d20';x2.strokeText('Q’s New Year special',W/2,178);x2.fillStyle='#fff';x2.fillText('Q’s New Year special',W/2,178);x2.globalAlpha=1;
};window.ready=document.fonts.load('800 50px A').then(()=>true);
