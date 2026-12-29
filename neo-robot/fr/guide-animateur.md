<img src="../../assets/logo_wdiy.svg" alt="workshop-diy" height="80">

# Robot NEO — guide de l'animateur

**powered by [workshop-diy.org](https://workshop-diy.org)**

**8 séances de 2 h · dès 14 ans · 2 jeunes par robot · 8 badges** — Carnet des jeunes : [atelier.md](atelier.md) · Dépôt du robot : [github.com/abourdim/4wd_camera_robot_neo](https://github.com/abourdim/4wd_camera_robot_neo)

---

> **À lire avant tout.** Aucun robot NEO n'a encore été monté. La carte passe les contrôles KiCad (ERC sans erreur, aucune piste manquante), les fichiers de fabrication JLCPCB sont prêts, et le firmware ESPHome **compile** avec ses 26 applis, mais rien n'a tourné sur du vrai matériel. **Tu dois monter un robot pilote complet, du début à la fin, avant d'animer ce club.** Ce pilote sert à valider la soudure des pièces traversantes, le montage, le temps de chaque séance et les applis.
> Les points à vérifier sur le pilote, dans `firmware/neo_apps.h` : le **sens de montage du gyroscope** (`IMU_FWD`, `IMU_LEFT`, `IMU_UP` : dans l'inclinomètre, nez levé = angle positif), l'**interruption des pare‑chocs sur IO13** (sans elle, l'appli *Arrêt d'urgence* affiche `--` au lieu du temps de réaction, mais l'arrêt marche), et les **seuils de la caméra** (suiveur de ligne, cartes de couleur), qui dépendent du sol et de la lumière de ta salle.
> Avec les jeunes, dis‑le comme une chance : « **Vous êtes les premiers testeurs** de NEO. Ce que vous allez observer va servir à l'améliorer. » Le journal de bord de chaque binôme est un vrai retour d'essai.

---

## 1. Objectifs

À la fin des 8 séances, chaque jeune sait :

- **souder** proprement des composants traversants, et reconnaître une soudure ratée (boule, grise, pont) ;
- **lire une carte électronique** : repères (R, C, J, SW, U), blocs (énergie, cerveau, moteurs, capteurs), sens des composants polarisés ;
- **expliquer le chemin d'un ordre**, du téléphone jusqu'au moteur, et le rôle du bus I²C ;
- **mener une expérience** : prédire, mesurer, comparer, expliquer ; distinguer un capteur précis d'un capteur exact ;
- **expliquer une boucle de régulation** (sentir → décider → agir) et la correction proportionnelle ;
- **écrire un programme** de quelques lignes et expliquer pourquoi les erreurs s'additionnent ;
- **présenter** son travail en 2 minutes.

---

## 2. Public et organisation

| | |
|---|---|
| Âge | dès 14 ans (collège, lycée, club, fablab) |
| Groupe | 10 jeunes en **5 binômes**, donc **5 robots** (le panier LCSC du dépôt est prévu pour 5) |
| Encadrement | 1 animateur + 1 adulte ; **au moins 1 adulte pour 8 jeunes aux postes de soudure** |
| Rythme | 1 séance de 2 h par semaine, 8 semaines |
| Prérequis | aucun |

### Ce que fait l'adulte, ce que font les jeunes

| L'adulte | Les jeunes |
|---|---|
| Commande les cartes avec les composants CMS déjà montés | Soudent toutes les pièces traversantes |
| Programme les 5 ESP32‑CAM, chacune avec **son propre nom** (§ 6) | Enfichent les modules et règlent les roues |
| Charge, met en place et retire les piles 18650 | Ne touchent jamais une pile hors du robot |
| Vérifie chaque carte avant la première mise sous tension | Contrôlent le sens des pièces avant de souder |
| Lance l'appli *Endurance de la batterie* entre deux séances | Analysent la courbe à la séance suivante |
| Valide les badges | Tiennent le journal de bord |

**Rôles dans le binôme :** un **faiseur** (soude, monte, pilote) et un **contrôleur** (vérifie, mesure, note). On échange à chaque séance, et au milieu des séances de soudure.

---

## 3. Le club en un coup d'œil

| Séance | Badge | Contenu | Applis |
|---|---|---|---|
| 1 | 🔥 Soudeur | Découverte de NEO, sécurité, 10 soudures d'essai | — |
| 2 | 🔌 Électronicien | Souder les pièces traversantes de la carte | — |
| 3 | 🔧 Monteur | Moteurs, roues, modules, premier allumage, réglage des roues | 10 |
| 4 | 📱 Pilote | Pilotage vidéo, chemin d'un ordre, sécurités | 1 à 5 |
| 5 | 🧪 Scientifique | Expériences de mesure | 6 à 9, 11, (12) |
| 6 | 🧭 Automaticien | Autonomie, régulation | 13 à 18 |
| 7 | 📷 Vision | Caméra et sécurité | 19 à 24 |
| 8 | 🏁 Ingénieur | Programme, défi final, présentation, quiz | 25, 26 |

```mermaid
flowchart LR
  subgraph Construire["Construire (séances 1 à 3)"]
    S1["🔥 Soudeur"] --> S2["🔌 Électronicien"] --> S3["🔧 Monteur"]
  end
  subgraph Vivre["Faire vivre (séances 4 à 8)"]
    S4["📱 Pilote"] --> S5["🧪 Scientifique"] --> S6["🧭 Automaticien"] --> S7["📷 Vision"] --> S8["🏁 Ingénieur"]
  end
  S3 --> S4
```

### Une séance type (2 h)

| Durée | Moment |
|---|---|
| 10 min | Accueil, rappel de la séance précédente, une question du quiz, les rôles du jour |
| 90 min | La mission (avec une pause de 5 min au milieu) |
| 10 min | Journal de bord, validation des badges |
| 10 min | Rangement : fers débranchés, piles retirées et rangées, robots sur l'étagère |

---

## 4. Comment NEO fonctionne

Le téléphone ne parle qu'au cerveau, l'ESP32‑CAM. Tout le reste passe par **deux fils**, le bus I²C (IO14 et IO15), où chaque puce a son adresse.

```mermaid
flowchart LR
  T["📱 Téléphone<br/>page web"] <-- "Wi‑Fi" --> C["🧠 ESP32‑CAM<br/>+ 📷 caméra"]
  C -- "bus I²C" --> P["PCA9685 · 0x40<br/>signaux des moteurs"]
  P --> D["4 × L9110S"] --> M["4 moteurs N20"]
  C -- "bus I²C" --> X["XL9535 · 0x20<br/>pare‑chocs, boutons,<br/>maintien de l'alimentation"]
  C -- "bus I²C" --> G["GY‑521 · 0x68<br/>gyroscope"]
  C -- "bus I²C" --> S["PCA9546A · 0x71<br/>aiguillage"] --> O["2 yeux OLED · 0x3C"]
  C -- "bus I²C" --> V["VL53L0X · 0x29<br/>distance laser"]
  C -- "IO12" --> N["24 NeoPixels"]
  C -- "IO2" --> B["Buzzer"]
```

- **Les deux yeux ont la même adresse** (0x3C) : l'aiguillage PCA9546A les branche l'un après l'autre. C'est une bonne question pour les plus curieux en séance 4.
- **Le capteur ultrason** HC‑SR04P (si tu le montes à la place du laser) envoie son écho sur IO4, la broche du flash de l'ESP32‑CAM : le flash clignote un peu pendant les mesures. C'est normal.
- **Le programme** est un firmware ESPHome : `firmware/4wd_camera_robot_neo.yaml` et les fichiers `neo_*.h`. Les 26 applis sont dans `neo_apps.h`, leur page dans `neo_apps_page.h`. La page du robot a deux boutons : **🎮 Drive pad** (pilotage) et **🔬 Apps** (les applis en français, anglais et arabe).
- **Les sécurités du robot** restent actives dans les applis : chute, pile faible, roues en l'air. Le freinage automatique à 12 cm, lui, est remplacé par celui de l'appli (évitement, stationnement, suivi).

---

## 5. Les 8 séances

### Séance 1 — Soudeur (2 h)

**But :** découvrir NEO, la sécurité, et réussir des soudures propres.
**Déroulé :** tour du robot pilote (5 min de démo : pilotage vidéo, radar, yeux) · carte d'identité avec le carnet · règles d'or (chaque jeune en cite deux) · démonstration de soudure au visualiseur ou en petit groupe · 10 soudures par jeune sur la carte d'essai.
**Script :** « La soudure, ce n'est pas de la colle : on chauffe le métal, et c'est le métal chaud qui fait fondre l'étain. »
**Erreurs fréquentes :** l'étain posé sur la panne au lieu de la pastille ; fer trop peu longtemps ; panne non nettoyée.
**Badge :** 3 belles soudures d'affilée (brillantes, en cône, sans pont).

### Séance 2 — Électronicien (2 h)

**But :** souder toutes les pièces traversantes, dans le bon sens.
**Déroulé :** jeu de piste des repères (10 min) · soudure dans l'ordre du carnet, des pièces basses aux pièces hautes · le contrôleur vérifie le sens **avant** chaque pièce ⚠️ · échange des rôles à mi‑séance.
**Réponses attendues :** on soude d'abord les pièces basses pour que la carte tienne à plat sur la table. On soude une seule broche d'un support, on vérifie qu'il est droit, puis les autres.
**Erreurs fréquentes :** buzzer ou condensateurs à l'envers ; supports de travers ; ponts entre broches des supports de l'ESP32‑CAM ; support de pile pas assez chauffé (grosses pastilles).
**Badge :** tout est soudé, l'adulte vérifie le sens de BZ1, C13, C14, et l'absence de pont à la loupe.
**Si un binôme est en retard :** l'adulte finit les supports de l'ESP32‑CAM avec lui en début de séance 3.

### Séance 3 — Monteur (2 h)

**But :** monter le robot, l'allumer, régler les roues.
**Déroulé :** moteurs et roues (40 min) · enfichage des modules (15 min) · **contrôle adulte, puis pile** · premier allumage · connexion à la page · appli 10 *Banc d'essai moteurs*, robot sur une boîte.
**Contrôle avant la pile :** aucun pont, condensateurs dans le bon sens, modules dans le bon sens, rien de métallique sous la carte. Mesure au multimètre qu'il n'y a pas de court‑circuit entre le + et le − de la pile.
**Réponses attendues :** une roue ne tourne pas à faible puissance à cause du frottement (zone morte). Le réglage *Wheels start turning at* compense cette zone morte.
**Erreurs fréquentes :** un moteur tourne à l'envers (fils inversés : on inverse son sens dans l'appli, pas besoin de dessouder) ; écrans à l'envers (réglage *Eyes and screens* de la page) ; module enfiché décalé d'une broche.
**Badge :** yeux allumés, 4 roues dans le bon sens, tableau de la zone morte rempli.

### Séance 4 — Pilote (2 h)

**But :** piloter, comprendre le chemin d'un ordre, tester les sécurités.
**Déroulé :** applis 1 à 5 · chasse à l'objet caché en pilotage vidéo · labo du temps de réaction.
**Réponses attendues :** le pare‑chocs est le plus rapide (il est câblé au robot), le téléphone le plus lent (Wi‑Fi, page web, puis robot). La vidéo a un retard visible : c'est la **latence**.
**Attention :** la vidéo d'un robot ne peut être regardée que par **un seul téléphone à la fois**.
**Badge :** objet retrouvé, trois temps de réaction notés.

### Séance 5 — Scientifique (2 h)

**But :** utiliser NEO comme instrument de mesure.
**Déroulé :** chaque binôme fait au moins 3 des expériences du carnet (applis 6, 7, 8, 9, 11) avec prédiction, mesure, comparaison, explication · début de séance : analyse de la courbe de l'appli 12, lancée par l'adulte pendant la semaine.
**Réponses attendues :** le laser mesure mal le verre (il passe à travers) et le tissu noir (il absorbe la lumière) ; l'ultrason mesure mal la mousse (elle absorbe le son). Le Wi‑Fi baisse derrière les murs et les objets métalliques. La tension de la pile baisse vite au début, puis lentement, puis vite à la fin.
**Matériel :** règle ou mètre, planche de bois, tissu noir, plaque de verre ou de plexiglas, mousse, lampe, livre et trousse, quadrillage au sol pour la carte du Wi‑Fi (scotch de peintre, cases de 50 cm).
**Badge :** 3 expériences complètes dans le journal.

### Séance 6 — Automaticien (2 h)

**But :** comprendre la boucle sentir → décider → agir.
**Déroulé :** démonstration de l'appli 13 · défis des applis 14 à 18 en rotation (un poste par appli) · labo de la ligne droite.
**Réponses attendues :** sans correction, NEO dévie parce que ses quatre moteurs ne sont jamais tout à fait identiques. Avec le gyroscope, il mesure sa rotation et corrige d'autant plus qu'il dévie (correction proportionnelle). Pour le carré, les petites erreurs de chaque virage s'additionnent.
**Matériel :** ruban de 3 m au sol, boîtes en carton (cibles, obstacles), mur dégagé.
**Badge :** stationnement à moins de 5 cm, et les deux mesures de la ligne droite.

### Séance 7 — Vision (2 h)

**But :** comprendre ce que « voit » une caméra, et utiliser NEO comme gardien.
**Déroulé :** circuit en ruban noir (applis 19) · parcours aux cartes de couleur (20) · le gardien et l'alarme (21, 22) · journal des chocs et timelapse (23, 24) en fond.
**Réponses attendues :** la caméra voit des pixels, chacun avec trois nombres (rouge, vert, bleu). Le suiveur cherche où sont les pixels sombres en bas de l'image. Une lumière qui change modifie tous les nombres : c'est pour ça qu'il marche moins bien près d'une fenêtre.
**Matériel :** ruban isolant noir sur un sol clair, cartes A5 rouge, verte, bleue, jaune.
**À savoir :** les photos (gardien, timelapse) restent dans la mémoire du robot, 20 au maximum, et sont perdues à l'extinction : faites‑les télécharger pendant la séance.
**Badge :** circuit bouclé, intrus photographié.

### Séance 8 — Ingénieur (2 h)

**But :** programmer, relever le défi final, présenter.
**Déroulé :** premier programme avec l'appli 26 (30 min) · comparaison avec l'appli 25 (15 min) · défi final (30 min) · présentations de 2 min (25 min) · quiz et remise des diplômes (20 min).
**Réponses du quiz :** 1. pour que la carte tienne à plat pendant qu'on soude · 2. deux fils partagés par plusieurs puces, chacune avec son adresse · 3. précis = toujours la même valeur, exact = la bonne valeur · 4. le gyroscope mesure la rotation et le programme corrige les moteurs · 5. des nombres (les pixels) · 6. chaque petite erreur (glissement, virage un peu trop long) s'ajoute aux suivantes.
**Le défi final :** une porte de 30 cm en carton, un virage, un parking face au mur. Chaque binôme choisit sa méthode et la justifie.
**Badge :** programme exécuté, défi tenté, présentation faite.

---

## 6. Préparation en amont

**6 à 8 semaines avant :**
- Commander les 5 cartes chez JLCPCB **avec les composants CMS déjà montés** (fichiers dans `kicad/production/`, étapes dans `docs/ordering/order_and_cost.html`). Le 10 décembre 2026, le dépôt estimait environ **95 $ par robot pour 5 robots**, hors TVA.
- Commander les pièces traversantes (panier LCSC pour 5 robots dans le dépôt), les modules, les moteurs, les roues et les piles 18650 **protégées**.
- Monter le **robot pilote** et noter tout ce qui coince.

**La semaine avant :**
- **Donner à chaque robot son propre nom.** Par défaut, tous les robots s'appellent `neo-robot` : à cinq dans la même salle, ils se marcheraient dessus. Programme chaque ESP32‑CAM avec un nom différent :
  ```
  esphome -s name neo-robot-1 run 4wd_camera_robot_neo.yaml
  ```
  puis `neo-robot-2`, etc. Les jeunes ouvrent ensuite `http://neo-robot-1.local`. Colle une étiquette avec le numéro sur chaque robot.
- Mettre le Wi‑Fi de la salle dans `firmware/secrets.yaml` avant de programmer. Idéal : **un routeur dédié** au club, pour que cinq vidéos ne saturent pas le Wi‑Fi de l'établissement.
- Programmer une ESP32‑CAM : elle n'a pas de bouton reset relié à la carte, donc il faut **maintenir BOOT** (SW1) en la mettant sous tension. `./launch.sh robot` dans le dossier `firmware/` fait tout le reste.
- Charger les piles, les ranger dans une boîte ignifuge.
- Imprimer les carnets, les journaux de bord et les diplômes.

**Avant chaque séance :** vérifier les fers et les pannes, l'extracteur, les piles chargées, le matériel de la séance (§ 5).

---

## 7. Sécurité

- **Fers à souder :** toujours sur leur support, thermostatés à 330 °C, débranchés au rangement. Jamais passés de main en main.
- **Lunettes** pour souder et couper les pattes. Cheveux longs attachés. Pas de boisson sur les tables de soudure.
- **Fumées :** extracteur allumé, salle aérée, étain **sans plomb**, lavage des mains après la soudure.
- **Piles lithium 18650 :** uniquement des piles **protégées**. C'est l'adulte qui les met et les retire. Jamais de métal entre les bornes. Une pile qui chauffe ou gonfle va dans le bac à sable, loin de tout. Les piles sont retirées des robots à la fin de chaque séance.
- **Robots en mouvement :** doigts hors des roues ; robot sur une boîte pour les tests de moteurs ; zone de roulage dégagée, sans escalier.
- **Pas de mot de passe :** la page d'un robot n'a pas de mot de passe. Toute personne sur le même Wi‑Fi peut le piloter et voir sa caméra. Un routeur dédié règle le problème ; sinon, rappelle aux jeunes de ne pas filmer les autres sans leur accord.
- **Images :** photos et vidéos des jeunes uniquement avec l'accord écrit des parents.

---

## 8. Matériel

### Par robot (un kit par binôme)

| Pièce | Quantité |
|---|---|
| Carte NEO, CMS déjà montés | 1 |
| Pièces traversantes (buzzer, capteur de lumière, 4 interrupteurs, barrettes, supports, bornier, support 18650, 2 condensateurs 4700 µF) | 1 sachet |
| ESP32‑CAM (AI‑Thinker, caméra OV2640) | 1 |
| Écran OLED 0,96 pouce | 2 |
| GY‑521 (gyroscope MPU‑6050) | 1 |
| VL53L0X **ou** HC‑SR04P, avec sa rehausse | 1 |
| Moteur N20 3 V, avec support | 4 |
| Roue de 43 mm | 4 |
| Pile 18650 protégée | 1 (+ 1 de rechange) |
| Visserie | 1 sachet |

### Matériel commun

| Matériel | Quantité |
|---|---|
| Postes de soudure : fer thermostaté, support, laine de laiton, lunettes, tapis | 5 |
| Étain sans plomb, tresse à dessouder, pince coupante, pince plate | 5 de chaque |
| Extracteur de fumée | 1 à 5 |
| Cartes d'essai (perfboard + 10 résistances) | 10 |
| Multimètre | 2 |
| Chargeur 18650 et boîte ignifuge | 1 |
| Câble USB‑C (recharge) | 5 |
| Routeur Wi‑Fi dédié | 1 |
| Ruban isolant noir, scotch de peintre, mètre, cartons, cartes de couleur | — |

---

## 9. Dépannage

| Symptôme | Cause probable | Solution |
|---|---|---|
| Rien ne s'allume | Pile vide ou à l'envers, interrupteur | Vérifier la pile, la recharger (LED rouge puis verte) |
| Les yeux restent noirs | Écran enfiché après l'allumage, ou décalé | Éteindre, enficher correctement, rallumer : les écrans ne sont cherchés qu'au démarrage |
| Yeux à l'envers, gauche et droite inversés | Sens de montage des écrans | Réglages *Eyes and screens* de la page |
| Une roue tourne à l'envers | Fils du moteur inversés | Inverser son sens (appli 10 ou groupe *Wheel setup*) |
| Les roues grognent sans tourner à faible vitesse | Zone morte | Monter *Wheels start turning at* |
| Le robot redémarre quand les moteurs démarrent | Pile faible | Pile chargée |
| La page ne s'ouvre pas | Pas sur le même Wi‑Fi, ou deux robots avec le même nom | Même Wi‑Fi ; un nom par robot (§ 6) ; à défaut, le réseau de secours « <nom du robot> fallback » |
| Pas d'image | Un autre téléphone regarde déjà la vidéo, ou nappe de la caméra | Un seul spectateur à la fois ; *Camera: try again*, puis vérifier la nappe |
| Dévie avec la correction du gyroscope | Une roue réglée à l'envers | Refaire le réglage des roues |
| Le suiveur de ligne se perd | Lumière, sol trop sombre ou brillant | Sol clair et mat, éclairage régulier |

---

## 10. Pour aller plus loin

- **Les démos du robot** (bouton USER1 ou page du robot) : explorateur, garde, suivre, garder la distance, tortue (`REPEAT 4 [F30 R90]`).
- **Lire le code :** ouvrir `neo_apps.h`, trouver la correction du gyroscope (`kp = 0.02f` dans `HeadingHold`) et la changer. Que se passe‑t‑il si elle est trop forte ? trop faible ?
- **Les données :** importer les CSV dans un tableur et tracer les courbes ; comparer les robots entre eux.
- **Un projet de binôme** pour une 9e séance : une nouvelle expérience, une nouvelle mission, ou une amélioration de NEO à proposer sur le dépôt.

---

*Robot NEO · powered by [workshop-diy.org](https://workshop-diy.org)*
