import numpy as np,json,wave,re
P=json.load(open('plan.json'));A=open('../noworoczny/audio.py').read();B2=open('../subskrypcja/audio.py').read()
SR=48000;T=P['T'];L=int(T*SR);t=np.arange(L)/SR;rng=np.random.default_rng(21);o=np.zeros((L+SR*4,2))
# wspolne narzedzia dzwiekowe z poprzednich odcinkow
exec(A[A.index('def add('):A.index('b=60/126')]);exec(A[A.index('def voice('):A.index("voice(P['pull']")]);exec(re.search(r'sm=lambda a,b_.*?\n',A)[0]);exec(A[A.index('def brass('):A.index('brass(TOP,')])
exec(B2[B2.index('def pluck('):B2.index('def violin(')]);exec(B2[B2.index('def beeps('):B2.index("Z=P['press']")]);exec(B2[B2.index('def bark('):B2.index('for a in(K+.05')])
C=P['calm'];X=P['cut'];SL=P['slice'];b=.45
# pizzicato w kuchni
k=0;mel=[392,493.9,587.3,493.9,440,523.3,659.3,523.3,392,493.9,587.3,784,739.99,587.3,493.9,440]
while k*b/2<C-.3:
    a=k*b/2
    if not any(x-.55<a<x+.12 for x in X.values()):
        if k%4==0: kick(a,.5);bass(a,98 if k%16<8 else 73.4,.22,.22)
        if k%4==2: clap(a,.16)
        pluck(a,mel[k%16],.3,.13,.25 if k%2 else -.25);hat(a+b/4,.04)
    k+=1
for a in np.arange(.02,X['clock']-.15,.31): beeps(a,.17)
def shing(at,g=.16): v=V(.7);add(at,sum(np.sin(2*np.pi*f*v*(1+.01*v)) for f in(3120,4370,5230,6810))*np.minimum(1,v*18)*np.exp(-v*6)*.35+filt(ns(v),5000,14000)*np.sin(np.pi*np.minimum(1,v/.25))*.4,g,.3)
def roll(at,d): # werbel przed cieciem
    x=0
    while x<d: v=V(.05);add(at+x,filt(ns(v),300,5000)*np.exp(-v*70),.10+.22*x/d);x+=.042
def chop(at):
    v=V(.16);add(at-.06,filt(ns(v),1500,8000)*np.sin(np.pi*v/.16)**2,.3)
    v=V(.4);add(at,np.sin(2*np.pi*(60*v+4*(1-np.exp(-v*30))))*np.exp(-v*14),.8);add(at,filt(ns(v),200,1800)*np.exp(-v*22),.65);add(at+.03,filt(ns(v),700,3500)*np.exp(-v*12)*(np.sin(v*260)>0),.16)
def tada(at,up=1):
    brass(at,.16,[f*up for f in(196,246.9,293.7,392)],.09);brass(at+.2,.75,[f*up for f in(261.6,329.6,392,523.3)],.09)
    for j,f in enumerate((1046.5,1318.5,1568)): v=V(.8);add(at+.2+j*.05,np.sin(2*np.pi*f*up*v)*np.exp(-v*5),.09)
for n,z in enumerate(('clock','melon','btn','phones')): shing(X[z]-.62);roll(X[z]-.5,.38)
for n,z in enumerate(('clock','melon','btn')): chop(X[z]);tada(X[z]+.12,1.0595**n)
voice(X['clock']+.2,.5,([0,.4,1],[280,420,330]),AA,.26,5);voice(X['melon']+.2,.45,([0,.4,1],[300,460,360]),AA,.24,5);voice(X['btn']+.22,.8,([0,.3,1],[420,520,260]),AA,.30,7)
for a in(5.45,5.75,6.02): bark(a,.38)
# sluchawki: pies protestuje, noz odskakuje
H=X['phones']
for a in(H-.42,H-.2): bark(a,.6)
v=V(1.5);add(H,sum(np.sin(2*np.pi*f*v)*np.exp(-v*d)*g for f,d,g in((523,3,.6),(1187,4,.8),(1973,5,.7),(2890,7,.5),(4210,9,.4)))*(1+.3*np.sin(2*np.pi*13*v)),.24);add(H,filt(ns(v),2000,12000)*np.exp(-v*40),.7)
v=V(.6);add(H+.05,np.sin(2*np.pi*(240*v+9*np.sin(2*np.pi*11*v)*np.exp(-v*3)))*np.exp(-v*4),.22)
voice(H+.08,.5,([0,.3,1],[380,520,420]),AA,.24,9)
# cisza
o[int(C*SR):]=0;v=V(.5);add(C,np.sin(2*np.pi*70*v)*np.exp(-v*16),.95)
e=np.where(t>=C,sm(C+.3,C+1.2,t),0)*np.where(t<SL,1,0)*.46
for ch,off in((0,0),(1,6)): o[:L,ch]+=e*sum(a*np.sin(2*np.pi*(f+off)*t) for f,a in((110,.16),(164.81,.11),(220,.10),(277.18,.055),(329.63,.045)))
for j,f in enumerate((196,207.7,220,233.1,246.9)): pluck(P['sneak']+j*.2,f,.2,.17,-.5)
shing(P['sneak']+.75,.07)
# pies kroi Q
chop(SL);v=V(.3);add(SL+.5,filt(ns(v),150,900)*np.exp(-v*22),.5,-.4)
for j,f in enumerate((587.3,554.4,523.3)): pluck(SL+.18+j*.13,f,.4,.20)
brass(SL+.62,.75,(146.8,174.6,207.7,246.9),.10)
voice(SL+.30,.9,([0,.25,.6,1],[240,420,480,380]),AA,.26,8)
def munch(at,g=.5):
    for d in(0,.07,.13): v=V(.08);add(at+d+rng.random()*.02,filt(ns(v),500,4200)*np.exp(-v*38)*(rng.random(len(v)//180+1)[np.arange(len(v))//180]>.4),g,-.45)
a=P['eat']+.13
while a<T-.2: munch(a);a+=np.pi*2/12
k=0;a=P['eat']+.2
while a<T-.15:
    if k%2==0: kick(a,.4);bass(a,98 if k%8<4 else 73.4,.22,.2)
    pluck(a,mel[k%16],.3,.12,.3);k+=1;a+=b/2
for a in(P['cta']-.05,T-.55): bark(a,.45)
y=o[:L];y=np.tanh(y*1.1);y*=.8/np.abs(y).max();q=int(.03*SR);y[-q:]*=np.linspace(1,0,q)[:,None]
for u,z in((0,.9),(1,2.6),(2.7,4.9),(5,7.9),(8,9.9),(10.2,12.1),(12.2,13.4),(13.6,14.7),(14.8,18.3)): print(u,round(20*np.log10(np.sqrt((y[int(u*SR):int(z*SR)]**2).mean())),1),end=' | ')
print('NaN!' if np.isnan(y).any() else 'ok')
with wave.open('audio.wav','wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((y*32767).astype('<i2').tobytes())
