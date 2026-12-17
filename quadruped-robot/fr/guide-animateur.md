<img src="../../assets/logo_wdiy.svg" alt="workshop-diy" height="80">

# Robot quadrupède — guide de l'animateur

**powered by [workshop-diy.org](https://workshop-diy.org)**

**Une journée (6 h) · enfants d'environ 12 ans · 2 enfants par robot · 7 missions, 7 badges**

Dépôt du projet : https://github.com/abourdim/quadruped-robot
Carnet de mission des enfants : [atelier.html](atelier.html) (version texte : [atelier.md](atelier.md))
**Version interactive de ce guide** (frise en direct, calculateur, plan de salle, dépannage guidé) : [guide-animateur.html](guide-animateur.html)

> **À lire avant tout.** Ce robot n'a encore jamais été monté ni testé sur du vrai matériel : la carte passe les contrôles KiCad, le châssis n'a aucune collision en CAO, le firmware compile, mais c'est tout. **Tu dois monter un robot pilote complet, du début à la fin, avant d'animer cet atelier.** Ce pilote sert à valider les pièces imprimées, la calibration, les temps de chaque mission et les réglages de la marche (`STAND_DEPTH`, `STRIDE`, `LIFT`, `TROT_PERIOD_S` dans `firmware/quadruped/quadruped.ino`), qui devront probablement être ajustés.
> Avec les enfants, la fin de journée est une **tentative de premiers pas**, jamais une promesse. Dis‑le comme une chance : « **Vous êtes les premiers testeurs** de ce robot. Personne ne l'a encore fait marcher. Ce que vous allez observer aujourd'hui va servir à l'améliorer. »

---

## 1. Objectifs

À la fin de la journée, chaque enfant sait :

- dire comment un robot à pattes avance : 2 moteurs par patte (hanche et genou), et le **trot** (les pattes en diagonale bougent ensemble) ;
- expliquer ce qu'est un **servo** : un petit moteur qui va à la position qu'on lui demande ;
- monter un châssis en suivant un plan, avec les bonnes vis au bon endroit ;
- brancher 8 servos sur les bonnes prises (S1 à S8) ;
- envoyer un programme dans le robot et le **calibrer** (position debout, sens, réglage fin) ;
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

**Pas de soudure pour les enfants.** Toutes les soudures sont faites par l'animateur avant l'atelier (voir la checklist).

### Ce que fait l'adulte, ce que font les enfants

Certaines étapes sont trop délicates à 12 ans. Elles sont faites ou vérifiées par un adulte :

```mermaid
flowchart TB
    subgraph AV["🧑‍🏫 Avant l'atelier : adulte seul"]
        direction LR
        A1[Soudures] --> A2[Super Mini<br/>5V sur 5V] --> A3[Pré‑perçage<br/>1,5 mm] --> A4[Batteries<br/>chargées]
    end
    subgraph JJ["🧒 + 🧑‍🏫 Le jour J"]
        direction LR
        K1[Enfants<br/>vissent] --> V1{{Adulte<br/>vérifie}} --> K2[Enfants<br/>branchent] --> V2{{Adulte<br/>vérifie}} --> B[🔋 Adulte<br/>branche la batterie]
    end
    AV --> JJ
```

| Étape | Qui |
|---|---|
| Soudures (embases, connecteurs de servos, XT30, barrette AUX, broches du Super Mini) | **Adulte, avant l'atelier** |
| Super Mini enfiché sur la carte dans le bon sens (5V sur 5V) et marqué au feutre | **Adulte, avant l'atelier** ; vérifié à nouveau avant la mise sous tension |
| Pré‑perçage à 1,5 mm des logements de palonnier | **Adulte, avant l'atelier** |
| Visser les servos dans les supports et les fémurs (vis du sachet) | Enfants |
| Vis M3 × 30 + écrous nylstop des supports de hanche | Enfants : mettent les vis en place. **Adulte : tient la clé et fait le serrage final** (après avoir vérifié le sens des servos) |
| Entretoises et vis M3 × 6 de la carte | Enfants, adulte vérifie |
| Branchement des 8 servos (S1 à S8) | Enfants, **adulte vérifie chaque robot** avant de brancher la batterie |
| Brancher la batterie | **Adulte**, ou enfant sous le regard de l'adulte, après validation du câblage |
| Position des palonniers | **Adulte vérifie l'angle** (position debout) avant que les enfants vissent |
| Vis de palonnier dans les trous pré‑percés | Enfants, avec un tournevis de précision |
| Téléversement | Enfants cliquent, adulte prépare l'ordinateur |
| Charge des batteries | **Adulte uniquement** |

---

## 3. La journée en un coup d'œil

```mermaid
flowchart TB
    subgraph MATIN["☀️ Matin"]
        direction LR
        M1["👋 1 · Rencontre<br/>9 h 00"] --> M2["🦵 2 · Marche<br/>9 h 30"] --> P1(("☕")) --> M3["🔧 3 · Bâtisseur<br/>10 h 30"]
    end
    L(("🍽️ déjeuner<br/>12 h 00"))
    subgraph APM["🌤️ Après‑midi"]
        direction LR
        M4["🔌 4 · Électricien<br/>13 h 00"] --> M5["🧠 5 · Cerveau<br/>13 h 30"] --> P2(("☕")) --> M6["👣 6 · Premiers pas<br/>14 h 30"] --> M7["🏅 7 · Ingénieur<br/>15 h 25"]
    end
    MATIN --> L --> APM
```

**Où passent les 5 h 20 de missions** (une case = 10 min)

| Partie | Durée | |
|---|---|---|
| 🧭 Comprendre (missions 1, 2) | 1 h 15 | 🟨🟨🟨🟨🟨🟨🟨🟨 |
| 🔧 Construire et câbler (missions 3, 4) | 1 h 50 | 🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦 |
| 🧠 Programmer et calibrer (mission 5) | 45 min | 🟪🟪🟪🟪🟪 |
| 👣 Tester et présenter (missions 6, 7) | 1 h 30 | 🟩🟩🟩🟩🟩🟩🟩🟩🟩 |

**Plan de salle conseillé**

```mermaid
flowchart TB
    E["📽️ Écran : carnet + frise"] --- AN["🧑‍🏫 Table animateur<br/>+ robot pilote"]
    AN --- T1["🤖🤖 Table 1"] & T2["🤖🤖 Table 2"] & T3["🤖🤖 Table 3"]
    AN --- Z["👣 Zone d'essai<br/>au sol, dégagée"]
    Z --- PC["💻 Ordinateurs<br/>téléversement"]
    Z --- LI["🔋 Zone LiPo<br/>sac ignifuge + sable"]
    style Z fill:#e6f6ec,stroke:#1f9d55
    style LI fill:#fde3e1,stroke:#e0483e
    style AN fill:#dfe8ff
```

| Horaire | Durée | Mission | Badge |
|---|---|---|---|
| 9 h 00 – 9 h 30 | 30 min | 1. Rencontre ton robot | « Rencontre ton robot » |
| 9 h 30 – 10 h 15 | 45 min | 2. Le secret de la marche | « Le secret de la marche » |
| 10 h 15 – 10 h 30 | 15 min | *Pause (bouger, boire)* | |
| 10 h 30 – 11 h 15 | 45 min | 3. Bâtisseur, partie 1 : hanches et plaques | |
| 11 h 15 – 11 h 25 | 10 min | *Pause mouvement : le jeu du trot* | |
| 11 h 25 – 12 h 00 | 35 min | 3. Bâtisseur, partie 2 : genoux, batterie, carte | « Bâtisseur » |
| 12 h 00 – 13 h 00 | 1 h | *Déjeuner* | |
| 13 h 00 – 13 h 30 | 30 min | 4. Électricien | « Électricien » |
| 13 h 30 – 14 h 15 | 45 min | 5. Cerveau | « Cerveau » |
| 14 h 15 – 14 h 30 | 15 min | *Pause* | |
| 14 h 30 – 15 h 25 | 55 min | 6. Premiers pas | « Premiers pas » |
| 15 h 25 – 16 h 00 | 35 min | 7. Ingénieur | « Ingénieur » |

Les horaires sont à ajuster avec les temps mesurés sur ton robot pilote. Si une mission déborde, raccourcis la mission 6 plutôt que de presser le montage.

---

## 4. Comment le robot est commandé

À montrer pendant la mission 2, et à garder en tête pour le dépannage.

```mermaid
flowchart LR
    T["📱 Téléphone<br/>page http://192.168.4.1"] -- "Wi‑Fi<br/>réseau Quadruped‑XXXX" --> E["ESP32‑C3 Super Mini<br/>le cerveau"]
    E -- "I2C" --> P["PCA9685<br/>16 sorties de servo"]
    P -- "8 signaux S1…S8" --> S["8 servos SG90<br/>4 hanches + 4 genoux"]
    B["🔋 LiPo 1S<br/>3,0 – 4,2 V"] --> C["Chargeur USB‑C<br/>+ élévateur 5,2 V"]
    C -- "alimentation" --> S
    C -- "alimentation" --> E
```

Version enfant : « Le téléphone parle au cerveau par Wi‑Fi. Le cerveau dit à une petite puce quelle position donner à chaque moteur. La puce envoie un signal à chacun des 8 moteurs. »

---

## 5. Les 7 missions

Chaque mission a une page dans le carnet des enfants ([atelier.html](atelier.html)). Projette‑la au début de la mission, puis laisse les binômes la suivre sur leur écran ou sur papier.

### Mission 1 — Rencontre ton robot (30 min)

- **But :** donner envie, poser les règles, former les binômes.
- **Les enfants :** se présentent, forment les binômes, reçoivent leur boîte de kit (fermée) et l'étiquette du réseau Wi‑Fi de leur robot. Ils regardent le robot en 3D tourner, marcher et se démonter.
- **À projeter :** le viewer 3D `robot_3d/index.html` (boutons *Walk*, *Exploded*, *Labels*), puis la page Mission 1 du carnet ; montre aussi le robot pilote en vrai.
- **Ce que tu dis :**
  - « Ce robot a 4 pattes et 8 petits moteurs. Aujourd'hui, chaque équipe construit le sien. »
  - « Vous êtes les premiers testeurs : personne ne l'a encore fait marcher. On va essayer ensemble. Si ça ne marche pas du premier coup, c'est normal, et c'est ça qu'on va apprendre. »
  - Les 3 règles batterie (section 7), répétées à voix haute par chaque binôme.
- **Point de contrôle :** chaque binôme a son kit, connaît le nom de son robot (`Quadruped-XXXX`) et sait répéter les 3 règles batterie.
- **Badge :** « Rencontre ton robot ».

### Mission 2 — Le secret de la marche (45 min)

- **But :** comprendre ce que le robot va faire avant de le construire.
- **Les enfants :**
  1. **Le servo** (10 min) : dans l'**explorateur de servo** du carnet, ils bougent le curseur et voient le bras tourner. Puis ils regardent un vrai servo bouger sur le robot pilote (bouton *Test*).
  2. **La patte** (10 min) : dans le **labo de la patte**, ils changent l'angle de la hanche et du genou et voient où arrive le pied. Fémur de 45 mm, tibia de 55 mm.
  3. **Le trot** (15 min) : ils regardent l'**animation du trot**, puis le font eux‑mêmes à quatre pattes ou avec les mains : avant gauche + arrière droite, puis avant droite + arrière gauche.
  4. **L'inventaire** (10 min) : ils sortent les pièces et cochent la liste du carnet.
- **À projeter / utiliser :** page Mission 2 du carnet (explorateur de servo, labo de la patte, animation du trot), puis le schéma « Comment le robot est commandé » (section 4).
- **Ce que tu dis :**
  - « Un servo, c'est un moteur qui obéit : on lui donne une position, il y va. »
  - « Chaque patte a deux servos : la hanche fait avancer la patte, le genou la plie. »
  - « Au trot, les pattes en diagonale bougent ensemble. Un pas complet dure moins d'une seconde (0,9 s). Le pied se lève de 18 mm, presque 2 cm. »
- **Point de contrôle :** chaque binôme sait montrer quelles pattes bougent ensemble et a coché sa liste de pièces.
- **Badge :** « Le secret de la marche ».

### Mission 3 — Bâtisseur (45 min + 35 min, avec une pause mouvement au milieu)

```mermaid
flowchart TB
    subgraph P1["Partie 1 · 45 min"]
        direction LR
        H["4 servos de hanche<br/>dans les supports"] --> C1{{"🧑‍🏫 sens<br/>vérifié ?"}}
        C1 -- oui --> S["Sandwich :<br/>plaques + 8 × M3 × 30"] --> N["🧑‍🏫 serre<br/>les nylstop"]
        C1 -- non --> H
    end
    P(("🏃 jeu du trot · 10 min"))
    subgraph P2["Partie 2 · 35 min"]
        direction LR
        BA["Batterie sous la plaque<br/>⚠️ débranchée"] --> G["4 servos de genou<br/>dans les fémurs"] --> CA["Entretoises + carte<br/>USB‑C vers l'avant"] --> CB["Câbles<br/>vers le haut"]
    end
    P1 --> P --> P2
```

- **But :** assembler le châssis complet, **sans fixer les palonniers** (ils seront posés à la mission 5).
- **Partie 1, hanches et plaques (45 min) :**
  1. Visser un servo de hanche dans chaque support, **par l'extérieur** : les pattes de fixation du servo sur la face extérieure, l'axe vers l'extérieur (vers l'avant pour les pattes avant, vers l'arrière pour les pattes arrière).
  2. **Montrer à un adulte** les 4 supports avant de continuer.
  3. Prendre les 4 supports en sandwich entre les deux plaques, mettre les 8 vis M3 × 30. **L'adulte serre les écrous nylstop** avec la clé.
- **Pause mouvement (10 min) :** le jeu du trot. Toute la salle trotte à quatre pattes au signal « diagonale 1 ! », « diagonale 2 ! ».
- **Partie 2, genoux, batterie, carte (35 min) :**
  4. Attacher la batterie sous la plaque inférieure avec la sangle velcro. **Ne pas la brancher.**
  5. Passer chaque servo de genou dans la découpe du fémur, par l'extérieur, et le visser. Son axe sort du même côté que les pattes de fixation.
  6. Fixer les 4 entretoises M3 × 10 sur la plaque supérieure, puis la carte dessus avec les vis M3 × 6, **USB‑C du Super Mini vers l'avant**.
  7. Faire passer les câbles des servos vers le haut par les fentes.
- **À projeter / utiliser :** page Mission 3 du carnet, étape par étape ; le viewer 3D en vue éclatée pour montrer où va chaque pièce.
- **Ce que tu dis :**
  - « Le lecteur lit l'étape, le monteur fait, puis on échange. »
  - « Avant de serrer, on vérifie le sens des servos. Une fois serré, c'est long à défaire. »
  - « Les vis vont dans un bac : une vis perdue, c'est un robot qui attend. »
- **Ton rôle :** vérifier le sens des 4 servos de hanche **avant** le serrage des M3 × 30, serrer les écrous, garder le rythme. Un binôme en avance aide un autre binôme.
- **Point de contrôle :** châssis rigide, 8 servos fixés dans le bon sens, carte fixée, batterie attachée et débranchée, palonniers encore dans le sachet.
- **Badge :** « Bâtisseur ».

### Mission 4 — Électricien (30 min)

```mermaid
flowchart LR
    subgraph G["Côté gauche de la carte"]
        S1["S1 · hanche AV G"]
        S2["S2 · genou AV G"]
        S3["S3 · hanche AR G"]
        S4["S4 · genou AR G"]
    end
    subgraph D["Côté droit de la carte"]
        S5["S5 · hanche AV D"]
        S6["S6 · genou AV D"]
        S7["S7 · hanche AR D"]
        S8["S8 · genou AR D"]
    end
    G & D --> V{{"🧑‍🏫 vérifie chaque robot"}} --> B["🔋 batterie branchée<br/>LED bleue : clignote lentement"]
```

- **But :** brancher les 8 servos sur les bonnes prises.
- **Les enfants :** branchent chaque servo selon le tableau, en respectant le sens du connecteur indiqué sur la carte (fils marron/noir côté « − », jaune/orange côté « S » : à vérifier sur ta carte pilote). Ils rangent les câbles pour qu'ils ne gênent pas les pattes.

| Prise | Articulation | Prise | Articulation |
|---|---|---|---|
| S1 | hanche avant gauche | S5 | hanche avant droite |
| S2 | genou avant gauche | S6 | genou avant droit |
| S3 | hanche arrière gauche | S7 | hanche arrière droite |
| S4 | genou arrière gauche | S8 | genou arrière droit |

- **À projeter / utiliser :** page Mission 4 du carnet (plan de câblage) ; une photo de la carte du robot pilote câblée.
- **Ce que tu dis :**
  - « Chaque moteur a sa prise, comme chaque élève a sa place. S1, c'est la hanche avant gauche. »
  - « On ne branche pas la batterie : c'est un adulte qui vérifie d'abord. »
- **Ton rôle :** vérifier **chaque robot** avant la première mise sous tension : prises, sens des connecteurs, sens du Super Mini (5V sur 5V). Puis brancher la batterie, ou la faire brancher sous tes yeux.
- **Point de contrôle :** câblage validé par un adulte et noté dans le carnet. Batterie branchée : les servos restent éteints et la LED bleue du Super Mini clignote lentement.
- **Badge :** « Électricien ».

### Mission 5 — Cerveau (45 min)

```mermaid
flowchart TD
    U["⬆️ Téléverser"] --> W["📶 Wi‑Fi Quadruped‑XXXX<br/>http://192.168.4.1"] --> CA["Centre all"]
    CA --> PA["Poser les palonniers<br/>fémur 52° · tibia 92°"] --> AV{{"🧑‍🏫 angle OK ?"}}
    AV -- non --> PA
    AV -- oui --> T["Test, servo par servo"]
    T --> Q{"Bon sens ?"}
    Q -- "tous à l'envers" --> F["Flip direction<br/>⚠️ UNE seule fois"] --> T
    Q -- "un seul à l'envers" --> M["Revoir le montage<br/>de ce servo"]
    Q -- oui --> TR["Trim −30…+30<br/>jusqu'à la position debout"] --> SV["💾 Save trims"]
```

- **But :** mettre le programme dans le robot, puis lui apprendre sa position debout.
- **Les enfants :**
  1. **Téléversement** (10 min) : brancher le Super Mini à l'ordinateur préparé, cliquer sur *Téléverser*. Le firmware est déjà installé depuis la préparation : si l'envoi coince, on passe à la suite.
  2. **Connexion** : sur le téléphone, rejoindre le réseau `Quadruped-XXXX` de leur robot, ouvrir **http://192.168.4.1**.
  3. **Centre all** : tous les servos vont au milieu. Les palonniers ne sont toujours pas posés.
  4. **Poser les palonniers** en position debout : fémur penché d'environ **52° vers l'arrière** (genou vers l'arrière), tibia à environ **92° du fémur**, pied sous la hanche. **Un adulte vérifie l'angle**, puis les enfants vissent dans les trous pré‑percés.
  5. **Test** : choisir un servo, appuyer sur *Test*. Une hanche doit envoyer le pied vers l'avant, un genou doit se plier davantage. Si ça part dans l'autre sens : *Flip direction*, **une seule fois** (ça vaut pour tous les servos).
  6. **Trim** : pour chaque servo, régler le curseur (de −30 à +30) jusqu'à ce que la patte soit bien en position debout. Puis **Save trims** : le robot s'en souvient même éteint.
- **À projeter / utiliser :** page Mission 5 du carnet (position debout dessinée avec les angles) ; le robot pilote posé en position debout sur la table de l'animateur, comme modèle.
- **Ce que tu dis :**
  - « Le programme, c'est le cerveau. On le met dans la petite carte bleue. »
  - « Calibrer, c'est apprendre au robot comment il se tient debout. »
  - « *Flip direction*, c'est une seule fois. Si vous hésitez, appelez‑moi. »
- **Ton rôle :** aider au téléversement, vérifier l'angle des palonniers, surveiller qu'aucun binôme n'appuie plusieurs fois sur *Flip direction*.
- **Point de contrôle :** les 4 pattes sont pareilles en position debout, trims sauvegardés.
- **Badge :** « Cerveau ».

### Mission 6 — Premiers pas (55 min)

```mermaid
flowchart LR
    O["👀 Observer<br/>avance ? glisse ? penche ?"] --> N["📝 Noter"] --> C["🔧 Changer<br/>UNE seule chose"] --> E["▶️ Réessayer"] --> CO["⚖️ Comparer"] --> O
```

- **But :** tenter de faire marcher le robot, observer, comprendre.
- **Les enfants :**
  1. Poser le robot au sol dans la zone d'essai. *Servos on* : il doit tenir debout.
  2. Essayer les flèches (avancer, reculer, tourner à gauche, à droite) et **STOP**. Le curseur *Speed* règle la longueur du pas et la vitesse.
  3. Noter dans le carnet : est‑ce qu'il avance ? glisse ? penche ? tombe ? une patte frotte ?
  4. Changer **une seule chose** (vitesse, un trim, la surface du sol), réessayer, comparer.
  5. Filmer au moins un essai.
- **À projeter / utiliser :** page Mission 6 du carnet (grille d'observation).
- **Ce que tu dis :**
  - « Un vrai ingénieur ne dit pas “ça marche pas”. Il dit ce qu'il voit, il change une chose, il réessaie. »
  - « Si votre robot ne marche pas encore bien, votre observation est précieuse : c'est elle qui va améliorer le robot. »
- **Ton rôle :** encourager la démarche de test. Pour les binômes motivés, montrer sur un ordinateur les 4 réglages `STAND_DEPTH`, `STRIDE`, `LIFT`, `TROT_PERIOD_S` et en téléverser une variante ensemble.
- **Point de contrôle :** chaque binôme a fait au moins un essai filmé et noté ses observations.
- **Badge :** « Premiers pas ».

### Mission 7 — Ingénieur (35 min)

- **But :** raconter ce qu'on a appris, recevoir les badges, ranger en sécurité.
- **Les enfants :** chaque binôme présente en 2 minutes son robot, une réussite et un problème rencontré. Ils débranchent la batterie et rangent outils et vis. Remise des badges.
- **À projeter / utiliser :** page Mission 7 du carnet (tableau des badges, « ce que j'ai appris »).
- **Ce que tu dis :**
  - « Aujourd'hui vous avez construit, câblé, programmé et testé un robot. C'est exactement le travail d'un ingénieur. »
  - « Vos observations vont servir à la prochaine version du robot. »
- **Ton rôle :** faire le lien avec les objectifs (servo, trot, calibration, test), noter les retours pour améliorer l'atelier et le robot, récupérer et ranger les batteries.
- **Point de contrôle :** toutes les batteries débranchées et rangées dans le sac ignifuge, salle rangée, retours notés.
- **Badge :** « Ingénieur ».

---

## 6. Préparation en amont

Les délais sont des estimations à confirmer au moment de commander (fabrication, stock et livraison varient).

```mermaid
timeline
    title Compte à rebours avant l'atelier
    J‑60 : Lire le dépôt : Fit test imprimé : Commander cartes, servos, batteries
    J‑45 : Lancer les impressions
    J‑30 : Monter le robot pilote : Chronométrer les missions : Régler la marche
    J‑21 : Souder les cartes : Super Mini 5V sur 5V
    J‑14 : Flasher les Super Mini : Pré‑percer les palonniers
    J‑7 : Charger les batteries : Préparer ordinateurs et kits
    J‑1 : Installer la salle : Tester un robot
```

| Quand | Tâche | Fait |
|---|---|---|
| J‑60 | Lire `README.md`, `ORDERING.md`, `mechanical/BUILD.md`, `firmware/README.md` du dépôt | ☐ |
| J‑60 | Imprimer `mechanical/fit_test/fit_test.stl` et vérifier avec **les servos SG90 et les palonniers qui seront utilisés** (le servo entre sans forcer, le palonnier simple tombe à plat dans son logement sans tourner). Sinon, ajuster `src/cadlib.py` et relancer `src/build.sh`. | ☐ |
| J‑60 | Commander les cartes chez JLCPCB (fichiers dans `quadruped_controller/fab/`, assemblage face supérieure), **+ 1 carte de rechange minimum**. Vérifier la rotation des composants polarisés dans l'aperçu JLCPCB. Vérifier le stock de l'inductance L1 (stock faible au 15/12/2026, voir `ORDERING.md`). | ☐ |
| J‑60 | Commander servos, batteries, visserie, Super Mini, connecteurs (section 8), **+ 2 servos de rechange par robot** | ☐ |
| J‑45 | Lancer les impressions (PLA ou PETG, couches 0,2 mm, 4 périmètres, remplissage 30–40 %, sans supports ; PETG conseillé pour pattes et supports de hanche). Moins de 150 g de filament par robot. Mesurer le temps d'impression sur ta machine. | ☐ |
| J‑30 | **Monter le robot pilote en entier** et noter le temps réel de chaque mission | ☐ |
| J‑30 | Sur le pilote : flasher, calibrer, tester la marche, **ajuster `STAND_DEPTH`, `STRIDE`, `LIFT`, `TROT_PERIOD_S`** si besoin, et reporter les valeurs retenues dans le firmware des autres robots | ☐ |
| J‑30 | Photographier la carte câblée du pilote et le pilote en position debout (pour les missions 4 et 5) | ☐ |
| J‑21 | Souder sur chaque carte : 2 embases femelles 1×8 (8,5 mm), 8 barrettes mâles 1×3 (servos), barrette AUX 1×8, connecteur XT30. Souder les broches des Super Mini. | ☐ |
| J‑21 | **Enficher chaque Super Mini dans le bon sens** : la broche marquée **5V** sous le Super Mini doit tomber sur l'étiquette **5V** de la carte. Composants vers le haut, USB‑C au bord de la carte. Marquer le bon sens au feutre sur la carte et sur le Super Mini. | ☐ |
| J‑14 | Flasher chaque Super Mini avec le firmware validé, noter son réseau `Quadruped-XXXX`, étiqueter le kit | ☐ |
| J‑14 | Pré‑percer à 1,5 mm les logements de palonnier des fémurs et tibias, en se servant d'un palonnier du même modèle comme gabarit (les trous ne sont pas dans les pièces imprimées) | ☐ |
| J‑7 | Charger toutes les batteries (par l'USB‑C de la carte, sous surveillance) | ☐ |
| J‑7 | Préparer les ordinateurs : Arduino IDE, carte « esp32 by Espressif Systems » 3.x, **ESP32C3 Dev Module**, **USB CDC On Boot : Enabled**, sketch ouvert, test d'upload fait | ☐ |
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
- Charge uniquement par l'USB‑C de la carte, sous surveillance, dans un sac ignifuge, jamais sans adulte dans la salle.
- Le firmware coupe les servos sous **3,4 V** : c'est le signal de recharger.
- **Super Mini :** toujours dans le sens marqué. Branché à l'envers, les alimentations 3,3 V et 5 V arrivent sur des broches de données et peuvent le détruire.

**Ce que fait le robot selon la tension de la batterie**

```mermaid
stateDiagram-v2
    direction LR
    OK: ✅ OK (3,6 à 4,2 V)
    SOON: 🟠 (charge soon) sous 3,6 V
    LOW: 🔴 LOW - servos off sous 3,4 V
    OK --> SOON: la batterie se vide
    SOON --> LOW: encore plus
    LOW --> OK: recharge par l'USB‑C de la carte
```

**Servos et robot**
- Doigts hors des articulations quand les servos sont alimentés : un servo peut bouger d'un coup au moment de *Centre all* ou *Test*.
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
| Plaque inférieure | 1 | imprimée, ou découpée laser en 3 mm |
| Plaque supérieure | 1 | idem |
| Support de hanche | 4 | imprimé |
| Fémur | 4 | imprimé (ou version PCB, voir `quad_femur_pcb/`), logements pré‑percés |
| Tibia | 4 | imprimé, logements pré‑percés |
| Servo SG90 avec palonniers et vis | 8 | + 2 de rechange par robot |
| Carte `quadruped_controller` rév. B | 1 | assemblée, connecteurs soudés |
| ESP32‑C3 Super Mini | 1 | broches soudées, enfiché et marqué, flashé |
| Batterie LiPo 1S avec XT30 | 1 | env. 2 000 mAh (103450), 54 × 40 × 18 mm max |
| Vis M3 × 30 + écrous nylstop | 8 + 8 | supports de hanche |
| Entretoises M3 × 10 + vis M3 × 6 | 4 + 8 | fixation de la carte |
| Sangle velcro 10 mm | 1 | batterie |
| Câble USB‑C | 1 | programmation et charge |
| Étiquette avec le nom du réseau Wi‑Fi | 1 | |
| Carnet de mission imprimé | 1 par enfant | [atelier.html](atelier.html) |
| Badges | 7 par enfant | |

### Matériel commun

| Élément | Qté |
|---|---|
| Tournevis cruciformes de précision (vis de servo et de palonnier) | 1 par binôme |
| Clé plate ou à douille de 5,5 mm (écrous M3), pour l'adulte | 1 par adulte |
| Tournevis ou clé pour les vis M3 | 1 par binôme |
| Pinces brucelles | 1 par binôme |
| Petits bacs ou couvercles pour les vis | 1 par binôme |
| Ordinateurs préparés pour le téléversement | 1 pour 2 binômes minimum |
| Téléphones ou tablettes avec Wi‑Fi | 1 par binôme (fournis par la structure de préférence) |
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
    L -- "dès le démarrage" --> L1["PCA9685 non trouvée :<br/>Super Mini enfoncé, bon sens"]
    L -- "après un moment" --> L2["Batterie sous 3,4 V :<br/>recharger"]
    Q --> W["📶 Pas de Wi‑Fi"]
    W -- "LED éteinte" --> W1["Batterie ou firmware"]
    W -- "LED clignote" --> W2["Comparer avec l'étiquette<br/>Quadruped‑XXXX"]
    Q --> S["🦵 Servos"]
    S -- "aucun ne bouge" --> S1["Servos on / Centre all"]
    S -- "tous à l'envers" --> S2["Flip direction, une fois"]
    S -- "un seul à l'envers" --> S3["Revoir son montage"]
    S -- "un ne réagit pas" --> S4["Prise S1…S8, sens du fil"]
    Q --> U["⬆️ Téléversement bloqué"] --> U1["BOOT + RESET,<br/>autre câble USB‑C"]
```

| Symptôme | Cause probable | Que faire |
|---|---|---|
| La LED bleue clignote **très vite** dès le démarrage | Puce PCA9685 non trouvée | Vérifier que le Super Mini est bien enfoncé et dans le bon sens. Ouvrir le moniteur série (115200 bauds) : le message indique `PCA9685 NOT FOUND`. Changer de carte si ça persiste. |
| La LED clignote très vite **après** un moment d'utilisation, servos coupés | Batterie faible (sous 3,4 V) | La page affiche `LOW - servos off`. Recharger par l'USB‑C de la carte. Les servos reviennent quand la batterie remonte. |
| La page affiche « (charge soon) » | Batterie sous 3,6 V | Finir l'essai en cours et recharger. |
| Le téléversement ne démarre pas | Super Mini pas en mode programmation | Maintenir **BOOT**, appuyer sur **RESET**, relâcher **BOOT**, relancer le téléversement. Vérifier les réglages : *ESP32C3 Dev Module*, *USB CDC On Boot : Enabled*. Essayer un autre câble USB‑C (certains ne font que la charge). |
| Le téléphone ne trouve pas le réseau du robot | Batterie débranchée, firmware absent, ou mauvais réseau | Vérifier que la LED clignote. Comparer avec l'étiquette du robot. |
| Les servos ne bougent pas | Servos non alimentés | Appuyer sur *Servos on* ou *Centre all*. Ils sont éteints au démarrage, c'est normal. |
| Un servo **tremble** ou grésille | Il force contre une butée ou la patte est mal posée | Vérifier la position du palonnier (position debout), reprendre le trim. Vérifier que la patte ne frotte pas. Si ça continue, remplacer le servo. |
| Un servo ne réagit pas au *Test* | Mauvaise prise ou connecteur à l'envers | Comparer avec le tableau des prises, vérifier le sens du connecteur. |
| Toutes les articulations partent dans le mauvais sens | Sens global inversé | *Flip direction* **une fois**. |
| Une seule articulation part dans le mauvais sens | Servo monté à l'envers | Revoir l'étape de montage correspondante (sens de l'axe). |
| Le robot s'affaisse debout | Position debout mal réglée ou servo défectueux | Reprendre les trims. Le couple estimé au genou est d'environ 0,6 kg·cm pour 1,8 kg·cm disponibles sur un SG90 : un affaissement net indique plutôt un servo défectueux ou une mauvaise pose du palonnier. |
| Le robot glisse ou n'avance pas | Réglages de marche | Baisser la vitesse. Animateur : ajuster `STRIDE`, `LIFT`, `TROT_PERIOD_S`, `STAND_DEPTH`. Essayer une surface moins lisse. |
| Le palonnier tourne dans son logement | Pièce imprimée hors cote | Vérifier avec le fit test, revisser dans les trous pré‑percés. |

---

## 10. Pour aller plus loin

Pour un deuxième atelier ou les enfants qui finissent en avance :

- **Changer la marche** : pas plus long, pied plus haut, cadence plus rapide, et comparer.
- **Piloter depuis l'ordinateur** par le moniteur série : `w` `s` `a` `d` pour marcher, espace pour arrêter, `c` pour centrer.
- **Inventer un mouvement** : s'asseoir, saluer avec une patte, danser.
- **Ajouter un capteur** sur la barrette AUX (broches GPIO 2, 3, 20, 21) : distance, lumière, bouton.
- **Remplacer les fémurs imprimés** par la version en circuit imprimé (`quad_femur_pcb/`), plus rigide.

---

*Robot quadrupède · powered by [workshop-diy.org](https://workshop-diy.org)*
