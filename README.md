<img src="assets/logo_wdiy.svg" alt="workshop-diy" height="80">

# workshop-diy kits — kits d'atelier et de communication

**powered by [workshop-diy.org](https://workshop-diy.org)**

**Site : [abourdim.github.io/workshop-diy-kits](https://abourdim.github.io/workshop-diy-kits/)**

Un dossier par projet, avec tout ce qu'il faut pour le présenter et l'animer : teasers pour les réseaux, carnet de missions pour les jeunes, guide de l'animateur, vidéos 9:16, en **français**, **anglais** et **arabe**. Chaque document existe en `.md` et en `.html` (pages autonomes, fond gris clair, à ouvrir dans un navigateur).

## Projets

| Projet | Page d'accueil | Code et matériel |
|---|---|---|
| Robot quadrupède (atelier dès 12 ans) | [quadruped-robot/index.html](quadruped-robot/index.html) · [en ligne](https://abourdim.github.io/workshop-diy-kits/quadruped-robot/) | [github.com/abourdim/quadruped-robot](https://github.com/abourdim/quadruped-robot) |
| Robot hexapode (atelier dès 12 ans) | [hexapod-robot/index.html](hexapod-robot/index.html) · [en ligne](https://abourdim.github.io/workshop-diy-kits/hexapod-robot/) | [github.com/abourdim/hexapod-robot](https://github.com/abourdim/hexapod-robot) |
| Robot NEO à caméra (club de 8 séances, dès 14 ans) | [neo-robot/index.html](neo-robot/index.html) · [en ligne](https://abourdim.github.io/workshop-diy-kits/neo-robot/) | [github.com/abourdim/4wd_camera_robot_neo](https://github.com/abourdim/4wd_camera_robot_neo) |

## Rangement

```
assets/            logo workshop-diy (noir et blanc)
tools/
  md2html.py       transforme un .md en page .html aux couleurs workshop-diy
  voix-piper/      notice des voix de synthèse hors ligne (les modèles .onnx ne sont pas dans le dépôt)
<projet>/
  index.html       page d'accueil du kit
  fr/  en/  ar/    documents, un dossier par langue
  videos/<langue>/ vidéos 9:16
  coulisses/       sources des vidéos, voix off, essais
```

## Regénérer les pages

```
pip install markdown
python3 tools/md2html.py quadruped-robot/fr/teasers.md
```

Les carnets de missions et guides de l'animateur (`atelier*.html`, `guide-animateur*.html`) sont faits à la main (animations, quiz, schémas) : leur `.md` est la version texte.

## Voix de synthèse

Les 3 modèles Piper (`fr_FR-tom-medium`, `en_US-ryan-medium`, `ar_JO-kareem-medium`, 63 Mo chacun) ne sont pas versionnés. Pour les retrouver :

```
cd tools/voix-piper
for p in fr/fr_FR/tom/medium/fr_FR-tom-medium en/en_US/ryan/medium/en_US-ryan-medium ar/ar_JO/kareem/medium/ar_JO-kareem-medium; do
  for e in onnx onnx.json; do curl -LO "https://huggingface.co/rhasspy/piper-voices/resolve/main/$p.$e"; done
done
```
