import cv2,numpy as np,onnxruntime as ort,sys,os
from pymatting import estimate_alpha_cf,estimate_foreground_ml
os.makedirs('kes',exist_ok=True)
s=ort.InferenceSession('m/isnet.onnx');n=s.get_inputs()[0].name
def kes(k):
    im=cv2.imread(f'por/{k}.jpg');h,w=im.shape[:2]
    x=cv2.cvtColor(cv2.resize(im,(1024,1024)),4).astype(np.float32)/255-.5
    y=s.run(None,{n:x.transpose(2,0,1)[None]})[0][0,0];y=(y-y.min())/(y.max()-y.min());i=cv2.resize(y,(w,h))
    e=cv2.imread(f'por/canli/{k}.webp',0);e=np.zeros((h,w),np.float32) if e is None else e[:h].astype(np.float32)/255
    p=cv2.imread(f'par/{k}.png',0);bas=np.isin(p,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,17,18])
    return im,i,e,bas
if __name__=='__main__':
    L=[]
    for k in sys.argv[1:]:
        im,i,e,b=kes(k);g=lambda a:cv2.cvtColor((a*255).astype(np.uint8),8)
        np.save(f'kes/{k}_i.npy',i);L.append(np.hstack([g(i),g(e)]))
    cv2.imwrite('k.jpg',np.vstack([np.hstack(L[:2]),np.hstack(L[2:])]))
