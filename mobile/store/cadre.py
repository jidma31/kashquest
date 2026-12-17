# Lancer depuis mobile/ : python3 store/cadre.py (il faut Playwright). Les captures brutes sont dans store/brut/.
# Habille les captures pour l'App Store : fond bleu nuit, titre doré, capture dans un cadre arrondi. 1320 x 2868.
import base64
from playwright.sync_api import sync_playwright
F='./assets/fonts/'
fr=base64.b64encode(open(F+'fraunces-latin-600-normal.ttf','rb').read()).decode()
mb=base64.b64encode(open(F+'manrope-latin-700-normal.ttf','rb').read()).decode()
TXT=[(1,"Apprends la finance","Un épisode par jour, en 2 minutes"),(2,"Des quiz qui expliquent","Chaque réponse te dit pourquoi"),(3,"10 000 € virtuels","Gère ton portefeuille face à un rival IA"),
     (4,"Voyage dans le temps","Vis les grandes crises de la Bourse"),(5,"Bats ton record","L'arcade s'ouvre en réussissant tes leçons"),(6,"Grimpe la ligue","Avec tes potes, avec l'accord d'un parent")]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--no-sandbox']); pg=b.new_page(viewport={'width':1320,'height':2868})
    for i,(n,t,s) in enumerate(TXT,1):
        img=base64.b64encode(open(f'store/brut/cap_{n}.png','rb').read()).decode()
        pg.set_content(f'''<html><head><style>
@font-face{{font-family:Fr;src:url(data:font/ttf;base64,{fr})}} @font-face{{font-family:Mb;src:url(data:font/ttf;base64,{mb})}}
body{{margin:0;width:1320px;height:2868px;background:radial-gradient(circle at 50% 20%,#233080 0%,#141a52 45%,#0b1030 100%);display:flex;flex-direction:column;align-items:center;overflow:hidden}}
h1{{font-family:Fr;color:#F2DC8A;font-size:118px;margin:200px 60px 0;text-align:center;line-height:1.05;letter-spacing:-2px}}
p{{font-family:Mb;color:#C8D0E6;font-size:54px;margin:36px 80px 0;text-align:center;line-height:1.25}}
.f{{margin-top:110px;width:1060px;border-radius:72px;overflow:hidden;border:14px solid #E9C657;box-shadow:0 40px 120px rgba(0,0,0,.55)}}
.f img{{width:100%;display:block}}</style></head><body><h1>{t}</h1><p>{s}</p><div class="f"><img src="data:image/png;base64,{img}"></div></body></html>''')
        pg.wait_for_timeout(300); pg.screenshot(path=f'./store/captures/{i}.png')
    b.close()
