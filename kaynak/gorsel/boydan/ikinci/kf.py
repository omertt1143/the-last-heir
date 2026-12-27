# ortak: yüz noktası, bölge, arka plan, karşıya çevirme
import cv2,numpy as np,os,sys,yaml
import onnxruntime as ort, mediapipe as mp
from mediapipe.tasks import python as T
from mediapipe.tasks.python import vision as V
R='/home/claude/the-last-heir/docs/por/'
_lm=V.FaceLandmarker.create_from_options(V.FaceLandmarkerOptions(base_options=T.BaseOptions(model_asset_path='m/yuz.task'),num_faces=1))
def nokta(im):
    r=_lm.detect(mp.Image(image_format=mp.ImageFormat.SRGB,data=im[...,::-1].copy()))
    if not r.face_landmarks:return None
    h,w=im.shape[:2];return np.array([[p.x*w,p.y*h,p.z*w] for p in r.face_landmarks[0]])
_s={}
def ses(n):
    if n not in _s:_s[n]=ort.InferenceSession(n,providers=['CPUExecutionProvider'])
    return _s[n]
def bolge(im,P=None,olc=2.3,vy=-.05):
    """im boyunda bölge haritası (CelebA 19 sınıf) olasılıkları"""
    P=nokta(im) if P is None else P;q=P[:,:2];c=(q.min(0)+q.max(0))/2;b=np.ptp(q[:,1])*olc;c=c+[0,vy*b];f=512/b
    A=np.float32([[f,0,256-f*c[0]],[0,f,256-f*c[1]]]);x=cv2.warpAffine(im,A,(512,512),flags=cv2.INTER_AREA if f<1 else 2,borderMode=cv2.BORDER_REPLICATE)
    x=((x[...,::-1]/255.-[.485,.456,.406])/[.229,.224,.225]).transpose(2,0,1)[None].astype(np.float32)
    s=ses('m/seg.onnx');o=s.run(None,{s.get_inputs()[0].name:x})[0][0]
    o=np.stack([cv2.resize(k,(512,512),interpolation=1) for k in o],-1);e=np.exp(o-o.max(-1,keepdims=True));e/=e.sum(-1,keepdims=True)
    h,w=im.shape[:2];r=np.stack([cv2.warpAffine(e[...,i],A,(w,h),flags=1|cv2.WARP_INVERSE_MAP,borderValue=0) for i in range(19)],-1);ic=r.sum(-1)<.5;r[ic]=0;r[ic,0]=1;return r
def bolge2(im,P):
    a=bolge(im,P);b=bolge(im,P,3.9,.12);w=cv2.GaussianBlur((a[...,0]<.999).astype(np.float32),(0,0),1);
    q=P[:,:2];c=(q.min(0)+q.max(0))/2;r=np.ptp(q[:,1])*2.3/2;c=c+[0,-.05*2*r];yy,xx=np.mgrid[:im.shape[0],:im.shape[1]]
    ic=np.clip((r-np.maximum(np.abs(xx-c[0]),np.abs(yy-c[1])))/14,0,1)[...,None].astype(np.float32);return a*ic+b*(1-ic)
def arka(im):
    x=cv2.resize(im,(1024,1024),interpolation=cv2.INTER_AREA if im.shape[0]>1024 else 1)[...,::-1].astype(np.float32);x=x/max(x.max(),1)-.5
    s=ses('m/isnet.onnx');o=s.run(None,{s.get_inputs()[0].name:x.transpose(2,0,1)[None]})[0][0,0];o=(o-o.min())/(o.max()-o.min());return cv2.resize(o,(im.shape[1],im.shape[0]),interpolation=1)
_lp=None
def _kur():
    global _lp
    sys.path.insert(0,'/home/claude/is/lp/kod');import torch
    from src.modules.spade_generator import SPADEDecoder
    from src.modules.warping_network import WarpingNetwork
    from src.modules.motion_extractor import MotionExtractor
    from src.modules.appearance_feature_extractor import AppearanceFeatureExtractor
    torch.set_grad_enabled(False);torch.set_num_threads(2);C=yaml.safe_load(open('lp/kod/src/config/models.yaml'))['model_params']
    def y(c,n):
        m=c(**C[n+'_params']);m.load_state_dict(torch.load(f'lp/w/{n}.pth',map_location='cpu',weights_only=True));return m.eval()
    _lp=(y(AppearanceFeatureExtractor,'appearance_feature_extractor'),y(MotionExtractor,'motion_extractor'),y(WarpingNetwork,'warping_module'),y(SPADEDecoder,'spade_generator'))
def cevir(im,P,olc=2.5,oran=1.,vy=-.12):
    import torch
    if _lp is None:_kur()
    from src.utils.camera import headpose_pred_to_degree as D,get_rotation_matrix as RM
    F_,M_,W_,G_=_lp;q=P[:468,:2];c=(q.min(0)+q.max(0))/2;b=np.ptp(q,axis=0).max()*olc;c=c+[0,vy*b];f=512/b
    A=np.float32([[f,0,256-f*c[0]],[0,f,256-f*c[1]]]);c_=cv2.warpAffine(im,A,(512,512),flags=2,borderMode=cv2.BORDER_REPLICATE)
    x=torch.from_numpy(cv2.resize(c_,(256,256),interpolation=3)[...,::-1].copy()).float().permute(2,0,1)[None]/255
    k=M_(x);kp=k['kp'].reshape(1,-1,3);ex=k['exp'].reshape(1,-1,3);p,ya,r=[D(k[a])[:,None] for a in('pitch','yaw','roll')]
    def nok(p,ya,r):
        q=k['scale'][...,None]*(kp@RM(p,ya,r)+ex);q[:,:,:2]+=k['t'][:,None,:2];return q
    o=G_(feature=W_(F_(x),kp_source=nok(p,ya,r),kp_driving=nok(p*(1-.6*oran),ya*(1-oran),r*(1-oran)))['out'])
    o=(o[0].permute(1,2,0).numpy().clip(0,1)*255).astype(np.uint8)[...,::-1].copy();return c_,o,[round(float(a),1) for a in(ya,p,r)]
