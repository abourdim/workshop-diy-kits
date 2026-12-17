<img src="../../assets/logo_wdiy.svg" alt="workshop-diy" height="80">

# Robot hexapode — guide de l'animateur

**powered by [workshop-diy.org](https://workshop-diy.org)**

**Une journée (6 h) · enfants d'environ 12 ans · 2 enfants par robot · 7 missions, 7 badges**

Dépôt du projet : https://github.com/abourdim/hexapod-robot
Carnet de mission des enfants : [atelier.html](atelier.html) (version texte : [atelier.md](atelier.md))
**Version interactive de ce guide** (frise en direct, calculateur, plan de salle, dépannage guidé) : [guide-animateur.html](guide-animateur.html)

> **À lire avant tout.** Ce robot n'a encore jamais été monté ni testé sur du vrai matériel : les cartes passent les contrôles KiCad, le châssis n'a aucune collision en CAO sur ±30° de débattement, le firmware compile, mais c'est tout. **Tu dois monter un robot pilote complet, du début à la fin, avant d'animer cet atelier.** Ce pilote sert à valider les pièces imprimées, la calibration, les temps de chaque mission et les réglages de la marche (`CORNER_AMP`, `MID_AMP` et `GAIT_PERIOD_S` dans `firmware/hexapod/hexapod.ino`), qui devront probablement être ajustés.
> Deux points à surveiller sur le pilote : le **couple des pattes du milieu** (estimé à environ 0,7 kg·cm pour 1,8 kg·cm disponibles sur un SG90 : de la marge sur le papier, pas encore mesurée) et la **tension des servos** (5,9 V, en haut de la plage 4,8–6 V du SG90 : surveille leur échauffement ; voir la section 6 pour passer à 5,0 V).
> Avec les enfants, la fin de journée est une **tentative de premiers pas**, jamais une promesse. Dis‑le comme une chance : « **Vous êtes les premiers testeurs** de ce robot. Personne ne l'a encore fait marcher. Ce que vous allez observer aujourd'hui va servir à l'améliorer. »

---

## 1. Objectifs

À la fin de la journée, chaque enfant sait :

- expliquer comment un robot avec **un seul moteur par patte** peut marcher : les pattes de coin balancent, les pattes du milieu font **pencher** le corps pour soulever un côté ;
- expliquer ce qu'est un **servo** : un petit moteur qui va à la position qu'on lui demande ;
- reconnaître un **trépied** : pendant qu'un côté avance en l'air, le robot tient sur 3 pieds ;
- monter un châssis en suivant un plan, avec les bonnes vis au bon endroit ;
- brancher 6 servos sur les bonnes prises (S1 à S6), dans le bon sens ;
- envoyer un programme dans le robot et le **calibrer** (position de repos, sens, réglage fin) ;
- piloter le robot depuis un téléphone, **observer** et proposer une amélioration.

En plus : travailler à deux, lire un plan, tester et chercher une panne sans se décourager.

---

## 2. Public et organisation

| | |
|---|---|
| Âge | Environ 12 ans |
| Prérequis | Aucun. Savoir utiliser un tournevis et un téléphone. |
| Groupes | **2 enfants par robot** |
| Effectif conseillé | 8 à 12 enfants, soit 4 à 6 robots |
| Encadrement | **1 adulte pour 2 robots**, **2 adultes minimum** (dont toi, qui as monté le pilote) |
| Lieu | Grandes tables, prises électriques, bon éclairage, une zone dégagée au sol pour les essais, un écran ou vidéoprojecteur |

**Rôles dans chaque binôme**, échangés à chaque mission : le **lecteur** lit l'étape du carnet à voix haute, le **monteur** fait. Les deux vérifient ensemble avant de cocher.

**Pas de soudure ni de fer chaud pour les enfants.** Les soudures et les inserts filetés (posés au fer) sont faits par l'animateur avant l'atelier (voir la checklist).

### Ce que fait l'adulte, ce que font les enfants

Certaines étapes sont trop délicates à 12 ans. Elles sont faites ou vérifiées par un adulte :

```mermaid
flowchart TB
    subgraph AV["🧑‍🏫 Avant l'atelier : adulte seul"]
        direction LR
        A1[Soudures] --> A2[Inserts M3<br/>au fer] --> A3[Super Mini<br/>5V sur 5V] --> A4[Pré‑perçage<br/>1,5 mm] --> A5[Batteries 2S<br/>chargées]
    end
    subgraph JJ["🧒 + 🧑‍🏫 Le jour J"]
        direction LR
        K1[Enfants<br/>vissent] --> V1{{Adulte<br/>vérifie}} --> K2[Enfants<br/>branchent] --> V2{{Adulte<br/>vérifie}} --> B[🔋 Adulte<br/>branche la batterie]
    end
    AV --> JJ
```

| Étape | Qui |
|---|---|
| Soudures (2 embases femelles 1 × 8, 6 barrettes 1 × 3 des servos, barrette AUX 1 × 5, prise XT30, broches du Super Mini) | **Adulte, avant l'atelier** |
| Inserts filetés M3 fondus au fer dans les supports du milieu (4 par support) | **Adulte, avant l'atelier** |
| Super Mini enfiché sur la carte dans le bon sens (5V sur 5V) et marqué au feutre | **Adulte, avant l'atelier** ; vérifié à nouveau avant la mise sous tension |
| Pré‑perçage à 1,5 mm des logements de palonnier dans les 6 pattes | **Adulte, avant l'atelier** |
| Visser les servos de coin dans la plaque du bas (vis du sachet) | Enfants |
| Servos du milieu dans leurs supports, supports sous la plaque (M3 × 6) | Enfants, **adulte vérifie le sens de l'axe** avant le vissage du support |
| Colonnes M3 × 20, plaque du haut, colonnes M3 × 10 et carte | Enfants, adulte vérifie |
| Branchement des 6 servos (S1 à S6) | Enfants, **adulte vérifie chaque robot** avant de brancher la batterie |
| Brancher la batterie (XT30) | **Adulte**, ou enfant sous le regard de l'adulte, après validation du câblage |
| Position de repos des pattes | **Adulte vérifie** (coins à 40°, pieds du milieu à la hauteur des coins) avant que les enfants vissent |
| Vis de palonnier dans les trous pré‑percés | Enfants, avec un tournevis de précision |
| Téléversement | Enfants cliquent, adulte prépare l'ordinateur |
| Charge des batteries 2S (chargeur équilibreur) | **Adulte uniquement** |

---

## 3. La journée en un coup d'œil

```mermaid
flowchart TB
    subgraph MATIN["☀️ Matin"]
        direction LR
        M1["👋 1 · Rencontre<br/>9 h 00"] --> M2["🦗 2 · Marche<br/>9 h 30"] --> P1(("☕")) --> M3["🔧 3 · Bâtisseur<br/>10 h 30"]
    end
    L(("🍽️ déjeuner<br/>12 h 00"))
    subgraph APM["🌤️ Après‑midi"]
        direction LR
        M4["🔌 4 · Électricien<br/>13 h 00"] --> M5["🧠 5 · Cerveau<br/>13 h 30"] --> P2(("☕")) --> M6["👣 6 · Premiers pas<br/>14 h 40"] --> M7["🏅 7 · Ingénieur<br/>15 h 25"]
    end
    MATIN --> L --> APM
```

**Où passent les 5 h 20 de missions** (une case = 10 min)

| Partie | Durée | |
|---|---|---|
| 🧭 Comprendre (missions 1, 2) | 1 h 15 | 🟨🟨🟨🟨🟨🟨🟨🟨 |
| 🔧 Construire et câbler (missions 3, 4) | 1 h 50 | 🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦 |
| 🧠 Programmer, poser les pattes, calibrer (mission 5) | 55 min | 🟪🟪🟪🟪🟪🟪 |
| 👣 Tester et présenter (missions 6, 7) | 1 h 20 | 🟩🟩🟩🟩🟩🟩🟩🟩 |

**Plan de salle conseillé**

```mermaid
flowchart TB
    E["📽️ Écran : carnet + frise"] --- AN["🧑‍🏫 Table animateur<br/>+ robot pilote"]
    AN --- T1["🤖🤖 Table 1"] & T2["🤖🤖 Table 2"] & T3["🤖🤖 Table 3"]
    AN --- Z["👣 Zone d'essai<br/>au sol, dégagée"]
    Z --- PC["💻 Ordinateurs<br/>téléversement"]
    Z --- LI["🔋 Zone LiPo<br/>chargeur 2S, sac ignifuge, sable"]
    style Z fill:#e6f6ec,stroke:#1f9d55
    style LI fill:#fde3e1,stroke:#e0483e
    style AN fill:#dfe8ff
```

| Horaire | Durée | Mission | Badge |
|---|---|---|---|
| 9 h 00 – 9 h 30 | 30 min | 1. Rencontre ton robot | « Rencontre ton robot » |
| 9 h 30 – 10 h 15 | 45 min | 2. Le secret de la marche | « Le secret de la marche » |
| 10 h 15 – 10 h 30 | 15 min | *Pause (bouger, boire)* | |
| 10 h 30 – 11 h 15 | 45 min | 3. Bâtisseur, partie 1 : les 6 servos dans la plaque du bas | |
| 11 h 15 – 11 h 25 | 10 min | *Pause mouvement : le jeu de la bascule* | |
| 11 h 25 – 12 h 00 | 35 min | 3. Bâtisseur, partie 2 : batterie, colonnes, plaque du haut, carte | « Bâtisseur » |
| 12 h 00 – 13 h 00 | 1 h | *Déjeuner* | |
| 13 h 00 – 13 h 30 | 30 min | 4. Électricien | « Électricien » |
| 13 h 30 – 14 h 25 | 55 min | 5. Cerveau (programme, pattes, calibration) | « Cerveau » |
| 14 h 25 – 14 h 40 | 15 min | *Pause* | |
| 14 h 40 – 15 h 25 | 45 min | 6. Premiers pas | « Premiers pas » |
| 15 h 25 – 16 h 00 | 35 min | 7. Ingénieur | « Ingénieur » |

Les horaires sont à ajuster avec les temps mesurés sur ton robot pilote. Si une mission déborde, raccourcis la mission 6 plutôt que de presser le montage ou la pose des pattes.

---

## 4. Comment le robot est commandé et comment il marche

À montrer pendant la mission 2, et à garder en tête pour le dépannage.

```mermaid
flowchart LR
    T["📱 Téléphone<br/>page http://192.168.4.1"] -- "Wi‑Fi<br/>réseau Hexapod‑XXXX" --> E["ESP32‑C3 Super Mini<br/>le cerveau"]
    E -- "6 signaux PWM<br/>GPIO 5, 6, 7, 0, 1, 3" --> S["6 servos SG90<br/>4 coins + 2 milieux"]
    B["🔋 LiPo 2S<br/>6,0 – 8,4 V"] --> K["2 convertisseurs 5,9 V<br/>coupés par GPIO 10"]
    K --> S
    B --> L["Convertisseur 3,3 V"] --> E
```

Version enfant : « Le téléphone parle au cerveau par Wi‑Fi. Le cerveau envoie directement à chacun des 6 moteurs la position où il doit aller. La carte transforme la tension de la batterie : 5,9 V pour les moteurs, 3,3 V pour le cerveau. »

**La marche, temps par temps** (`gait()` dans le firmware : les coins suivent un cosinus, les milieux un sinus, un quart de tour en avance) :

```mermaid
sequenceDiagram
    participant MG as Milieu gauche (S2)
    participant CG as Coins gauches (S1, S3)
    participant CD as Coins droits (S4, S6)
    participant MD as Milieu droit (S5)
    Note over MG,MD: Temps 1
    MG->>MG: appuie 20° → le corps penche, côté gauche levé (~12 mm)
    Note over MG,MD: Temps 2
    CG->>CG: avancent de 22° en l'air
    CD->>CD: reculent de 22° au sol : le robot avance
    Note over MG,MD: Temps 3
    MD->>MD: appuie 20° → côté droit levé
    Note over MG,MD: Temps 4
    CD->>CD: avancent en l'air
    CG->>CG: reculent au sol
```

Un cycle dure 2,0 s à pleine vitesse (`GAIT_PERIOD_S`) ; le curseur *Speed* change la cadence (de 40 % à 100 %), pas l'amplitude. Pendant qu'un côté est levé, le robot tient sur un **trépied** : les deux coins d'un côté et le milieu de l'autre, comme un insecte. Pour tourner, un côté avance pendant que l'autre recule.

---

## 5. Les 7 missions

Chaque mission a une page dans le carnet des enfants ([atelier.html](atelier.html)). Projette‑la au début de la mission, puis laisse les binômes la suivre sur leur écran ou sur papier.

### Mission 1 — Rencontre ton robot (30 min)

- **But :** donner envie, poser les règles, former les binômes.
- **Les enfants :** se présentent, forment les binômes, reçoivent leur boîte de kit (fermée) et l'étiquette du réseau Wi‑Fi de leur robot. Ils regardent le robot en 3D tourner, marcher et se démonter.
- **À projeter :** le viewer 3D `robot_3d/index.html` (boutons *Marcher*, *Vue éclatée*, *Étiquettes*), puis la page Mission 1 du carnet ; montre aussi le robot pilote en vrai.
- **Ce que tu dis :**
  - « Ce robot a 6 pattes mais seulement 6 petits moteurs : un par patte. Comment il va marcher ? C'est le mystère du matin. »
  - « Vous êtes les premiers testeurs : personne ne l'a encore fait marcher. On va essayer ensemble. Si ça ne marche pas du premier coup, c'est normal, et c'est ça qu'on va apprendre. »
  - Les 3 règles batterie (section 7), répétées à voix haute par chaque binôme.
- **Point de contrôle :** chaque binôme a son kit, connaît le nom de son robot (`Hexapod-XXXX`) et sait répéter les 3 règles batterie.
- **Badge :** « Rencontre ton robot ».

### Mission 2 — Le secret de la marche (45 min)

- **But :** comprendre ce que le robot va faire avant de le construire.
- **Les enfants :**
  1. **Le servo** (10 min) : dans l'**explorateur de servo** du carnet, ils bougent le curseur et voient le bras tourner. Puis ils regardent un vrai servo bouger sur le robot pilote (bouton *Test*).
  2. **La bascule** (10 min) : dans le **labo de la bascule**, ils font appuyer la patte du milieu et voient le corps pencher sur les pieds de droite et les pieds de coin gauches décoller. Objectif : lever les pieds d'au moins 10 mm.
  3. **La marche en 4 temps** (15 min) : ils regardent l'**animation de la marche** vue de dessus, temps par temps, puis le font eux‑mêmes debout : se pencher à droite, avancer le pied gauche, se pencher à gauche, avancer le pied droit.
  4. **L'inventaire** (10 min) : ils sortent les pièces et cochent la liste du carnet.
- **À projeter / utiliser :** page Mission 2 du carnet (explorateur de servo, labo de la bascule, animation de la marche), puis le schéma de la section 4.
- **Ce que tu dis :**
  - « Un servo, c'est un moteur qui obéit : on lui donne une position, il y va. »
  - « Avec un seul moteur, une patte peut balancer, mais pas se lever. Alors le robot se penche, comme toi quand tu marches. »
  - « Quand un côté est en l'air, il reste 3 pieds au sol : un trépied, comme une fourmi. »
- **Point de contrôle :** chaque binôme sait dire quels pieds se lèvent quand la patte du milieu gauche appuie (les coins gauches), et a coché sa liste de pièces.
- **Badge :** « Le secret de la marche ».

### Mission 3 — Bâtisseur (45 min + 35 min, avec une pause mouvement au milieu)

```mermaid
flowchart TB
    subgraph P1["Partie 1 · 45 min"]
        direction LR
        C["4 servos de coin<br/>par dessous, axe en bas"] --> M["2 servos du milieu<br/>dans leurs supports"] --> C1{{"🧑‍🏫 sens<br/>vérifié ?"}}
        C1 -- oui --> S["Supports sous la plaque<br/>8 × M3 × 6"]
        C1 -- non --> M
    end
    P(("🏃 jeu de la bascule · 10 min"))
    subgraph P2["Partie 2 · 35 min"]
        direction LR
        BA["Batterie + velcro<br/>⚠️ débranchée"] --> CO["6 colonnes M3 × 20<br/>+ plaque du haut"] --> CA["4 colonnes M3 × 10<br/>+ carte, USB‑C à l'avant"] --> CB["Câbles<br/>vers la carte"]
    end
    P1 --> P --> P2
```

- **But :** assembler le corps complet avec ses 6 servos, **sans les pattes ni les palonniers** (ils seront posés à la mission 5).
- **Partie 1, les servos (45 min) :**
  1. Pousser chaque **servo de coin** dans sa découpe de la plaque du bas, **par en dessous** : le corps du servo remonte dans l'espace entre les plaques, les oreilles s'appuient sous la plaque, l'axe pointe **vers le bas**. Visser avec les vis autotaraudeuses du sachet (avant‑trous de 1,7 mm dans la version imprimée).
  2. Monter chaque **servo du milieu** dans son support, **axe dans la longueur du corps, tourné vers le centre du robot**.
  3. **Montrer à un adulte** les 2 supports avant de continuer.
  4. Visser chaque support **sous** la plaque du bas avec 4 vis M3 × 6 passées par le dessus, dans les inserts.
- **Pause mouvement (10 min) :** le jeu de la bascule. Toute la salle se tient debout, pieds écartés. Au signal « milieu gauche ! », chacun se penche sur la jambe droite et avance le pied gauche ; « milieu droit ! », l'inverse.
- **Partie 2, le corps (35 min) :**
  5. Poser la batterie sur la plaque du bas, entre les servos, avec la sangle velcro. **Ne pas la brancher.**
  6. Visser les 6 colonnes M3 × 20 (vis M3 × 6), puis la plaque du haut.
  7. Visser les 4 colonnes M3 × 10 sur la plaque du haut, puis la carte avec les vis M3 × 6, **USB‑C du Super Mini vers l'avant**.
  8. Faire monter les 6 câbles des servos jusqu'à la carte, sans les pincer entre les plaques.
- **À projeter / utiliser :** page Mission 3 du carnet, étape par étape ; le viewer 3D en vue éclatée pour montrer où va chaque pièce.
- **Ce que tu dis :**
  - « Le lecteur lit l'étape, le monteur fait, puis on échange. »
  - « Avant de visser les supports, on vérifie le sens des servos du milieu. Une fois vissé, c'est long à défaire. »
  - « Les vis vont dans un bac : une vis perdue, c'est un robot qui attend. »
- **Ton rôle :** vérifier le sens des 2 servos du milieu **avant** le vissage des supports, vérifier que l'axe des 4 servos de coin pointe vers le bas, garder le rythme. Un binôme en avance aide un autre binôme.
- **Point de contrôle :** châssis rigide, 6 servos fixés dans le bon sens, carte fixée, batterie attachée et débranchée, pattes et palonniers encore dans le sachet.
- **Badge :** « Bâtisseur ».

### Mission 4 — Électricien (30 min)

```mermaid
flowchart LR
    subgraph G["Côté gauche · LEFT LEGS"]
        S1["S1 · coin AV G"]
        S2["S2 · milieu G"]
        S3["S3 · coin AR G"]
    end
    subgraph D["Côté droit · RIGHT LEGS"]
        S4["S4 · coin AV D"]
        S5["S5 · milieu D"]
        S6["S6 · coin AR D"]
    end
    G & D --> V{{"🧑‍🏫 vérifie chaque robot"}} --> B["🔋 batterie branchée (XT30)<br/>LED bleue : clignote lentement"]
```

- **But :** brancher les 6 servos sur les bonnes prises.
- **Les enfants :** branchent chaque servo selon le tableau, en respectant le sens imprimé sur la carte : **–** (fil marron) côté bord de la carte, **S** (fil orange) côté intérieur ; à vérifier sur ta carte pilote. Ils rangent les câbles pour qu'ils ne gênent pas les pattes.

| Prise | Patte | Prise | Patte |
|---|---|---|---|
| S1 | coin avant gauche | S4 | coin avant droit |
| S2 | milieu gauche | S5 | milieu droit |
| S3 | coin arrière gauche | S6 | coin arrière droit |

- **À projeter / utiliser :** page Mission 4 du carnet (plan de câblage, chemin du courant) ; une photo de la carte du robot pilote câblée.
- **Ce que tu dis :**
  - « Chaque moteur a sa prise, comme chaque élève a sa place. S1, c'est le coin avant gauche. »
  - « Ici, pas de puce intermédiaire : le cerveau a exactement 6 sorties, une par moteur. »
  - « On ne branche pas la batterie : c'est un adulte qui vérifie d'abord. »
- **Ton rôle :** vérifier **chaque robot** avant la première mise sous tension : prises, sens des connecteurs, sens du Super Mini (5V sur 5V), polarité de la batterie. Puis brancher la batterie, ou la faire brancher sous tes yeux.
- **Point de contrôle :** câblage validé par un adulte et noté dans le carnet. Batterie branchée : les servos restent éteints (le firmware coupe leurs convertisseurs au démarrage) et la LED bleue du Super Mini clignote lentement.
- **Badge :** « Électricien ».

### Mission 5 — Cerveau (55 min)

```mermaid
flowchart TD
    U["⬆️ Téléverser"] --> W["📶 Wi‑Fi Hexapod‑XXXX<br/>http://192.168.4.1"] --> CA["Centre all"]
    CA --> PA["Poser les pattes<br/>coins à 40° · pieds du milieu à niveau"] --> AV{{"🧑‍🏫 position OK ?"}}
    AV -- non --> PA
    AV -- oui --> T["Test, servo par servo"]
    T --> Q{"Bon sens ?"}
    Q -- "tous à l'envers" --> F["Flip direction<br/>⚠️ UNE seule fois"] --> T
    Q -- "un seul à l'envers" --> M["Revoir le montage<br/>de ce servo"]
    Q -- oui --> TR["Trim −30…+30<br/>jusqu'à la position de repos"] --> SV["💾 Save trims"]
```

- **But :** mettre le programme dans le robot, poser les pattes, puis lui apprendre sa position de repos.
- **Les enfants :**
  1. **Téléversement** (10 min) : brancher le Super Mini à l'ordinateur préparé, cliquer sur *Téléverser*. Le firmware est déjà installé depuis la préparation : si l'envoi coince, on passe à la suite.
  2. **Connexion** : sur le téléphone, rejoindre le réseau `Hexapod-XXXX` de leur robot (mot de passe `robot1234`, ou celui que tu as choisi dans `AP_PASSWORD`), ouvrir **http://192.168.4.1**.
  3. **Centre all** : tous les servos vont au milieu (1 500 µs + leur trim). Toujours sans palonniers.
  4. **Poser les pattes** : chaque palonnier va dans le logement de sa patte (trous pré‑percés). Les pattes de coin pointent à **40° de la perpendiculaire au corps** (les avant vers l'avant, les arrière vers l'arrière) ; les pattes du milieu sont posées pour que leurs **pieds soient à la même hauteur** que ceux des coins. **Un adulte vérifie**, puis les enfants vissent le palonnier sur l'axe et la patte sur le palonnier.
  5. **Test** : choisir un servo, appuyer sur *Test*. Une patte de coin doit partir **vers l'avant** ; une patte du milieu doit **appuyer son pied vers le bas**. Si ça part dans l'autre sens : *Flip direction*, **une seule fois** (ça vaut pour tous les servos).
  6. **Trim** : pour chaque servo, régler le curseur (de −30 à +30, par pas de 0,5) jusqu'à la position de repos parfaite. Puis **Save trims** : le robot s'en souvient même éteint.
- **À projeter / utiliser :** page Mission 5 du carnet (position de repos dessinée avec l'angle de 40°) ; le robot pilote en position de repos sur la table de l'animateur, comme modèle.
- **Ce que tu dis :**
  - « Le programme, c'est le cerveau. On le met dans la petite carte bleue. »
  - « Calibrer, c'est apprendre au robot comment il se tient au repos. Si les pieds du milieu sont trop hauts, il ne pourra pas se pencher. »
  - « *Flip direction*, c'est une seule fois. Si vous hésitez, appelez‑moi. »
- **Ton rôle :** aider au téléversement, vérifier la position des pattes (surtout la hauteur des pieds du milieu), surveiller qu'aucun binôme n'appuie plusieurs fois sur *Flip direction*.
- **Point de contrôle :** les 4 coins sont symétriques, les 6 pieds touchent le sol au repos, trims sauvegardés.
- **Badge :** « Cerveau ».

### Mission 6 — Premiers pas (45 min)

```mermaid
flowchart LR
    O["👀 Observer<br/>avance ? tourne ? frotte ?"] --> N["📝 Noter"] --> C["🔧 Changer<br/>UNE seule chose"] --> E["▶️ Réessayer"] --> CO["⚖️ Comparer"] --> O
```

- **But :** tenter de faire marcher le robot, observer, comprendre.
- **Les enfants :**
  1. Poser le robot au sol dans la zone d'essai. *Servos on* : il doit se tenir sur ses 6 pieds.
  2. Essayer les flèches (avancer, reculer, tourner à gauche, à droite) et **STOP**. Le curseur *Speed* règle la cadence des pas.
  3. Noter dans le carnet : est‑ce qu'il avance ? tourne ? les pieds des coins décollent‑ils ? une patte frotte ?
  4. Changer **une seule chose** (vitesse, un trim, la surface du sol), réessayer, comparer.
  5. Filmer au moins un essai.
- **À projeter / utiliser :** page Mission 6 du carnet (grille d'observation).
- **Ce que tu dis :**
  - « Un vrai ingénieur ne dit pas “ça marche pas”. Il dit ce qu'il voit, il change une chose, il réessaie. »
  - « Si votre robot ne marche pas encore bien, votre observation est précieuse : c'est elle qui va améliorer le robot. »
- **Ton rôle :** encourager la démarche de test. Pour les binômes motivés, montrer sur un ordinateur les 3 réglages `CORNER_AMP` (22°), `MID_AMP` (20°), `GAIT_PERIOD_S` (2,0 s) et en téléverser une variante ensemble. Les pieds du milieu glissent un peu à chaque pas : c'est prévu par la conception.
- **Point de contrôle :** chaque binôme a fait au moins un essai filmé et noté ses observations.
- **Badge :** « Premiers pas ».

### Mission 7 — Ingénieur (35 min)

- **But :** raconter ce qu'on a appris, recevoir les badges, ranger en sécurité.
- **Les enfants :** chaque binôme présente en 2 minutes son robot, une réussite et un problème rencontré. Ils débranchent la batterie et rangent outils et vis. Remise des badges.
- **À projeter / utiliser :** page Mission 7 du carnet (tableau des badges, grand quiz, diplôme).
- **Ce que tu dis :**
  - « Aujourd'hui vous avez construit, câblé, programmé et testé un robot. C'est exactement le travail d'un ingénieur. »
  - « Vos observations vont servir à la prochaine version du robot. »
- **Ton rôle :** faire le lien avec les objectifs (servo, bascule, trépied, calibration, test), noter les retours pour améliorer l'atelier et le robot, récupérer et ranger les batteries.
- **Point de contrôle :** toutes les batteries débranchées et rangées dans le sac ignifuge, salle rangée, retours notés.
- **Badge :** « Ingénieur ».

---

## 6. Préparation en amont

Les délais sont des estimations à confirmer au moment de commander (fabrication, stock et livraison varient).

```mermaid
timeline
    title Compte à rebours avant l'atelier
    J‑60 : Lire le dépôt : Fit test imprimé : Commander cartes, servos, batteries 2S
    J‑45 : Lancer les impressions
    J‑30 : Monter le robot pilote : Chronométrer les missions : Régler la marche
    J‑21 : Souder les cartes : Inserts M3 : Super Mini 5V sur 5V
    J‑14 : Flasher les Super Mini : Pré‑percer les pattes
    J‑7 : Charger les batteries : Préparer ordinateurs et kits
    J‑1 : Installer la salle : Tester un robot
```

| Quand | Tâche | Fait |
|---|---|---|
| J‑60 | Lire `README.md`, `ORDERING.md`, `mechanical/BUILD.md`, `firmware/README.md` du dépôt | ☐ |
| J‑60 | Imprimer `mechanical/fit_test/fit_test.stl` et vérifier avec **les servos SG90 et les palonniers qui seront utilisés** (le servo entre sans forcer, oreilles à plat ; le palonnier simple tombe à plat dans son logement sans tourner). Sinon, ajuster les cotes en tête de `mechanical/src/cadlib.py` et relancer `mechanical/src/build.sh`. | ☐ |
| J‑60 | Commander les cartes chez JLCPCB (fichiers dans `hexapod_controller/fab/`, assemblage face supérieure, cuivre 2 oz conseillé), **+ 1 carte de rechange minimum**. Vérifier la rotation des composants polarisés dans l'aperçu JLCPCB. 7 composants « étendus » (frais de chargement). Vérifier le stock du TPS565208 (438 pièces au 15/12/2026, voir `ORDERING.md`). | ☐ |
| J‑60 | Commander servos, batteries LiPo 2S (800–1000 mAh, XT30, 80 × 36 × 18 mm max), chargeur équilibreur 2S, visserie, inserts M3, Super Mini, connecteurs (section 8), **+ 2 servos de rechange par robot** | ☐ |
| J‑45 | Lancer les impressions (PLA ou PETG, couches 0,2 mm, 4 périmètres, remplissage 30–40 %, sans supports ; PETG conseillé pour les pattes et les supports). Moins de 150 g de filament par robot. Mesurer le temps d'impression sur ta machine. Les plaques peuvent aussi être découpées au laser (`dxf/*_3mm.dxf`, vis M2 + écrous pour les servos) ou commandées en FR4 (`hexapod_plates_pcb/`). | ☐ |
| J‑30 | **Monter le robot pilote en entier** et noter le temps réel de chaque mission | ☐ |
| J‑30 | Sur le pilote : flasher, calibrer, tester la marche, **ajuster `CORNER_AMP`, `MID_AMP`, `GAIT_PERIOD_S`** si besoin, et reporter les valeurs retenues dans le firmware des autres robots. Mesurer si les pieds des coins décollent vraiment (≈ 12 mm prévus) et si les pattes du milieu soulèvent le corps sans peiner. | ☐ |
| J‑30 | Sur le pilote : toucher les servos après 5 minutes de marche. S'ils chauffent, envisager de passer l'alimentation des servos de 5,9 V à environ 5,0 V : remplacer la résistance de contre‑réaction haute de 68 kΩ (R4, R6) de chaque convertisseur par 56 kΩ (voir `mechanical/BUILD.md`). | ☐ |
| J‑30 | Photographier la carte câblée du pilote et le pilote en position de repos (pour les missions 4 et 5) | ☐ |
| J‑21 | Souder sur chaque carte : 2 embases femelles 1 × 8 (8,5 mm), 6 barrettes mâles 1 × 3 (servos), barrette AUX 1 × 5, prise XT30. Souder les broches des Super Mini. | ☐ |
| J‑21 | Fondre au fer les **8 inserts M3** (M3 × 4, trou de 4,0 mm) dans les 2 supports du milieu de chaque robot | ☐ |
| J‑21 | **Enficher chaque Super Mini dans le bon sens** : la broche marquée **5V** sous le Super Mini doit tomber sur l'étiquette **5V** de la carte. Composants vers le haut, USB‑C au bord de la carte. Marquer le bon sens au feutre sur la carte et sur le Super Mini. | ☐ |
| J‑14 | Flasher chaque Super Mini avec le firmware validé, noter son réseau `Hexapod-XXXX`, étiqueter le kit (nom du réseau + mot de passe) | ☐ |
| J‑14 | Pré‑percer à 1,5 mm les logements de palonnier des 6 pattes, en se servant d'un palonnier du même modèle comme gabarit (les trous ne sont pas dans les pièces imprimées) | ☐ |
| J‑14 | Option : coller un embout caoutchouc ou TPU sur les 4 pieds de coin seulement ; laisser les pieds du milieu lisses (ils glissent à chaque pas) | ☐ |
| J‑7 | Charger toutes les batteries 2S avec le chargeur équilibreur, sous surveillance, dans un sac ignifuge | ☐ |
| J‑7 | Préparer les ordinateurs : Arduino IDE, carte « esp32 by Espressif Systems » 3.x, **ESP32C3 Dev Module**, **USB CDC On Boot : Enabled**, sketch `firmware/hexapod` ouvert, test d'upload fait | ☐ |
| J‑7 | Préparer un kit par binôme dans une boîte étiquetée (section 8) | ☐ |
| J‑7 | Imprimer un carnet de mission par enfant ([atelier.html](atelier.html), impression depuis le navigateur) et préparer les 7 badges par enfant | ☐ |
| J‑1 | Installer la salle, ouvrir le viewer 3D (`robot_3d/index.html`) et le carnet (`atelier.html`) sur l'écran de projection, tester le réseau d'un robot depuis un téléphone | ☐ |

---

## 7. Sécurité

À présenter pendant la mission 1, en 5 minutes, et à afficher.

**Les 3 règles batterie (à faire répéter aux enfants)**
1. La batterie reste **débranchée** tant qu'un adulte n'a pas vérifié le câblage.
2. On ne perce pas, on ne plie pas, on n'écrase pas une batterie, et on ne touche jamais les deux broches du connecteur ensemble.
3. Si le robot s'arrête tout seul, c'est qu'il faut recharger : on appelle un adulte.

**Pour l'animateur**
- Une batterie gonflée ou abîmée est mise de côté immédiatement.
- La LiPo 2S se charge **uniquement avec un chargeur équilibreur 2S**, sous surveillance, dans un sac ignifuge, jamais sans adulte dans la salle. La prise USB‑C du Super Mini n'alimente que la logique : elle ne charge pas la batterie et ne fait pas tourner les servos.
- Le firmware coupe les servos sous **6,6 V** (3,3 V par élément) : c'est le signal de recharger. Il prévient dès 7,0 V (« charge soon »).
- **Super Mini :** toujours dans le sens marqué. Branché à l'envers, les alimentations 3,3 V et 5 V arrivent sur des broches de données et peuvent le détruire.
- **Fer à souder et inserts :** uniquement avant l'atelier, par un adulte. Pas de fer chaud dans la salle le jour J.

**Ce que fait le robot selon la tension de la batterie**

```mermaid
stateDiagram-v2
    direction LR
    OK: ✅ OK (7,0 à 8,4 V)
    SOON: 🟠 (charge soon) sous 7,0 V
    LOW: 🔴 LOW - servos off sous 6,6 V
    OK --> SOON: la batterie se vide
    SOON --> LOW: encore plus
    LOW --> OK: recharge au chargeur équilibreur 2S
```

**Servos et robot**
- Doigts hors des pattes quand les servos sont alimentés : un servo peut bouger d'un coup au moment de *Centre all*, *Test* ou d'une flèche.
- On ne force pas une patte à la main quand les servos sont allumés.
- Essais au sol, dans la zone dégagée, jamais sur le bord d'une table.

**Outils**
- Pas de cutter ni de perceuse pour les enfants : ébavurage et perçage sont faits par un adulte.
- Petites vis dans un bac ou un couvercle, pas sur la table.

---

## 8. Matériel

### Par robot (un kit par binôme)

| Élément | Qté | Remarque |
|---|---|---|
| Plaque inférieure | 1 | imprimée, découpée laser en 3 mm, ou en FR4 (`hexapod_plates_pcb/`) |
| Plaque supérieure | 1 | idem |
| Support de servo du milieu | 2 | imprimé, **4 inserts M3 déjà posés** chacun |
| Patte de coin | 4 | imprimée (ou en FR4, voir `hexapod_legs_pcb/`), logement pré‑percé |
| Patte du milieu | 2 | imprimée (ou en FR4), logement pré‑percé |
| Servo SG90 avec palonniers et vis | 6 | + 2 de rechange par robot |
| Carte `hexapod_controller` rév. B | 1 | assemblée, connecteurs soudés |
| ESP32‑C3 Super Mini | 1 | broches soudées, enfiché et marqué, flashé |
| Batterie LiPo 2S avec XT30 | 1 | 800–1000 mAh, 80 × 36 × 18 mm max, chargée |
| Colonnes M3 × 20 femelle‑femelle + vis M3 × 6 | 6 + 12 | entre les plaques |
| Vis M3 × 6 | 8 | supports du milieu (dans les inserts) |
| Colonnes M3 × 10 + vis M3 × 6 | 4 + 8 | fixation de la carte |
| Sangle velcro 10 mm | 1 | batterie |
| Câble USB‑C (données) | 1 | programmation |
| Étiquette avec le nom du réseau Wi‑Fi et le mot de passe | 1 | |
| Carnet de mission imprimé | 1 par enfant | [atelier.html](atelier.html) |
| Badges | 7 par enfant | |

Si les plaques sont en FR4 : 8 boulons M2 × 8 + écrous pour les servos de coin, et des vis M3 × 5 au lieu de M3 × 6 pour les supports du milieu. Si elles sont découpées au laser : boulons M2 + écrous pour les servos de coin (pas de vis autotaraudeuses dans l'acrylique).

### Matériel commun

| Élément | Qté |
|---|---|
| Tournevis cruciformes de précision (vis de servo et de palonnier) | 1 par binôme |
| Tournevis ou clé hexagonale pour les vis M3 | 1 par binôme |
| Clé plate de 5,5 mm (colonnes M3), pour l'adulte | 1 par adulte |
| Pinces brucelles | 1 par binôme |
| Petits bacs ou couvercles pour les vis | 1 par binôme |
| Ordinateurs préparés pour le téléversement | 1 pour 2 binômes minimum |
| Téléphones ou tablettes avec Wi‑Fi | 1 par binôme (fournis par la structure de préférence) |
| Chargeur équilibreur LiPo 2S | 1 pour 2 à 3 batteries (selon le temps de charge) |
| Batterie 2S de rechange, chargée | 1 ou 2 |
| Multimètre | 1–2 |
| Perceuse ou mini‑perceuse avec foret 1,5 mm (retouches, adulte) | 1 |
| Sac de protection ignifuge pour LiPo | 1 par batterie en charge |
| Seau de sable ou bac métallique (zone LiPo) | 1 |
| Écran ou vidéoprojecteur | 1 |
| Robot pilote monté | 1 |

---

## 9. Dépannage

```mermaid
flowchart TD
    Q{"Que se passe-t-il ?"}
    Q --> L["💡 LED très rapide"]
    L --> L1["Batterie sous 6,6 V :<br/>servos coupés, recharger"]
    Q --> W["📶 Pas de Wi‑Fi"]
    W -- "LED éteinte" --> W1["Batterie, Super Mini<br/>ou firmware"]
    W -- "LED clignote" --> W2["Comparer avec l'étiquette<br/>Hexapod‑XXXX"]
    Q --> S["🦵 Servos"]
    S -- "aucun ne bouge" --> S1["Servos on / Centre all<br/>batterie branchée ?"]
    S -- "tous à l'envers" --> S2["Flip direction, une fois"]
    S -- "un seul à l'envers" --> S3["Revoir son montage"]
    S -- "un ne réagit pas" --> S4["Prise S1…S6, sens du fil"]
    Q --> M["🚶 Marche"]
    M -- "les coins frottent" --> M1["Pieds du milieu trop hauts :<br/>trims S2 et S5"]
    M -- "il tourne" --> M2["Trims des coins,<br/>autre sol"]
    Q --> U["⬆️ Téléversement bloqué"] --> U1["BOOT + RESET,<br/>autre câble USB‑C"]
```

| Symptôme | Cause probable | Que faire |
|---|---|---|
| La LED bleue clignote **très vite**, servos coupés | Batterie sous 6,6 V | La page affiche `LOW - servos off`. Recharger au chargeur équilibreur 2S. Le firmware ne relance pas les servos tout seul : redémarre le robot après la recharge. |
| La page affiche « (charge soon) » | Batterie sous 7,0 V | Finir l'essai en cours et recharger. |
| Le robot ne fait rien sur l'USB seul | Normal : l'USB n'alimente que la logique | Les servos ne tournent que sur la batterie. |
| Le téléversement ne démarre pas | Super Mini pas en mode programmation | Maintenir **BOOT**, appuyer sur **RESET**, relâcher **BOOT**, relancer le téléversement. Vérifier les réglages : *ESP32C3 Dev Module*, *USB CDC On Boot : Enabled*. Essayer un autre câble USB‑C (certains ne font que la charge). |
| Le téléphone ne trouve pas le réseau du robot | Batterie débranchée, firmware absent, ou mauvais réseau | Vérifier que la LED clignote. Comparer avec l'étiquette du robot. Le firmware émet à puissance réduite (8,5 dBm) : se rapprocher du robot. |
| Les servos ne bougent pas | Servos non alimentés | Appuyer sur *Servos on* ou *Centre all*. Ils sont éteints au démarrage, c'est normal. |
| Un servo **tremble** ou grésille | Il force contre une butée ou la patte frotte | Vérifier la position du palonnier, reprendre le trim. Vérifier que la patte ne touche ni la plaque ni un câble. Si ça continue, remplacer le servo. |
| Un servo ne réagit pas au *Test* | Mauvaise prise ou connecteur à l'envers | Comparer avec le tableau des prises, vérifier le sens du connecteur. |
| Toutes les pattes partent dans le mauvais sens | Sens global inversé | *Flip direction* **une fois**. |
| Une seule patte part dans le mauvais sens | Servo monté à l'envers | Revoir l'étape de montage correspondante (axe vers le bas pour les coins, vers le centre pour les milieux). |
| Les pieds des coins frottent au lieu de décoller | Pieds du milieu trop hauts au repos, ou patte du milieu qui plie sous la charge | Refaire les trims de S2 et S5 pour que les pieds du milieu soient bien au niveau des coins. Si le servo du milieu peine, augmenter `MID_AMP` avec prudence ou alléger le robot (batterie de 800 mAh). Noter l'observation : c'est le point le moins validé de la conception. |
| Le robot tourne au lieu d'aller droit | Trims inégaux, sol glissant | Reprendre les trims des 4 coins, essayer un tapis ou du carton. |
| Les pieds du milieu glissent | Prévu par la conception | Ils doivent rester lisses ; seuls les pieds des coins reçoivent un embout caoutchouc. |
| Le palonnier tourne dans son logement | Pièce imprimée hors cote | Vérifier avec le fit test, revisser dans les trous pré‑percés. |
| Les servos chauffent | 5,9 V, en haut de la plage du SG90, ou patte qui force | Laisser refroidir, vérifier les frottements ; sur la série suivante, passer à 5,0 V (section 6). |

---

## 10. Pour aller plus loin

Pour un deuxième atelier ou les enfants qui finissent en avance :

- **Changer la marche** : pas plus grand (`CORNER_AMP`), bascule plus forte (`MID_AMP`), cadence plus rapide (`GAIT_PERIOD_S`), et comparer.
- **Piloter depuis l'ordinateur** par le moniteur série (115200 bauds) : `w` `s` `a` `d` pour marcher, espace pour arrêter, `c` pour centrer.
- **Inventer un mouvement** : se dandiner, saluer avec une patte de coin, faire « oui » avec les pattes du milieu.
- **Ajouter un capteur** sur la barrette AUX (3,3 V, GND, I2C SDA GPIO 20, SCL GPIO 21, GPIO 2) : distance, lumière, bouton.
- **Remplacer les pattes et les plaques imprimées** par la version en circuit imprimé FR4 (`hexapod_legs_pcb/`, `hexapod_plates_pcb/`) : les pattes de coin se soudent à 90°, un beau projet de soudure pour des plus grands, avec un adulte.

---

*Robot hexapode · powered by [workshop-diy.org](https://workshop-diy.org)*
