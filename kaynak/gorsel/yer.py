"""Mekân sayfasını (3x3, dokuz krallık) keser ve oyuna yerleştirir.
Kullanım: python3 kaynak/gorsel/yer.py <mekân> <sayfa.png> [taslak]     mekânlar: han salon pazar atolye demirci liman hamam sokak arena ibadet sarraf ev eglence saray kapi
Sıra: Osmanlı, Safevi, Venedik / Alman, Moskova, Kırım / İtalya, Fransa, Lehistan. 'taslak' yalnız /tmp/yer_<mekân>.jpg önizlemesi üretir.
Sonra: python3 kaynak/yayin.py ve testler. Liste js/oyun_32_krallik.js içindeki /*YER*/ … /*SON*/ arasındadır."""
import sys,re,json,pathlib,cv2,numpy as np
kok=pathlib.Path(__file__).resolve().parents[2];SIRA='osm saf ven alm mos kir ita fra leh'.split()
def cizgi(L,n):
    """hücre aralarındaki düz (tek renk) şeridi bulur; yoksa tam üçte bir"""
    u=len(L);o=[0]
    for i in(1,2):
        b=u*i//3;p=u//25;s=L[b-p:b+p];j=int(np.argmin(s));duz=s<max(3.0,np.median(L)*.12)
        if duz[j]:
            a=c=j
            while a>0 and duz[a-1]:a-=1
            while c<len(s)-1 and duz[c+1]:c+=1
            o+= [b-p+a,b-p+c+1]
        else:o+=[b,b]
    o.append(u);return [(o[0],o[1]),(o[2],o[3]),(o[4],o[5])]
def kes(im):
    # dış kenarlık
    g=im.astype(np.float32);sat=g.std(1).mean(1);sut=g.std(0).mean(1);y=np.where(sat>4)[0];x=np.where(sut>4)[0];im=im[y[0]:y[-1]+1,x[0]:x[-1]+1];g=im.astype(np.float32)
    Y=cizgi(g.std(1).mean(1),3);X=cizgi(g.std(0).mean(1),3);C=[]
    for a,b in Y:
        for c,d in X:
            p=max(2,int((d-c)*.008));h=im[a+p:b-p,c+p:d-p];H,W=h.shape[:2];w=min(W,int(H*16/9));hh=min(H,int(W*9/16));h=h[(H-hh)//2:(H-hh)//2+hh,(W-w)//2:(W-w)//2+w]
            k=cv2.resize(h,(1100,619),interpolation=cv2.INTER_LANCZOS4 if h.shape[1]<1100 else cv2.INTER_AREA)
            if h.shape[1]<900:b2=cv2.GaussianBlur(k,(0,0),1.6);k=cv2.addWeighted(k,1.45,b2,-.45,0)
            C.append(k)
    return C
def main():
    ad,dosya=sys.argv[1:3];im=cv2.imread(dosya);assert im is not None,dosya;C=kes(im)
    cv2.imwrite(f'/tmp/yer_{ad}.jpg',np.vstack([np.hstack([cv2.putText(cv2.resize(C[r*3+c],(440,248)),SIRA[r*3+c],(8,236),0,.7,(0,255,255),2) for c in range(3)]) for r in range(3)]))
    print('sayfa',im.shape[1],'x',im.shape[0],'· önizleme',f'/tmp/yer_{ad}.jpg')
    if len(sys.argv)>3:return
    for d in('docs','www'):
        (kok/d/'kart/yer').mkdir(parents=True,exist_ok=True)
        for k,c in zip(SIRA,C):cv2.imwrite(str(kok/d/'kart/yer'/f'{ad}_{k}.jpg'),c,[cv2.IMWRITE_JPEG_QUALITY,84,cv2.IMWRITE_JPEG_PROGRESSIVE,1])
    p=kok/'js/oyun_32_krallik.js';s=p.read_text(encoding='utf-8');m=re.search(r'/\*YER\*/(.*?)/\*SON\*/',s);L=json.loads(m[1]);L[ad]=' '.join(SIRA)
    p.write_text(s[:m.start(1)]+json.dumps(L,separators=(',',':'))+s[m.end(1):],encoding='utf-8');print('oyuna eklendi:',ad)
if __name__=='__main__':main()
