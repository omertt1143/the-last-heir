import cv2,numpy as np,sys
from up import up
im=cv2.imread(sys.argv[1]);print(im.shape);h=sys.argv[2]
S=im.shape[0]//4
import os
for r in range(4):
    for c in range(4):
        a=im[r*S:(r+1)*S,c*S:(c+1)*S];cv2.imwrite(f'/tmp/up/k_{h}{r}{c}.png',up(a,4))
