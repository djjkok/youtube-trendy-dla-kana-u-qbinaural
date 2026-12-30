import numpy as np,json,wave
P=json.load(open('plan.json'));SR=48000;T=P['T'];L=int(T*SR);t=np.arange(L)/SR;rng=np.random.default_rng(4);C=P['calm'];R=P['ring'];o=np.zeros((L+SR*3,2))
def add(at,s,g=1,pan=0):
    i=int(at*SR);s=s[:max(0,len(o)-i)];o[i:i+len(s),0]+=s*g*(1-max(0,pan)*.8);o[i:i+len(s),1]+=s*g*(1+min(0,pan)*.8)
def filt(x,lo,hi):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X/(1+(f/hi)**4)*(1-1/(1+(f/lo)**4)),len(x))
sm=lambda a,b,v:(lambda k:k*k*(3-2*k))(np.clip((v-a)/(b-a),0,1))
# spokojny poczatek i sen: akord z 4 Hz roznicy miedzy uszami
e=np.clip((P['bzz']-t)/.5,0,1)*.45+np.clip((t-C-.35)/1.6,0,1)*np.clip((R-t)/.03,0,1)*.40
for ch,off in((0,0),(1,4)): o[:L,ch]+=e*sum(a*np.sin(2*np.pi*(f+off)*t) for f,a in((110,.16),(164.81,.11),(220,.10),(277.18,.055),(329.63,.045)))
def snore(at,g):
    v=np.arange(int(1.5*SR))/SR;n=filt(rng.standard_normal(len(v)),120,700);a=np.where(v<.8,np.sin(np.pi*v/.8),0)*(.6+.4*np.sin(2*np.pi*27*v));b=np.where(v>.9,np.sin(np.pi*np.clip((v-.9)/.6,0,1)),0);add(at,(n*a+.35*filt(rng.standard_normal(len(v)),900,2500)*b)*g)
snore(.05,.85);snore(12.1,.35);snore(13.9,.35)
# komar: brzeczenie krazace miedzy uszami
m=(t>P['bzz']-.4)&(t<C)&~((t>P['land'])&(t<P['drip']+.1));g=np.convolve(m.astype(float),np.ones(1200)/1200,'same');g*=np.where(t<P['drip'],.20,.085)
fr=640+70*np.sin(t*5.1)+35*np.sin(t*13);ph=2*np.pi*np.cumsum(fr)/SR;b=sum(np.sin(k*ph)/k for k in range(1,9))*(1+.4*np.sin(2*np.pi*31*t));pn=np.sin(t*3.68+2.3)
o[:L,0]+=b*g*(1-pn)/2*1.4;o[:L,1]+=b*g*(1+pn)/2*1.4
v=np.arange(int(.12*SR))/SR;add(P['land'],np.sin(2*np.pi*(900*v-2500*v*v))*np.exp(-v*30),.4)
for k,d in enumerate(P['drops']):
    v=np.arange(int(.3*SR))/SR;add(d,np.sin(2*np.pi*(620*v+1500*v*v+90*np.sin(v*60)*0))*np.exp(-v*20)+.6*np.sin(2*np.pi*1500*v)*np.exp(-v*60),.62 if k<5 else .4)
# wiertarka
a=P['drill'];n=int((C-a)*SR);v=np.arange(n)/SR;rpm=np.minimum(1,v*5)*(118+9*np.sin(v*7)+14*(np.sin(v*2.2)>0));p=2*np.pi*np.cumsum(rpm)/SR
dr=(sum(np.sin(k*p+k*k)/k**.6 for k in range(1,16))*.22+filt(rng.standard_normal(n),500,5000)*.5*(.5+.5*np.sign(np.sin(p*.5))))*(.75+.25*np.sin(2*np.pi*13*v));duck=np.where((v+a>P['dog'])&(v+a<P['all']),.42,.62);add(a,np.tanh(dr*1.3),1) if 0 else add(a,np.tanh(dr*1.3)*duck*.75,1,.25)
v=np.arange(int(.7*SR))/SR;add(a,np.sin(2*np.pi*(55*v+6*(1-np.exp(-v*20))))*np.exp(-v*7),1.0);add(a,filt(rng.standard_normal(len(v)),200,3000)*np.exp(-v*9),1.0)
for k in range(24): v=np.arange(int(.06*SR))/SR;add(a+.35+rng.random()*3.8,np.sin(2*np.pi*rng.uniform(500,1600)*v)*np.exp(-v*80),.14,rng.uniform(-1,1))
def bark(at,g):
    v=np.arange(int(.2*SR))/SR;f=300+330*np.exp(-((v-.045)/.04)**2)-450*np.clip(v-.08,0,1);q=2*np.pi*np.cumsum(f)/SR;s=0
    for h in range(1,16): s=s+np.sin(h*q)*(np.exp(-((h*f-900)/480)**2)+.45*np.exp(-((h*f-1900)/600)**2)+.06)
    s=(s+filt(rng.standard_normal(len(v)),500,3000)*1.1)*np.minimum(1,v*140)*np.exp(-np.clip(v-.06,0,1)*22);add(at,np.tanh(s*1.2),g,-.4)
for b_ in P['barks']: bark(b_-.01,.95)
i=0;x=P['all']
while x<C-.05:
    v=np.arange(int(.09*SR))/SR;add(x,np.sign(np.sin(2*np.pi*1950*v))*np.minimum(1,(.09-v)*80),.16,.5);i+=1;x+=.12 if i%4 else .32
q=int((C-7.6)*SR);v=np.arange(q)/q;add(7.6,np.sin(2*np.pi*np.cumsum(140+520*v**2)/SR)*v**2,.30)
# cisza po zalozeniu sluchawek
iC=int(C*SR);s0=int((C+.35)*SR);keep=o[s0:L].copy()*0
calm=np.zeros_like(o);tmp=o.copy();fade=np.linspace(1,0,int(.012*SR))[:,None];tail=tmp[iC:].copy()
w=(t>=C);env=e*w
for ch,off in((0,0),(1,4)): calm[:L,ch]=env*sum(a*np.sin(2*np.pi*(f+off)*t) for f,a in((110,.16),(164.81,.11),(220,.10),(277.18,.055),(329.63,.045)))
o[iC:]=0;o+=calm;snore(12.1,.22);snore(13.9,.22)
v=np.arange(int(.5*SR))/SR;add(C,np.sin(2*np.pi*70*v)*np.exp(-v*16),.9)
for j,f in enumerate((659.3,554.4,440,329.6)): v=np.arange(SR*2)/SR;add(C+.9+j*.55,np.sin(2*np.pi*f*v)*np.exp(-v*2.6)*np.minimum(1,v*60),.05,(-1)**j*.4)
o[int(R*SR):]=0
for k in range(4):
    for j in range(3): v=np.arange(int(.1*SR))/SR;add(R+k*.62+j*.13,(np.sign(np.sin(2*np.pi*1760*v))*.5+np.sin(2*np.pi*2640*v)*.5)*np.minimum(1,(.1-v)*70),.42,.35)
# "nieee"
n=int(1.0*SR);v=np.arange(n)/SR;f0=300-120*v+7*np.sin(v*38);q=2*np.pi*np.cumsum(f0)/SR;s=sum(np.sin(h*q)*(np.exp(-((h*f0-480)/190)**2)+.6*np.exp(-((h*f0-900)/240)**2)+.03) for h in range(1,18));add(R+.75,s*np.sin(np.pi*np.clip(v/1.0,0,1))**.5,.42)
y=o[:L];y=np.tanh(y*1.1);y*=.8/np.abs(y).max();q=int(.01*SR);y[-q:]*=np.linspace(1,0,q)[:,None]
for u,z in((0,1.4),(1.5,2.7),(3.5,5.2),(5.4,7),(8.5,10.1),(12,15.5),(15.7,18.3)): print(u,round(20*np.log10(np.sqrt((y[int(u*SR):int(z*SR)]**2).mean())),1),end=' | ')
with wave.open('audio.wav','wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((y*32767).astype('<i2').tobytes())
