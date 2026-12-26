import cv2,numpy as np,json
Y='/home/claude/the-last-heir/www/kart/yz/';M=json.load(open('/home/claude/is/harita.json'));_A={}
def parca(ad):
    v=M[ad]
    if v[0] not in _A:_A[v[0]]=cv2.imread(Y+v[0]+'.webp',-1)
    x,y,w,h=v[1:5];return _A[v[0]][y:y+h,x:x+w].copy(),v[5],v[6],v[7]/w   # resim, taban x,y, birim/piksel
def koy(ad,s,ox,oy,W,H):
    """parçayı mankenden tuvale: X=ox+s*u"""
    im,x,y,p=parca(ad);im=im.astype(np.float32);im[...,:3]*=im[...,3:]/255
    A=np.float32([[s*p,0,ox+s*x],[0,s*p,oy+s*y]]);f=cv2.INTER_CUBIC if s*p>1 else cv2.INTER_AREA
    return np.clip(cv2.warpAffine(im,A,(W,H),flags=f),0,255)
def ust(a,b):  # b, a'nın üstüne (önçarpımlı)
    return b+a*(1-b[...,3:]/255)
