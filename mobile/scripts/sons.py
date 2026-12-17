# Fabrique les bruitages de l'appli (assets/sons/*.wav) avec le même code que sfx() et zapSFX() sur le site.
# Lancer : python3 scripts/sons.py (il faut Playwright et Chromium).
import base64
from playwright.sync_api import sync_playwright
JS = r"""
async (k) => {
  const SR = 22050;
  const seqs = { ok:[[660,0,.1],[880,.09,.18]], ko:[[240,0,.16],[190,.12,.22]], reward:[[784,0,.09],[988,.08,.09],[1175,.16,.2]], level:[[523,0,.12],[659,.11,.12],[784,.22,.12],[1047,.33,.34]], lose:[[392,0,.22],[370,.22,.22],[349,.44,.22],[233,.66,.6]] };
  const dur = k === 'zap' ? .6 : Math.max(...seqs[k].map(([f,d,l]) => d + l)) + .08;
  const AC = new OfflineAudioContext(1, Math.ceil(SR * dur), SR);
  if (k === 'zap') {
    // Même bruit que zapSFX sur le site, avec une graine fixe pour que le fichier ne change pas.
    let s = 7; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    const len = SR * .55 | 0, buf = AC.createBuffer(1, len, SR), dt = buf.getChannelData(0);
    for (let i = 0; i < len; i++) dt[i] = (rnd() * 2 - 1) * Math.pow(1 - i / len, 2.4);
    const src = AC.createBufferSource(), f = AC.createBiquadFilter(), gn = AC.createGain(); src.buffer = buf; f.type = 'lowpass'; f.frequency.value = 2200; gn.gain.value = .55;
    src.connect(f); f.connect(gn); gn.connect(AC.destination); src.start(.01);
  } else {
    const t0 = .01;
    seqs[k].forEach(([f, d, l]) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = k === 'ko' || k === 'lose' ? 'sawtooth' : 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t0 + d); g.gain.exponentialRampToValueAtTime(k === 'ko' || k === 'lose' ? .05 : .09, t0 + d + .02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d + l);
      o.connect(g); g.connect(AC.destination); o.start(t0 + d); o.stop(t0 + d + l + .03); });
  }
  const r = await AC.startRendering(), x = r.getChannelData(0), n = x.length;
  // Un peu plus fort que le site : sur téléphone, le haut-parleur est petit.
  const gainMax = k === 'zap' ? 1.6 : 3;
  const b = new ArrayBuffer(44 + n * 2), v = new DataView(b), w = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  w(0,'RIFF'); v.setUint32(4, 36 + n*2, true); w(8,'WAVE'); w(12,'fmt '); v.setUint32(16,16,true); v.setUint16(20,1,true); v.setUint16(22,1,true);
  v.setUint32(24,SR,true); v.setUint32(28,SR*2,true); v.setUint16(32,2,true); v.setUint16(34,16,true); w(36,'data'); v.setUint32(40,n*2,true);
  for (let i = 0; i < n; i++) v.setInt16(44 + i*2, Math.max(-1, Math.min(1, x[i] * gainMax)) * 32767, true);
  let s = ''; const u = new Uint8Array(b); for (let i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s);
}
"""
with sync_playwright() as p:
    b = p.chromium.launch(args=['--no-sandbox']); pg = b.new_page(); pg.goto('about:blank')
    for k in ['ok','ko','reward','level','lose','zap']:
        open(f'assets/sons/{k}.wav','wb').write(base64.b64decode(pg.evaluate(JS, k)))
    b.close()
