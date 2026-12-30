import * as T from 'three';import{RoundedBoxGeometry as RB}from'three/addons/geometries/RoundedBoxGeometry.js';import{RoomEnvironment}from'three/addons/environments/RoomEnvironment.js';
const W=1080,H=1920,out=document.getElementById('o'),x2=out.getContext('2d');
const TL=await(await fetch('plan.json')).json();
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
const sky=day=>{const c=new OffscreenCanvas(512,640),g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,640);q.addColorStop(0,day?'#6cc4ff':'#0c1446');q.addColorStop(1,day?'#ffd9a0':'#33509c');g.fillStyle=q;g.fillRect(0,0,512,640);if(!day)for(let i=0;i<70;i++){g.globalAlpha=.3+rnd()*.7;g.fillStyle='#fff';g.beginPath();g.arc(rnd()*512,rnd()*640,1+rnd()*3,0,7);g.fill()}g.globalAlpha=1;g.fillStyle=day?'#fff3b0':'#fff6d4';g.shadowColor=day?'#ffd24d':'#fff2b8';g.shadowBlur=day?120:60;g.beginPath();g.arc(340,day?330:200,day?95:78,0,7);g.fill();const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
const skyN=sky(0),skyD=sky(1),win=add(new T.PlaneGeometry(1.15,1.45),new T.MeshBasicMaterial({map:skyN}),-.75,3.25,-1.5,S,false);{const f=M('#f1eefc',.5);for(const[a,b,x,y]of[[1.3,.09,0,.74],[1.3,.09,0,-.74],[.09,1.5,-.6,0],[.09,1.5,.6,0],[.05,1.45,0,0],[1.15,.05,0,0]])add(bx(a,b,.09,.02),f,-.75+x,3.25+y,-1.48)}
const poster=new T.Group();poster.position.set(.85,3.1,-1.47);S.add(poster);{add(bx(.8,1,.05,.02),M('#ffb84d',.6),0,0,0,poster);const c=new OffscreenCanvas(320,400),g=c.getContext('2d');g.fillStyle='#ffb84d';g.fillRect(0,0,320,400);g.fillStyle='#2b2f55';await document.fonts.load('800 92px A');for(const[z,a,b]of[[90,60,330],[140,115,245],[210,150,170]]){g.font=`800 ${z}px A`;g.fillText('z',a,b)}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;add(new T.PlaneGeometry(.74,.93),M('#ffffff',.6,{map:t}),0,0,.03,poster)}
// lozko
add(bx(1.75,1.5,.14,.07),M('#8a5a38',.5),0,.9,-1.42);add(bx(1.66,.42,2.4,.06),M('#8a5a38',.5),0,.24,-.25);add(bx(1.56,.36,2.3,.12),M('#f4f1ff',.9),0,.62,-.25);
add(bx(1.05,.34,.55,.16),M('#ffffff',.9),0,.98,-1.12);const bl=add(bx(1.68,.42,1.65,.18),M('#ff6b57',.9),0,.93,.14);add(bx(1.7,.2,.32,.1),M('#ffd9c9',.9),0,1.09,-.62);const body=add(sp(.5),M('#ff6b57',.9),0,1.0,.05);body.scale.set(.95,.5,1.35);
// szafka, zegar, lampka
add(bx(.52,.78,.52,.04),M('#8a5a38',.5),1.3,.4,-1.15);add(sp(.03),M('#f2c66b',.3),1.3,.5,-.87);
await document.fonts.load('800 92px A');const ctex=tx=>{const c=new OffscreenCanvas(256,128),g=c.getContext('2d');g.fillStyle='#120808';g.fillRect(0,0,256,128);g.fillStyle='#ff4030';g.font='800 92px A';g.textAlign='center';g.fillText(tx,128,97);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};const c321=ctex('3:21'),c700=ctex('7:00');
const clock=new T.Group();clock.position.set(1.22,.9,-1);S.add(clock);add(bx(.4,.22,.16,.04),M('#22243a',.4),0,0,0,clock);const cface=add(new T.PlaneGeometry(.34,.17),new T.MeshBasicMaterial({map:c321}),0,0,.085,clock,false);
const shade=add(new T.CylinderGeometry(.13,.21,.26,32,1,true),M('#ffe2a8',.8,{emissive:'#ffb347',emissiveIntensity:1.1,side:2}),1.42,1.33,-1.25);add(new T.CylinderGeometry(.02,.08,.42,20),M('#d9d4ee',.4),1.42,1.0,-1.25);
// postac
const hd=new T.Group();hd.position.set(0,1.42,-.85);S.add(hd);const skin=M('#ffc79e',.6);add(sp(.42),skin,0,0,0,hd).scale.set(1.02,.96,.95);
for(const s of[-1,1])add(sp(.09),skin,s*.42,-.03,0,hd);const hair=M('#4a2a1c',.8);const hc=add(sp(.435,0,6.3,0,1.25),hair,0,.035,-.03,hd);hc.rotation.x=-.42;for(const[a,b,r]of[[-.16,.42,.4],[0,.47,0],[.15,.42,-.45]]){const h=add(new T.ConeGeometry(.075,.24,14),hair,a,b,.0,hd);h.rotation.z=r}
add(sp(.05),M('#f5a97f',.6),0,-.05,.41,hd);const eyes=[];for(const s of[-1,1]){const g=new T.Group();g.position.set(s*.155,.065,.325);hd.add(g);const w=add(sp(.125),M('#ffffff',.15),0,0,0,g);w.scale.z=.6;const p=add(sp(.056),M('#15131f',.1),0,0,.055,g);add(sp(.016),new T.MeshBasicMaterial({color:'#fff'}),.02,.025,.105,g,false);const lid=add(sp(.133,0,6.3,0,Math.PI/2),M('#f6b88d',.6),0,0,0,g);lid.scale.z=.72;const lo=add(sp(.133,0,6.3,Math.PI/2,Math.PI/2),M('#f6b88d',.6),0,0,0,g);lo.scale.z=.72;const br=add(new T.CapsuleGeometry(.018,.13,6,12),hair,s*.155,.25,.36,hd);br.rotation.z=Math.PI/2;const lash=add(new T.TorusGeometry(.10,.012,8,24,Math.PI),M('#6b3d28',.8),s*.155,.075,.425,hd);lash.rotation.z=Math.PI;eyes.push({g,p,lid,lo,br,s,lash})}
const mouth=add(sp(.07),M('#7a2230',.6),0,-.2,.355,hd);const smile=add(new T.TorusGeometry(.075,.014,8,24,Math.PI),M('#8a3a2a',.7),0,-.17,.385,hd);smile.rotation.z=Math.PI;
const hp=new T.Group();hd.add(hp);const hb=add(new T.TorusGeometry(.49,.038,16,60,Math.PI),M('#f7f4ff',.3),0,.02,0,hp);for(const s of[-1,1]){const c=add(new T.CylinderGeometry(.165,.165,.12,40),M('#f7f4ff',.3),s*.475,-.02,0,hp);c.rotation.z=Math.PI/2;const r=add(new T.TorusGeometry(.125,.018,12,40),M('#7ef0d0',.3,{emissive:'#36e0b4',emissiveIntensity:2.2}),s*.54,-.02,0,hp);r.rotation.y=Math.PI/2}
// komar
const mos=new T.Group();S.add(mos);{const dk=M('#4a4456',.5);const b=add(new T.CapsuleGeometry(.045,.16,8,16),dk,0,-.03,-.10,mos);b.rotation.x=1.15;add(sp(.065),dk,0,.03,.03,mos);for(const q of[-1,1]){add(sp(.042),M('#fff',.15),q*.04,.075,.075,mos);add(sp(.02),M('#111',.1),q*.04,.075,.108,mos);for(const z of[-.08,0,.05]){const l=add(new T.CapsuleGeometry(.006,.13,4,8),dk,q*.075,-.07,z,mos);l.rotation.z=q*.7}}const n=add(new T.ConeGeometry(.013,.17,12),M('#e0566a',.4),0,-.01,.16,mos);n.rotation.x=1.9}
const wings=[-1,1].map(q=>{const g=new T.Group();g.position.set(q*.02,.08,-.03);mos.add(g);const w=add(sp(.1),new T.MeshStandardMaterial({color:'#dff4ff',transparent:true,opacity:.55,roughness:.2,emissive:'#8fd0ff',emissiveIntensity:.35}),q*.1,.02,-.03,g,false);w.scale.set(1.1,.08,.55);g.userData.q=q;return g});
// woda
const wm=new T.MeshPhysicalMaterial({color:'#4fb8ff',roughness:.05,transparent:true,opacity:.9,emissive:'#1a7be0',emissiveIntensity:.45});const drops=TL.drops.map(()=>{const g=new T.Group();add(sp(.075),wm,0,0,0,g);const c=add(new T.ConeGeometry(.068,.17,24),wm,0,.095,0,g);S.add(g);return g});const spl=[...Array(10)].map(()=>add(sp(.028),wm));
const pipe=add(new T.CylinderGeometry(.09,.09,.5,24),M('#a9b4c8',.25,{metalness:.7}),0,4.35,-.72);add(new T.CylinderGeometry(.13,.13,.08,24),M('#a9b4c8',.25,{metalness:.7}),0,4.12,-.72);
// wiertarka przez plakat
const drill=new T.Group();drill.position.set(.85,3.1,-1.5);S.add(drill);const bit=new T.Group();drill.add(bit);const stl=M('#cfd6e4',.22,{metalness:.55});{const c=add(new T.CylinderGeometry(.085,.085,1.0,28),stl,0,0,.5,bit);c.rotation.x=Math.PI/2;const t=add(new T.ConeGeometry(.085,.2,28),stl,0,0,1.1,bit);t.rotation.x=Math.PI/2;for(const o of[0,Math.PI]){const pts=[];for(let i=0;i<=80;i++){const a=o+i/80*Math.PI*7;pts.push(new T.Vector3(Math.cos(a)*.09,Math.sin(a)*.09,i/80))}add(new T.TubeGeometry(new T.CatmullRomCurve3(pts),160,.03,8),M('#ff8a1f',.35),0,0,0,bit)}}drill.rotation.set(.42,-.62,0);
const hole=new T.Group();hole.position.set(.85,3.1,-1.43);S.add(hole);{const h=add(new T.CircleGeometry(.23,9),new T.MeshBasicMaterial({color:'#05060d'}),0,0,.0,hole,false);for(let i=0;i<9;i++){const a=i/9*6.283,b=add(bx(.13,.09,.06,.015),M('#c9b9a6',.9),Math.cos(a)*.25,Math.sin(a)*.25,.01,hole);b.rotation.z=a+rnd()}}
const deb=[...Array(34)].map((_,i)=>{const m=add(bx(.05+rnd()*.10,.05+rnd()*.07,.05+rnd()*.06,.01),M(i%4?'#c9b9a6':'#ffb84d',.9));return{m,v:[(rnd()-.55)*3.2,rnd()*2.6,1.2+rnd()*2.6],w:[rnd()*9,rnd()*9],d:i<16?0:rnd()*3.6}});
// pies
const dog=new T.Group();S.add(dog);const fur=M('#d9924a',.85),fl=M('#fff1dc',.85),dk2=M('#5a3420',.85);{const b=add(sp(.27),fur,0,.30,-.08,dog);b.scale.set(1,1.12,1.15);const ch=add(sp(.2),fl,0,.28,.10,dog);ch.scale.set(.9,1.1,.8);for(const q of[-1,1]){const l=add(new T.CapsuleGeometry(.062,.17,8,16),fur,q*.14,.12,.17,dog);add(sp(.075),fl,q*.14,.04,.20,dog)}}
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
window.render=(i,th)=>{const t=i/TL.fps,C=TL.calm,R=TL.ring,c=Math.max(0,t-C),up=t>=R,calm=sm(C,C+1.5,t)*(up?0:1),loud=sm(TL.drill,TL.all+.6,t)*(t<C?1:0),day=up?1:0;
 // komar
 const lt=TL.land,fly=(u)=>[Math.sin(u*2.3)*1.15,1.75+Math.sin(u*3.7)*.38+Math.sin(u*9)*.05,-.15+Math.cos(u*1.9)*.45];const nose=[0,1.44,-.36];let mp;
 if(t<lt){const k=sm(lt-.55,lt,t),f=fly(t*1.6+1);const inn=sm(TL.bzz-.5,TL.bzz+.3,t);mp=f.map((v,a)=>mix(v,nose[a],k));mp[0]-=(1-inn)*3}
 else if(t<TL.drip+.1)mp=nose.slice();else{const k=sm(TL.drip+.1,TL.drip+.7,t),f=fly(Math.min(t,C)*2.1+c*.35);mp=f.map((v,a)=>mix(nose[a],v,k))}
 if(c>0){const k=sm(1.0,3.0,c);const tg=[0,1.965,-.80];mp=mp.map((v,a)=>mix(v,tg[a],k))}
 const seated=(t>lt&&t<TL.drip+.1)||c>3;mos.visible=t>TL.bzz-.4&&!up;mos.position.set(...mp);mos.scale.setScalar(1.35);mos.rotation.set(seated&&t<C?.55:0,(t<lt||t<C&&t>TL.drip)?Math.sin(t*3)*.6:0,Math.sin(t*7)*.1*(seated?0:1));if(t>lt&&t<TL.drip)mos.rotation.y=Math.PI*.0;
 const sp0=t<C?95:mix(28,0,sm(.5,3,c));wings.forEach(w=>w.rotation.z=w.userData.q*(seated?1.15:.35+.75*Math.sin(t*sp0)));
 // krople
 const top=4.05,hitY=1.90,g0=9.8;let splash=-1;drops.forEach((d,k)=>{const h=TL.drops[k],slow=c>0;const tf=Math.sqrt(2*(top-hitY)/g0),a=t-(h-tf-.25);d.visible=a>0&&t<h&&!up;if(a>0){const gr=sm(0,.25,a),f=Math.max(0,a-.25);d.scale.setScalar(gr);d.position.set(0,top-.5*g0*f*f,-.72)}if(t>=h&&t-h<.4)splash=k});
 spl.forEach((m,k)=>{m.visible=splash>=0&&!up;if(splash>=0){const a=t-TL.drops[splash],an=k/10*6.283;m.position.set(Math.cos(an)*a*1.5,1.90+a*2.0-4.9*a*a,-.72+Math.sin(an)*a*1.3);m.scale.setScalar(Math.max(.01,1-a*2.2))}});
 const hitD=splash>=0?Math.exp(-(t-TL.drops[splash])*10):0;
 // wiertarka
 const d0=TL.drill,out0=sm(d0-.05,d0+.18,t)*(1-sm(.25,1.3,c));const dj=t<C?1:Math.max(0,1-c*1.5);drill.visible=out0>.001;drill.scale.setScalar(1.12);bit.position.z=-1.35+1.35*out0+.07*Math.sin(t*23)*dj*out0;bit.rotation.z=-t*(t<C?31:6);drill.position.set(.85+.014*Math.sin(t*97)*dj,3.1+.014*Math.sin(t*83)*dj,-1.5);hole.visible=t>d0;
 const pk=t-d0;poster.rotation.z=pk>0?-.30+.10*Math.sin(t*40)*dj:(t>d0-.35?.03*Math.sin(t*90):0);
 deb.forEach((q,k)=>{const a=t-d0-q.d;q.m.visible=a>0&&(q.d+d0<C)&&!up;if(a>0){let y=3.1+q.v[1]*a-4.9*a*a,f=a;const x=.85+q.v[0]*Math.min(a,1.3),z=-1.3+q.v[2]*Math.min(a,1.1);const fl=Math.abs(x)<.84&&z<.95?1.17:.05;y=Math.max(fl,y);const sp1=y>fl?a:0;q.m.position.set(Math.max(-1.6,Math.min(1.6,x)),y,z);q.m.rotation.set(q.w[0]*Math.min(a,1),q.w[1]*Math.min(a,1),0)}});
 // pies
 const g=TL.dog,j1=sm(g,g+.38,t);dog.visible=t>g;let bark=0;for(const b of TL.barks)if(t>=b-.02&&t-b<.24)bark=Math.sin((t-b+.02)/.26*Math.PI);const slp=sm(1.1,2.4,c);
 dog.position.set(mix(-2.6,-.58,j1),1.12+Math.sin(j1*Math.PI)*.9+bark*.10,mix(.9,.52,j1));dog.rotation.y=mix(.9,.30,j1);dog.scale.setScalar(1.02);dog.scale.y=1.02*(1-.30*slp+.012*Math.sin(t*2)*slp);
 dh.rotation.x=-bark*.42+slp*.30;dh.rotation.z=-.22*slp;dh.position.y=.70-.05*slp;jaw.rotation.x=bark*.75;jaw.visible=bark>.03||t<C;dears.forEach(e=>e.rotation.z=e.userData.q*(.12+bark*.9));tail.rotation.z=Math.sin(t*(t<C?26:3))*.6*(1-slp*.8);deyes.forEach(e=>e.visible=slp<.6);dlash.forEach(e=>e.visible=slp>=.6);
 // zegar
 cface.material.map=up?c700:c321;const rg=up?Math.exp(-((t-R)%.62)*4):0;const ck=t>TL.all&&t<C?1:0;clock.position.set(1.22,.9+(up?Math.abs(Math.sin(t*34))*.10*rg:ck*Math.abs(Math.sin(t*21))*.10),-1);clock.rotation.z=(up?rg:ck)*.18*Math.sin(t*52);clock.scale.setScalar(up?1.25:1);
 // twarz
 const o1=sm(TL.bzz+.35,TL.bzz+.45,t),o2=sm(TL.land+.05,TL.land+.13,t),opn=t<C?1:1-sm(1.2,2.6,c);
 const L=[up?0:1-o1*opn*(t<TL.land?.62:1),up?0:1-o2*opn];const mad=sm(TL.drip,TL.drill,t)*(t<C?1:1-sm(0,.8,c)),shock=t>d0&&t<d0+1.3?1:0;
 let bl=0;if(hitD>.35&&t<C)bl=1;const wide=up?1.25:1+.24*shock+.10*loud;
 eyes.forEach((e,k)=>{const lv=Math.max(L[k],bl*.8,shock?0:mad*.30*(up?0:1));e.g.scale.setScalar(wide*(1-.08*Math.max(0,L[k])));e.lid.rotation.x=mix(-1.25,.10,lv);e.lo.rotation.x=mix(.95,0,lv);let px=0,py=0;if(!up&&t<C){const tx=t<TL.drip?mp[0]:t<d0+1.4&&t>d0?.9:t>g&&t<TL.all?-.8:Math.sin(t*9)*.9,ty=t<TL.drip?mp[1]-1.5:t<d0?1:t<g?1:0;px=Math.max(-1,Math.min(1,tx))*.045;py=Math.max(-1,Math.min(1,ty))*.035;if(t>lt&&t<TL.drip){px=-e.s*.05;py=-.025}}
  const vis=lv<.78;e.p.visible=e.g.children[2].visible=vis;e.p.position.set(px,py,.055);e.p.scale.setScalar(up?.6:shock?.62:1);e.br.position.y=.25+(up?.07:shock?.06:-.035*mad)-.02*L[k];e.br.rotation.z=Math.PI/2+e.s*(shock||up?-.15:.42*mad)*1+(L[k]>.9?-e.s*.12:0);e.lash.visible=lv>.96});
 const hap=t<TL.bzz+.4||c>1.6&&!up;smile.visible=hap;mouth.visible=!hap;mouth.scale.set(up?1.5:shock?1.25:.95+.3*loud,up?1.7:shock?1.5:.28+.75*loud+(loud>.3?.35*Math.abs(Math.sin(t*19)):0),.5);
 const jig=loud*.014;hd.position.set(jig*Math.sin(t*61),1.42+jig*Math.sin(t*77)-hitD*.035+(up?.10*Math.exp(-(t-R)*3):0)+.012*Math.sin(t*1.8)*(hap?1:0),-.85);hd.scale.set(1+hitD*.03,1-hitD*.05,1+hitD*.03);hd.rotation.z=.10*(hap?1:0)*(up?0:1);
 const h0=sm(C-.28,C,t);hp.visible=t>C-.28;hp.position.y=mix(1.5,0,h0);hp.scale.setScalar(1+.10*Math.exp(-c*9)*Math.cos(c*32)*(c>0?1:0));body.scale.y=.5+.035*Math.sin(t*1.8)*(hap?1:0);
 // kamera
 const z=sm(TL.drip+.4,TL.dog+.3,t)*(1-.80*sm(C+1.5,R-.5,t)),pz=up?.22:z;const shk=(t>d0&&t<C?.012+.05*Math.exp(-(t-d0)*5):0)+(up?.03*Math.exp(-(t-R)*6):0);cam.position.set(shk*Math.sin(t*91),mix(2.05,3.0,pz)+shk*Math.sin(t*73),mix(2.95,6.0,pz));cam.lookAt(0,mix(1.72,1.95,pz),mix(-.85,-.4,pz));cam.updateProjectionMatrix();
 win.material.map=up?skyD:skyN;S.environmentIntensity=up?.42:mix(.13,.08,calm);moon.color.set(up?'#ffd9a8':'#7f9dff');moon.intensity=up?2.0:mix(1.0,.85,calm);key.intensity=up?5:mix(2.6,1.3,calm);lamp.intensity=up?2:mix(8.5,1.6,calm);shade.material.emissiveIntensity=up?.3:mix(1.5,.25,calm);gl.toneMappingExposure=1.08;
 gl.render(S,cam);x2.drawImage(gl.domElement,0,0);
 if(th){line('Let Q',300,230);line('sleep!',510,240,'#ffe14a');return}
 const pop=(t0)=>1+.28*Math.exp(-(t-t0)*14);
 if(t<TL.bzz+.1){line('When you finally',270,104);line('fall asleep',385,104,'#ffe14a')}
 else if(t<TL.drip)line('bzzzzzzz',345,120*pop(TL.bzz+.1),'#ffe14a');
 else if(t<d0)line('drip. drip. drip.',345,112*pop(TL.drip),'#6fc8ff');
 else if(t<g){line('NEIGHBOR',290,140*pop(d0),'#ff9a3c');line('drilling at 3 AM',395,84)}
 else if(t<TL.all)line('WOOF',345,190*pop(g),'#ffe14a');
 else if(t<C-.1){line('EVERYTHING',300,140*pop(TL.all),'#ff5a4d');line('AT ONCE',430,140*pop(TL.all),'#ff5a4d')}
 else if(c>.5&&c<2.5)line('Headphones on.',330,104,'#fff',sm(.5,.8,c)*(1-sm(2.2,2.5,c)));
 else if(c>=2.8&&!up){const a=sm(2.8,3.3,c);line('QBINAURAL',310,130,'#8ff5d8',a);line('Shhh. Q is sleeping.',400,62,'#fff',a)}
 else if(up){line('7:00 AM. MONDAY.',330,120*pop(R),'#ff5a4d');if(t>R+1.0)line((window.CTA||'Subscribe')+' so Q can sleep',430,62,'#fff',sm(1.0,1.25,t-R))}
 x2.globalAlpha=.8;x2.font='800 40px A';x2.lineWidth=7;x2.strokeStyle='#0a0d20';x2.strokeText('Q can’t sleep · ep. 2',W/2,178);x2.fillStyle='#fff';x2.fillText('Q can’t sleep · ep. 2',W/2,178);x2.globalAlpha=1;
};window.ready=document.fonts.load('800 50px A').then(()=>true);
