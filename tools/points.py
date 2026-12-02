import numpy as np, cv2, struct, sys
img=cv2.imread(sys.argv[1]); H,W=img.shape[:2]
mask=cv2.imread('build/mask.png',0).astype(np.float32)/255
dep=np.load('build/depth.npy')
gray=cv2.cvtColor(img,cv2.COLOR_BGR2GRAY)
cl=cv2.createCLAHE(clipLimit=2.5,tileGridSize=(8,8)).apply(gray).astype(np.float32)/255
g=cv2.GaussianBlur(gray,(3,3),0).astype(np.float32)
ex=cv2.Sobel(g,cv2.CV_32F,1,0,ksize=3); ey=cv2.Sobel(g,cv2.CV_32F,0,1,ksize=3)
edge=np.sqrt(ex*ex+ey*ey); edge=np.clip(edge/np.percentile(edge[mask>.5],97),0,1)
# erode mask a touch so depth bleed at silhouette is dropped
m=cv2.erode((mask>.5).astype(np.uint8),np.ones((5,5),np.uint8))
m[:520,520:]=0  # drop the raised hand (far part)

y0,y1=0,860; fade0,fade1=600,860
ys,xs=np.nonzero(m[y0:y1]); ys=ys+y0
fade=np.clip((fade1-ys)/(fade1-fade0),0,1)
e=edge[ys,xs]
w=(0.2+0.8*e**0.9)*fade**1.5
# soft head-shaped cut on the right, where the hand overlapped
r=((xs-272)/208.)**2+((ys-290)/300.)**2
cut=np.where((xs>272)&(ys<520), np.clip((1.06-r)/0.16,0,1), 1.0)
w=w*cut
N=int(sys.argv[2])
rng=np.random.default_rng(7)
idx=rng.choice(len(xs),size=N,replace=False,p=w/w.sum())
px=xs[idx]+rng.uniform(-.5,.5,N); py=ys[idx]+rng.uniform(-.5,.5,N)
d=dep[ys[idx],xs[idx]]
inside=dep[m>0]; lo,hi=np.percentile(inside,3),np.percentile(inside,99.5)
dn=np.clip((d-lo)/(hi-lo),0,1)
S=(y1-y0)/2; cy=(y0+y1)/2
x=(px-W/2)/S; y=-(py-cy)/S; z=-(dn-0.5)*0.62
lum=(cl[ys[idx],xs[idx]]**1.35)*np.clip(fade[idx]*1.2,0,1)
ed=e[idx]
order=rng.permutation(N)
x,y,z,lum,ed=[a[order] for a in (x,y,z,lum,ed)]
with open(sys.argv[3],'wb') as f:
    f.write(struct.pack('<I',N))
    f.write((np.stack([x,y,z],1)*10000).round().astype('<i2').tobytes())
    f.write((np.stack([lum,ed],1)*255).round().clip(0,255).astype(np.uint8).tobytes())
print(N, x.min(),x.max(),y.min(),y.max(),z.min(),z.max(), 'bytes', 4+N*8)
