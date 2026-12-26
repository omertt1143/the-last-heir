import sys,json,cv2,numpy as np,yaml,time,os
sys.path.insert(0,'/home/claude/is/lp/kod')
import torch
from src.modules.spade_generator import SPADEDecoder
from src.modules.warping_network import WarpingNetwork
from src.modules.motion_extractor import MotionExtractor
from src.modules.appearance_feature_extractor import AppearanceFeatureExtractor
from src.utils.camera import headpose_pred_to_degree as D,get_rotation_matrix as RM
torch.set_grad_enabled(False);torch.set_num_threads(2)
C=yaml.safe_load(open('/home/claude/is/lp/kod/src/config/models.yaml'))['model_params'];W='/home/claude/is/lp/w/'
def y(c,n):
    m=c(**C[n+'_params']);m.load_state_dict(torch.load(W+n+'.pth',map_location='cpu',weights_only=True));return m.eval()
F_,M_,W_,G_=y(AppearanceFeatureExtractor,'appearance_feature_extractor'),y(MotionExtractor,'motion_extractor'),y(WarpingNetwork,'warping_module'),y(SPADEDecoder,'spade_generator')
N=json.load(open('/home/claude/paket/hazirlayici/n3.json'))
def bilgi(x):
    k=M_(x);k['kp']=k['kp'].reshape(1,-1,3);k['exp']=k['exp'].reshape(1,-1,3)
    for a in('pitch','yaw','roll'):k[a]=D(k[a])[:,None]
    return k
def nok(k,p,ya,r):
    q=k['scale'][...,None]*(k['kp']@RM(p,ya,r)+k['exp']);q[:,:,:2]+=k['t'][:,None,:2];return q
def kirp(k,olc=2.5,vy=-.12):
    P=np.array(N[k])[:,:2]/2;im=cv2.imread(f'/home/claude/is/por/{k}.jpg');c=(P[:468].min(0)+P[:468].max(0))/2;b=max(np.ptp(P[:468],axis=0))*olc;c=c+[0,vy*b];f=512/b
    A=np.float32([[f,0,256-f*c[0]],[0,f,256-f*c[1]]]);return im,cv2.warpAffine(im,A,(512,512),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_CONSTANT,borderValue=tuple(float(v) for v in np.median(im[:60,:40].reshape(-1,3),0))),A
def cevir(k,olc=2.5,oran=1.,vy=-.12):
    im,c,A=kirp(k,olc,vy);x=torch.from_numpy(cv2.resize(c,(256,256),interpolation=cv2.INTER_AREA)[...,::-1].copy()).float().permute(2,0,1)[None]/255
    b=bilgi(x);s=nok(b,b['pitch'],b['yaw'],b['roll']);d=nok(b,b['pitch']*(1-.6*oran),b['yaw']*(1-oran),b['roll']*(1-oran))
    o=G_(feature=W_(F_(x),kp_source=s,kp_driving=d)['out']);o=(o[0].permute(1,2,0).numpy().clip(0,1)*255).astype(np.uint8)[...,::-1].copy();return c,o,A,[round(float(b[a]),1) for a in('yaw','pitch','roll')]
if __name__=='__main__':
    R=[]
    for k in json.load(open('nb1.json')):
        t=time.time();c,o,A,p=cevir(k);print(k,p,round(time.time()-t,1),'sn');R.append(np.vstack([c,o]))
    cv2.imwrite('lp.jpg',np.vstack([np.hstack(R[:5]),np.hstack(R[4:])]),[1,92])
