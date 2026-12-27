# portre kırpma ölçüsü: uzun saç, tül, yüksek başlık → geniş
UZUN=set('x_L00 x_L10 x_L22 x_L30 x_L32 x_M00 x_M02 x_M11 x_M12 x_Y20 x_alm13 x_asc03 x_asc14 x_dog00 x_dog12 x_kir02 x_kir08 x_kir13 x_leh02 x_leh08 x_leh13 x_mos00 x_mos02 x_mos08 x_mos13 x_tac00 x_tac03 x_val00 x_val02 x_val03 x_val06 x_val08 x_val09 x_val10 x_val13 x_val14 59_basrahip_kornili'.split())
def olc(k):
    if k in UZUN or k.startswith('x_') and k[2:5] in('alm','asc','asi','bat','dog','kir','leh','mos','tac'):return dict(olc=3.6,vy=.02)
    if k.startswith('x_') :return dict(olc=3.3,vy=-.03)
    if k in('rol_orman_korucusu','z_yl_izsurme','rol_kir_kadin','rol_mos_kadin','rol_dertli_kadin','rol_bati_kadin','x_seh10','z_sutnine','z_yd_izci72'):return dict(olc=3.3,vy=.02)
    return dict(olc=2.8,vy=-.1)
