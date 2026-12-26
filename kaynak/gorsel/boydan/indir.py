# kullanim: indir.py "no oturum uretim SS:DD:ss imza [tarih]" ...
import sys,subprocess
for a in sys.argv[1:]:
    p=a.split();n,s,g,t,i=p[:5];d=p[5] if len(p)>5 else '2026-12-26';h,m,c=t.split(':')
    A=f'{d}T{h}%3A{m}%3A{c}';B=f'{d}T{h}%253A{m}%253A{c}'
    u=f'https://elevenlabsusercontent.com/database/workspace/21c0b64a822e48afae5a2f1c63282a47/content_generation/{s}/{g}/content.jpg?response-content-disposition=attachment%3B%20filename%3D%22ElevenLabs_image_google-nano-banana-3_Image%201%20is%20a%203x_{A}.jpg%22%3B%20filename%2A%3DUTF-8%27%27ElevenLabs_image_google-nano-banana-3_Image%25201%2520is%2520a%25203x_{B}.jpg&Expires={p[6] if len(p)>6 else 1798408800}&KeyName=assets-cdn-key-1&Signature={i}'
    print(n,subprocess.run(['curl','-s','-o',f'uretim/n{int(n):02d}.jpg','-w','%{http_code} %{size_download}',u],capture_output=True,text=True).stdout)
