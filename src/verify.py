import subprocess,numpy as np,json
F='../out/qbinaural_short.mp4'
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',F,'-f','f32le','-ac','2','-ar','48000','-'],capture_output=True).stdout,'f4').reshape(-1,2)
def pulse(x,f=4):  # glebokosc modulacji przy f Hz (kwadrat -> LP)
    p=x**2; t=np.arange(len(p))/48000; w=np.hanning(len(p)); return 2*abs((p*w*np.exp(-2j*np.pi*f*t)).sum())/(p*w).sum()
s=a[int(5.0*48000):int(6.75*48000)]
print('modulacja 4 Hz: L %.3f  P %.3f  suma(=mozg/glosnik) %.3f'%(pulse(s[:,0]),pulse(s[:,1]),pulse(s.sum(1))))
for n,(u,v) in dict(L_solo=(2.4,3.3),P_solo=(3.6,4.5)).items(): q=a[int(u*48000):int(v*48000)]; print(n,'rms L/P',np.sqrt((q**2).mean(0)).round(5))
