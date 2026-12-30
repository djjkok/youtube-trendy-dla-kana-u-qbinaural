// fizyka kulek (Rapier) -> balls.bin + events.json (uderzenia dla dzwieku)
import R from '@dimforge/rapier3d-compat';import fs from 'fs';await R.init();
const P=JSON.parse(fs.readFileSync('plan.json')),F=Math.round(P.calm*P.fps);let s=11;const rnd=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
const w=new R.World({x:0,y:-9.8,z:0});w.timestep=1/P.fps;
const fix=(d,x,y,z)=>w.createCollider(d.setTranslation(x,y,z).setRestitution(.45).setFriction(.5));const C=R.ColliderDesc;
fix(C.cuboid(3,.5,3),0,-.5,0);fix(C.cuboid(.5,6,3),-2.2,5,0);fix(C.cuboid(.5,6,3),2.2,5,0);fix(C.cuboid(3,6,.5),0,5,-2);fix(C.cuboid(3,6,.5),0,5,2);
fix(C.cuboid(.8,.4,1.2),0,.4,-.25);fix(C.cuboid(.58,.2,.8),0,.95,.1);const HEAD=fix(C.ball(.435),0,1.44,-.85);fix(C.cuboid(.26,.4,.26),1.3,.4,-1.15);
const B=[];P.thoughts.forEach(([t,n],k)=>{const d=[.01,.35,.7,.9,1.0,1.7][k];for(let i=0;i<n;i++)B.push({t:t+(k?.12:0)+d*i/n,r:k<2?.19:.105+rnd()*.095,k})});
B.forEach((b,i)=>{b.h=i&&(b.k<3?i%2==0:i%4==0)});
const N=B.length,O=new Float32Array(F*N*7),ev=[],hits=[];let bad=0;
for(let f=0;f<F;f++){const t=f/P.fps;B.forEach((b,i)=>{if(!b.b&&t>=b.t){const first=i==0;b.b=w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(first?.03:b.h?(rnd()-.5)*.5:(rnd()-.5)*2.7,first?2.75:4.6+rnd()*1.2,first?-.80:b.h?-.85+rnd()*.35:(rnd()-.5)*2.4).setLinvel(0,first?-2.5:-4,0).setAngvel({x:rnd()*6-3,y:rnd()*4-2,z:rnd()*6-3}).setCcdEnabled(true));
  if(first)b.b.setRotation({x:0,y:0,z:0,w:1});w.createCollider(C.ball(b.r).setRestitution(.55).setFriction(.4).setDensity(1),b.b);b.v=b.b.linvel()}});
 for(const b of B)if(b.b){const p=b.b.translation(),v=b.b.linvel(),z=p.z+.45;b.b.resetForces(true);if(Math.abs(p.x)<.52&&z>-.1&&z<1.7&&p.y>1.05&&p.y<1.78+.30*z){const m=b.b.mass(),k=1-Math.abs(p.x)/.62;b.b.addForce({x:(p.x>=0?1:-1)*34*k*m,y:0,z:7*m},true)}}
 w.step();B.forEach((b,i)=>{const o=(f*N+i)*7;if(!b.b)return;const p=b.b.translation(),q=b.b.rotation(),v=b.b.linvel();const dv=Math.hypot(v.x-b.v.x,v.y-b.v.y+9.8/P.fps,v.z-b.v.z);if(dv>1.6&&(b.e||0)<t-.07){ev.push([+t.toFixed(3),+dv.toFixed(2),+b.r.toFixed(3),+p.x.toFixed(2)]);b.e=t}b.v=v;if(b.v0y<-1.2&&v.y>.3){const near=(x,y,z,R)=>Math.hypot(p.x-x,p.y-y,p.z-z)<R+b.r+.09;if(near(0,1.44,-.85,.435)){if(!hits.length||t-hits.at(-1)>.1)hits.push(+t.toFixed(3))}else if(Math.hypot(p.x,p.z+.85)<.6&&p.y>1.5&&p.z-b.r>-1.42&&!B.some(q=>{if(q===b||!q.b)return 0;const a=q.b.translation();return near(a.x,a.y,a.z,q.r)}))bad++}b.v0y=v.y;O.set([p.x,p.y,p.z,q.x,q.y,q.z,q.w],o)})}
fs.writeFileSync('balls.bin',Buffer.from(O.buffer));fs.writeFileSync('sim.json',JSON.stringify({...P,N,F,r:B.map(b=>b.r),k:B.map(b=>b.k),t:B.map(b=>b.t),hits}));fs.writeFileSync('events.json',JSON.stringify(ev));
const ys=B.map((b,i)=>O[((F-1)*N+i)*7+1]).sort((a,b)=>a-b);console.log('trafien w glowe',hits.length,'odbic w powietrzu nad glowa',bad,'kulek',N,'uderzen',ev.length,'poziom p90',ys[Math.floor(N*.9)].toFixed(2));
