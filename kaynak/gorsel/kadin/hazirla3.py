import re
s=open('hazirla1.py').read();s=s[:s.index('X=[')]
P={'bogna':('fc41fac3',(170,540)),'emine':('fc41fac3',(735,1085))}
exec(s)
o=ort.SessionOptions();o.intra_op_num_threads=2;o.enable_cpu_mem_arena=False;s=ort.InferenceSession('m/x4.onnx',o)
for k,(f,(a,b)) in P.items():
    im=cv2.imread(U+f+'-image.jpg');c=im[44:524,a:b];H=c.shape[0];out=[]
    for y in(0,240):
        y0=max(0,y-16);y1=min(H,y+256);r=s.run(None,{'x':(c[y0:y1,:,::-1].astype('f4')/255).transpose(2,0,1)[None]})[0][0];out.append(r[:,(y-y0)*4:(y-y0)*4+960])
    cv2.imwrite(f'up/{k}.png',(np.concatenate(out,1).transpose(1,2,0)[...,::-1].clip(0,1)*255).round().astype('u1'))
print(len(P))
