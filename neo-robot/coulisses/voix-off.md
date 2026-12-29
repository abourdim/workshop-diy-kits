<img src="../../assets/logo_wdiy.svg" alt="workshop-diy" height="80">

# Robot NEO — textes de la voix off

**powered by [workshop-diy.org](https://workshop-diy.org)**

Voix masculine, tutoiement. Trois versions de chaque vidéo, dans `../videos/<fr|en|ar>/` : **musique** (`teaser_<fr|en|ar>_9x16.mp4`), **musique + voix** (`teaser_<fr|en|ar>_voix_9x16.mp4`) et **voix seule** (`teaser_<fr|en|ar>_voixseule_9x16.mp4`), et les mêmes pour `teaser_enfants_<fr|en|ar>`. En arabe, la voix lit tout le texte de l'écran et chaque mot s'allume quand il est dit ; en français et en anglais, une phrase par plan, et le reste est à l'écran. Aucun NEO n'a encore roulé : on dit « sois parmi les premiers testeurs », jamais « il roule ».

## Vidéo projet

| Plan | Temps | Écran | Voix (العربية) | En français |
|---|---|---|---|---|
| 1 | 0 – 2,7 s | NEO، روبوت بكاميرا! | نيو، روبوت بكاميرا! | NEO, un robot avec une caméra ! |
| 2 | 2,7 – 7,7 s | 4 عجلات، 24 ضوءًا، وعينان! | أربع عجلات، أربعة وعشرون ضوءًا، وعينان! | 4 roues, 24 lumières et deux yeux ! |
| 3 | 7,7 – 11,2 s | 26 تطبيقًا على هاتفك! | ستة وعشرون تطبيقًا على هاتفك! | 26 applis sur ton téléphone ! |
| 4 | 11,2 – 15,2 s | يقيس، ويقرر، ويتحرك وحده! | يقيس، ويقرر، ويتحرك وحده! | Il mesure, décide et bouge tout seul ! |
| 5 | 15,2 – 20 s | مشروع جديد: كن من أوائل المختبِرين! | مشروع جديد: كن من أوائل المختبِرين! | Nouveau projet : sois parmi les premiers testeurs ! |

## Vidéo jeunes (dès 14 ans)

| Plan | Temps | Écran | Voix (العربية) | En français |
|---|---|---|---|---|
| 1 | 0 – 3,2 s | من سنّ 14: ابنِ روبوتك بكاميرا! | من سنّ الرابعة عشرة: ابنِ روبوتك بكاميرا! | Dès 14 ans : construis ton robot à caméra ! |
| 2 | 3,2 – 6,2 s | تلحم لوحته، وتركّبه بنفسك! | تلحم لوحته، وتركّبه بنفسك! | Tu soudes sa carte et tu le montes toi-même ! |
| 3 | 6,2 – 9,2 s | تقيس، وتجرّب، وتبرمجه! | تقيس، وتجرّب، وتبرمجه! | Tu mesures, tu testes, tu le programmes ! |
| 4 | 9,2 – 12,2 s | 26 تطبيقًا علميًا! | ستة وعشرون تطبيقًا علميًا! | 26 applis scientifiques ! |
| 5 | 12,2 – 20 s | نادي الروبوتات، 8 حصص! امسح الرمز | نادي الروبوتات، ثماني حصص! امسح الرمز! | Club robots, 8 séances ! Scanne le QR code ! |

## Vidéos en français

Une phrase par plan ; la phrase commence environ 0,3 s après le changement de plan (0 / 4,2 / 8,2 / 12,2 / 16,2 s).

| Plan | Vidéo projet : écran | Vidéo projet : voix | Vidéo jeunes : écran | Vidéo jeunes : voix |
|---|---|---|---|---|
| 1 | NEO, un robot à caméra. | Néo, un robot avec une caméra. | Tu as 14 ans ? Construis ton robot ! | Tu as quatorze ans ? Construis ton robot ! |
| 2 | 4 roues, 24 LED, deux yeux. | Quatre roues, et deux yeux. | Tu soudes sa carte, tu le montes. | Tu soudes sa carte, et tu le montes. |
| 3 | 26 applis sur ton téléphone. | Vingt-six applis, sur ton téléphone. | Tu mesures, tu programmes. | Tu mesures, tu testes, tu programmes. |
| 4 | Il mesure, décide, et bouge seul. | Il mesure, il décide, et il bouge seul. | 26 applis scientifiques ! | Vingt-six applis scientifiques ! |
| 5 | Premier tour de roue, bientôt. | Premier tour de roue, bientôt. | Club robots, dès 14 ans. | Club robots, dès quatorze ans ! |

## Vidéos en anglais

| Plan | Vidéo projet : écran | Vidéo projet : voix | Vidéo jeunes : écran | Vidéo jeunes : voix |
|---|---|---|---|---|
| 1 | NEO, a camera robot. | NEO, a robot with a camera. | Are you 14? Build your robot! | Are you fourteen? Build your robot! |
| 2 | 4 wheels, 24 LEDs, two eyes. | Four wheels, and two eyes. | Solder its board, build it yourself. | Solder its board, and build it yourself. |
| 3 | 26 apps on your phone. | Twenty-six apps, on your phone. | Measure, and program. | Measure, test, and program. |
| 4 | It measures, decides, and moves alone. | It measures, it decides, and it moves on its own. | 26 science apps! | Twenty-six science apps! |
| 5 | First drive, coming soon. | First drive, coming soon. | Robot club, ages 14 and up. | Robot club, ages fourteen and up! |

L'adresse du dépôt, sur la fin de la vidéo projet, n'est pas dite : elle est à l'écran. Le QR code de la vidéo jeunes ouvre le carnet interactif en arabe.

## Fabrication

- Français et anglais : voix de synthèse **Piper** `fr_FR-tom-medium` et `en_US-ryan-medium`, locales et hors ligne ; les modèles sont dans `../../tools/voix-piper/` (pas dans git, voir son mode d'emploi).
- Arabe : voix masculine **Hamed** (`ar-SA-HamedNeural`, Microsoft, arabe standard), générée en ligne avec `edge-tts`, vitesse +15 %. C'est un usage non officiel du service de lecture d'Edge : à vérifier avant un usage commercial.
- Musique : le style doux (nappes, piano électrique, kalimba, basse au doigt, shaker), plans calés sur la voix et sur les temps forts.
- Mixage : la musique baisse sous la voix ; niveau final −14 LUFS. Voix seule : même mixage sans musique.
- Images (`video_src/img/`) : `robot.png`, `carte.png` et `modules.png` sont les rendus 3D KiCad du dépôt du robot (marqués « صورة ثلاثية الأبعاد », image 3D) ; `telephone.png` / `telephone_fr.png` / `telephone_en.png` sont la vraie page des 26 applis du firmware, en arabe, en français et en anglais ; `labo.png` / `labo_fr.png` / `labo_en.png` sont le labo radar du carnet interactif (marqué « simulation »).

Chaque vidéo se régénère depuis son fichier json avec le skill `arabic-teaser` :

```
S=~/.claude/skills/arabic-teaser/scripts
cd video_src
python3 $S/ar_video.py teaser_ar.json ../../videos/ar --plan      # temps de chaque mot (quelques secondes)
python3 $S/ar_video.py teaser_ar.json ../../videos/ar --stills    # planche d'images (~1 min)
python3 $S/ar_video.py teaser_ar.json ../../videos/ar             # les 3 vidéos (~10 min)
```

En français et en anglais (`teaser_en.json`, `../../videos/en`), avec le skill `skill-kit-atelier` :

```
K=~/.claude/skills/skill-kit-atelier/scripts
export PIPER_MODELS=../../../tools/voix-piper
python3 $K/make_video.py teaser_fr.json ../../videos/fr --fps 5   # brouillon (~1 min)
python3 $K/make_video.py teaser_fr.json ../../videos/fr           # final, 30 i/s (~5 min)
```

---

*Robot NEO · powered by [workshop-diy.org](https://workshop-diy.org)*
