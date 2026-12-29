<img src="../../assets/logo_wdiy.svg" alt="workshop-diy" height="80">

# Robot NEO — carnet de missions

**powered by [workshop-diy.org](https://workshop-diy.org)**

**Club robotique · 8 séances de 2 h · dès 14 ans · 2 jeunes par robot**

> Le guide pour les adultes est [guide-animateur.md](guide-animateur.md). Le code, la carte et les plans du robot sont sur [github.com/abourdim/4wd_camera_robot_neo](https://github.com/abourdim/4wd_camera_robot_neo).

**Mission : construire un robot à caméra de A à Z, puis t'en servir comme d'un vrai laboratoire.** Pendant huit séances, ton binôme devient un bureau d'études : tu soudes la carte, tu montes le robot, tu le pilotes, puis tu mesures, tu le rends autonome et tu le programmes avec ses 26 applis.

> 🧪 **Secret d'ingénieur :** NEO est tout neuf. Sa carte est dessinée et son programme est écrit, mais personne n'a encore monté de NEO ni testé ses applis sur un vrai robot. Tu fais partie des premiers testeurs : ce que tu observes va servir à l'améliorer. Note tout dans ton **journal de bord**.

```mermaid
flowchart LR
  subgraph Construire
    S1["🔥 1. Soudeur"] --> S2["🔌 2. Électronicien"] --> S3["🔧 3. Monteur"]
  end
  subgraph Faire vivre
    S4["📱 4. Pilote"] --> S5["🧪 5. Scientifique"] --> S6["🧭 6. Automaticien"] --> S7["📷 7. Vision"] --> S8["🏁 8. Ingénieur"]
  end
  S3 --> S4
```

À la fin de chaque séance, un adulte vérifie ton travail et tu gagnes un **badge**. Les 8 badges = le **diplôme d'ingénieur robotique NEO**.

**Dans ton binôme, les rôles tournent à chaque séance :** l'un **fait** (il soude, monte, pilote), l'autre **contrôle** (il vérifie, mesure, note dans le journal de bord). À la séance suivante, on échange.

---

## 🔥 Séance 1 — Soudeur

*Découvre NEO, ses pièces, les règles de sécurité, et apprends à faire une belle soudure.*

### Carte d'identité

| | |
|---|---|
| Nom | NEO, robot à quatre roues motrices avec caméra |
| Taille | une carte de 13,5 cm × 15,8 cm, à peu près une boîte de CD. **La carte est aussi le châssis.** |
| Cerveau | un ESP32‑CAM : un petit ordinateur avec Wi‑Fi et caméra |
| Muscles | 4 moteurs N20 (3 V), un par roue, et 4 roues de 43 mm |
| Yeux | 2 écrans OLED de 0,96 pouce |
| Lumières | 24 LED de couleur (NeoPixels), en 4 anneaux, un autour de chaque roue |
| Sens | un capteur de distance (laser VL53L0X ou ultrason HC‑SR04P), un gyroscope et accéléromètre (GY‑521), un capteur de lumière, 4 pare‑chocs |
| Voix | un buzzer |
| Énergie | une pile rechargeable 18650 (3,0 à 4,2 V), rechargée par une prise USB‑C |
| Télécommande | ton téléphone, par Wi‑Fi : page `http://neo-robot-1.local` (le numéro est sur l'étiquette de ton robot) |

### NEO vu du dessus

```mermaid
flowchart TB
  subgraph Avant["⬆️ l'avant"]
    direction LR
    FL["🛞 Roue avant gauche<br/>+ anneau de LED"] ~~~ Y["👀 2 yeux OLED<br/>📏 capteur de distance"] ~~~ FR["🛞 Roue avant droite<br/>+ anneau de LED"]
  end
  subgraph Milieu["le milieu"]
    direction LR
    G["🧭 Gyroscope"] ~~~ C["🧠 ESP32‑CAM<br/>📷 caméra"] ~~~ BZ["🔊 Buzzer"]
  end
  subgraph Arriere["l'arrière"]
    direction LR
    RL["🛞 Roue arrière gauche<br/>+ anneau de LED"] ~~~ P["🔋 Pile 18650<br/>🔌 USB‑C"] ~~~ RR["🛞 Roue arrière droite<br/>+ anneau de LED"]
  end
  Avant ~~~ Milieu ~~~ Arriere
```

| Bloc de la carte | Ce qu'il fait |
|---|---|
| Énergie | La pile, sa recharge USB‑C (LED rouge = en charge, verte = pleine), l'interrupteur. |
| Cerveau | L'ESP32‑CAM : il crée la page web, filme, décide. |
| Muscles | Une puce (PCA9685) fabrique les signaux des moteurs, quatre pilotes (L9110S) donnent le courant aux moteurs. |
| Sens | Les capteurs envoient leurs mesures au cerveau par deux fils seulement : le bus **I²C**. |
| Expression | Les yeux, les LED et le buzzer : NEO montre ce qu'il fait. |

### Les règles d'or

1. 🔥 Le fer est **toujours sur son support**. On ne le passe jamais de main en main. Il chauffe à 330 °C.
2. 👓 **Lunettes** pour souder et pour couper les pattes. On coupe vers la table, pas vers le visage.
3. 💨 L'extracteur de fumée est allumé. On se lave les mains après avoir soudé.
4. 🔋 La pile, c'est **l'adulte** qui la met, une fois la carte vérifiée. Si elle chauffe ou gonfle : on prévient tout de suite.
5. 🖐️ Doigts hors des roues quand les moteurs sont alimentés.

### Labo 1 · La belle soudure

Sur la carte d'essai, fais **10 soudures**. Pour chacune : 1) chauffe la pastille **et** la patte ensemble 2 secondes, 2) apporte l'étain sur la pastille (pas sur le fer), 3) retire l'étain, puis le fer.

| Ma soudure est… | Ce que ça veut dire | Je corrige |
|---|---|---|
| Brillante, en forme de petit volcan | ✅ Parfaite | Rien ! |
| En boule, posée sur la pastille | Pas assez chauffée | Je rechauffe en tenant le fer plus longtemps |
| Grise, granuleuse | Elle a bougé en refroidissant | Je rechauffe sans bouger |
| Qui touche la voisine | Un **pont** : court‑circuit ! | Tresse à dessouder |

🏅 **Badge Soudeur :** l'adulte valide 3 belles soudures d'affilée.

---

## 🔌 Séance 2 — Électronicien

*Soude toutes les pièces traversantes de ta carte, dans le bon ordre et dans le bon sens.*

Les toutes petites pièces (les composants **CMS**, montés en surface) sont déjà soudées par l'usine. Toi, tu soudes les pièces **traversantes** : leurs pattes passent à travers la carte.

### Jeu de piste · Lis ta carte

Chaque pièce a un **repère** imprimé sur la carte : une lettre et un numéro. Trouve : `BZ1` (buzzer), `BT1` (support de pile), `J12` (prise du gyroscope), `SW6` (un pare‑chocs), `C13` (un gros condensateur). La lettre dit le type : **R** résistance, **C** condensateur, **J** prise, **SW** interrupteur, **U** puce.

### L'ordre de soudure : des plus basses aux plus hautes

| Ordre | Pièce | Repères | ⚠️ |
|---|---|---|---|
| 1 | Buzzer | BZ1 | **Sens** : le + du buzzer sur le + de la carte |
| 2 | Capteur de lumière | R78 | |
| 3 | 4 interrupteurs pare‑chocs | SW6 à SW9 | Bien à plat |
| 4 | Barrettes mâles (servos) | J5, J19 à J22 | |
| 5 | Supports femelles : yeux, gyroscope, capteur, ESP32‑CAM | J10, J11, J12, J23 ou J24, supports U1 | Souder **une** broche, vérifier qu'il est droit, puis les autres |
| 6 | Bornier à vis | J3 | |
| 7 | Support de pile 18650 | BT1 | Grosses pastilles : chauffer plus longtemps |
| 8 | 2 gros condensateurs | C13, C14 | **Sens obligatoire** : la bande « − » du côté « − » |

### Labo 2 · Pourquoi le sens compte

Un condensateur électrolytique monté à l'envers peut **chauffer et éclater**. Un buzzer à l'envers reste muet. Le contrôleur du binôme vérifie le sens de **chaque** pièce marquée ⚠️ **avant** que le soudeur ne soude.

🏅 **Badge Électronicien :** toutes les pièces soudées, l'adulte vérifie le sens du buzzer et des condensateurs, et qu'aucune soudure ne fait de pont.

---

## 🔧 Séance 3 — Monteur

*Monte les moteurs et les roues, enfiche les modules, et réveille NEO pour la première fois.*

### Montage

1. Fixe les 4 moteurs N20 sur leurs supports, sous la carte.
2. Étame les fils des moteurs, puis soude‑les sur leurs pastilles (J6, J8, J15, J17).
3. Mets les 4 roues. Elles doivent tourner librement à la main.
4. Enfiche les modules, **sans forcer et dans le bon sens** : l'ESP32‑CAM (déjà programmée par l'adulte), les deux yeux OLED, le gyroscope GY‑521, le capteur de distance sur sa rehausse.
5. **Stop.** L'adulte vérifie tout, puis met la pile.

### Le réveil

Allume l'interrupteur (ou, si ta carte a un bouton marche, garde‑le appuyé jusqu'aux quatre notes) : les yeux de NEO s'ouvrent, ses anneaux s'allument. Sur ton téléphone, connecte‑toi au Wi‑Fi du club et ouvre `http://neo-robot-1.local` (avec le numéro de ton robot).

### Labo 3 · Le banc d'essai des moteurs (appli 10)

**NEO sur une boîte, roues en l'air.** Ouvre la page, bouton **🔬 Apps**, puis *Banc d'essai moteurs*. Pour chaque roue :
- elle tourne vers l'avant ? Sinon, inverse son sens ;
- monte la puissance pas à pas : à partir de combien de % la roue commence‑t‑elle à tourner ? C'est la **zone morte**.

| Roue | Sens OK ? | Démarre à … % |
|---|---|---|
| Avant gauche | | |
| Avant droite | | |
| Arrière gauche | | |
| Arrière droite | | |

🤔 Pourquoi une roue ne tourne‑t‑elle pas à 5 % ? *(indice : le frottement)*

🏅 **Badge Monteur :** les yeux s'allument, les 4 roues tournent dans le bon sens, le tableau est rempli.

---

## 📱 Séance 4 — Pilote

*Pilote NEO avec la caméra, comprends le chemin d'un ordre, et teste ses sécurités.*

### Le chemin d'un ordre

```mermaid
flowchart LR
  T["📱 Ton doigt<br/>sur le joystick"] -- Wi‑Fi --> C["🧠 ESP32‑CAM"]
  C -- "I²C" --> P["PCA9685<br/>signaux"]
  P --> D["L9110S<br/>courant"]
  D --> M["⚙️ Moteur"]
  K["📷 Caméra"] --> C
  C -- "vidéo Wi‑Fi" --> T
```

### Les applis de la séance

| Appli | Ta mission |
|---|---|
| 1 · Pilotage vidéo | Pars d'une pièce, retrouve un objet caché en ne regardant **que** l'écran. |
| 2 · Tableau de bord | Trouve chaque capteur : batterie, distance, angles, lumière, Wi‑Fi. Note les unités. |
| 3 · Écrans d'état | Lis l'adresse et la batterie sur les yeux de NEO. |
| 4 · Feux de voiture | Fais apparaître clignotants, feux stop, phares et feu de recul. |
| 5 · Arrêt d'urgence | Coupe NEO avec un pare‑chocs, un bouton, puis le téléphone. |

### Labo 4 · Le temps de réaction

Avec l'appli 5, compare le temps de réaction des trois arrêts : pare‑chocs, bouton, téléphone. Lequel est le plus rapide ? Pourquoi le téléphone est‑il plus lent ? *(indice : le chemin d'un ordre)*

| Arrêt | Essai 1 | Essai 2 | Essai 3 |
|---|---|---|---|
| Pare‑chocs | | | |
| Bouton | | | |
| Téléphone | | | |

> NEO a ses propres sécurités : il freine devant un obstacle à 12 cm, s'arrête s'il tombe ou si la pile est trop faible, et coupe tout s'il ne reçoit plus d'ordre pendant 1 seconde.

🏅 **Badge Pilote :** l'objet caché est retrouvé, les trois temps de réaction sont notés.

---

## 🧪 Séance 5 — Scientifique

*Utilise NEO comme un instrument de mesure : prédis, mesure, compare.*

La méthode du scientifique : **1. je prédis, 2. je mesure, 3. je compare, 4. j'explique.** Chaque appli peut télécharger ses mesures en **CSV** pour un tableur.

| Appli | Expérience | Ma prédiction | Mon résultat |
|---|---|---|---|
| 6 · Test du capteur de distance | Compare le capteur à une règle sur du bois, du tissu noir, du verre, de la mousse | | |
| 7 · Enregistreur de lumière | Trace la lumière quand tu couvres le capteur, allumes une lampe, ouvres un volet | | |
| 8 · Inclinomètre | Mesure la pente d'un livre posé sur une trousse, puis d'une rampe | | |
| 9 · Carte du Wi‑Fi | Porte NEO de case en case : où le signal est‑il le plus faible ? | | |
| 11 · Test de vitesse | Mesure la vitesse de NEO à 40 %, 70 % et 100 % | | |

### Labo 5 · Le capteur se trompe‑t‑il ?

Un capteur peut être **précis** (il donne toujours la même valeur) sans être **exact** (la bonne valeur). Avec l'appli 6, mesure 5 fois la même distance sur le tissu noir. Les 5 valeurs sont‑elles proches ? Proches de la règle ?

> 🔋 L'appli 12 *Endurance de la batterie* dure longtemps : l'adulte la lance pendant la semaine, et tu analyses la courbe de tension au début de la séance suivante.

🏅 **Badge Scientifique :** 3 expériences au moins avec prédiction, résultat et explication.

---

## 🧭 Séance 6 — Automaticien

*Rends NEO autonome : il sent, il décide, il agit, sans toi.*

```mermaid
flowchart LR
  S["👁️ Je sens<br/>capteur"] --> D["🧠 Je décide<br/>seuil, calcul"] --> A["⚙️ J'agis<br/>moteurs"]
  A -- "le monde change" --> S
```

Cette boucle tourne **50 fois par seconde** dans NEO.

| Appli | Défi |
|---|---|
| 13 · Évitement d'obstacles | Traverse la salle sans rien toucher |
| 14 · Aide au stationnement | Gare NEO le plus près possible d'un mur sans le toucher |
| 15 · Ligne droite | 3 m sur un ruban, **sans** puis **avec** correction du gyroscope |
| 16 · Virages précis | Dessine un carré : NEO revient‑il à son point de départ ? |
| 17 · Radar | Fais dessiner la pièce par NEO, puis compare avec la vraie pièce |
| 18 · Suivre une cible | NEO doit rester à 30 cm d'une boîte que tu déplaces |

### Labo 6 · La correction proportionnelle

Avec l'appli 15 : si NEO dévie de 10°, il corrige fort ; s'il dévie de 1°, il corrige un peu. C'est la **régulation proportionnelle**. Mesure l'écart à l'arrivée au bout des 3 m :

| | Écart sans correction | Écart avec correction |
|---|---|---|
| Essai 1 | | |
| Essai 2 | | |

🏅 **Badge Automaticien :** le stationnement à moins de 5 cm et la ligne droite avec les deux mesures.

---

## 📷 Séance 7 — Vision

*Fais travailler la caméra et transforme NEO en gardien.*

La caméra ne voit pas une « ligne » ou une « couleur » : elle voit des **milliers de points** (pixels), chacun avec trois nombres, rouge, vert et bleu. NEO calcule avec ces nombres.

| Appli | Défi |
|---|---|
| 19 · Suiveur de ligne | Construis un circuit en ruban noir. Jusqu'à quel virage NEO tient‑il ? |
| 20 · Cartes de couleur | Rouge = stop, vert = avance, bleu = droite, jaune = gauche : guide NEO jusqu'à l'arrivée |
| 21 · Gardien | NEO garde la porte : il prend une photo de l'intrus et sonne |
| 22 · Alarme de soulèvement | Essaie de voler NEO… |
| 23 · Journal des chocs | Combien de chocs pendant un parcours d'obstacles ? |
| 24 · Timelapse | Filme la séance : une photo toutes les 10 secondes |

### Labo 7 · La lumière change tout

Fais l'appli 19 près de la fenêtre, puis dans un coin sombre. Le suiveur marche‑t‑il aussi bien ? Pourquoi ? Note ce que tu changes pour qu'il marche partout.

🏅 **Badge Vision :** le circuit en ruban est bouclé, et le gardien a photographié un intrus.

---

## 🏁 Séance 8 — Ingénieur

*Programme NEO, relève le défi final et présente ton travail.*

### Ton premier programme (appli 26 · Mission par étapes)

Un ordre par ligne. Les distances viennent du test de vitesse (appli 11) : refais‑le si ce n'est pas fait.

```
VITESSE 60
AVANCE 50
GAUCHE 90
AVANCE 30
BIP
ATTENDS 1.5
RECULE 20
```

Les ordres : `AVANCE` et `RECULE` (cm), `GAUCHE` et `DROITE` (degrés), `ATTENDS` (secondes), `VITESSE` (%), `BIP`.

Puis compare avec l'appli 25 *Enregistrer et rejouer* : tu conduis, NEO refait le trajet seul. Lequel arrive le plus près du but ? Pourquoi les petites erreurs **s'additionnent**‑elles ?

### Le défi final

Un parcours tracé par l'animateur : départ, une porte, un virage, un parking face au mur. Ton binôme choisit **sa méthode** : programme, rejouer, ou autonomie. Points :

| | Points |
|---|---|
| Passer la porte sans la toucher | 3 |
| Finir le parcours | 3 |
| Se garer à moins de 5 cm du mur | 2 |
| Expliquer pourquoi vous avez choisi cette méthode | 2 |

### Présente ton projet en 2 minutes

1. Ce qu'on a construit. 2. L'expérience qui nous a le plus surpris. 3. Un problème qu'on a résolu. 4. Ce qu'on améliorerait sur NEO.

### Quiz

1. Pourquoi soude‑t‑on d'abord les pièces les plus basses ?
2. Que veut dire « bus I²C » ?
3. Quelle est la différence entre un capteur précis et un capteur exact ?
4. Pourquoi NEO roule‑t‑il plus droit avec le gyroscope ?
5. Que voit vraiment la caméra : une ligne, ou des nombres ?
6. Pourquoi le trajet rejoué n'arrive‑t‑il jamais exactement au même endroit ?

### Mes badges

- [ ] 🔥 Soudeur
- [ ] 🔌 Électronicien
- [ ] 🔧 Monteur
- [ ] 📱 Pilote
- [ ] 🧪 Scientifique
- [ ] 🧭 Automaticien
- [ ] 📷 Vision
- [ ] 🏁 Ingénieur

🎓 Les 8 badges = le **diplôme d'ingénieur robotique NEO** !

---

*Robot NEO · powered by [workshop-diy.org](https://workshop-diy.org)*
