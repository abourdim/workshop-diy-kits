<img src="../../../assets/logo_wdiy.svg" alt="workshop-diy" height="80">

# Robot quadrupède — sources de la vidéo teaser

**powered by [workshop-diy.org](https://workshop-diy.org)**

Pour regénérer une des 6 vidéos :

| Vidéo | Page à rendre | Musique |
|---|---|---|
| `teaser_fr_9x16.mp4` | `capture.html` | `doux` |
| `teaser_en_9x16.mp4` | `capture_en.html` | `doux` |
| `teaser_ar_9x16.mp4` | `capture_ar.html` (droite à gauche, police Noto Kufi Arabic à installer) | `doux` |
| `teaser_enfants_fr_9x16.mp4` | `capture_kids.html` | `doux` |
| `teaser_enfants_en_9x16.mp4` | `capture_kids_en.html` | `doux` |
| `teaser_enfants_ar_9x16.mp4` | `capture_kids_ar.html` | `doux` |

Étapes :

1. Cloner https://github.com/abourdim/quadruped-robot
2. Copier la page à rendre et `../../../assets/logo_wdiy.svg` dans `robot_3d/`, et `board_cut.png` dans `quadruped_controller/fab/`.
3. Rendre les images (Chrome + Node 22) :
   `node capture.mjs <clone>/robot_3d/<page>.html frames 30 20`
4. Générer la musique : `python3 music.py doux teaser_audio.wav` (numpy + scipy). Elle sort déjà au bon niveau (environ ‑15 LUFS, crête ‑2 dBFS) ; un 3ᵉ argument optionnel règle le niveau. Styles : `doux` (utilisé sur les 6 vidéos : nappes chaudes, piano électrique, kalimba, basse aux doigts, shaker et balais, en ré majeur Dmaj7–Bm7–Gmaj7–A), et les anciens `tech` (électro), `pop` et `chip` (8-bit), gardés mais non utilisés. 120 BPM, mesures calées sur les changements de plan (4,2 / 8,2 / 12,2 / 16,2 s). L'ancien `audio.py` (bourdon + bruits de servo) n'est plus utilisé. Version anti‑craquements : chaque note a un fondu de 1 ms à l'entrée et 8 ms à la sortie, la baisse de volume sous la grosse caisse a une attaque de 4 ms, le bourdonnement de servo a été retiré, et un limiteur doux remplace l'écrêtage.
5. Assembler :
   `ffmpeg -framerate 30 -i frames/f_%04d.png -i teaser_audio.wav -c:v libx264 -crf 18 -pix_fmt yuv420p -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart teaser.mp4`

Fond gris clair (#ececec), texte foncé, mots clés surlignés en jaune. L'en‑tête (logo workshop‑diy, titre du projet dans la langue de la vidéo, « powered by workshop-diy.org ») est visible sur toutes les images ; le logo revient en grand sur le plan final.

## Versions avec voix off

Les 6 vidéos `*_voix_9x16.mp4` ajoutent une voix masculine (Piper, hors ligne) sur la musique douce. Les 6 vidéos `*_voixseule_9x16.mp4` ont la voix sans musique. Textes, voix et réglages : voir `../voix-off.md`. Sources : `voix/lines.tsv` (textes envoyés à la voix) et `voix/mixvo.py` (mixage voix + musique).

---

*Robot quadrupède · powered by [workshop-diy.org](https://workshop-diy.org)*
