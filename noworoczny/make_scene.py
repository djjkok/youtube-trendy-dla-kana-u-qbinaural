# sklada scene.js z elementow odcinka 2 (pokoj, postac, komar, pies) i nowej silowni
s=open('../odcinek2/scene.js').read()
def cut(a,b): i=s.index(a); return s[i:s.index(b,i)]
def r(x,a,b): assert x.count(a)==1,(x.count(a),a); return x.replace(a,b)
head=s[:s.index('// pokoj')]; head=r(head,"const add=(g,m,x=0,y=0,z=0,p=S,sh=true)","const BED=new T.Group(),GYM=new T.Group();S.add(BED,GYM);let P=BED;const add=(g,m,x=0,y=0,z=0,p=P,sh=true)")
room=cut('// pokoj','// postac').replace("S.add(poster)","BED.add(poster)").replace("S.add(clock)","BED.add(clock)").replace(",-1.5,S,false)",",-1.5,BED,false)")
room=r(room,"c700=ctex('7:00')","c700=ctex('6:00')")
q=cut('// postac','// komar'); mos=cut('// komar','// woda').replace("S.add(mos)","BED.add(mos)")
dog=cut('// pies','// swiatlo'); dog=r(dog,"for(const q of[-1,1]){const l=add(new T.CapsuleGeometry(.062","for(const q of[-1,1]){const lg=new T.Group();dog.add(lg);dlegs.push(lg);const l=add(new T.CapsuleGeometry(.062"); dog=r(dog,"q*.14,.12,.17,dog)","q*.14,.12,.17,lg)"); dog=r(dog,"q*.14,.04,.20,dog)","q*.14,.04,.20,lg)"); dog=dog.replace("const dog=new","const dlegs=[];const dog=new",1)
light=cut('// swiatlo','window.render=')
open('scene.js','w').write(head+room+q+mos+dog+light+open('gym.js').read())
