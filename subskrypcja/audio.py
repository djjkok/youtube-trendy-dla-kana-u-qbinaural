import numpy as np,json,wave,re
P=json.load(open('plan.json'))
src=open('../noworoczny/audio.py').read()
# wspolne narzedzia dzwiekowe z odcinka noworocznego
SR=48000;T=P['T'];L=int(T*SR);t=np.arange(L)/SR;rng=np.random.default_rng(11);o=np.zeros((L+SR*4,2))
exec(src[src.index('def add('):src.index('b=60/126')]); exec(src[src.index('def voice('):src.index("voice(P['pull']")]); exec(re.search(r'sm=lambda a,b_.*?\n',src)[0]); exec(src[src.index('def brass('):src.index('brass(TOP,')])
b=P['beat'];C=P['calm'];K=P['click']
def pluck(at,f,d=.5,g=.2,pan=0): v=V(d);add(at,(np.sin(2*np.pi*f*v)+.5*np.sin(4*np.pi*f*v)*np.exp(-v*8)+.25*np.sin(6*np.pi*f*v)*np.exp(-v*14))*np.exp(-v*7),g,pan)
def violin(at,d,f,g):
    v=V(d);q=2*np.pi*np.cumsum(f*(1+.012*np.sin(2*np.pi*6*v)*np.minimum(1,v*4)))/SR;add(at,sum(np.sin(k*q)/k**1.1 for k in range(1,12))*np.minimum(1,v*9)*np.minimum(1,(d-v)*12),g,.2)
def buzz(at): # "zero" od jurora
    for j,(f,d) in enumerate(((196,.16),(139,.34))): v=V(d);add(at+j*.17,np.tanh(saw(f,v)*2)*np.minimum(1,(d-v)*40),.26,-.35)
# prosba: smutne skrzypce i jek
for a,d,f in((0,.55,659.3),(.55,.5,622.3),(1.05,.5,587.3),(1.55,.7,554.4)): violin(a,d,f,.13);violin(a,d,f/2,.07)
voice(.12,.62,([0,.3,1],[300,420,300]),EE,.34,6);voice(.95,1.1,([0,.25,.6,1],[300,470,420,270]),EE,.36,7)
# bit przez wszystkie proby
k=0;a0=P['cat']
while a0+k*b/2<P['quit']-.05:
    a=a0+k*b/2
    if k%2==0: kick(a,.62)
    if k%4==2: clap(a,.24)
    hat(a+b/4,.06); mut=any(z-.05<a<z+.45 for z in P['zero'])
    if not mut: bass(a,[55,55,110,55,65.4,65.4,130.8,73.4][k%8],.2,.24)
    k+=1
for c in(P['cat'],P['melon'],P['dom'],P['press']): v=V(.3);add(c-.12,filt(ns(v),1500,9000)*np.sin(np.pi*v/.3)**2,.25)
# kot: wlasna przyspieszajaca melodyjka i wirnik helikoptera
TK=P['takeoff'];g=.20;x=P['cat']+.02;n=0
while x<TK+.25:
    f=[523.3,659.3,784,659.3,880,784][n%6]*(1+.02*n);voice(x,max(.09,g*.9),([0,.4,1],[f*.9,f*1.1,f*.9]),[(900,350,1),(1900,400,.5)],.40,5);pluck(x,f,.25,.07,.3);x+=g;g=max(.10,g*.93);n+=1
v=V(P['melon']-P['cat']-.1);rt=np.interp(v,[0,1.1,2.3],[1,7.2,10]);q=2*np.pi*np.cumsum(rt)/SR;add(P['cat'],filt(ns(v),250,2200)*np.clip(np.sin(q),0,1)**3*np.interp(v,[0,1,1.5,2.28],[.1,.7,.8,0]),.5,-.2)
v=V(.7);add(TK+.02,np.sin(2*np.pi*np.cumsum(420+1500*v)/SR)*np.sin(np.pi*v/.7),.13,-.2)
voice(TK+.1,.75,([0,.3,.6,1],[190,240,170,200]),MM,.30,4)
# gumki: coraz wyzsze brzdekniecia i trzeszczenie
B=P['bang'];t0=P['melon'];n=0
for i in range(26):
    a=t0+.1+(B-t0-.12)*((i+.3)/26)**(1/1.5);v=V(.16);f=190*1.055**i;add(a,np.tanh(2*np.sin(2*np.pi*(f*v+6*np.exp(-v*40))))*np.exp(-v*26),.24,(-1)**i*.4)
v=V(B-t0-.4);u=v/v[-1];add(t0+.4,filt(ns(v),150,900)*(np.sin(2*np.pi*(18+30*u)*v)>.6)*u*.6,.5)
v=V(.9);add(B,np.sin(2*np.pi*(50*v+7*(1-np.exp(-v*24))))*np.exp(-v*7),1.0);add(B,filt(ns(v),250,5000)*np.exp(-v*9),.95)
for i in range(18): v=V(.1);a=B+.18+rng.random()*.75;add(a,filt(ns(v),200,1600)*np.exp(-v*45)+.5*np.sin(2*np.pi*(260*v-500*v*v))*np.exp(-v*35),.35,rng.uniform(-1,1))
# cola i mietowki: plum, bulgot, gejzer
MN=P['mint'];FZ=P['fizz'];E=P['press']
for k in range(3): v=V(.12);add(MN+.30+k*.05,np.sin(2*np.pi*(420*v+2600*v*v)*(1+k*.15))*np.exp(-v*28),.34)
v=V(FZ-MN);u=v/v[-1];add(MN,filt(ns(v),2500,9000)*u**2*.5,.5)
for k in range(9): v=V(.05);add(MN+.1+rng.random()*.2,np.sin(2*np.pi*rng.uniform(500,1200)*v)*np.exp(-v*60),.12)
v=V(.6);add(FZ,np.sin(2*np.pi*(55*v+6*(1-np.exp(-v*20))))*np.exp(-v*8),.9)
v=V(E-FZ);add(FZ,(filt(ns(v),500,4500)*1.0+filt(ns(v),4000,12000)*.5)*np.minimum(1,v*30)*np.exp(-v*.9)*(1+.25*np.sin(2*np.pi*17*v))*np.minimum(1,(v[-1]-v)*12),.34)
v=V(.5);add(FZ,np.sin(2*np.pi*np.cumsum(240+1500*v)/SR)*np.sin(np.pi*v/.5),.16)
voice(FZ+.03,.85,([0,.45,1],[300,620,540]),AA,.34,8)
# prasa i budzik
def beeps(a,g,f=1760,j=3):
    for q in range(j): v=V(.07);add(a+q*.1,(np.sign(np.sin(2*np.pi*f*v))*.5+np.sin(2*np.pi*1.5*f*v)*.5)*np.minimum(1,(.07-v)*80),g,-.1)
Z=P['press'];H=P['hit'];F=P['flat'];LF=P['lift']
beeps(Z+.02,.22);beeps(Z+.34,.22)
v=V(LF-Z+.5);add(Z,(np.sin(2*np.pi*62*v)+.5*np.sin(2*np.pi*124*v)+.3*np.sin(2*np.pi*187*v))*np.minimum(1,v*8)*np.minimum(1,(v[-1]-v)*6),.14)
v=V(F-H);u=v/v[-1];add(H,filt(ns(v),300,5000)*(rng.random(len(v)//1200+1)[(np.arange(len(v))//1200)]>.35)*.8,.55);add(H,np.sin(2*np.pi*np.cumsum(1700-1300*u)/SR)*.3,.25)
v=V(.3);add(H,np.sin(2*np.pi*65*v)*np.exp(-v*14),.7);add(LF,filt(ns(v),2000,9000)*np.exp(-v*10),.25)
for a in(LF+.14,LF+.45): beeps(a,.20,1320)
for z in P['zero']: buzz(z)
# rezygnacja
o[int(P['quit']*SR):]=0
for j,f in enumerate((392,370,349.2)): violin(P['quit']+j*.24,.24 if j<2 else .5,f,.13)
v=V(.6);add(P['quit']+.25,filt(ns(v),400,1800)*np.sin(np.pi*v/.6)**1.5,.28);voice(P['quit']+.2,.7,([0,1],[190,110]),AA,.22,4)
# sluchawki: cisza i akord, 6 Hz roznicy miedzy uszami
o[int(C*SR):]=0
v=V(.5);add(C,np.sin(2*np.pi*70*v)*np.exp(-v*16),.95)
e=np.where(t>=C,sm(C+.3,C+1.2,t),0)*np.where(t<K,1,0)*.46
for ch,off in((0,0),(1,6)): o[:L,ch]+=e*sum(a*np.sin(2*np.pi*(f+off)*t) for f,a in((110,.16),(164.81,.11),(220,.10),(277.18,.055),(329.63,.045)))
for j in range(4): v=V(.08);add(P['enter']-.02+j*.11,filt(ns(v),200,1500)*np.exp(-v*50),.22,-.6)
v=V(.35);add(P['enter']+.1,filt(ns(v),100,700)*np.sin(np.pi*v/.35),.30)
# klik!
v=V(.12);add(K,filt(ns(v),300,5000)*np.exp(-v*50)+np.sin(2*np.pi*180*v)*np.exp(-v*35),.8)
for j,f in enumerate((1318.5,1760)): v=V(1.1);add(K+.05+j*.1,(np.sin(2*np.pi*f*v)+.3*np.sin(4*np.pi*f*v))*np.exp(-v*4),.26)
brass(K+.15,.24,(220,277.2,329.6,440),.10);brass(K+.42,.16,(220,277.2,329.6,440),.10);brass(K+.60,1.5,(146.8,293.7,370,440,587.3),.10)
for a in(K+.15,K+.42,K+.60): kick(a,.55)
v=V(2.3);add(K+.15,sum(filt(ns(v),c,c*1.8)*(1+.3*np.sin(v*w_)) for c,w_ in((500,9),(900,13),(1500,17)))*np.minimum(1,v*8)*np.exp(-v*.6),.09)
def bark(at,g):
    v=V(.2);f=300+330*np.exp(-((v-.045)/.04)**2)-450*np.clip(v-.08,0,1);q=2*np.pi*np.cumsum(f)/SR;s=0
    for h in range(1,16): s=s+np.sin(h*q)*(np.exp(-((h*f-900)/480)**2)+.45*np.exp(-((h*f-1900)/600)**2)+.06)
    add(at,np.tanh((s+filt(ns(v),500,3000)*1.1)*np.minimum(1,v*140)*np.exp(-np.clip(v-.06,0,1)*22)*1.2),g,-.5)
for a in(K+.05,K+.52,K+1.0): bark(a,.6)
U=P['turn'];pluck(U,880,.8,.22);pluck(U+.12,1174.7,1.0,.22);bark(U+.55,.5)
y=o[:L];y=np.tanh(y*1.1);y*=.8/np.abs(y).max();q=int(.05*SR);y[-q:]*=np.linspace(1,0,q)[:,None]
for u,z in((0,2.2),(2.3,4.6),(4.7,7),(7.1,9.4),(9.5,11.8),(11.9,12.8),(13.2,15.3),(15.4,16.4),(16.5,17.9)): print(u,round(20*np.log10(np.sqrt((y[int(u*SR):int(z*SR)]**2).mean())),1),end=' | ')
print('NaN!' if np.isnan(y).any() else 'ok')
with wave.open('audio.wav','wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((y*32767).astype('<i2').tobytes())
