"""Lordun salonu ve çarşı odaları (Ömer, 27 Aralık). Arka plan oyunun kendi resmi, öne kart/on/ eşyası oturtulur; eşyanın saydamlığı maskeye yazılır.
Önce /tmp/up içinde resimler 3 kat büyütülür (ESRGAN, bk. buyut.py açıklaması tas_mahzen.py'de). Çıktı: docs|www/kart/oda/<ad>.webp ve <ad>_m.webp.
Birim: oda ölçüsü (yükseklik 1114). İki geniş oda 1980, dar odalar 1002 geniş."""
import cv2,numpy as np,sys,json
from PIL import Image
U='/tmp/up/';KOK=__import__('os').path.abspath(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'../../..'))+'/'
V=json.loads((lambda t:t[t.index('=',t.index('CANLI_PORTRE_VERI'))+1:t.rindex('}')+1])(open(KOK+'js/oyun_99_canli_veri.js').read()))
def doku(ad):
    if ad=='saman': # çitli resimden yalnız saman balyaları
        a,l=doku('cit');k=l.shape[1]/1510;d=[int(v*k) for v in(395,225,830,490)];a=a[d[1]:d[3],d[0]:d[2]]
        P=[52,62,62,45,78,22,92,2,196,1,210,28,232,40,250,55,270,72,288,92,310,104,335,122,350,146,338,155,336,178,326,198,318,218,300,228,270,236,245,246,222,252,195,256,180,240,172,222,160,205,140,190,120,182,104,170,92,150,82,133,62,122,50,100]
        m=np.zeros(a.shape[:2],np.uint8);cv2.fillPoly(m,[np.int32(np.array(P,float).reshape(-1,2)*k*16)],255,cv2.LINE_AA,4);return a,cv2.GaussianBlur(m,(0,0),2).astype(np.float32)/255
    a=cv2.imread(U+f'on/{ad}3.png').astype(np.float32);l=cv2.imread(U+f'on/{ad}_a.png',0).astype(np.float32)/255
    # ayakları elle çizilen masalar: kesikten kalan kırıntı ve kara kutu tümden atılır
    if ad in AYAK:
        ys,xs=np.where(l>.5);b=(xs.min(),xs.max()+1,ys.min(),ys.max()+1);a=a[b[2]:b[3],b[0]:b[1]];l=l[b[2]:b[3],b[0]:b[1]];o=l.shape[1]/900;m=np.zeros(l.shape,np.uint8)
        for P in AYAK[ad]:cv2.fillPoly(m,[np.int32(np.array(P,float).reshape(-1,2)*o*16)],255,cv2.LINE_AA,4)
        l=l*cv2.GaussianBlur(m,(0,0),1.6).astype(np.float32)/255
        if ad=='sini':y=a.max(2,keepdims=True);a=a*np.where(y>150,(150+(y-150)*.38)/np.maximum(y,1),1) # patlamış parıltı
        if ad=='satranc':h=l.shape[0];y=cv2.GaussianBlur(a.max(2),(0,0),2);g=np.zeros(l.shape,bool);g[:int(72*o),int(140*o):int(500*o)]=1;l=np.where(g&(y<92),l*np.clip((y-70)/22,0,1),l)
        return a,l
    # kesikte masa altı kapkara bir kutuydu: karanlık yerler saydamlaşır, gölgeyi zemin alır
    if ad in KARA:
        y=cv2.GaussianBlur(a.max(2),(0,0),3);h=l.shape[0];al=np.clip((y-27)/12,0,1);b=np.zeros(l.shape,np.float32);b[int(h*KARA[ad]):]=1;b=cv2.GaussianBlur(b,(0,0),h*.02);l=l*(1-b*(1-al))
    return a,l
AYAK=dict(
 cadir=[[0,0,900,0,900,165,786,263,690,256,500,239,300,219,110,211,0,190],[130,204,173,207,222,285,262,348,284,362,240,385,195,300],[214,211,258,213,222,276,166,405,126,410,180,302],[98,430,101,412,130,400,190,390,270,357,288,362,285,376,130,441,128,455,102,455],[206,268,500,297,706,318,706,369,500,345,262,318,206,312],[746,261,785,261,746,350,735,402,706,505,655,512,700,350],[638,253,690,257,735,310,770,395,797,408,762,432,730,352,700,325],[646,512,700,490,740,470,797,412,799,428,736,490,706,550,695,555,648,551],[735,341,787,346,785,375,735,370]],
 kutuphane=[[0,0,900,0,900,235,872,300,725,325,715,350,706,520,667,520,660,440,645,390,610,355,560,335,400,312,200,285,110,275,85,290,70,330,67,390,26,392,21,225,0,215],[229,285,268,290,266,337,229,337]],
 satranc=[[0,0,900,0,900,130,889,300,835,307,822,235,790,212,700,235,590,265,540,290,511,330,497,400,497,498,433,498,430,400,410,335,360,290,260,252,215,247,120,214,90,225,80,270,75,358,20,364,17,140,0,122]],
 sini=[[0,190,30,150,120,125,290,120,290,30,400,30,410,110,470,90,490,0,580,0,600,110,760,125,870,155,900,200,880,240,800,285,640,322,450,334,260,322,110,290,20,240],[102,284,150,300,151,521,103,521],[487,326,529,326,527,590,491,590],[757,298,800,284,799,494,768,496]])
TABAN=dict(cadir=[(118,448),(283,372),(676,548),(796,418)],kutuphane=[(47,392),(247,337),(685,519),(866,372)],satranc=[(47,361),(430,262),(465,497),(861,305)],sini=[(127,520),(300,440),(508,589),(782,495)])
KARA=dict(cadir=.42,kutuphane=.45,satranc=.5,sini=.45,ev_alm=.55,ev_mos=.4,isyan=.4,fal=.5,meyhane=.4,sarraf_alm=.6,sarraf_osm=.6)
# eşya: ad, sol x, alt y, genişlik, kanal, parlaklık, sıcaklık, ayna
def kur(ad,bg,W,olc,esya,elle=(),mol=1.0,ayna=0):
    H=1114;im=cv2.imread(U+bg)
    # dar resim sağ kenarından aynalanıp genişletilir (ayna: genişletilmiş ölçü)
    if ayna:im=np.hstack([im,im[:,::-1]])[:,:int(im.shape[1]*2*W/ayna)]
    im=cv2.resize(im,(int(W*olc),int(H*olc)),interpolation=cv2.INTER_AREA).astype(np.float32);M=np.zeros(im.shape,np.float32)
    # odanın kendi eşyası: elle çizilen sınırlar
    for kn,*P in elle:
        m=np.zeros(im.shape[:2],np.uint8)
        for p in P:cv2.fillPoly(m,[np.int32(np.array(p,float).reshape(-1,2)*olc*16)],255,cv2.LINE_AA,4)
        M[...,kn]=np.maximum(M[...,kn],cv2.GaussianBlur(m,(0,0),1.1*olc).astype(np.float32)/255)
    kut=[]
    for e in esya:
        n,x,y,g,kn,par,sic=e[:7];a,al=doku(n)
        if len(e)>7 and e[7]:a,al=a[:,::-1],al[:,::-1]
        ys,xs=np.where(al>.5);a=a[ys.min():ys.max()+1,xs.min():xs.max()+1];al=al[ys.min():ys.max()+1,xs.min():xs.max()+1]
        gw=int(g*olc);gh=int(gw*a.shape[0]/a.shape[1]);a=cv2.resize(a,(gw,gh),interpolation=cv2.INTER_AREA);al=cv2.resize(al,(gw,gh),interpolation=cv2.INTER_AREA)
        X=int(x*olc);Y=int(y*olc)-gh
        # yerdeki gölge: masanın altı (ayakların çevrelediği yer) koyulaşır, her ayağın dibinde keskin temas gölgesi olur, ışıktan uzağa doğru uzar
        if n in TABAN:
            f=gw/900;B=[((gw-px*f if len(e)>7 and e[7] else px*f)+X,py*f+Y) for px,py in TABAN[n]];s=np.zeros(im.shape[:2],np.float32)
            def yay(m,b):q=cv2.GaussianBlur(cv2.resize(m,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA),(0,0),b*olc/4);return cv2.resize(q,(im.shape[1],im.shape[0]))
            kb=cv2.convexHull(np.int32(B)).reshape(-1,2);or_=kb.mean(0);m=np.zeros_like(s);cv2.fillConvexPoly(m,np.int32(or_+(kb-or_)*1.12),1.);alt=yay(m,15)
            if n=='kutuphane':B=B[:3] # sağ arka ayak resimde yok
            m=np.zeros_like(s)
            for bx,by in B:cv2.fillConvexPoly(m,cv2.convexHull(np.int32([(bx-16*olc,by-3*olc),(bx+16*olc,by-3*olc),(bx+75*olc,by+24*olc),(bx+38*olc,by+30*olc),(bx-14*olc,by+5*olc)])).reshape(-1,2),1.)
            uzun=yay(m,7);m=np.zeros_like(s)
            for bx,by in B:cv2.ellipse(m,(int(bx),int(by-2*olc)),(int(21*olc),int(6*olc)),0,0,360,1.,-1)
            te=yay(m,3.2);im*=((1-.62*alt)*(1-.42*uzun)*(1-.8*te))[...,None]
        else:
            s=np.zeros(im.shape[:2],np.float32);cv2.ellipse(s,(X+gw//2,Y+gh-int(gh*.05)),(int(gw*.54),int(gh*.13)),0,0,360,1,-1);s=cv2.GaussianBlur(cv2.resize(s,None,fx=.25,fy=.25),(0,0),gh*.018+1);s=cv2.resize(s,(im.shape[1],im.shape[0]));im*=1-.72*s[...,None]
        # eşya odanın rengine çekilir: doygunluk iner, aşağısı koyulaşır
        y_=a.mean(2,keepdims=True);a=a*.8+y_*np.array([.82,.98,1.16],np.float32)*.2;a=a*np.linspace(1.06,.62,a.shape[0],dtype=np.float32)[:,None,None]
        a=a*par*np.array([1-sic,1,1+sic*.6],np.float32)
        x0,y0,x1,y1=max(X,0),max(Y,0),min(X+gw,im.shape[1]),min(Y+gh,im.shape[0]);A=a[y0-Y:y1-Y,x0-X:x1-X];L=al[y0-Y:y1-Y,x0-X:x1-X][...,None]
        im[y0:y1,x0:x1]=im[y0:y1,x0:x1]*(1-L)+A*L
        for k in range(3):M[y0:y1,x0:x1,k]=np.maximum(M[y0:y1,x0:x1,k],L[...,0]) if k==kn else M[y0:y1,x0:x1,k]
        kut.append([n,kn,round(x+g/2),round(Y/olc),round(x),round(x+g),round(Y/olc),round((Y+gh)/olc)])
    im=np.clip(im*mol,0,255).astype(np.uint8);return im,M,kut
def yaz(ad,im,M,W,maske=True,nitelik=82):
    for k in('docs','www'):
        Image.fromarray(im[...,::-1]).save(f'{KOK}{k}/kart/oda/{ad}.webp',quality=nitelik,method=6)
        if maske:Image.fromarray((cv2.resize(M,(int(W*2/3),743),interpolation=cv2.INTER_AREA)*255).astype(np.uint8)).save(f'{KOK}{k}/kart/oda/{ad}_m.webp',lossless=True)
# deneme: kişileri yerine koyup bak  [figür, kanal, x, alt, h]
def bak(im,M,W,kisi,dosya,g=1000):
    ol=im.shape[1]/W;o=im.astype(np.float32).copy();sira=[]
    for kn,L in kisi:
        for f,x,y,h in L:
            v=V[f];q=min(1.3,.74/v[2]);y-=min(45,max(0,(596-(776-v[1]/2)*q)*h*.8));h=h*q;a=np.array(Image.open(f'{KOK}docs/por/boy/{f}.webp').convert('RGBA')).astype(np.float32);b=a[...,3:]/255;w_,h_=int(a.shape[1]*h*ol),int(a.shape[0]*h*ol);a=cv2.resize(a[...,2::-1].copy(),(w_,h_),interpolation=cv2.INTER_AREA);b=cv2.resize(b,(w_,h_))[...,None]
            X=int(x*ol-w_/2);Y=int(y*ol-h_);x0,y0,x1,y1=max(X,0),max(Y,0),min(X+w_,o.shape[1]),min(Y+h_,o.shape[0]);A,B=a[y0-Y:y1-Y,x0-X:x1-X],b[y0-Y:y1-Y,x0-X:x1-X];o[y0:y1,x0:x1]=o[y0:y1,x0:x1]*(1-B)+A*.8*B
        for k,r in kn:
            m=M[...,k:k+1].copy();s=np.zeros(m.shape,np.float32);s[int(r[2]*ol):int(r[3]*ol),int(r[0]*ol):int(r[1]*ol)]=1;m*=s;o=o*(1-m)+im*m
    o=np.clip(o,0,255).astype(np.uint8);cv2.imwrite(dosya,cv2.resize(o,(g,int(g*o.shape[0]/o.shape[1])),interpolation=cv2.INTER_AREA))

# ---- odalar ---- (oyun_99_mekan_oda.js'teki ODALAR bu ölçüleri kullanır)
P8=lambda *a:[v*1.8 for v in a]
SALON_B=[('kutuphane',1120,880,400,1,.7,.05),('sini',820,890,360,2,.72,.03),('cadir',130,960,520,0,.7,.05),('satranc',625,1000,330,1,.66,.05)]
SALON_D=[('kutuphane',470,890,440,1,.85,.05),('sini',1000,880,380,0,.85,.03),('satranc',1430,960,430,1,.75,.04),('cadir',-60,985,480,0,.75,.05)]
CARSI_D=[('fici',850,890,400,2,.8,.05),('ors_osm',500,1050,300,2,.85,.05),('saman',1230,960,250,0,.8,.05),('cadir',800,1100,460,0,.8,.05)]
CARSI_B=[('sarraf_alm',90,830,430,0,.95,.03),('tezgah',745,850,520,1,.95,.03),('cadir',1430,840,430,0,.95,.03),('fici',470,1050,360,2,.95,.03),('ors_alm',1230,1040,300,2,.95,.03),('saman',1690,1060,280,1,.95,.03)]
TEZGAH_D=[(0,P8(0,425,60,412,140,416,150,432,215,446,228,470,230,540,150,570,0,605)),(1,P8(305,420,330,417,400,412,450,408,470,430,455,445,485,450,480,490,460,500,395,515,330,520,305,470)),
 (0,P8(880,486,890,468,915,458,940,465,948,447,965,440,985,443,1003,452,1003,440,1010,410,1018,400,1030,402,1034,425,1037,400,1045,392,1058,395,1062,430,1075,425,1092,428,1100,450,1100,619,940,619,905,560,880,500)),(2,P8(812,430,822,410,845,402,865,405,885,398,905,388,925,385,950,400,955,440,940,450,900,455,890,500,830,500,835,470,815,445))]
if __name__=='__main__':
    for ad,bg,W,olc,E,el,ay in[('salon_b','kb3.png',1520,1.55,SALON_B,(),2005),('salon_d','divan3.png',1980,1.333,SALON_D,(),0),('carsi_d','paz3.png',1980,1.333,CARSI_D,TEZGAH_D,0)]+[('carsi_'+u,f'kp_{u}3.png',2005,1.333,CARSI_B,(),2005) for u in('alm','ita','leh','mos')]:
        if len(sys.argv)>1 and not ad.startswith(sys.argv[1]):continue # yalnız bir küme: salon
        im,M,k=kur(ad,bg,W,olc,E,elle=el,ayna=ay)
        # batı pazarlarının maskesi ortaktır
        yaz(ad,im,M,W,maske=not ad.startswith('carsi_') or ad in('carsi_d','carsi_alm'));print(ad,k)
