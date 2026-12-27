exec(open('nokta2.py').read().split('N={};bad=[]')[0])
N=json.load(open('nok.json'))
import itertools
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page();g.goto('http://127.0.0.1:8177/yuz3.html')
    for k in('rol_mos_ulak','x_leh00','z_ogul'):
        m=np.array(N[k]);c=m[[468,473,13]].mean(0)*2;O=[]
        for S,dx,dy,a in itertools.product((220,280,340,420,520),(-15,0,15),(-40,-15,10),(-.08,0,.08,.16)):
            e=g.evaluate(f"bul('boy/{k}.webp',{c[0]+dx},{c[1]+dy},{S},{a})")
            if e:
                q=np.array(e)/2
                # gözün gerçekten koyu olduğu yer: iris çevresi göz akından koyudur
                im=np.asarray(Image.open(f'boy/{k}.webp').convert('L')).astype(float);w=np.hypot(*(q[473]-q[468])[:2]);r=max(2,int(w*.05));sk=0
                for j in(468,473):x,y=q[j][:2].astype(int);sk+=im[y-r*4:y+r*4+1,x-r*4:x+r*4+1].mean()-im[y-r:y+r+1,x-r:x+r+1].mean()
                O.append((sk,q))
        O.sort(key=lambda t:-t[0]);n=max(4,len(O)//8);N[k]=np.median([q for _,q in O[:n]],0).round(2).tolist();print(k,len(O),O[0][0],O[-1][0],m[[468,473,13],:2].tolist(),np.array(N[k])[[468,473,13],:2].tolist())
    b.close()
json.dump(N,open('nok.json','w'))
