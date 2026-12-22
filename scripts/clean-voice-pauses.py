"""Usage: python scripts/clean-voice-pauses.py OUTPUT_DIR   (reads dist/assets/voice, writes cleaned copies; copy them back after checking)
Silence the faint hiss between words. Speech itself is not touched: gain is exactly 1 wherever the voice is."""
import json,subprocess,sys,numpy as np
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
V=Path(__file__).resolve().parents[1]/'dist/assets/voice';O=Path(sys.argv[1]);only=int(sys.argv[2]) if len(sys.argv)>2 else 0
def dec(p,sr): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',str(p),'-f','f32le','-ac','1','-ar',str(sr),'-'],capture_output=True,check=True).stdout,np.float32)
def gate(x,sr):
    n=sr//100;k=len(x)//n;d=20*np.log10(np.sqrt((x[:k*n].reshape(k,n)**2).mean(1))+1e-7)
    on=d>np.percentile(d,90)-41
    keep=on.copy()
    for s in range(1,13):                       # keep 120 ms after and 60 ms before the voice, so no word end or breath start is cut
        keep[s:]|=on[:-s]
        if s<=6: keep[:-s]|=on[s:]
    g=np.where(keep,1.,10**(-35/20)); g=np.repeat(g,n); g=np.r_[g,np.full(len(x)-len(g),g[-1])]
    w=np.hanning(int(sr*.05)|1);w/=w.sum()
    s=np.convolve(np.pad(g,len(w)//2,mode='edge'),w,'valid')
    return (x*s).astype(np.float32),keep,d
def one(rel):
    p=V/rel;o=O/rel;o.parent.mkdir(parents=True,exist_ok=True);sr=24000
    x=dec(p,sr);y,keep,d=gate(x,sr)
    subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-c:a','aac','-b:a','64k','-movflags','+faststart','-y',str(o)],input=y.tobytes(),check=True)
    z=dec(o,sr);m=min(len(x),len(z));n=sr//100;q=lambda a:20*np.log10(np.sqrt((a[:m//n*n].reshape(-1,n)**2).mean(1))+1e-7)
    a,b=q(x),q(z);k=keep[:len(a)];L=np.percentile(a,90)
    sp=a>L-25
    gaps=~k
    return rel,float(np.abs(a-b)[sp].mean()),float(np.median(a[gaps])-L) if gaps.any() else None,float(np.median(b[gaps])-L) if gaps.any() else None,(len(z)-len(x))/sr
rels=[str(p.relative_to(V)) for p in sorted(V.rglob('*.m4a'))]
if only: rels=rels[::len(rels)//only]
R=list(ThreadPoolExecutor(8).map(one,rels))
A=np.array([r[1] for r in R]);print('clips',len(R),'speech level change dB mean/max',A.mean().round(3),A.max().round(3))
g=np.array([r[2:4] for r in R if r[2] is not None]);print('gap noise re voice: before',np.percentile(g[:,0],[5,50,95]).round(1),'after',np.percentile(g[:,1],[5,50,95]).round(1),'clips with gaps',len(g))
print('length change s',min(r[4] for r in R),max(r[4] for r in R))
