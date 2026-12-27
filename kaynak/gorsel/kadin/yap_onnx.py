import zipfile,pickle,numpy as np,onnx
from onnx import helper as h,numpy_helper as nh
z=zipfile.ZipFile('m/x4.pth');r=[n for n in z.namelist() if n.endswith('data.pkl')][0];R=r[:-8]
class S:pass
class U(pickle.Unpickler):
    def persistent_load(s,p):return np.frombuffer(z.read(R+'data/'+p[2]),'f4')
    def find_class(s,m,n):
        if n=='_rebuild_tensor_v2':return lambda st,off,size,stride,*a:st[off:off+int(np.prod(size))].reshape(size)
        if n=='OrderedDict':
            import collections;return collections.OrderedDict
        return S
D=U(z.open(r)).load();D=D.get('params_ema',D);N=[];I=[]
def conv(x,k,o):
    for s in('weight','bias'):I.append(nh.from_array(np.array(D[k+'.'+s]),k+'.'+s))
    N.append(h.make_node('Conv',[x,k+'.weight',k+'.bias'],[o],pads=[1]*4,kernel_shape=[3,3]));return o
def op(t,a,o,**k):N.append(h.make_node(t,a,[o],**k));return o
I+=[nh.from_array(np.float32(.2),'c'),nh.from_array(np.float32([1,1,2,2]),'s2')]
f=x=conv('x','conv_first','f')
for b in range(23):
    b0=x
    for q in(1,2,3):
        p=f'body.{b}.rdb{q}';L=[x]
        for i in(1,2,3,4):
            a=op('Concat',L,p+f'i{i}',axis=1) if len(L)>1 else x;L.append(op('LeakyRelu',[conv(a,p+f'.conv{i}',p+f'o{i}')],p+f'r{i}',alpha=.2))
        y=conv(op('Concat',L,p+'i5',axis=1),p+'.conv5',p+'o5');x=op('Add',[op('Mul',[y,'c'],p+'m'),x],p+'z')
    x=op('Add',[op('Mul',[x,'c'],f'b{b}m'),b0],f'b{b}z')
x=op('Add',[conv(x,'conv_body','cb'),f],'fb')
for i in(1,2):x=op('LeakyRelu',[conv(op('Resize',[x,'','s2'],f'u{i}',mode='nearest',coordinate_transformation_mode='asymmetric',nearest_mode='floor'),f'conv_up{i}',f'cu{i}')],f'ru{i}',alpha=.2)
x=op('LeakyRelu',[conv(x,'conv_hr','ch')],'rh',alpha=.2);conv(x,'conv_last','y')
T=lambda n:h.make_tensor_value_info(n,1,[1,3,None,None])
onnx.save(h.make_model(h.make_graph(N,'g',[T('x')],[T('y')],I),opset_imports=[h.make_opsetid('',13)],ir_version=8),'m/x4.onnx')
