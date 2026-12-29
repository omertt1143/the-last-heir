import sys
def cevir(s):
    def d(a,b):
        nonlocal s
        assert s.count(a)==1,(s.count(a),a[:60]);s=s.replace(a,b)
    # ağız açıldıkça köşeler içeri gelir, açıklık merceğe benzer; boyu ağzın enine değil yüze göredir
    d("float u=(q.x-X)/w,a=max(0.,1.-u*u),pr=pow(a,.65),O=36.*w/59.*ses.x,o=O*pr,kk=clamp(o/4.,0.,1.);",
      "float u=(q.x-X)/w,uo=u/mix(.97,.78,smoothstep(.1,1.,ses.x)),a=max(0.,1.-uo*uo),pr=pow(a,.85),O=31.*clamp(w/59.,.82,1.08)*ses.x,o=O*pr,kk=clamp(o/4.,0.,1.);")
    d("yu=yc-.2*o,yl=yc+.8*o,","yu=yc-.27*o,yl=yc+.73*o,")
    d("q.y+=(.2*o-1.5*kk)","q.y+=(.27*o-1.5*kk)")
    d("d=.8*O*mix(pr,gen,","d=.73*O*mix(pr,gen,")
    a=s.index("else if(o>.3&&q.y>=yu){");b=s.index("}}}'+",a)
    s=s[:a]+("else if(o>.3&&q.y>=yu){float v=(q.y-yu)/max(o,.01),y=q.y-yu;ic=mix(vec3(.13,.045,.04),vec3(.44,.17,.15),smoothstep(.35,1.,v)*(1.-uo*uo));"
     "float dh=min(8.,o*.42)*(1.-.4*uo*uo),dis=smoothstep(5.,15.,o)*smoothstep(0.,1.8,y)*(1.-smoothstep(dh-1.6,dh+1.4,y))*(1.-smoothstep(.3,.78,abs(uo)));"
     "ic=mix(ic,vec3(.70,.61,.52)*(.5+.5*smoothstep(0.,4.5,y))*(1.-.5*uo*uo),dis*.88);im=smoothstep(0.,2.4,y)*smoothstep(0.,2.4,yl-q.y)*smoothstep(.3,3.,o);q.y=q.y<mix(yu,yl,.5)?yc-1.:yc+1.5;")+s[b:]
    d("vec3(.4))/.42,.35,1.1)","vec3(.4))/.42,.55,1.1)")   # koyu sakalda dişler kararmasın
    # hece arasında ağız çırpınmaz: ünsüzler ağzı biraz toplar, yalnız dudak sesleri kapatır
    d("if(v){konus=Math.min(1.12,v[0]*ses);yuvar=v[1]}else if(/\\p{L}/u.test(h)){konus=.24*ses;yuvar=0}",
      "if(v){konus=Math.min(1,(v[0]>.05&&v[0]<.25?Math.max(v[0],konus*.5):v[0])*ses);yuvar=v[1]}else if(/\\p{L}/u.test(h)){konus=Math.max(.16*ses,konus*.55);yuvar*=.5}")
    d("kO+=(konus-kO)*(1-Math.exp(-dt*(konus>kO?26:18)))","kO+=(konus-kO)*(1-Math.exp(-dt*(konus>kO?19:konus<.02?24:13)))")
    d("var HARF={a:[.95,0],e:[.62,-.08],'ı':[.34,-.04],i:[.28,-.12],o:[.62,.3],'ö':[.52,.32]","var HARF={a:[.86,0],e:[.56,-.08],'ı':[.32,-.04],i:[.27,-.12],o:[.58,.3],'ö':[.48,.32]")
    # resimde kendi dişi görünen (bayrak 128): ikinci diş sırası çizilmez
    d("uniform float kx,an,oz,vMask,yolu,uz;","uniform float kx,an,oz,vMask,yolu,uz,dd;")
    d("dis*.88)","dis*.88*dd)")
    d("u('m2',a[4],a[5],v[8]&4?-1:a[6]);","u('m2',a[4],a[5],v[8]&4?-1:a[6]);u('dd',v[8]&128?0:1);")
    return s
if __name__=='__main__':
    p=sys.argv[1];s=open(p,encoding='utf-8').read();open(p,'w',encoding='utf-8').write(cevir(s))
