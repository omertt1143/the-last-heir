/* Oturan kişinin alt gövdesi: kaftan, elbise, çorap ve çizme; koltukla birlikte. Işın yürütme (SDF). Çıktı: R kumaş ışığı, G deri ışığı, B ahşap ışığı, A örtü.
   gcc -O3 -march=native -ffast-math alt_govde.c -lm -o /tmp/ag && /tmp/ag   (alt_govde.py çağırır) */
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
typedef struct{float x,y,z;}V;
static V v(float x,float y,float z){V a={x,y,z};return a;}
static V ek(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);} static V ck(V a,V b){return v(a.x-b.x,a.y-b.y,a.z-b.z);} static V cr(V a,float s){return v(a.x*s,a.y*s,a.z*s);} static float dt(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;} static float uz(V a){return sqrtf(dt(a,a));} static V bi(V a){return cr(a,1/uz(a));}
static float kis(float x,float a,float b){return x<a?a:x>b?b:x;} static float mn(float a,float b){return a<b?a:b;} static float mx(float a,float b){return a>b?a:b;}
static float ss(float a,float b,float x){x=kis((x-a)/(b-a),0,1);return x*x*(3-2*x);}
static float kap(V p,V a,V b,float r1,float r2){V pa=ck(p,a),ba=ck(b,a);float h=kis(dt(pa,ba)/dt(ba,ba),0,1);return uz(ck(pa,cr(ba,h)))-(r1+(r2-r1)*h);}
static float sm(float a,float b,float k){float h=mx(k-fabsf(a-b),0)/k;return mn(a,b)-h*h*k*.25f;}
static float ku(V p,V c,V b,float r){V q=v(fabsf(p.x-c.x)-b.x+r,fabsf(p.y-c.y)-b.y+r,fabsf(p.z-c.z)-b.z+r);V m=v(mx(q.x,0),mx(q.y,0),mx(q.z,0));return uz(m)+mn(mx(q.x,mx(q.y,q.z)),0)-r;}
static int T;
/* birim: cm. x sağ, y yukarı, z kameraya doğru */
static float ayak(V p,float s,int tip){ /* pabuç: topuk, taban, burun */
  float x=s*(tip==1?11.f:14.f),a=s*3.5f;float d=kap(p,v(x,4.5f,43),v(x+a,3.6f,61),4.9f,3.9f);d=sm(d,kap(p,v(x,8,43),v(x,4,43),4.8f,4.6f),4);return mx(d,.4f-p.y);}
static float kumas(V p){
  float d=1e9;
  if(T==2){ /* şişkin diz pantolonu, dar çorap */
    for(int s=-1;s<=1;s+=2){float u=kap(p,v(s*11,56,2),v(s*15,53,38),13,11.5f);float f=atan2f(p.y-54,p.x-s*13);u+=.55f*sinf(f*11+p.z*.05f)*ss(-8,10,p.z);float sh=kap(p,v(s*14.5f,49,42),v(s*14,26,42.5f),7.0f,6.6f);d=mn(d,mn(u,sh));}
    return mn(d,kap(p,v(-9,62,-2),v(9,62,-2),15,15));}
  float et=T==1?3.f:9.f; /* etek ucu yerden */
  float g=T==1?.72f:.55f;
  for(int s=-1;s<=1;s+=2){float u=kap(p,v(s*10,57,0),v(s*14,53,41),14,11);float h=kis((53-p.y)/50,0,1);float sh=kap(p,v(s*14,52,42),v(s*(14+3*g),et,44+7*g),11,11.5f+6*g);d=sm(d,mn(1e9,sm(u,sh,9)),T==1?17:13);(void)h;}
  /* dizler arasında gerilen kumaş */
  float o=ku(p,v(0,28,43),v(15+4*g,27,5+3*g),4);d=sm(d,o,13);
  d=sm(d,kap(p,v(-9,64,-3),v(9,64,-3),16,16),12);
  /* kıvrımlar: dizden aşağı derinleşir */
  float as=ss(56,18,p.y),a=p.x+ (p.y-30)*-.05f*kis(p.x/14,-1,1);
  float k=sinf(a*.46f+.9f*sinf(p.y*.045f+p.x*.08f))*1.5f+sinf(a*1.02f+p.y*.03f+1.3f)*.8f;
  d+=k*as*(T==1?1.25f:.95f)*ss(8,30,p.z);
  /* kucakta gerilme */
  d+=.35f*sinf(p.z*.35f+p.x*.12f)*ss(48,58,p.y);
  return mx(d,et-1.2f+.7f*sinf(p.x*.45f)-p.y);}
static float deri(V p){float d=mn(ayak(p,-1,T),ayak(p,1,T));
  if(T==2)for(int s=-1;s<=1;s+=2){float b=kap(p,v(s*14,30,42.5f),v(s*14,8,43),7.4f,5.6f);b=mx(b,p.y-32-.8f*sinf(p.x*.6f));b+=.25f*sinf(p.y*1.1f+p.x*.4f)*ss(24,10,p.y);d=sm(d,b,3);float kv=kap(p,v(s*14,30.5f,42.5f),v(s*14,28,42.5f),8.4f,8.1f);d=mn(d,mx(kv,fabsf(p.y-29.5f)-2.4f));}
  return d;}
static float ahsap(V p){float d=ku(p,v(0,41,14),v(31,3,25),1.2f);
  for(int s=-1;s<=1;s+=2){float X=s*28;float r=2.7f+.75f*sinf(p.y*.42f)*ss(34,28,p.y)*ss(3,8,p.y);d=mn(d,kap(p,v(X,40,35),v(X,2,35),r,r)*.8f);d=mn(d,kap(p,v(X,40,-8),v(X,2,-8),2.6f,2.6f));d=mn(d,ku(p,v(X,13,14),v(1.6f,2,22),.6f));d=mn(d,kap(p,v(X,2.6f,35),v(X,2.4f,35),3.8f,3.8f));}
  return mn(d,ku(p,v(0,13,24),v(28,1.8f,1.5f),.6f));}
static float hep(V p){return mn(kumas(p),mn(deri(p),ahsap(p)));}
int main(void){const int W=780,H=560,S=2;unsigned char*o=malloc(W*H*4);
 for(T=0;T<3;T++){
  /* bakış: göz 120 cm yüksekte, 420 cm uzakta; kare: x ±55 cm, y 0..79 cm */
  V goz=v(0,118,420);
  #pragma omp parallel for schedule(dynamic,4)
  for(int j=0;j<H;j++)for(int i=0;i<W;i++){float R[3]={0,0,0},A=0;
   for(int q=0;q<S*S;q++){float fx=(i+(q%S+.5f)/S)/W,fy=(j+(q/S+.5f)/S)/H;V hd=v((fx-.5f)*112,75.f-fy*82,45);V yo=bi(ck(hd,goz));float t=300;int n=0;float d=0;for(;n<220;n++){d=hep(ek(goz,cr(yo,t)));if(d<.03f||t>520)break;t+=d*.62f;}
    if(d>=.2f||t>520)continue;V p=ek(goz,cr(yo,t));float e=.12f;V N=bi(v(hep(v(p.x+e,p.y,p.z))-hep(v(p.x-e,p.y,p.z)),hep(v(p.x,p.y+e,p.z))-hep(v(p.x,p.y-e,p.z)),hep(v(p.x,p.y,p.z+e))-hep(v(p.x,p.y,p.z-e))));
    float ao=0,w=1;for(int k=1;k<=5;k++){float u=k*2.6f;ao+=w*mx(u-hep(ek(p,cr(N,u))),0)/u;w*=.72f;}ao=kis(1-ao*.36f,.06f,1);
    V L=bi(v(-.55f,.72f,.62f));float dif=mx(dt(N,L),0),gol=1;for(float s=2.5f;s<60;){float u=hep(ek(p,cr(L,s)));gol=mn(gol,kis(u*7/s,0,1));if(gol<.02f)break;s+=kis(u,1,6);}
    V Hh=bi(ck(L,yo));float sp=powf(mx(dt(N,Hh),0),36),ken=powf(1-fabsf(dt(N,yo)),3);
    float a=kumas(p),b=deri(p),c=ahsap(p);int m=a<=b&&a<=c?0:b<=c?1:2;float g=(.30f+.16f*N.y)*ao+dif*(.25f+.75f*gol)*.72f*(.5f+.5f*ao);
    if(m==0)g+=ken*.10f*ao;if(m==1)g+=sp*.5f*gol;if(m==2)g+=sp*.22f*gol+.04f*sinf(p.y*2.1f+p.x*.9f)*sinf(p.x*3.1f)*ao;
    R[m]+=kis(g,.01f,1);A+=1;}
   float n=S*S;for(int k=0;k<3;k++)o[(j*W+i)*4+k]=(unsigned char)(255*kis(R[k]/n,0,1));o[(j*W+i)*4+3]=(unsigned char)(255*A/n);}
  char f[64];sprintf(f,"/tmp/ag_%d.raw",T);FILE*F=fopen(f,"wb");fwrite(o,1,W*H*4,F);fclose(F);}
 return 0;}
