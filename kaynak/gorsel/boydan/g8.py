from ortak import *
C=lambda g,**o:{**dict(g=g,e0=0,siki=1,erken=1,ks=1.06),**o}
F=lambda ku,orta,dis,**o:C('xc_e13',kurk=ku,orta=orta,kol=o.pop('kol',orta),dis=dis,**o)
S=(3,0,-2)
T={
'x_efe01_c':C('xc_e33',siki=2,renk=(26,-4,-15),ic=(22,24,14),kusak=(34,6,26)),
'x_efe03_c':F((20,6,11),(27,22,18),(20,-8,4),siki=2,sirma=.7),
'x_efe04_c':F((21,7,12),(20,-2,-14),(28,29,18),siki=2),
'x_baj01_c':C('xc_e23',renk=S,firfir=1),
'x_baj04_c':F((28,8,16),(20,4,12),(9,1,-2),sirma=.6,firfir=1),
'x_baj06_c':F((24,7,13),(9,0,0),(9,1,0),firfir=1),
'x_asb00_c':C('xc_w8',ex='oto',ton=(6,-10,16)),
'x_bat00_c':C('xc_w8',ex='oto',ton=(-10,8,-2)),
'x_asb01_c':C('xc_k23',renk=(8,0,-1),firfir=1),
}
if __name__=='__main__':yap(T,sys.argv[1:],'c',1.06)
