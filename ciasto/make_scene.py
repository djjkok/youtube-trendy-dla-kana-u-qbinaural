# sklada scene.js: pokoj, postacie i pozy z odcinka "subskrypcja" + cake.js
s=open('../subskrypcja/scene.js').read()
def cut(a,b): i=s.index(a); return s[i:s.index(b,i)]
pre=s[:s.index('// ---- studio desperata')]
def r(x,a,b): assert x.count(a)==1,(x.count(a),a); return x.replace(a,b)
pre=r(pre,"add(sp(.42),skin,0,0,0,hd).scale.set(1.02,.96,.95);","const skinH=skin.clone(),hsph=add(sp(.42),skinH,0,0,0,hd);hsph.scale.set(1.02,.96,.95);const ears=[];")
pre=r(pre,"for(const s of[-1,1])add(sp(.09),skin,s*.42,-.03,0,hd);","for(const s of[-1,1])ears.push(add(sp(.09),skin,s*.42,-.03,0,hd));")
pre=r(pre,"const hc=add(sp(.435,0,6.3,0,1.25),hair,","const hairH=hair.clone();const hc=add(sp(.435,0,6.3,0,1.25),hairH,")
room=cut("qb.visible=false;","const card="); mt=cut("const mtex=","const mg="); btn=cut("const btn=","const conf="); conf=cut("const conf=","const walls="); pf=cut("// poza:","window.render=")
open('scene.js','w').write(pre+room+mt+btn+conf+pf+open('cake.js').read())
