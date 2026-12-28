"""Audio + wspólna oś czasu. Jedno źródło prawdy: obraz czyta tę samą fazę dudnienia co dźwięk."""
import numpy as np, json, wave
SR,FPS,T=48000,60,22.5
CARR=[(200,.50),(300,.26),(400,.30)]   # akord nośny, lewe ucho; prawe = +d Hz
n=int(SR*T); t=np.arange(n)/SR
# d(t): różnica częstotliwości L/R
kt=[0,6.8,7.0,18.6,19.6,21.8,22.5]; kd=[4,4,3,40,40,4,4]
d=np.exp(np.interp(t,kt,np.log(kd)))
phi=2*np.pi*np.cumsum(d)/SR
# domknięcie pętli: całkowita liczba cykli
c=phi[-1]/(2*np.pi); d*=round(c)/c; phi*=round(c)/c
def env(points,ramp=.05):
    e=np.interp(t,[p[0] for p in points],[p[1] for p in points]); return e
R=.06
aL=env([(0,1),(3.4,1),(3.4+R,0),(4.6,0),(4.62,1),(T,1)])
aR=env([(0,1),(2.2,1),(2.2+R,0),(3.4,0),(3.4+R,1),(T,1)])
L=sum(a*np.sin(2*np.pi*f*t) for f,a in CARR)*aL
Rr=sum(a*np.sin(2*np.pi*f*t+phi) for f,a in CARR)*aR
rng=np.random.default_rng(1)
def lp(x,fc):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); return np.fft.irfft(X/(1+(f/fc)**4),len(x))
sfx=np.zeros(n)
def add(at,s): i=int(at*SR); s=s[:n-i]; sfx[i:i+len(s)]+=s
m=int(1.1*SR); u=np.arange(m)/SR
add(4.6,np.sin(2*np.pi*(48*u+60*(1-np.exp(-u*18))/18))*np.exp(-u*5)*.75)
for at in(2.2,3.4,7.0,18.8):
    m=int(.25*SR); u=np.arange(m)/SR; add(at,lp(rng.standard_normal(m),2500)*np.exp(-u*30)*.22*np.minimum(1,u*400))
st=np.stack([L*.5+sfx*.6,Rr*.5+sfx*.6],1)
f=int(.008*SR); st[:f]*=np.linspace(0,1,f)[:,None]; st[-f:]*=np.linspace(1,0,f)[:,None]
st*=.75/np.abs(st).max()
with wave.open('../out/audio.wav','wb') as w:
    w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((st*32767).astype('<i2').tobytes())
i=np.minimum((np.arange(int(T*FPS))*SR/FPS).astype(int),n-1)
json.dump(dict(fps=FPS,T=T,phi=phi[i].tolist(),d=d[i].tolist(),aL=aL[i].tolist(),aR=aR[i].tolist()),open('timeline.json','w'))
print('cykle',phi[-1]/2/np.pi)
