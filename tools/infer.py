import onnxruntime as ort, numpy as np, sys
from PIL import Image
img = Image.open(sys.argv[1]).convert('RGB'); W,H = img.size
mean=np.array([.485,.456,.406]); std=np.array([.229,.224,.225])
def prep(sz):
    a=np.asarray(img.resize(sz, Image.BICUBIC)).astype(np.float32)/255.
    a=(a-mean)/std; return a.transpose(2,0,1)[None].astype(np.float32)
s=ort.InferenceSession('models/u2net_human_seg.onnx'); i=s.get_inputs()[0]; print('seg',i.name,i.shape)
m=s.run(None,{i.name:prep((320,320))})[0][0,0]; m=(m-m.min())/(m.max()-m.min())
mask=np.asarray(Image.fromarray((m*255).astype(np.uint8)).resize((W,H),Image.BILINEAR))
Image.fromarray(mask).save('build/mask.png')
d=ort.InferenceSession('models/da_vits.onnx'); i=d.get_inputs()[0]; print('depth',i.name,i.shape)
dep=d.run(None,{i.name:prep((518,518))})[0].squeeze()
dep=np.asarray(Image.fromarray(dep.astype(np.float32)).resize((W,H),Image.BILINEAR))
np.save('build/depth.npy',dep)
v=(dep-dep.min())/(dep.max()-dep.min()); Image.fromarray((v*255).astype(np.uint8)).save('build/depth.png')
print(dep.min(),dep.max())
