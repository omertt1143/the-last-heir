from PIL import Image,ImageDraw,ImageFilter
import numpy as np,json,math,random
D='/home/claude/omertt1143/the-last-heir/docs/';K=D+'kart/harita/'
A=Image.new('RGBA',(2048,4096),(0,0,0,0));U={}
op=lambda f:Image.open(f).convert('RGBA')
def put(n,m,x,y,t=.5):A.paste(m,(x,y));U[n]=[x,y,m.width,m.height,t]
A.paste(op('/tmp/tv_b.png'),(0,0));A.paste(op(K+'agac_dag.webp'),(0,1536));A.paste(op(K+'kaleler.webp'),(0,2298))
import re
s=open(D+'js/oyun_29_atlas.js').read()
for nm,oy in(('AGAC_DAG',1536),('KALELER',2298)):
    q=json.loads(re.search(r'const '+nm+r'=\{kare:(\{.*?\})\};',s).group(1))
    for k,(x,y,w,h,a,b,t) in q.items():U[k]=[x,y+oy,w,h,t]
rs=lambda m,w:m.resize((w,round(m.height*w/m.width)),Image.LANCZOS)
put('kamp',rs(op(K+'kamp.webp'),330),1506,2300,.62);put('hkale',rs(op(K+'kale.webp'),330),1506,2616,.6)
g=op(D+'deniz/gemi/harita_gemi.webp')
for r in range(3):
    for c in range(5):put(f'g{r}{c}',g.crop((c*144,r*144,c*144+144,r*144+144)).resize((104,104),Image.LANCZOS),1506+c*107,2880+r*107,.62)
yk=rs(op(K+'kamp_yikik.webp'),200);put('yikik',yk,1846,2300,.6)
x=0
for k in 'i o v k kk'.split():
    m=rs(op(K+f'sehir_{k}.webp'),404);put('s_'+k,m,x,3284,.6);x+=408
for i in range(9):
    m=op(K+'kervan.webp');w=m.width//9;put(f'kv{i}',m.crop((i*w,0,i*w+w,m.height)).resize((220,154),Image.LANCZOS),i*224,3676,.93)
    m=op(K+'atli.webp');w=m.width//9;put(f'at{i}',m.crop((i*w,0,i*w+w,m.height)).resize((170,182),Image.LANCZOS),i*174,3834,.9)
# kullanılmayan düşme kareleri (satır 3, 7, 11) yerine: kadın atlı, öteki krallıkların gemileri, yer simgeleri
A.paste((0,0,0,0),(0,384,2048,512));A.paste((0,0,0,0),(0,896,2048,1024));A.paste((0,0,0,0),(0,1408,2048,1536))
for i in range(9):
    m=op(K+'atli_k.webp');w=m.width//9;q=m.crop((i*w,0,i*w+w,m.height)).resize((118,126),Image.LANCZOS);put(f'ak{i}',q,i*122,385,.9)
n=0
for r in range(3,10):
    for c in range(5):
        put(f'g{r}{c}',g.crop((c*144,r*144,c*144+144,r*144+144)).resize((106,106),Image.LANCZOS),(n%19)*107,[900,1412][n//19],.62);n+=1
for i,(k,t) in enumerate([('harabe',.7),('maden',.72),('oba',.72),('kacak',.72),('pusu',.8)]):
    m=op(f'/tmp/ik_{k}.png');m.thumbnail((140,120),Image.LANCZOS);put('y_'+k,m,1110+i*146,388,t)
un=Image.new('RGBA',(240,240),(0,0,0,0));d=ImageDraw.Draw(un);d.ellipse([12,12,228,228],fill=(58,32,8,255));d.ellipse([26,26,214,214],fill=(242,199,92,255));d.rounded_rectangle([106,52,134,140],12,fill=(58,32,8,255));d.ellipse([104,156,136,188],fill=(58,32,8,255))
put('unlem',un.resize((90,90),Image.LANCZOS),1850,390,.5)
# kadın köylüler ve halk
h=op(D+'kart/kusatma/sv_halk.webp')
for j,(a,b,w,hh) in enumerate([(31,207,73,180),(178,207,68,180),(323,207,76,180),(481,407,67,180),(621,406,66,181)]):put(f'h{j}',rs(h.crop((a,b,a+w,b+hh)),54),1572+j*58,3834,.95)
# bayrak (beyaz, renklenir), gölge, ışık, tarla
S=4
for i in range(4):
    for pole in(0,1):
        m=Image.new('RGBA',(72*S,92*S),(0,0,0,0));d=ImageDraw.Draw(m);ox=8*S
        if pole:d.line([(ox,8*S),(ox,90*S)],fill=(38,24,12,255),width=4*S);d.ellipse([ox-4*S,2*S,ox+4*S,10*S],fill=(214,168,70,255))
        top=[];bot=[]
        for k in range(25):
            t=k/24;wv=math.sin(t*6.2-i*1.5708)*4*t*S;X=ox+t*58*S;top.append((X,12*S+wv));bot.append((X-(0 if t<1 else 0),46*S+wv-t*2*S))
        mid=(ox+46*S,29*S+math.sin(.8*6.2-i*1.5708)*3*S);P=top+[mid]+bot[::-1]
        for k in range(24):
            c=int(205+45*math.sin(k/24*6.2-i*1.5708+.6));d.polygon([top[k],top[k+1],bot[k+1],bot[k]],fill=(c,c,c,255))
        d.polygon([top[-1],mid,bot[-1]],fill=(0,0,0,0));d.line(P+[P[0]],fill=(40,26,14,255),width=3*S,joint='curve')
        put(f'f{pole}{i}',m.resize((72,92),Image.LANCZOS),(i+pole*4)*76,4002,.98 if pole else .13)
y,x=np.mgrid[0:92,0:92];r=np.clip(1-np.hypot(x-45.5,y-45.5)/45,0,1)
m=np.zeros((92,92,4),'u1');m[...,:3]=255;m[...,3]=(r**1.6*255);put('isik',Image.fromarray(m),612,4002)
m[...,3]=np.clip(r*2.2,0,1)*255;put('golge',Image.fromarray(m),708,4002)
random.seed(5)
for n,(c1,c2,c3) in enumerate([((201,168,63),(165,132,44),(224,196,98)),((143,154,69),(107,118,49),(170,180,92)),((168,124,70),(128,89,46),(194,152,95)),((184,149,82),(109,122,52),(139,154,72))]):
    m=Image.new('RGBA',(160*3,92*3),(0,0,0,0));st=m.copy();d=ImageDraw.Draw(st)
    for k in range(-30,60):
        yy=k*9*(1 if n<3 else 1.6);d.line([(0,yy),(480,yy+150)],fill=(c2 if k%2 else c3)+(255,),width=5 if n<3 else 9)
    P=[(20,70),(230,16),(460,60),(440,215),(240,262),(16,205)];ms=Image.new('L',m.size,0);ImageDraw.Draw(ms).polygon(P,fill=255)
    m.paste(Image.new('RGBA',m.size,c1+(255,)),(0,0),ms);tmp=Image.blend(m,st,.55);m.paste(tmp,(0,0),ms);m.putalpha(ms);d=ImageDraw.Draw(m)
    for a,b in zip(P,P[1:]+P[:1]):
        for k in range(16):
            t=k/16;X=a[0]+(b[0]-a[0])*t;Y=a[1]+(b[1]-a[1])*t;q=random.randint(6,11);d.ellipse([X-q-3,Y-q-1,X+q+3,Y+q+3],fill=(42,29,16,255));d.ellipse([X-q,Y-q,X+q,Y+q],fill=random.choice([(95,122,48,255),(111,122,53,255),(80,104,42,255)]))
    put(f'tarla{n}',m.resize((160,92),Image.LANCZOS),804+n*164,4002,.5)
A.save('/tmp/atlas.png');A.save('atlas.webp',quality=82,alpha_quality=85,method=6)
open('uv.js','w').write('const UV='+json.dumps(U,separators=(',',':'))+';')
# karo zeminler
H=D+'kart/savas/hrt_'
def tile(f,box,n,gain=(1,1,1)):
    im=np.array(Image.open(H+f+'.webp').convert('RGB').crop(box).resize((680,680),Image.LANCZOS)).astype('f4');N=512;b=168
    lo=np.array(Image.fromarray(im.astype('u1')).filter(ImageFilter.GaussianBlur(90))).astype('f4');im=im-(lo-lo.mean((0,1)))*.8
    w=np.clip(np.arange(b)/b,0,1);w=w*w*(3-2*w)
    o=im[:,:N].copy();o[:,:b]=im[:,:b]*w[None,:,None]+im[:,N:N+b]*(1-w)[None,:,None];im=o
    o=im[:N].copy();o[:b]=im[:b]*w[:,None,None]+im[N:N+b]*(1-w)[:,None,None]
    Image.fromarray(np.clip(o*np.array(gain),0,255).astype('u1')).save(n+'.webp',quality=74);print(n,o.mean((0,1)))
tile('tepe',(40,900,450,1310),'z_cim');tile('col',(330,330,960,960),'z_kum');tile('gecit',(0,560,620,1180),'z_kaya');tile('kopru',(470,620,640,720),'z_su')
import os;print({f:os.path.getsize(f)//1024 for f in('atlas.webp','z_cim.webp','z_kum.webp','z_kaya.webp','z_su.webp')})
v=Image.new('RGB',(2048,4096),(110,135,85));v.paste(A,(0,0),A);v.crop((0,2298,2048,4096)).save('/tmp/av.png')
