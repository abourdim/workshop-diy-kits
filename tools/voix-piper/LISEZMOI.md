<img src="../../assets/logo_wdiy.svg" alt="workshop-diy" height="80">

# Voix off Piper — voix masculines

**powered by [workshop-diy.org](https://workshop-diy.org)**

Trois voix de synthèse masculines, hors ligne, utilisées pour les vidéos teaser avec voix off.

| Langue | Modèle | Taille |
|---|---|---|
| Français | `fr_FR-tom-medium.onnx` (+ `.onnx.json`) | 63 Mo |
| English | `en_US-ryan-medium.onnx` (+ `.onnx.json`) | 63 Mo |
| العربية | `ar_JO-kareem-medium.onnx` (+ `.onnx.json`) | 63 Mo |

Source : [huggingface.co/rhasspy/piper-voices](https://huggingface.co/rhasspy/piper-voices) ; la licence de chaque voix est sur sa fiche (MODEL_CARD).

Les modèles ne sont pas dans le dépôt git (trop gros). Pour les télécharger dans ce dossier :

```
for p in fr/fr_FR/tom/medium/fr_FR-tom-medium en/en_US/ryan/medium/en_US-ryan-medium ar/ar_JO/kareem/medium/ar_JO-kareem-medium; do
  for e in onnx onnx.json; do curl -LO "https://huggingface.co/rhasspy/piper-voices/resolve/main/$p.$e"; done
done
```

## Installer Piper (une seule fois)

```
python3 -m venv ~/piper-venv
~/piper-venv/bin/pip install piper-tts
```

## Faire parler une voix

```
printf '%s' "Ce robot n'existe pas… encore." | ~/piper-venv/bin/piper -m tools/voix-piper/fr_FR-tom-medium.onnx -f phrase.wav --sentence-silence 0.18
```

Réglages utiles : `--length-scale 0.92` parle plus vite (utilisé pour l'arabe), `1.05` plus lentement.

## Astuces de prononciation

- Arabe : écrire le texte entièrement vocalisé (tachkil), sinon les voyelles sont devinées.
- « bientôt » est lu « bientong » : écrire « bientot ».
- Sigles : écrire la prononciation (« di aï ouaille » plutôt que « D.I.Y. » en français).

Pour vérifier une prononciation sans écouter : `espeak-ng -v fr -q --ipa "texte"` montre les phonèmes que Piper va recevoir.

Exemple complet (textes et mixage avec la musique) : `quadruped-robot/coulisses/voix-off.md` et `quadruped-robot/coulisses/video_src/voix/`.
