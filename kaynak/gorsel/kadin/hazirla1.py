import cv2,numpy as np,onnxruntime as ort,glob
U='/mnt/user-data/uploads/'
X=[(12,218),(235,441),(458,663),(680,886),(903,1109),(1126,1332)]
P={'gerda':('0ca491a2',3),'yuliya':('b35af46a',3),'katerina':('aa0b5340',3),'nur':('0ca491a2',1),'ferah':('aa0b5340',4),'leyla':('fe68c478',5),'sofia':('b35af46a',4),'meryem':('0ca491a2',5),'seyyide':('aa0b5340',5)}
o=ort.SessionOptions();o.intra_op_num_threads=2;o.enable_cpu_mem_arena=False
s=ort.InferenceSession('m/x4.onnx',o)
import time
for k,(f,n) in P.items():
    im=cv2.imread(U+f+'-image.jpg');a,b=X[n];c=im[60:480,a:b];t=time.time();H=c.shape[0];out=[]
    for y in(0,210):
        y0=max(0,y-16);y1=min(H,y+226);r=s.run(None,{'x':(c[y0:y1,:,::-1].astype('f4')/255).transpose(2,0,1)[None]})[0][0];out.append(r[:,(y-y0)*4:(y-y0)*4+840])
    r=(np.concatenate(out,1).transpose(1,2,0)[...,::-1].clip(0,1)*255).round().astype('u1');cv2.imwrite(f'up/{k}.png',r);print(k,r.shape,round(time.time()-t),flush=True)
