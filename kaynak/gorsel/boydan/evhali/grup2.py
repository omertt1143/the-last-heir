import cv2,numpy as np,json,random
G0=json.load(open('gruplar.json'));b=G0[0];K=sorted({k for g in G0[1:] for k in g})
# ağırbaşlı, sade ya da yaşça büyük duranlar: utangaç; bakışı kendinden emin olanlar: cesur
U=set('''x_seh00 x_seh01 x_seh03 x_seh04 x_seh05 x_seh08 x_seh09 x_seh11 x_seh12 x_seh13 x_M32 x_M13 x_M22 x_M23 x_M30 x_koy00 x_koy01 x_koy04 x_koy08 x_hal00 x_hal01 x_hal02 x_hal03 x_hal04 x_hal07 x_hal09 x_hal10 x_hal11 x_hal13 x_hal14 x_mey00 x_mey01 x_mey04 x_mey05 x_mey08 x_mey10 x_mey12 x_L03 x_L11 x_L12 x_L23 x_L31 x_L33 x_L13 x_O30 x_N13 x_Q20 x_asb01 x_asb12 x_asi10 x_asi12 x_asi01 x_bab00 x_bab01 x_bab05 x_bab10 x_bab11 x_sul00 x_sul01 x_sul02 x_sul14 x_kir13 x_mos02 x_mos08 x_leh08 x_alm13 x_asc11 x_bat08 x_bat12 x_leh02'''.split())
C=set('x_M21 x_M33 x_M31 x_L22 x_L01 x_L21 x_L20 x_dog00 x_dog03 x_dog09 x_dog11 x_dog13 x_dog14 x_dog06 x_dog07 x_dog15 x_asb03 x_asb00 x_asb08 x_asb15 x_asc00 x_asc03 x_asi00 x_asi02 x_asi08 x_asi11 x_asi13 x_bat03 x_bat01 x_bat05 x_bat09 x_bat11 x_bat14 x_leh05 x_leh09 x_leh11 x_leh03 x_leh14 x_mos05 x_mos07 x_mos09 x_mos11 x_mos03 x_mos14 x_kir03 x_kir05 x_kir07 x_kir08 x_kir09 x_kir11 x_kir12 x_kir14 x_tac00 x_tac02 x_alm03 x_alm05 x_alm07 x_alm09 x_alm11 x_alm14 x_sar02 x_sar06 x_sar11'.split())
print('bilinmeyen',(U|C)-set(K),U&C)
N=23;kal=[k for k in K if k not in U and k not in C];cs=[k for k in K if k in C];ut=[k for k in K if k in U]
for k in kal:(cs if len(cs)<=len(ut) else ut).append(k)
while len(cs)<4*N and len(ut)>4*N:cs.append(ut.pop())
while len(ut)<4*N and len(cs)>4*N:ut.append(cs.pop())
ek=['x_leh07','x_kir15','x_sul04','x_M01','x_mos13'];
while len(cs)<4*N:cs.append(ek.pop(0))
while len(ut)<4*N:ut.append(ek.pop(0))
G=[b]
for i in range(N):
    c=cs[i::N][:4];u=ut[i::N][:4];G.append([c[0],u[0],c[1],u[1],u[2],c[2],u[3],c[3]])
print(len(cs),len(ut),len({k for g in G for k in g}));json.dump(G,open('gruplar2.json','w'))
for i,g in enumerate(G):
    if i==0:continue
    t=np.full((1536,2720,3),(92,92,92),np.uint8)
    for j,k in enumerate(g):
        p=cv2.resize(cv2.imread(f'/home/claude/the-last-heir/docs/por/{k}.jpg'),(600,700),interpolation=2);x=680*(j%4)+40;y=768*(j//4)+34;t[y:y+700,x:x+600]=p
    cv2.imwrite(f'ref/s{i:02d}.jpg',t,[1,93])
