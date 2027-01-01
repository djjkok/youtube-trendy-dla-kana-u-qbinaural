# sklada scene.js: postac i pies z poprzednich odcinkow + beg.js
s=open('../noworoczny/scene.js').read()
def cut(a,b): i=s.index(a); return s[i:s.index(b,i)]
pre=s[:s.index('// komar')]; dog=cut('// pies','// ---- silownia'); body=cut('// cialo Q','// sztanga'); band=cut('const band=','const db=') .replace("const qb=","const QQ=0;const qb=") ; paw=cut("const da=","const ddb="); misc=cut('const c1=new','const bubble=')
pre=pre.replace("const hd=new T.Group();hd.position.set(0,1.42,-.85);S.add(hd)","const QG=new T.Group();S.add(QG);const hd=new T.Group();QG.add(hd)")
assert 'QG.add(hd)' in pre
tx=cut("const tex=","// neon 2027")
body=body.replace("GYM.add(tor)","QG.add(tor)").replace("const red=","P=QG;const red=",1)
open('scene.js','w').write(pre+dog+tx+body+band+paw+misc+open('beg.js').read())
