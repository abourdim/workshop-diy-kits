<img src="../../assets/logo_wdiy.svg" alt="workshop-diy" height="80">

# Robot NEO — textes de la voix off

**powered by [workshop-diy.org](https://workshop-diy.org)**

Voix masculine, tutoiement. Trois versions de chaque vidéo, dans `../videos/ar/` : **musique** (`teaser_ar_9x16.mp4`), **musique + voix** (`teaser_ar_voix_9x16.mp4`) et **voix seule** (`teaser_ar_voixseule_9x16.mp4`), et les mêmes pour `teaser_enfants_ar`. La voix lit tout le texte de l'écran, et chaque mot s'allume quand il est dit. Aucun NEO n'a encore roulé : on dit « sois parmi les premiers testeurs », jamais « il roule ». Les versions française et anglaise viendront ensuite.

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

L'adresse du dépôt, sur la fin de la vidéo projet, n'est pas dite : elle est à l'écran. Le QR code de la vidéo jeunes ouvre le carnet interactif en arabe.

## Fabrication

- Voix masculine **Hamed** (`ar-SA-HamedNeural`, Microsoft, arabe standard), générée en ligne avec `edge-tts`, vitesse +15 %. C'est un usage non officiel du service de lecture d'Edge : à vérifier avant un usage commercial.
- Musique : le style doux (nappes, piano électrique, kalimba, basse au doigt, shaker), plans calés sur la voix et sur les temps forts.
- Mixage : la musique baisse sous la voix ; niveau final −14 LUFS. Voix seule : même mixage sans musique.
- Images (`video_src/img/`) : `robot.png`, `carte.png` et `modules.png` sont les rendus 3D KiCad du dépôt du robot (marqués « صورة ثلاثية الأبعاد », image 3D) ; `telephone.png` est la vraie page des 26 applis du firmware, en arabe ; `labo.png` est le labo radar du carnet interactif (marqué « محاكاة », simulation).

Chaque vidéo se régénère depuis son fichier json avec le skill `arabic-teaser` :

```
S=~/.claude/skills/arabic-teaser/scripts
cd video_src
python3 $S/ar_video.py teaser_ar.json ../../videos/ar --plan      # temps de chaque mot (quelques secondes)
python3 $S/ar_video.py teaser_ar.json ../../videos/ar --stills    # planche d'images (~1 min)
python3 $S/ar_video.py teaser_ar.json ../../videos/ar             # les 3 vidéos (~10 min)
```

---

*Robot NEO · powered by [workshop-diy.org](https://workshop-diy.org)*
