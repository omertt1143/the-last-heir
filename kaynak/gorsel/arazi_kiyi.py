"""Deniz kıyısı savaş arka planı: bozkır resminin göğü + boyanmış deniz → docs|www/kart/savas/arazi_kiyi.jpg"""
from PIL import Image,ImageDraw,ImageFilter
import random,math
random.seed(7);g=Image.open('docs/kart/arka/s_bozkir_yol.jpg').convert('RGB');W,H=960,540;u=270
s=g.crop((0,120,756,545)).resize((W//2,u));o=Image.new('RGB',(W,H));o.paste(s,(0,0));o.paste(s.transpose(Image.FLIP_LEFT_RIGHT),(W//2,0))
ufuk=o.crop((0,u-14,W,u-8)).resize((1,1)).getpixel((0,0));d=ImageDraw.Draw(o,'RGBA')
for k,(y,a,c) in enumerate(((26,.006,(122,112,112)),(15,.011,(96,92,92)))):# uzak burunlar
    P=[(0,u)]
    for x in range(0,W+8,8):
        m=math.sin(x*a*2*math.pi/ (W*a) *(2+k) +k*2.1);P.append((x,u-max(0,m-.15)*y*1.5-random.random()*1.5))
    P.append((W,u));d.polygon(P,fill=c+(170,))
for y in range(u,H):
    t=(y-u)/(H-u);a=(186,160,128);b=(70,96,98);q=min(1,t*2.4);c=tuple(int(a[i]+(b[i]-a[i])*q) for i in range(3));d.line((0,y,W,y),fill=c)
for i in range(1500):
    t=random.random()**1.7;y=u+2+t*(H-u);l=(6+50*t)*(.5+random.random());x=random.random()*W;k=random.random();c=(236,214,178) if k<.5 else (40,62,68);h=1 if t<.35 else 2
    for q in(-W,0,W):d.line((x+q,y,x+q+l,y+random.choice((0,0,1))),fill=c+(int(40+70*random.random()),),width=h)
k=Image.open('docs/kart/arka/col.jpg').convert('RGB');K=k.crop((int(.2*k.width),int(.62*k.height),int(.8*k.width),int(.78*k.height))).resize((W,220));p=Image.new('RGB',(W,760));p.paste(o.filter(ImageFilter.GaussianBlur(.6)),(0,0));p.paste(K,(0,540));o=p# altta kum: zemin dokusu oradan kesilir
o=o.filter(ImageFilter.GaussianBlur(.2))
for k in('docs','www'):o.save(f'{k}/kart/savas/arazi_kiyi.jpg',quality=86)
