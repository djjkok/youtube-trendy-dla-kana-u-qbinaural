import numpy as np,json,wave
P=json.load(open('sim.json'));E=json.load(open('events.json'));SR=48000;T=P['T'];L=int(T*SR);t=np.arange(L)/SR;rng=np.random.default_rng(4)
o=np.zeros((L+SR*3,2))
def add(at,s,g=1,pan=0):
    i=int(at*SR);s=s[:max(0,len(o)-i)];o[i:i+len(s),0]+=s*g*(1-max(0,pan)*.7);o[i:i+len(s),1]+=s*g*(1+min(0,pan)*.7)
sc=[0,2,4,7,9]
u=np.arange(int(.35*SR))/SR
bank=[(np.sin(2*np.pi*(f:=196*2**((sc[k%5]+12*(k//5))/12))*u)*np.exp(-u*16)+.3*np.sin(2*np.pi*f*2.76*u)*np.exp(-u*40)+.5*np.sin(2*np.pi*f*.5*u)*np.exp(-u*30))*np.minimum(1,u*1500) for k in range(16)]
dens=np.array([e[0] for e in E])
for at,v,r,x in E:
    k=int(np.clip(15*(1-(r-.1)/.1),0,15));c=np.sum(np.abs(dens-at)<.05);add(at,bank[(k+rng.integers(0,3))%16],min(1,v/6)*.55/np.sqrt(max(1,c)),x/1.7)
# belkot mysli: krotkie sylaby z formantami, coraz szybsze i wyzsze
def syl(f0,F1,F2,d):
    n=int(d*SR);v=np.arange(n)/SR;s=np.zeros(n)
    for h in range(1,22):
        f=f0*h;g=np.exp(-((f-F1)/170)**2)+.6*np.exp(-((f-F2)/260)**2)+.03;s+=g*np.sin(2*np.pi*f*v*(1+.02*np.sin(v*40)))
    return s*np.hanning(n)**.6
V=dict(a=(800,1250),e=(500,1900),i=(320,2300),o=(500,900),u=(350,800))
def say(at,tx,p,g,rate):
    for ch in tx.lower():
        if ch==' ': at+=rate*.5;continue
        if ch in 'aeiouy': F=V.get(ch,V['i']);add(at,syl(p*rng.uniform(.9,1.15),*F,rate*1.6),g,0)
        at+=rate*.62
for i,(a,n,tx) in enumerate(P['thoughts']): say(a+(.45 if i==0 else .05),tx,205+i*22,.16+.02*i,.085-.006*i)
for j in range(16): i=rng.integers(0,5);say(6.6+j*.2,P['thoughts'][i][2],rng.uniform(170,400),.05+.004*j,.06)
C=P['calm'];r=np.clip((t-6)/(C-6),0,1);nz=rng.standard_normal(L);X=np.fft.rfft(nz);fq=np.fft.rfftfreq(L,1/SR)
o[:L]+=((np.fft.irfft(X/(1+(fq/900)**2),L)*.35+.10*np.sin(2*np.pi*np.cumsum(90+260*r**2)/SR))*r**2*.55*(t<C))[:,None]
# cisza: natychmiastowe odciecie + miekki klik sluchawek
o[int(C*SR):]=0; m=int(.5*SR);v=np.arange(m)/SR;add(C,np.sin(2*np.pi*70*v)*np.exp(-v*16),.9);add(C,rng.standard_normal(m)*np.exp(-v*90),.12)
W=P['wake'];e=np.clip((t-C-.35)/1.6,0,1)*np.clip((W-t)/.06,0,1)
for ch,off in((0,0),(1,4)):   # spokojny akord, prawdziwe 4 Hz roznicy miedzy uszami
    o[:L,ch]+=e*sum(a*np.sin(2*np.pi*(f+off)*t) for f,a in((110,.16),(164.81,.11),(220,.10),(277.18,.055),(329.63,.045)))
o[:L]+=(e*np.fft.irfft(X/(1+(fq/220)**2),L)*.05*(1+.6*np.sin(2*np.pi*t/4)))[:,None]
for j,f in enumerate((659.3,554.4,440,329.6)): v=np.arange(SR*2)/SR;add(C+.9+j*.55,np.sin(2*np.pi*f*v)*np.exp(-v*2.6)*np.minimum(1,v*60),.075,(-1)**j*.4)
o[int(W*SR):]*=.0;add(W,np.sin(2*np.pi*(300*u+700*u*u))*np.exp(-u*9),.5);say(W+.2,'did i lock the door',205,.16,.07)
o[int((C+.6)*SR):int(W*SR)]*=.38
y=o[:L];y=np.tanh(y*1.7/np.percentile(np.abs(y),99.7)*.6);y*=.8/np.abs(y).max();q=int(.01*SR);y[-q:]*=np.linspace(1,0,q)[:,None]
with wave.open('audio.wav','wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((y*32767).astype('<i2').tobytes())
