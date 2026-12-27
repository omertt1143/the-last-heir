exec(open('nokta2.py').read().split('N={};bad=[]')[0])
T={'59_basrahip_kornili':(290,245),'rol_bati_asker':(290,215),'rol_bati_pehlivan':(295,195),'rol_mos_koylu':(300,200),'rol_mos_yankesici':(290,325),'rol_saf_asker':(288,235),'rol_yarali_asker':(285,245),'x_L00':(300,210),'x_L10':(295,215),'x_L30':(285,205),'x_L32':(293,240),'x_M00':(290,245),'z_demirci':(286,190)}
N=json.load(open('nok.json'));N.pop('x_alperen',None)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page();g.goto('http://127.0.0.1:8177/yuz3.html')
    for k,(x,y) in T.items():
        O=[]
        for S in (260,320,390,460):
            for dy in (-14,0,14):
                e=g.evaluate(f"bul('boy/{k}.webp',{x*2},{(y+dy)*2},{S},0)")
                if e:
                    q=np.array(e)/2;w=np.hypot(*(q[473]-q[468])[:2])
                    if 25<w<70 and abs((q[468,1]+q[473,1])/2-y+22)<35:O.append(q)
        if O:
            N[k]=np.median(O,0).round(2).tolist();print(k,len(O),N[k][468][:2],N[k][473][:2],N[k][13][:2])
        else:print(k,'YOK')
    b.close()
json.dump(N,open('nok.json','w'));print(len(N))
