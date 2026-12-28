import subprocess,numpy as np
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','../out/qbinaural_short.mp4','-vf','scale=54:96','-f','rawvideo','-pix_fmt','gray','-'],capture_output=True).stdout,'u1').reshape(-1,96*54)/255.
L=v**2.2
def swings(X):  # liczba naprzemiennych zmian >=0.10 na piksel
    ext=X[0].copy();dr=np.zeros(X.shape[1]);c=np.zeros(X.shape[1])
    for f in X[1:]:
        up=(f-ext>=.1)&(dr<=0);dn=(ext-f>=.1)&(dr>=0);c+=up|dn;dr[up]=1;dr[dn]=-1
        m=up|dn|((dr>0)&(f>ext))|((dr<0)&(f<ext));ext[m]=f[m]
    return c
r=[(i/60,(swings(L[i:i+60])>6).mean()) for i in range(0,len(L)-59,15)]
print('najgorsze okna (s, odsetek kadru z >3 blyskami/s):',[(a,round(float(b),3)) for a,b in sorted(r,key=lambda z:-z[1])[:4]])
