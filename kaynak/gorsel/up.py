import torch,torch.nn as nn,cv2,numpy as np,sys,time
class N(nn.Module):
    def __init__(s,nf=64,nc=32,up=4):
        super().__init__();s.up=up;b=[nn.Conv2d(3,nf,3,1,1),nn.PReLU(nf)]
        for _ in range(nc):b+=[nn.Conv2d(nf,nf,3,1,1),nn.PReLU(nf)]
        b+=[nn.Conv2d(nf,3*up*up,3,1,1)];s.body=nn.ModuleList(b);s.ps=nn.PixelShuffle(up)
    def forward(s,x):
        o=x
        for l in s.body:o=l(o)
        return s.ps(o)+nn.functional.interpolate(x,scale_factor=s.up,mode='nearest')
m=N();m.load_state_dict(torch.load('/tmp/up/realesr-general-x4v3.pth',weights_only=True,map_location='cpu')['params']);m.eval()
def up(im,s=4):
    H,W=im.shape[:2];o=np.zeros((H*4,W*4,3),np.float32);T=256;P=12
    for y in range(0,H,T):
        for x in range(0,W,T):
            y0,x0=max(0,y-P),max(0,x-P);c=im[y0:min(H,y+T+P),x0:min(W,x+T+P)]
            with torch.no_grad():r=m(torch.from_numpy(c[:,:,::-1].copy()).permute(2,0,1)[None].float()/255)[0].permute(1,2,0).numpy()[:,:,::-1]
            h,w=min(T,H-y),min(T,W-x);o[y*4:(y+h)*4,x*4:(x+w)*4]=r[(y-y0)*4:(y-y0+h)*4,(x-x0)*4:(x-x0+w)*4]
    o=np.clip(o*255,0,255).astype(np.uint8);return o if s==4 else cv2.resize(o,(int(W*s),int(H*s)),interpolation=cv2.INTER_AREA)
if __name__=='__main__':
    U='/mnt/user-data/uploads/'
    for k,f in dict(A='6881bacc-image.png',goz='83f11e51-image.png',sap='58c9421d-image.png',kas='d9911391-image.png',B='6ac98111-image.png',sac='1cb041ad-image.jpg',kiy='282adff7-image.jpg',tak='2797c311-image.jpg',C='35272a48-image.jpg',biy='135f6464-image.jpg').items():
        t=time.time();cv2.imwrite(f'/tmp/up/{k}.png',up(cv2.imread(U+f),3));print(k,time.time()-t,flush=True)
    R='/home/claude/the-last-heir/docs/kart/kk/'
    for g in 'ek':
        a=cv2.imread(R+f'base_{g}.webp',-1);al=a[:,:,3];rgb=a[:,:,:3].copy();solid=(cv2.erode(al,np.ones((5,5)))>250).astype(np.uint8)
        # kenar saçağını içerideki renkle doldur
        d,l=cv2.distanceTransformWithLabels(1-solid,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL);yx=np.argwhere(solid>0);lut=np.zeros((l.max()+1,2),int);lut[l[solid>0]]=yx;q=lut[l];rgb=rgb[q[...,0],q[...,1]]
        A=cv2.resize(cv2.GaussianBlur(cv2.erode(al,np.ones((3,3))),(0,0),1.6),None,fx=3,fy=3,interpolation=cv2.INTER_CUBIC).astype(np.float32);A=np.clip((A-110)*4,0,255)
        o=np.dstack([up(rgb,3),A.astype(np.uint8)]);cv2.imwrite(f'/tmp/up/base_{g}.png',o)
