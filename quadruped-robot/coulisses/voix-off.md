<img src="../../assets/logo_wdiy.svg" alt="workshop-diy" height="80">

# Robot quadrupède — textes de la voix off

**powered by [workshop-diy.org](https://workshop-diy.org)**

Voix masculine, ton chaleureux et posé, tutoiement. Vidéos (dans `../videos/<fr|en|ar>/`) : `teaser_<fr|en|ar>_voix_9x16.mp4` et `teaser_enfants_<fr|en|ar>_voix_9x16.mp4` (les versions sans voix restent à côté). Versions **voix seule**, sans musique : `teaser_<fr|en|ar>_voixseule_9x16.mp4` et `teaser_enfants_<fr|en|ar>_voixseule_9x16.mp4`. Une phrase par plan ; chaque plan dure 4 s (le dernier 3,8 s), la phrase commence environ 0,3 s après le changement de plan. Le robot n'a pas encore marché : on dit « premiers pas, bientôt », jamais « il marche ».

## Vidéo projet

| Plan | Temps | Français | English | العربية |
|---|---|---|---|---|
| 1 | 0 – 4,2 s | Ce robot n'existe pas… encore. | This robot doesn't exist… yet. | هذا الروبوت غير موجود… بعد. |
| 2 | 4,2 – 8,2 s | Sa carte électronique est conçue. | Its circuit board is designed. | لوحتُه الإلكترونية مُصمَّمة. |
| 3 | 8,2 – 12,2 s | Son châssis est prêt à imprimer. | Its chassis is ready to print. | هيكلُه جاهز للطباعة. |
| 4 | 12,2 – 16,2 s | Et tu le pilotes depuis ton navigateur. | And you drive it from your browser. | وتتحكّم فيه من متصفّحك. |
| 5 | 16,2 – 20 s | Premiers pas, bientôt. | First steps, coming soon. | الخطوات الأولى، قريبًا. |

## Vidéo enfants

| Plan | Temps | Français | English | العربية |
|---|---|---|---|---|
| 1 | 0 – 4,2 s | Tu as douze ans ? Construis ton robot ! | Are you twelve? Build your own robot! | عمرك اثنتا عشرة سنة؟ اصنع روبوتك! |
| 2 | 4,2 – 8,2 s | Avec un vrai cerveau électronique. | With a real electronic brain. | بعقلٍ إلكترونيّ حقيقيّ. |
| 3 | 8,2 – 12,2 s | Tu l'assembles pièce par pièce… | You build it piece by piece… | تُركّبه قطعةً قطعة… |
| 4 | 12,2 – 16,2 s | …puis tu le pilotes avec un téléphone ! | …then you drive it with a phone! | ثمّ تقوده بهاتفك! |
| 5 | 16,2 – 20 s | Atelier robot, dès douze ans. | Robot workshop, ages twelve and up. | ورشة روبوت، من اثنتي عشرة سنة. |

L'adresse workshop‑diy.org n'est pas dite : elle ne tenait pas dans le dernier plan, et elle est déjà à l'écran sur chaque image.

## Fabrication

- Français et anglais : voix de synthèse **Piper**, locale et hors ligne, masculines : `fr_FR-tom-medium`, `en_US-ryan-medium`. Les modèles sont rangés dans `../../tools/voix-piper/` (avec leur mode d'emploi).
- Arabe : voix masculine **Hamed** (`ar-SA-HamedNeural`, Microsoft, arabe standard), générée en ligne avec `edge-tts` ; textes dans `video_src/voix/lines_ar_hamed.tsv`. C'est un usage non officiel du service de lecture d'Edge : à vérifier avant un usage commercial. L'ancienne voix Piper `ar_JO-kareem-medium` reste disponible ; les autres voix arabes essayées sont dans `essais-voix-ar/`.
- Textes envoyés à Piper : `video_src/voix/lines.tsv` (l'arabe vocalisé n'y sert qu'à Kareem), et « bientôt » y est écrit « bientot » (le moteur de phonèmes lit mal le « ô »).
- Mixage : `video_src/voix/mixvo.py`. La musique douce est baissée de 4 dB, puis de 10 dB de plus sous la voix ; la voix ressort de 6 à 8 dB. Niveau final : ‑14 LUFS, crête ‑2 dBFS. Voix seule : même script avec un fichier de silence à la place de la musique (`python3 mixvo.py silence.wav fr projet solo.wav 3.2`), aussi à ‑14 LUFS.

```
edge-tts --voice ar-SA-HamedNeural --text "هذا الروبوت غير موجود… بعد." --write-media ar_projet_1.mp3
printf '%s' "Ce robot n'existe pas… encore." | piper -m ../../tools/voix-piper/fr_FR-tom-medium.onnx -f fr_projet_1.wav --sentence-silence 0.18
python3 mixvo.py musique.wav fr projet mix_fr_projet.wav 3.7
```

---

*Robot quadrupède · powered by [workshop-diy.org](https://workshop-diy.org)*
