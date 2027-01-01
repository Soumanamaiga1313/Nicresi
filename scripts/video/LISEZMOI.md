# Vidéo de la vitrine NICRESI Control

`scene-ncc.html` est une scène 3D (CSS) avec les vraies captures de NICRESI Control, en studio clair couleur sable (version sobre 2027 : sans halo ni néon).
`rendre.mjs` la photographie image par image (30 images/s, 15 s, boucle parfaite). Le téléphone du milieu joue enregistrement-ncc.mp4, un vrai enregistrement d'écran de NICRESI Control (montage de la création d'un lot), puis ffmpeg l'encode.

```sh
cd <racine du dépôt>
npx http-server -p 8766 &   # un serveur qui gère les requêtes « Range » (lecture de la vidéo)
mkdir -p /tmp/large /tmp/haut
node scripts/video/rendre.mjs 1280x720 /tmp/large   # ordinateur, 1920x1080
node scripts/video/rendre.mjs 720x900  /tmp/haut    # téléphone, 1080x1350
for v in large haut; do
  ffmpeg -y -framerate 30 -i /tmp/$v/i%04d.png -c:v libx264 -preset slow -crf 24 \
    -pix_fmt yuv420p -movflags +faststart -an public/video/ncc-$v.mp4
done
```

Pour remplacer par un vrai enregistrement d'écran ou une vidéo filmée : garder les mêmes noms de fichiers
(`public/video/ncc-large.mp4` en 16:9, `public/video/ncc-haut.mp4` en 4:5), sans son, moins de 3 Mo chacun.
