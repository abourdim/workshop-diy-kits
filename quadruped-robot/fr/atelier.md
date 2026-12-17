<img src="../../assets/logo_wdiy.svg" alt="workshop-diy" height="80">

# Robot quadrupède — carnet de missions

**powered by [workshop-diy.org](https://workshop-diy.org)**

**Atelier d'une journée · dès 12 ans · 2 enfants par robot**

> 🎮 La version interactive de ce carnet, avec les animations, les labos et les jeux, est [atelier.html](atelier.html). Le guide pour les adultes est [guide-animateur.md](guide-animateur.md).

**Mission : apprendre à marcher… à un robot !** Aujourd'hui, ton équipe devient un vrai bureau d'études robotique. Vous allez construire un robot à quatre pattes, lui donner un cerveau, le régler et tenter ses tout premiers pas.

> 🧪 **Secret d'ingénieur :** ce robot est tout neuf. Personne ne l'a encore fait marcher en vrai. Tu fais partie des premiers testeurs !

```mermaid
flowchart LR
  subgraph Matin
    M1["👋 1. Rencontre ton robot"] --> M2["🦵 2. Le secret de la marche"] --> M3["🔧 3. Bâtisseur"]
  end
  subgraph Après-midi
    M4["🔌 4. Électricien"] --> M5["🧠 5. Cerveau"] --> M6["👣 6. Premiers pas"] --> M7["🏅 7. Ingénieur"]
  end
  M3 -- "🍽️ déjeuner" --> M4
```

À la fin de chaque mission, un adulte vérifie ton travail et tu gagnes un **badge**. Les 7 badges = le **diplôme d'ingénieur robotique** !

---

## 👋 Mission 1 — Rencontre ton robot

*Découvre ton robot, ses pièces et les règles de sécurité.*

### Carte d'identité

| | |
|---|---|
| Nom | Robot quadrupède |
| Pattes | 4, avec une hanche et un genou chacune |
| Muscles | 8 servomoteurs SG90 |
| Cerveau | ESP32‑C3 Super Mini |
| Chef d'orchestre | la puce PCA9685 |
| Énergie | une batterie LiPo, rechargeable en USB‑C |
| Corps | 13 cm × 8 cm |
| Patte | fémur 4,5 cm + tibia 5,5 cm |
| Poids | environ 220 g, comme une pomme et demie |
| Télécommande | un téléphone, par Wi‑Fi |

### Le robot vu du dessus

```mermaid
flowchart TB
  subgraph Robot["Robot vu du dessus — l'avant est en haut"]
    direction TB
    FL["🦵 Patte avant gauche<br/>servo de hanche + servo de genou"] ~~~ FR["🦵 Patte avant droite<br/>servo de hanche + servo de genou"]
    Carte["🟩 La carte<br/>🧠 cerveau ESP32‑C3 + 🎼 PCA9685"]
    RL["🦵 Patte arrière gauche"] ~~~ RR["🦵 Patte arrière droite"]
    FL --- Carte --- FR
    RL --- Carte --- RR
    Batt["🔋 Batterie, cachée dessous"] -.- Carte
  end
```

| Pièce | À quoi elle sert |
|---|---|
| Châssis | Deux plaques serrées en sandwich : le squelette du robot. |
| Carte | Elle relie tout : batterie, cerveau, chef d'orchestre et les 8 prises des moteurs. |
| Cerveau (ESP32‑C3) | Il crée le Wi‑Fi, affiche la télécommande et calcule où poser chaque pied. |
| Chef d'orchestre (PCA9685) | Il envoie à chacun des 8 moteurs son impulsion. |
| Servo de hanche (× 4) | Il balance la patte vers l'avant ou vers l'arrière. |
| Servo de genou (× 4) | Il plie ou déplie la patte. |
| Fémur / tibia | Les deux « os » de la patte : 4,5 cm et 5,5 cm. |
| Batterie | Le réservoir d'énergie, rechargeable par l'USB‑C de la carte. |

### Les règles d'or

1. 🔋 La batterie reste **débranchée** tant qu'un adulte n'a pas vérifié ton câblage.
2. 🚫 Jamais de choc, de pli ni de trou dans la batterie. Si elle gonfle, on la donne à un adulte.
3. 🖐️ Doigts hors des articulations quand les moteurs sont allumés : ils peuvent bouger d'un coup.
4. 🛑 Si le robot s'arrête tout seul, c'est qu'il a faim : il faut le recharger.

**🏅 Badge : Rencontre ton robot**

---

## 🦵 Mission 2 — Le secret de la marche

*Comprends comment un moteur, une patte et quatre pattes ensemble font avancer le robot.*

### Labo 1 · Le servomoteur

Le cerveau envoie au servo une petite impulsion électrique, **50 fois par seconde** (toutes les 20 millisecondes). Plus l'impulsion est longue, plus le bras tourne.

| Impulsion | Position du bras (environ) |
|---|---|
| 500 µs | tout d'un côté (0°) |
| **1 500 µs** | **au milieu (90°)** : c'est « Centre all » |
| 2 500 µs | tout de l'autre côté (180°) |

```mermaid
flowchart LR
  A["⚡ impulsion<br/>1,5 ms"] --> B["😴 pause<br/>18,5 ms"] --> A
```

### Labo 2 · La patte

Une patte, c'est deux os : le **fémur** (4,5 cm) et le **tibia** (5,5 cm). Le cerveau calcule l'angle de la hanche et celui du genou pour poser le pied au bon endroit : ça s'appelle la **cinématique inverse**.

En position debout : fémur penché vers l'arrière d'environ **52°**, tibia tourné d'environ **92°** par rapport au fémur, pied juste sous la hanche.

### Labo 3 · Le trot

```mermaid
flowchart LR
  A["Temps 1<br/>🟡 avant gauche + arrière droite se lèvent<br/>⚫ les deux autres poussent"] --> B["Temps 2<br/>🟡 avant droite + arrière gauche se lèvent<br/>⚫ les deux autres poussent"] --> A
```

- Les pattes qui se lèvent ensemble sont en **diagonale**.
- Un pas complet dure **0,9 seconde**. Le pied se lève de **1,8 cm** et avance de **4,6 cm** maximum.

> 💡 **Le savais-tu ?** Les chevaux, les chiens et les chats trottent aussi : leurs pattes en diagonale bougent ensemble. Il reste toujours deux pieds au sol, alors on ne tombe pas.

> 🤸 **À toi !** Mets-toi à quatre pattes avec ton équipe et trottez comme le robot : main gauche + genou droit, puis main droite + genou gauche.

**🏅 Badge : Le secret de la marche**

---

## 🔧 Mission 3 — Bâtisseur

*Assemble le corps et les pattes. Les palonniers (les petits bras blancs) restent dans leur sachet jusqu'à la mission 5.*

### Le sandwich

```mermaid
flowchart TB
  C["🟩 La carte (le cerveau dessus)"] --- P1["⬛ Plaque du haut"] --- S["🟦 4 supports de hanche + servos"] --- P2["⬛ Plaque du bas"] --- B["🔋 Batterie (velcro)"]
```

### Les étapes

- [ ] 1. Visse un **servo de hanche** dans chaque support, par l'extérieur. L'axe du moteur regarde vers l'extérieur.
- [ ] 2. Place les 4 supports entre les deux plaques avec les longues vis M3 × 30. 👤 *Un adulte vérifie le sens des servos puis serre les écrous.*
- [ ] 3. Attache la **batterie** sous la plaque du bas avec le velcro. **Ne la branche pas !**
- [ ] 4. Glisse chaque **servo de genou** dans son fémur et visse-le.
- [ ] 5. Visse les 4 entretoises sur la plaque du haut, puis la **carte** dessus, prise USB‑C vers l'avant. 👤 *Le cerveau est déjà en place et marqué par un adulte.*
- [ ] 6. Fais passer les câbles des 8 servos vers le haut par les fentes.

> 💡 Une vis perdue, c'est une patte qui boite ! Range toutes les vis dans le petit bac de ton équipe.

**Rôles qui tournent :** à chaque étape, un **lecteur** lit à voix haute, un **monteur** visse, et tout le monde **contrôle** avant de cocher.

**🏅 Badge : Bâtisseur**

---

## 🔌 Mission 4 — Électricien

*Branche chaque moteur sur la bonne prise.*

### Le chemin d'un ordre

```mermaid
flowchart LR
  T["📱 Téléphone<br/>tu appuies sur ▲"] -- "ondes Wi‑Fi" --> E["🧠 Cerveau<br/>ESP32‑C3"] -- "fils I2C" --> P["🎼 Chef d'orchestre<br/>PCA9685"] -- "8 câbles" --> S["🦵 8 servos"]
```

### Plan de câblage

| Prise | Moteur | Prise | Moteur |
|---|---|---|---|
| S1 | hanche avant gauche | S5 | hanche avant droite |
| S2 | genou avant gauche | S6 | genou avant droit |
| S3 | hanche arrière gauche | S7 | hanche arrière droite |
| S4 | genou arrière gauche | S8 | genou arrière droit |

Les prises S1 à S4 sont sur le côté gauche de la carte, S5 à S8 sur le côté droit, comme les pattes.

**Le code des couleurs :** chaque prise a 3 broches, **–**, **+** et **S**. Fil **marron** sur **–**, **rouge** sur **+**, **orange** sur **S** (le signal). Suis les lettres imprimées sur la carte.

> 👤 **Avec un adulte :** il vérifie les 8 prises, le sens des fils et le cerveau avant de brancher la batterie.

**🏅 Badge : Électricien**

---

## 🧠 Mission 5 — Cerveau

*Installe le programme, connecte ton téléphone et apprends au robot à se tenir bien droit.*

### Parle à ton robot

- [ ] Avec l'animateur, branche le robot à l'ordinateur en USB‑C et clique sur **Téléverser**.
- [ ] Sur le téléphone, rejoins le Wi‑Fi **Quadruped‑XXXX** écrit sur l'étiquette de ton robot.
- [ ] Ouvre la page **http://192.168.4.1** : c'est la télécommande !

### Ce que la lumière bleue te dit

| Clignotement | Ça veut dire |
|---|---|
| Lent | debout, prêt |
| Rapide | il marche |
| Très rapide | batterie faible ou problème → appelle un adulte |

### Le réglage (calibration)

```mermaid
flowchart LR
  A["Centre all<br/>tous les moteurs au milieu"] --> B["Poser les palonniers<br/>position debout 52° / 92°"] --> C{"Test<br/>la patte part dans le bon sens ?"}
  C -- "oui" --> D["Trim<br/>régler chaque moteur"] --> E["Save trims 💾"]
  C -- "non" --> F["Flip direction<br/>UNE seule fois"] --> C
```

- [ ] **Centre all** : tous les moteurs vont au milieu.
- [ ] Pose les palonniers : fémur penché vers l'arrière (≈ 52°), tibia à ≈ 92° du fémur, pied sous la hanche. 👤 *Un adulte vérifie l'angle avant que tu visses.*
- [ ] **Test** : la hanche envoie le pied vers l'avant, le genou se plie. Sinon : **Flip direction**, une seule fois.
- [ ] Règle le **Trim** de chaque moteur, puis **Save trims**. Le robot s'en souviendra même éteint.

**🏅 Badge : Cerveau**

---

## 👣 Mission 6 — Premiers pas

*Entraîne-toi sur le robot virtuel (dans [atelier.html](atelier.html)), puis tente les premiers pas du vrai robot.*

Pose le robot au sol, appuie sur **Servos on**, puis essaie les flèches. Le curseur **Speed** règle la longueur des pas.

> Un robot qui tombe, ce n'est pas un échec : c'est une information !

### Carnet d'essais

| Essai | Ce que j'ai changé | Ce que j'ai vu |
|---|---|---|
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |

### Enquête : ton robot fait quelque chose de bizarre ?

| 🔎 Ce que tu vois | Ce qu'il faut faire |
|---|---|
| Un moteur tremble ou grésille | Vérifie que la patte ne frotte pas et que le palonnier est en position debout. Refais son Trim. |
| Le robot s'affaisse | Refais les Trims. Si ça continue, un adulte teste le moteur. |
| Il glisse sans avancer | Baisse la vitesse, ou essaie un sol moins lisse (tapis, carton). |
| Une seule patte part à l'envers | Son moteur est monté dans le mauvais sens : appelle un adulte. |
| Le téléphone ne trouve pas le Wi‑Fi | La batterie est-elle branchée ? La lumière bleue clignote-t-elle ? Vérifie le nom sur l'étiquette. |
| La lumière bleue clignote très vite | Batterie faible ou problème de carte : appelle un adulte. |

**🏅 Badge : Premiers pas**

---

## 🏅 Mission 7 — Ingénieur

*Présente ton robot, réponds au grand quiz et récupère ton diplôme.*

### 2 minutes pour ton équipe

- [ ] Présente ton robot : son nom, sa couleur, son caractère.
- [ ] Raconte **une réussite** de la journée.
- [ ] Raconte **un problème** et comment vous l'avez cherché.
- [ ] Débranche la batterie et range les outils et les vis.

### Grand quiz

1. Combien de moteurs a le robot ? *(4 · 8 · 12)*
2. À quoi sert la puce PCA9685 ? *(recharger la batterie · envoyer leurs impulsions aux 8 moteurs · faire le Wi‑Fi)*
3. Une impulsion de 1 500 µs met le servo… *(tout à gauche · au milieu · tout à droite)*
4. Comment s'appelle la marche du robot ? *(le galop · le trot · la nage)*
5. Sur combien de pieds reste le robot pendant le trot ? *(1 · 2 · 4)*
6. Le robot tombe pendant un essai. C'est… *(un échec · une information utile)*

<details><summary>Réponses</summary>

1. 8 · 2. envoyer leurs impulsions aux 8 moteurs · 3. au milieu · 4. le trot · 5. 2 · 6. une information utile

</details>

### Mes badges

| 👋 | 🦵 | 🔧 | 🔌 | 🧠 | 👣 | 🏅 |
|---|---|---|---|---|---|---|
| ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ |

Le diplôme d'ingénieur robotique s'imprime depuis [atelier.html](atelier.html), avec ton prénom et tes badges.

**🏅 Badge : Ingénieur**

---

*Robot quadrupède · powered by [workshop-diy.org](https://workshop-diy.org)*
