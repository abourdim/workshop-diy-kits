<img src="../../assets/logo_wdiy.svg" alt="workshop-diy" height="80">

# Robot hexapode — textes de la voix off

**powered by [workshop-diy.org](https://workshop-diy.org)**

Voix masculine, ton chaleureux et posé, tutoiement. Vidéos (dans `../videos/<fr|en|ar>/`) : `teaser_<fr|en|ar>_voix_9x16.mp4` et `teaser_enfants_<fr|en|ar>_voix_9x16.mp4` (les versions sans voix restent à côté). Versions **voix seule**, sans musique : `teaser_<fr|en|ar>_voixseule_9x16.mp4` et `teaser_enfants_<fr|en|ar>_voixseule_9x16.mp4`. Une phrase par plan ; chaque plan dure 4 s (le dernier 3,8 s), la phrase commence environ 0,3 s après le changement de plan. Le robot n'a pas encore marché : on dit « premiers pas, bientôt », jamais « il marche ».

## Vidéo projet

| Plan | Temps | Français | English | العربية |
|---|---|---|---|---|
| 1 | 0 – 4,2 s | Six pattes, et seulement six moteurs. | Six legs, and only six motors. | ست أرجل، وستة محركات فقط. |
| 2 | 4,2 – 8,2 s | Sa carte électronique est conçue. | Its circuit board is designed. | لوحته الإلكترونية مصممة. |
| 3 | 8,2 – 12,2 s | Il penche pour lever ses pattes. | It tilts to lift its legs. | يميل ليرفع أرجله. |
| 4 | 12,2 – 16,2 s | Et tu le pilotes depuis ton téléphone. | And you drive it from your phone. | وتقوده من هاتفك. |
| 5 | 16,2 – 20 s | Premiers pas, bientôt. | First steps, coming soon. | الخطوات الأولى، قريبًا. |

## Vidéo enfants

| Plan | Temps | Français | English | العربية |
|---|---|---|---|---|
| 1 | 0 – 4,2 s | Tu as douze ans ? Construis un robot à six pattes ! | Are you twelve? Build a six-legged robot! | عمرك اثنتا عشرة سنة؟ اصنع روبوتًا بست أرجل! |
| 2 | 4,2 – 8,2 s | Avec un vrai cerveau électronique. | With a real electronic brain. | بعقل إلكتروني حقيقي. |
| 3 | 8,2 – 12,2 s | Tu l'assembles pièce par pièce… | You build it piece by piece… | تركّبه قطعة قطعة… |
| 4 | 12,2 – 16,2 s | …puis tu le pilotes avec un téléphone ! | …then you drive it with a phone! | ثم تقوده بهاتفك! |
| 5 | 16,2 – 20 s | Atelier robot, dès douze ans. | Robot workshop, ages twelve and up. | ورشة روبوت، من اثنتي عشرة سنة. |

L'adresse workshop‑diy.org et le lien du dépôt ne sont pas dits : ils sont à l'écran.

## Fabrication

- Français et anglais : voix de synthèse **Piper**, locale et hors ligne, masculines : `fr_FR-tom-medium`, `en_US-ryan-medium`. Les modèles sont rangés dans `../../tools/voix-piper/` (avec leur mode d'emploi).
- Arabe : voix masculine **Hamed** (`ar-SA-HamedNeural`, Microsoft, arabe standard), générée en ligne avec `edge-tts`. C'est un usage non officiel du service de lecture d'Edge : à vérifier avant un usage commercial.
- Musique : le style doux (`music.py doux` : nappes, piano électrique, kalimba, basse au doigt, shaker), 120 BPM, plans calés sur les temps forts.
- Mixage : la musique est baissée de 4 dB, puis de 10 dB de plus sous la voix ; la voix ressort de 6 à 8 dB. Niveau final : −14 LUFS, crête −2 dBFS. Voix seule : même mixage sans musique, aussi à −14 LUFS.
- Images : `video_src/img/`. Les vues du robot viennent de `video_src/capture_robot.html` (le viewer 3D avec fond transparent et des poses fixes : trois‑quarts, de face penché, en plein pas, éclaté) ; le téléphone de `video_src/capture_phone.html` (la vraie page de pilotage du firmware) ; la carte est le rendu KiCad du dépôt, détouré.

Chaque vidéo se régénère depuis son fichier json (`video_src/teaser_<fr|en|ar>.json`, `video_src/teaser_enfants_<fr|en|ar>.json`) avec le script du skill `skill-kit-atelier` :

```
python3 make_video.py video_src/teaser_enfants_fr.json ../videos/fr --fps 5   # brouillon (~1 min)
python3 make_video.py video_src/teaser_enfants_fr.json ../videos/fr           # final, 30 i/s (~5 min)
```

Si `piper` et `edge-tts` ne sont pas dans le PATH : `PIPER=/chemin/vers/piper EDGE_TTS=/chemin/vers/edge-tts PIPER_MODELS=../../tools/voix-piper`.

---

*Robot hexapode · powered by [workshop-diy.org](https://workshop-diy.org)*
