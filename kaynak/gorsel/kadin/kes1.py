import cv2,numpy as np,onnxruntime as ort,glob
o=ort.SessionOptions();o.enable_cpu_mem_arena=False
s=ort.InferenceSession('m/isnet.onnx',o);n=s.get_inputs()[0].name;S=[]
for f in sorted(glob.glob('up/*.png')):
    im=cv2.imread(f);h,w=im.shape[:2];q=max(h,w);sq=cv2.copyMakeBorder(im,0,q-h,(q-w)//2,q-w-(q-w)//2,cv2.BORDER_REPLICATE)
    x=cv2.resize(sq,(1024,1024),interpolation=cv2.INTER_AREA)[...,::-1].astype('f4')/255-.5
    m=s.run(None,{n:x.transpose(2,0,1)[None]})[0][0,0];m=(m-m.min())/(m.max()-m.min());m=cv2.resize(m,(q,q))[:h,(q-w)//2:(q-w)//2+w]
    a=(m*255).astype('u1');cv2.imwrite('kes/'+f[3:],np.dstack([im,a]));v=(im*(a[...,None]/255.)+np.array([90,160,90])*(1-a[...,None]/255.)).astype('u1');S.append(cv2.resize(np.hstack([im,v]),None,fx=.24,fy=.24,interpolation=cv2.INTER_AREA))
S+=[S[0]*0]*(-len(S)%6)
w=max(x.shape[1] for x in S);S=[cv2.copyMakeBorder(x,0,0,0,w-x.shape[1],cv2.BORDER_CONSTANT) for x in S]
cv2.imwrite("kes.jpg",np.vstack([np.hstack(S[i:i+6]) for i in range(0,len(S),6)]))
