# hazır sayfadaki (3x3) kişilerin kafasını yerinde karşıya çevirir
import sys,os;sys.argv=[sys.argv[0]]
import donus as Z,cevir as c,cv2,numpy as np,torch
st=torch.load(c.W+'stitching_retargeting_module.pth',map_location='cpu',weights_only=True)['retarget_shoulder']
from src.modules.stitching_retargeting_network import StitchingRetargetingNetwork as SR
sm=SR(input_size=126,hidden_sizes=[128,128,64],output_size=65);sm.load_state_dict({k.replace('module.',''):v for k,v in st.items()});sm.eval()
def yerinde(im,olc=2.3,vy=-.12,dikis=True,oran=1.):
    n=np.array(Z.nokta(im))[:,:2]/2;q=(n[:468].min(0)+n[:468].max(0))/2;b=max(np.ptp(n[:468],axis=0))*olc;q=q+[0,vy*b];f=512/b
    A=np.float32([[f,0,256-f*q[0]],[0,f,256-f*q[1]]]);cr=cv2.warpAffine(im,A,(512,512),flags=cv2.INTER_AREA if f<1 else cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
    x=torch.from_numpy(cv2.resize(cr,(256,256),interpolation=cv2.INTER_AREA)[...,::-1].copy()).float().permute(2,0,1)[None]/255
    k=c.bilgi(x);s=c.nok(k,k['pitch'],k['yaw'],k['roll']);d=c.nok(k,k['pitch']*.4,k['yaw']*(1-oran),k['roll']*(1-oran))
    if dikis:
        e=sm(torch.cat([s.view(1,-1),d.view(1,-1)],1));d=d+e[:,:63].view(1,21,3);d[...,:2]+=e[:,63:].view(1,1,2)
    o=c.G_(feature=c.W_(c.F_(x),kp_source=s,kp_driving=d)['out']);o=(o[0].permute(1,2,0).numpy().clip(0,1)*255)[...,::-1].astype(np.float32)
    o=np.clip(o+(o-cv2.GaussianBlur(o,(0,0),1.1))*.5,0,255)
    m=np.zeros((512,512),np.float32);cv2.rectangle(m,(28,28),(484,430),1,-1);m=cv2.GaussianBlur(m,(0,0),16);I=cv2.invertAffineTransform(A);h,w=im.shape[:2]
    O=cv2.warpAffine(o,I,(w,h),flags=cv2.INTER_CUBIC);M=cv2.warpAffine(m,I,(w,h))[...,None];return np.clip(im*(1-M)+O*M,0,255).astype(np.uint8),Z.yon(Z.nokta(im)),Z.yon(Z.nokta(np.clip(im*(1-M)+O*M,0,255).astype(np.uint8)))
if __name__=='__main__':
    S=cv2.imread('/mnt/user-data/uploads/14322c3d-image.jpg');h,w=S.shape[:2];O=S.copy()
    for i in range(9):
        y,x=i//3*h//3,i%3*w//3;r,a,b=yerinde(S[y:y+h//3,x:x+w//3].copy());O[y:y+h//3,x:x+w//3]=r;print(i,round(a,2),'->',round(b,2))
    cv2.imwrite('gemc.png',O);cv2.imwrite('gemk.jpg',cv2.resize(np.hstack([S,O]),None,fx=.62,fy=.62,interpolation=cv2.INTER_AREA),[1,92])
