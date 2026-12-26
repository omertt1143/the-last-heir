import sys,cv2,numpy as np,onnxruntime as ort,os
s=None
for m in('r34','resnet18'):
    try:s=ort.InferenceSession(f'm/{m}.onnx');print(m);break
    except Exception:pass
n=s.get_inputs()[0].name;os.makedirs('par',exist_ok=True)
M=np.float32([.485,.456,.406]);S=np.float32([.229,.224,.225])
for k in sys.argv[1:]:
    im=cv2.imread(f'por/{k}.jpg');h,w=im.shape[:2];a=max(h,w);l=(a-w)//2
    pad=cv2.copyMakeBorder(im,0,a-h,l,a-w-l,cv2.BORDER_REPLICATE)
    x=cv2.cvtColor(cv2.resize(pad,(512,512),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2RGB).astype(np.float32)/255
    y=s.run(None,{n:((x-M)/S).transpose(2,0,1)[None]})[0][0]
    y=np.stack([cv2.resize(c,(a,a)) for c in y]).argmax(0).astype(np.uint8)[:h,l:l+w];cv2.imwrite(f'par/{k}.png',y)
