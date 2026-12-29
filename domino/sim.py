"""Domino 1.5x: kinematyka z geometrii kontaktu + dzwiek. Zapisuje timeline.json i audio.wav"""
import numpy as np, json, wave, math
N,K,H0,A,B=20,1.5,.04,.16,.50      # liczba, skala, wysokosc[m], grubosc/h, przerwa/h
FPS,I0,Q,START=60,.30,1.08,.45      # tempo: odstep miedzy uderzeniami rosnie o 8%
h=H0*K**np.arange(N); x=np.zeros(N)  # x = przednia dolna krawedz (os obrotu)
for n in range(1,N): x[n]=x[n-1]+B*h[n-1]+A*h[n]
def hit(th,ph):   # czy n (h=1, kat th) przenika n+1 (kat ph)
    P=B+A*K; c,s=math.cos(ph),math.sin(ph)
    qx,qy=math.sin(th)-P,math.cos(th); lx,ly=qx*c-qy*s,qx*s+qy*c
    if lx>-A*K and ly>0: return True
    bx,by=P-A*K*c,A*K*s                       # dolny tylny rog n+1 wzgledem osi n
    return bx*math.cos(th)-by*math.sin(th)<0 and 0<bx*math.sin(th)+by*math.cos(th)<1
def follow(ph):
    for th in np.arange(0,math.pi/2,.002):
        if hit(th,ph): return th
    return math.pi/2
PH=np.linspace(0,math.pi/2,400); G=np.maximum.accumulate([follow(p) for p in PH]); thc=G[0]
# swobodny upadek (odwrocone wahadlo) znormalizowany
al=math.atan(A); th,w,tt=0.,.75,0.; free=[(0,0)]; dt=1e-3
while th<math.pi/2: w+=1.5*math.sin(th-al)*dt; w=max(w,.25); th+=w*dt; tt+=dt; free.append((tt,min(th,math.pi/2)))
free=np.array(free); tc=np.interp(thc,free[:,1],free[:,0])
I=I0*Q**np.arange(N); t0=START+np.concatenate([[0],np.cumsum(I)[:-1]])
Tend=t0[-1]+free[-1,0]/tc*I[-1]; T=round(Tend+2.0,2); F=int(T*FPS)
print('kat kontaktu',round(math.degrees(thc),1),'koniec upadku',round(Tend,2),'T',T,'ostatni',round(h[-1],1),'m')
fr=[];us=[]
for f in range(F):
    t=f/FPS; a=np.zeros(N); m=int(np.searchsorted(t0,t,'right'))-1
    if m>=0:
        a[m]=np.interp((t-t0[m])/I[m]*tc,free[:,0],free[:,1])
        for n in range(m-1,-1,-1): a[n]=np.interp(a[n+1],PH,G)
    fr.append(a.round(5).tolist()); s=max(0,t-START); us.append(min(N-1,math.log(1+s*(Q-1)/I0)/math.log(Q)))
json.dump(dict(fps=FPS,T=T,h=h.tolist(),x=x.tolist(),A=A,ang=fr,u=us,Tend=Tend),open('timeline.json','w'))
# ---------- dzwiek ----------
SR=48000; L=int(T*SR); out=np.zeros((L+SR*6,2)); rng=np.random.default_rng(3)
pent=[0,2,4,7,9]; deg=[pent[k%5]+12*(k//5) for k in range(20)][::-1]   # pentatonika w dol
def add(at,s,g=1,pan=0):
    i=int(at*SR); s=s[:len(out)-i]; out[i:i+len(s),0]+=s*g*(1-max(0,pan)*.6); out[i:i+len(s),1]+=s*g*(1+min(0,pan)*.6)
def nz(d,fc,dec):
    m=int(d*SR); X=np.fft.rfft(rng.standard_normal(m)); fq=np.fft.rfftfreq(m,1/SR); y=np.fft.irfft(X/(1+(fq/fc)**4),m); y/=np.abs(y).max()+1e-9
    return y*np.exp(-np.arange(m)/SR/dec)*np.minimum(1,np.arange(m)/60)
for n in range(1,N):
    p=n/(N-1); f=130.81*2**(deg[n]/12); d=.5+2.2*p; u=np.arange(int(d*2*SR))/SR; e=np.minimum(1,u*900)
    tone=sum(a*np.sin(2*np.pi*f*r*u)*np.exp(-u/(d*q)) for r,a,q in((1,1,.45),(3.93,.28,.13),(9.2,.10,.05)))
    if p>.4: tone+=(p-.4)*1.1*np.sin(2*np.pi*f/2*u)*np.exp(-u/(d*.5))
    at=t0[n]; pan=.35*(-1)**n
    add(at,tone*e,.30+.12*p,pan); add(at,nz(.12+.5*p,5000*(1-p)+500,.012+.10*p),.22+.35*p)
    if p>.45: v=np.arange(int(1.2*SR))/SR; fb=90-45*p; add(at,np.sin(2*np.pi*(fb*v+25*(1-np.exp(-v*22))/22))*np.exp(-v*6),.75*(p-.35))
m=int((Tend-t0[-1])*SR); v=np.arange(m)/m; w=nz(m/SR,380,99); add(t0[-1],w*v**3,.5)      # swist masy powietrza
v=np.arange(int(3.5*SR))/SR
add(Tend,np.sin(2*np.pi*(33*v+70*(1-np.exp(-v*16))/16))*np.exp(-v*2.1),1.5); add(Tend,np.tanh(2*nz(3.2,900,.35)),.8); add(Tend,nz(3.5,160,1.0),.9)
for k in range(26): add(Tend+.05+rng.random()*1.1,nz(.2,rng.uniform(800,4000),.03),.10,rng.uniform(-1,1))   # odlamki
for c,off in((0,0),(1,4)): out[int(Tend*SR):int(Tend*SR)+len(v),c]+=.22*np.sin(2*np.pi*(130.8+off)*v)*np.exp(-v*1.0)*np.minimum(1,v*20)  # binauralny pogłos 4 Hz
ir=np.stack([rng.standard_normal(int(1.6*SR))*np.exp(-np.arange(int(1.6*SR))/SR/.35) for _ in(0,1)],1)
n2=len(out)+len(ir); wet=np.fft.irfft(np.fft.rfft(out,n2,axis=0)*np.fft.rfft(ir,n2,axis=0),n2,axis=0)[:len(out)]; wet*=.20*np.abs(out).max()/np.abs(wet).max()
y=(out+wet)[:L]; y=np.tanh(y/np.abs(y).max()*2.2)*.82; q=int(.05*SR); y[-q:]*=np.linspace(1,0,q)[:,None]
with wave.open('audio.wav','wb') as o: o.setnchannels(2);o.setsampwidth(2);o.setframerate(SR);o.writeframes((y*32767).astype('<i2').tobytes())
