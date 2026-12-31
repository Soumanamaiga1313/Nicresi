// Rend scene-ncc.html en vidéo MP4 en boucle (image par image, donc parfaitement fluide).
// Usage : depuis la racine du dépôt, lancer un serveur (python3 -m http.server 8766), puis
//   node scripts/video/rendre.mjs <largeur>x<hauteur> <dossier-images>
// et encoder avec ffmpeg (voir scripts/video/LISEZMOI.md).
import { chromium } from 'playwright';
const [w, h] = process.argv[2].split('x').map(Number);
const dossier = process.argv[3];
const IPS = 30, DUREE = 15.2, ECHELLE = 1.5;
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined });
const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: ECHELLE });
await p.goto('http://localhost:8766/scripts/video/scene-ncc.html', { waitUntil: 'networkidle' });
await p.evaluate(() => window.pret);
for (let i = 0; i < IPS * DUREE; i++) {
  await p.evaluate(t => window.poser(t), i / IPS);
  await p.screenshot({ path: `${dossier}/i${String(i).padStart(4, '0')}.png` });
}
await b.close();
