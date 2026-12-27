import re
s=open('hazirla1.py').read();s=s[:s.index('X=[')]
A=[(20,238),(238,450),(458,674),(680,890),(890,1112),(1106,1320)];B=[(20,244),(244,458),(464,674),(680,886),(886,1124),(1116,1324)];C=[(64,326),(348,646),(694,986),(1004,1302)]
P={}
for k,w in zip('hatice safiye despina bianca ursula mahbanu'.split(),A):P[k]=('f80240e6',w)
for k,w in zip('jadwiga halina aybike totay zanetta nastasya'.split(),B):P[k]=('88f3c130',w)
for k,w in zip('lucia_1 lucia_2 lucia_3 lucia_4'.split(),C):P[k]=('16cb0ba1',w)
exec(s)
o=ort.SessionOptions();o.intra_op_num_threads=2;o.enable_cpu_mem_arena=False;s=ort.InferenceSession('m/x4.onnx',o)
for k,(f,(a,b)) in P.items():
    im=cv2.imread(U+f+'-image.jpg');c=im[44:464,a:b];H=c.shape[0];out=[]
    for y in(0,210):
        y0=max(0,y-16);y1=min(H,y+226);r=s.run(None,{'x':(c[y0:y1,:,::-1].astype('f4')/255).transpose(2,0,1)[None]})[0][0];out.append(r[:,(y-y0)*4:(y-y0)*4+840])
    cv2.imwrite(f'up/{k}.png',(np.concatenate(out,1).transpose(1,2,0)[...,::-1].clip(0,1)*255).round().astype('u1'))
print(len(P))
