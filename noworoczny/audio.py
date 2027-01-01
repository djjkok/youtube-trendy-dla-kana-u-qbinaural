import numpy as np,json,wave
P=json.load(open('plan.json'));SR=48000;T=P['T'];L=int(T*SR);t=np.arange(L)/SR;rng=np.random.default_rng(7);C=P['calm'];B=P['brain'];X=P['cut'];TOP=P['top'];o=np.zeros((L+SR*4,2))
def add(at,s,g=1,pan=0):
    i=int(at*SR);s=s[:max(0,len(o)-i)];o[i:i+len(s),0]+=s*g*(1-max(0,pan)*.8);o[i:i+len(s),1]+=s*g*(1+min(0,pan)*.8)
def filt(x,lo,hi):
    X_=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X_/(1+(f/hi)**4)*(1-1/(1+(f/lo)**4)),len(x))
V=lambda d:np.arange(int(d*SR))/SR
ns=lambda v:rng.standard_normal(len(v))
def kick(at,g=.9): v=V(.3);add(at,np.sin(2*np.pi*(48*v+5.5*(1-np.exp(-v*32))))*np.exp(-v*12),g)
def clap(at,g=.3): v=V(.16);add(at,filt(ns(v),900,6000)*np.exp(-v*28),g)
def hat(at,g=.07): v=V(.05);add(at,filt(ns(v),6000,15000)*np.exp(-v*90),g,.3)
def saw(f,v,n=14,br=1.0): return sum(np.sin(2*np.pi*f*k*v)/k*np.exp(-(k-1)*.12/br) for k in range(1,n))
def bass(at,f,d=.2,g=.3): v=V(d);add(at,np.tanh(saw(f,v)*1.5)*np.exp(-v*5)*np.minimum(1,(d-v)*80),g)
b=60/126
# 1 stycznia: treningowy bit
k=0
while k*b/2<P['pull']-.05:
    a=k*b/2
    if k%2==0: kick(a,.8)
    if k%4==2: clap(a)
    hat(a+b/4);bass(a,[55,55,65.4,55,82.4,55,73.4,65.4][k%8]);k+=1
v=V(.12)
for a in(P['grab'],P['grab']+.03): add(a,filt(ns(v),200,2500)*np.exp(-v*45),.5)
# glos z formantami
def voice(at,d,f0,fm,g,vib=5,rough=0,pan=0):
    v=V(d);u=v/d;f=np.interp(u,*f0)*(1+.02*np.sin(2*np.pi*vib*v));q=2*np.pi*np.cumsum(f)/SR;s=0
    for h in range(1,24): s=s+np.sin(h*q)*sum(a*np.exp(-((h*f-c)/w)**2) for c,w,a in fm)
    s=s*(1+rough*np.sin(2*np.pi*31*v))*np.minimum(1,v*25)*np.minimum(1,(d-v)*14);add(at,s,g,pan)
MM=[(260,110,1),(1000,200,.12),(2300,300,.06)];AA=[(720,170,1),(1150,200,.6),(2600,350,.15)];EE=[(420,130,1),(1900,300,.3)]
voice(P['pull'],1.15,([0,.6,1],[135,190,230]),MM,.55,19,.35);voice(3.15,.75,([0,.5,1],[180,260,205]),MM,.50,22,.4)
for a in(2.1,2.55,3.2,3.6): # skrzypienie gryfu
    v=V(.28);add(a,np.sin(2*np.pi*np.cumsum(520+260*v/.28+60*np.sin(v*170))/SR)*np.sin(np.pi*v/.28)**2,.09,.3)
v=V(.1);add(3.06,np.sin(2*np.pi*330*v)*np.exp(-v*30),.3)
# mozg: kazda mysl to szept/trajkot i coraz szybszy bit
for n,h in enumerate(P['th']):
    v=V(.14);add(h['t'],np.sin(2*np.pi*(380*v+2600*v*v)*(1+n*.06))*np.exp(-v*22),.5,(-1)**n*.5)
    a=h['t']+.08;pitch=170+n*28
    while a<C-.14:
        d=rng.uniform(.07,.14);f=pitch*rng.uniform(.85,1.3);voice(a,d,([0,1],[f,f*.9]),[AA,EE,MM][rng.integers(3)],.15,6,0,(-1)**n*(.3+.1*n));a+=d+rng.uniform(.02,.16)
a=B;g=b
while a<C-.1: kick(a,.55);a+=g;g=max(.15,g*.91)
v=V(C-B);u=v/(C-B);add(B,np.sin(2*np.pi*np.cumsum(180+700*u**2.2)/SR)*u**2*.28+filt(ns(v),1500,7000)*u**3*.10,1)
v=V(.06)
for a in np.arange(5.9,C-.08,.14): add(a,np.sign(np.sin(2*np.pi*1900*v))*np.exp(-v*40),.07,.6)
# sluchawki: wszystko znika
o[int(C*SR):]=0
v=V(.5);add(C,np.sin(2*np.pi*70*v)*np.exp(-v*16),.95)
sm=lambda a,b_,x:(lambda k_:k_*k_*(3-2*k_))(np.clip((x-a)/(b_-a),0,1))
e=sm(C+.3,C+1.3,t)*np.where(t<TOP,1,0)*(.34+.5*sm(P['clean'],TOP,t))   # 15 Hz roznicy miedzy uszami
for ch,off in((0,0),(1,15)): o[:L,ch]+=e*sum(a*np.sin(2*np.pi*(f+off)*t) for f,a in((110,.16),(164.81,.11),(220,.10),(277.18,.055),(329.63,.045)))
def breath(at,d,g,hi): v=V(d);add(at,filt(ns(v),500,hi)*np.sin(np.pi*v/d)**1.5,g)
breath(C+.45,.55,.16,2600);breath(C+1.0,.35,.10,1700)
for a in(8.9,9.35,9.8,10.2,10.55,10.85): v=V(.3);add(a,np.sin(2*np.pi*(44*v+2.5*(1-np.exp(-v*30))))*np.exp(-v*12),.55)
v=V(.3);add(P['clean']+.55,filt(ns(v),300,4000)*np.exp(-v*22)+sum(np.sin(2*np.pi*f*v)*np.exp(-v*18) for f in(620,1130,1790))*.25,.35)
d=TOP-P['press'];v=V(d);u=v/d;add(P['press'],filt(ns(v),700,6000)*u**2.5*.22+np.sin(2*np.pi*np.cumsum(220*2**u)/SR)*u**2*.10,1)
# triumf
v=V(1.0);add(TOP,np.sin(2*np.pi*(46*v+6*(1-np.exp(-v*20))))*np.exp(-v*5),.9);add(TOP,filt(ns(v),2500,12000)*np.exp(-v*4),.28)
def brass(at,d,fs,g):
    v=V(d)
    for j,f in enumerate(fs): add(at,saw(f*(1+.002*(-1)**j),v,16,.5+1.0)*np.minimum(1,v*35)*np.minimum(1,(d-v)*30)*(.75+.25*np.exp(-v*6)),g,(-1)**j*.35)
brass(TOP,.26,(220,277.2,329.6,440),.10);brass(TOP+.32,.14,(220,277.2,329.6,440),.10);brass(TOP+.48,1.42,(146.8,293.7,370,440,587.3),.10)
for j in range(3): kick(TOP+[0,.32,.48][j],.6)
v=V(1.9);cr=sum(filt(ns(v),c,c*1.8)*(1+.3*np.sin(v*w_)) for c,w_ in((500,9),(900,13),(1500,17)));add(TOP+.05,cr*np.minimum(1,v*8)*np.exp(-v*.5),.10)
voice(TOP+.12,1.1,([0,.25,1],[250,360,300]),AA,.30,6)
for j,a in enumerate((.0,.09,.15)): v=V(.35);add(P['press']+.56+a*2,sum(np.sin(2*np.pi*f*v)*np.exp(-v*k_) for f,k_ in((740,14),(1390,20),(2210,26))),.16*(1-j*.3),-.7)
# 2 stycznia: cisza, budzik w tle, pies cwiczy
o[int(X*SR):]=0
v=V(.35);add(X,np.sin(2*np.pi*58*v)*np.exp(-v*14),.8)
e=np.where(t>=X,sm(X+.1,X+.9,t),0)*.34
for ch,off in((0,0),(1,4)): o[:L,ch]+=e*sum(a*np.sin(2*np.pi*(f+off)*t) for f,a in((110,.16),(164.81,.11),(220,.10),(277.18,.055)))
for k in range(4):
    for j in range(3): v=V(.09);add(X+.02+k*.62+j*.12,(np.sign(np.sin(2*np.pi*1760*v))*.4+np.sin(2*np.pi*2640*v)*.5)*np.minimum(1,(.09-v)*70),.12,.5)
def snore(at,g):
    v=V(1.5);n=filt(ns(v),120,700);a=np.where(v<.8,np.sin(np.pi*v/.8),0)*(.6+.4*np.sin(2*np.pi*27*v));b_=np.where(v>.9,np.sin(np.pi*np.clip((v-.9)/.6,0,1)),0);add(at,(n*a+.35*filt(ns(v),900,2500)*b_)*g)
for a in(.35,1.95,3.45): snore(X+a,.55)
per=1/1.35;k=0
while X+(k+.5)*per<T-.1:
    a=X+(k+.5)*per;v=V(.12);add(a,sum(np.sin(2*np.pi*f*v)*np.exp(-v*45) for f in(980,1730)),.10,-.6)
    for z in(0,per/2): v=V(.13);add(a+z-.1,filt(ns(v),900,3800)*np.sin(np.pi*v/.13)**2,.22 if z==0 else .14,-.5)
    k+=1
y=o[:L];y=np.tanh(y*1.15);y*=.8/np.abs(y).max();q=int(.01*SR);y[-q:]*=np.linspace(1,0,q)[:,None]
for u,z in((0,1.8),(1.9,3.9),(4,5.8),(5.9,7.4),(7.9,8.9),(9,11),(11.1,12.9),(13.1,17.5)): print(u,round(20*np.log10(np.sqrt((y[int(u*SR):int(z*SR)]**2).mean())),1),end=' | ')
print('nan' if np.isnan(y).any() else 'ok')
with wave.open('audio.wav','wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((y*32767).astype('<i2').tobytes())
