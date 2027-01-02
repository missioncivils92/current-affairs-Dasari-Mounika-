import numpy as np,wave,sys,json
durs=json.loads(sys.argv[1]);outf=sys.argv[2];SR=48000;D=sum(durs);t=np.arange(int(D*SR))/SR;rng=np.random.default_rng(4);out=np.zeros_like(t)
bpm=100;beat=60/bpm;prog=[(261.6,329.6,392),(196,246.9,293.7),(220,261.6,329.6),(174.6,220,261.6)]
for k,st in enumerate(np.arange(0,D,beat/2)):
    ch=prog[int(st/(beat*4))%4];f=ch[k%3]*(2 if k%4==3 else 1);i=int(st*SR);n=int(.5*SR);tt=np.arange(min(n,len(t)-i))/SR;out[i:i+len(tt)]+=(np.sin(2*np.pi*f*tt)+.3*np.sin(4*np.pi*f*tt))*np.exp(-tt*6)*.1
for st in np.arange(0,D,beat):
    i=int(st*SR);n=int(.2*SR);tt=np.arange(min(n,len(t)-i))/SR;e=np.exp(-tt*20);out[i:i+len(tt)]+=np.sin(2*np.pi*(55+70*e)*tt)*e*.3
a=0
for d in durs:
    n=int(.7*SR);x=np.convolve(rng.normal(0,1,n),np.ones(30)/30,'same')*np.sin(np.linspace(0,np.pi,n))**2*.5;i=max(0,int((a-.35)*SR));out[i:i+n]+=x[:len(out)-i]
    n=int(1.0*SR);tt=np.arange(n)/SR;c=(np.sin(2*np.pi*1318*tt)+.6*np.sin(2*np.pi*1760*tt))*np.exp(-tt*4)*.22;i=int((a+d*.6)*SR);out[i:i+n]+=c[:len(out)-i];a+=d
out*=np.minimum(1,np.minimum(t/.8,(D-t)/1.5));out=out/np.abs(out).max()*.8
w=wave.open(outf,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype(np.int16).tobytes());w.close()
