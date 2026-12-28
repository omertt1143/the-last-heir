"""Mağaza paketi için küçültülmüş kopya (Ömer, 28 Aralık: "277 MB'ı küçült"). Asıl dosyalara (docs, www) dokunmaz, sonuç depoya konmaz.
python3 kaynak/magaza.py [hedef]   (varsayılan /home/claude/magaza). Sonra capacitor webDir bu klasörü gösterir.
Kural: dosya adı ve uzantısı aynı kalır; küçülmeyen ya da görünür bozulan (SSIM eşiğin altı) dosya olduğu gibi kopyalanır."""
import os,sys,io,shutil,subprocess
from multiprocessing import Pool
import cv2,numpy as np
from PIL import Image
K=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'www');H=sys.argv[1] if len(sys.argv)>1 else '/home/claude/magaza'
def ssim(a,b):
    a,b=[cv2.cvtColor(x,cv2.COLOR_RGB2GRAY).astype(np.float32) for x in(a,b)];g=lambda x:cv2.GaussianBlur(x,(11,11),1.5)
    m,n=g(a),g(b);s,t,c=g(a*a)-m*m,g(b*b)-n*n,g(a*b)-m*n;return float((((2*m*n+6.5)*(2*c+58.5))/((m*m+n*n+6.5)*(s+t+58.5))).mean())
def duz(im):
    if im.mode!='RGBA':return np.array(im.convert('RGB'))
    return np.array(Image.alpha_composite(Image.new('RGBA',im.size,(40,30,24,255)),im).convert('RGB'))
def resim(p,q):
    im=Image.open(p)
    if getattr(im,'n_frames',1)>1:return None
    im.load();a=os.path.getsize(p);ESIK=.965 if '/por/' in p else .955
    if p.endswith('.jpg'):
        im=im.convert('RGB');D=[('JPEG',dict(quality=x,optimize=True,progressive=True)) for x in(74,80,86)]
    else:
        im=im.convert('RGBA' if im.mode in('RGBA','LA','P') else 'RGB');D=[('WEBP',dict(quality=x,method=6,alpha_quality=85)) for x in(68,76,84)]
    z=duz(im)
    for f,o in D:
        b=io.BytesIO();im.save(b,f,**o)
        if b.tell()>a*.93:return None
        if ssim(z,duz(Image.open(io.BytesIO(b.getvalue())).convert(im.mode)))>=ESIK:open(q,'wb').write(b.getvalue());return 1
def ses(p,q):
    r=subprocess.run(['ffprobe','-v','error','-show_entries','format=bit_rate','-of','csv=p=0',p],capture_output=True,text=True).stdout.strip();r=int(r or 0)//1000;h=112 if r>=160 else 88 if r>=120 else 0
    if not h:return None
    subprocess.run(['ffmpeg','-v','error','-y','-i',p,'-map','0:a','-map_metadata','-1','-c:a','libmp3lame','-b:a',f'{h}k',q],check=True);return 1
def video(p,q):subprocess.run(['ffmpeg','-v','error','-y','-i',p,'-c:v','libx264','-crf','28','-preset','slow','-maxrate','420k','-bufsize','900k','-pix_fmt','yuv420p','-c:a','aac','-b:a','80k','-movflags','+faststart',q],check=True);return 1
def is_(f):
    p,q=os.path.join(K,f),os.path.join(H,f);os.makedirs(os.path.dirname(q),exist_ok=True);r=None
    try:r=resim(p,q) if f.endswith(('.jpg','.webp')) else ses(p,q) if f.endswith('.mp3') else video(p,q) if f.endswith('.mp4') else None
    except Exception as e:print('!',f,e)
    if not r or not os.path.exists(q) or os.path.getsize(q)>=os.path.getsize(p):shutil.copy(p,q);r=None
    return f.split('.')[-1],os.path.getsize(p),os.path.getsize(q),bool(r)
if __name__=='__main__':
    cv2.setNumThreads(1);F=[os.path.relpath(os.path.join(r,x),K) for r,_,fs in os.walk(K) for x in fs];shutil.rmtree(H,ignore_errors=True);T={}
    with Pool() as P:
        for e,a,b,k in P.imap_unordered(is_,F,8):t=T.setdefault(e,[0,0,0,0]);t[0]+=1;t[1]+=k;t[2]+=a;t[3]+=b
    for e,t in sorted(T.items(),key=lambda x:-x[1][2]):print(e,t[0],'dosya,',t[1],'küçüldü,',round(t[2]/1e6,1),'->',round(t[3]/1e6,1),'MB')
    print('TOPLAM',round(sum(t[2] for t in T.values())/1e6),'->',round(sum(t[3] for t in T.values())/1e6),'MB')
