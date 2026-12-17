<img src="../../assets/logo_wdiy.svg" alt="workshop-diy" height="80">

# Robot hexapode — carnet de missions

**powered by [workshop-diy.org](https://workshop-diy.org)**

**Atelier d'une journée · dès 12 ans · 2 enfants par robot**

> 🎮 La version interactive de ce carnet, avec les animations, les labos et les jeux, est [atelier.html](atelier.html). Le guide pour les adultes est [guide-animateur.md](guide-animateur.md).

**Mission : faire marcher un robot à six pattes… avec seulement six moteurs !** Aujourd'hui, ton équipe devient un vrai bureau d'études robotique. Vous allez construire un robot hexapode, lui donner un cerveau, le régler et tenter ses tout premiers pas.

> 🧪 **Secret d'ingénieur :** ce robot est tout neuf. Personne ne l'a encore fait marcher en vrai. Tu fais partie des premiers testeurs !

```mermaid
flowchart LR
  subgraph Matin
    M1["👋 1. Rencontre ton robot"] --> M2["🦗 2. Le secret de la marche"] --> M3["🔧 3. Bâtisseur"]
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
| Nom | Robot hexapode (« hexa » = six, « pode » = pied) |
| Pattes | 6 : 4 pattes de coin qui balancent, 2 pattes du milieu qui appuient |
| Muscles | 6 servomoteurs SG90, **un seul par patte** |
| Cerveau | ESP32‑C3 Super Mini, qui commande lui‑même les 6 moteurs |
| Énergie | une batterie LiPo 2S (7,4 V), chargée par un adulte |
| Corps | deux plaques de 16,4 cm × 9,6 cm |
| Pas | le pied se lève d'environ 1,2 cm et avance d'environ 3 cm |
| Poids | 210 à 230 g, à peu près comme un smartphone |
| Télécommande | un téléphone, par Wi‑Fi |

### Le robot vu du dessus

```mermaid
flowchart TB
  subgraph Robot["Robot vu du dessus — l'avant est en haut"]
    direction TB
    FL["🦵 Coin avant gauche<br/>balance"] ~~~ FR["🦵 Coin avant droit<br/>balance"]
    ML["🦵 Milieu gauche<br/>appuie"] --- Carte["🟩 La carte<br/>🧠 cerveau ESP32‑C3"] --- MR["🦵 Milieu droit<br/>appuie"]
    RL["🦵 Coin arrière gauche<br/>balance"] ~~~ RR["🦵 Coin arrière droit<br/>balance"]
    FL --- Carte --- FR
    RL --- Carte --- RR
    Batt["🔋 Batterie, entre les deux plaques"] -.- Carte
  end
```

| Pièce | À quoi elle sert |
|---|---|
| Châssis | Deux plaques reliées par 6 colonnes : le squelette du robot. |
| Carte | Elle relie tout : la batterie, le cerveau et les 6 prises des moteurs. Elle fabrique aussi les bonnes tensions : 5,9 V pour les moteurs, 3,3 V pour le cerveau. |
| Cerveau (ESP32‑C3) | Il crée le Wi‑Fi, affiche la télécommande et envoie à chaque moteur sa position. |
| Servo de coin (× 4) | Il balance sa patte vers l'avant ou vers l'arrière. |
| Servo du milieu (× 2) | Il appuie sa patte vers le bas ou la remonte : il fait pencher le robot. |
| Support du milieu (× 2) | Il tient un servo du milieu sous la plaque du bas. |
| Pattes | 4 pattes de coin en L et 2 pattes du milieu, imprimées en 3D. |
| Batterie | Le réservoir d'énergie. Elle se charge avec un chargeur spécial, par un adulte. |

### Les règles d'or

1. 🔋 La batterie reste **débranchée** tant qu'un adulte n'a pas vérifié ton câblage.
2. 🚫 Jamais de choc, de pli ni de trou dans la batterie. Si elle gonfle, on la donne à un adulte. C'est un adulte qui la charge.
3. 🖐️ Doigts hors des pattes quand les moteurs sont allumés : elles peuvent bouger d'un coup.
4. 🛑 Si le robot s'arrête tout seul, c'est qu'il a faim : un adulte doit recharger la batterie.

**🏅 Badge : Rencontre ton robot**

---

## 🦗 Mission 2 — Le secret de la marche

*Comprends comment un robot avec un seul moteur par patte arrive quand même à marcher.*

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

### Labo 2 · La bascule

Un servo seul ne sait faire qu'une chose : tourner dans un sens puis dans l'autre. Une patte de coin peut donc **balancer** vers l'avant et vers l'arrière… mais pas se lever !

L'astuce : **pencher tout le robot**. Quand la patte du milieu gauche appuie vers le bas, le corps bascule sur les pieds de droite, et les deux pieds de coin gauches **décollent du sol**.

| La patte du milieu gauche appuie de… | Les pieds de coin gauches montent d'environ… |
|---|---|
| 10° | 7 mm |
| **20°** (la marche du robot) | **12 mm** |
| 30° | 16 mm |

### Labo 3 · La marche en 4 temps

```mermaid
flowchart LR
  A["Temps 1<br/>🟡 milieu gauche appuie<br/>le côté gauche se lève"] --> B["Temps 2<br/>🟡 coins gauches avancent en l'air<br/>⚫ coins droits poussent au sol"] --> C["Temps 3<br/>🟡 milieu droit appuie<br/>le côté droit se lève"] --> D["Temps 4<br/>🟡 coins droits avancent en l'air<br/>⚫ coins gauches poussent au sol"] --> A
```

- Un cycle complet (gauche puis droite) dure environ **2 secondes** à pleine vitesse.
- Pendant qu'un côté est en l'air, le robot tient sur **3 pieds** : les deux coins d'un côté et le milieu de l'autre. Un **trépied** !

> 💡 **Le savais-tu ?** Les fourmis et les scarabées marchent aussi sur des trépieds : l'avant et l'arrière d'un côté, plus le milieu de l'autre côté. Trois pieds au sol, c'est stable comme un tabouret.

> 🤸 **À toi !** Debout, pieds écartés, penche‑toi sur ta jambe droite : ton pied gauche devient léger et tu peux l'avancer sans frotter. Puis penche‑toi à gauche. C'est exactement ce que fait le robot !

**🏅 Badge : Le secret de la marche**

---

## 🔧 Mission 3 — Bâtisseur

*Assemble le corps et les moteurs. Les pattes et les palonniers (les petits bras blancs) restent dans leur sachet jusqu'à la mission 5.*

### Les étages du robot

```mermaid
flowchart TB
  C["🟩 La carte (le cerveau dessus)"] --- E1["4 petites colonnes M3 × 10"] --- P1["⬛ Plaque du haut"] --- E2["6 colonnes M3 × 20<br/>🔋 la batterie au milieu"] --- P2["⬛ Plaque du bas<br/>4 servos de coin dans les trous"] --- S["🟦 2 supports + servos du milieu, dessous"]
```

### Les étapes

- [ ] 1. Glisse chaque **servo de coin** dans son trou de la plaque du bas, **par en dessous**. Les petites oreilles du servo se posent sous la plaque, l'axe du moteur regarde **vers le bas**. Visse‑le avec les 2 vis de son sachet.
- [ ] 2. Glisse chaque **servo du milieu** dans son support, axe vers le centre du robot. 👤 *Un adulte vérifie le sens.* Puis visse le support **sous** la plaque du bas, avec 4 vis M3 × 6 passées par le dessus.
- [ ] 3. Pose la **batterie** sur la plaque du bas, entre les servos, et serre la sangle velcro. **Ne la branche pas !**
- [ ] 4. Visse les **6 colonnes** M3 × 20 sur la plaque du bas, puis la **plaque du haut** dessus.
- [ ] 5. Visse les 4 petites colonnes M3 × 10 sur la plaque du haut, puis la **carte** dessus, prise USB‑C du cerveau **vers l'avant**. 👤 *Le cerveau (Super Mini) est déjà en place et marqué par un adulte.*
- [ ] 6. Fais monter les câbles des 6 servos jusqu'à la carte, sans les coincer.

> 💡 Une vis perdue, c'est une patte qui boite ! Range toutes les vis dans le petit bac de ton équipe.

**Rôles qui tournent :** à chaque étape, un **lecteur** lit à voix haute, un **monteur** visse, et tout le monde **contrôle** avant de cocher.

**🏅 Badge : Bâtisseur**

---

## 🔌 Mission 4 — Électricien

*Branche chaque moteur sur la bonne prise.*

### Le chemin d'un ordre

```mermaid
flowchart LR
  T["📱 Téléphone<br/>tu appuies sur ▲"] -- "ondes Wi‑Fi" --> E["🧠 Cerveau<br/>ESP32‑C3"] -- "6 fils de signal<br/>un par moteur" --> S["🦵 6 servos"]
```

Pas de chef d'orchestre sur ce robot : l'ESP32‑C3 a **exactement 6 sorties** pour piloter des moteurs. Une par patte, pile ce qu'il faut !

### Le chemin du courant

```mermaid
flowchart LR
  B["🔋 Batterie 2S<br/>7,4 V"] --> D1["⬇️ Convertisseurs<br/>5,9 V"] --> S["🦵 6 servos"]
  B --> D2["⬇️ Convertisseur<br/>3,3 V"] --> E["🧠 Cerveau"]
```

### Plan de câblage

| Prise | Moteur | Prise | Moteur |
|---|---|---|---|
| S1 | coin avant gauche | S4 | coin avant droit |
| S2 | milieu gauche | S5 | milieu droit |
| S3 | coin arrière gauche | S6 | coin arrière droit |

Les prises S1 à S3 sont sur le côté gauche de la carte (« LEFT LEGS »), S4 à S6 sur le côté droit (« RIGHT LEGS »), comme les pattes.

**Le code des couleurs :** chaque prise a 3 broches, **–**, **+** et **S**. Fil **marron** sur **–**, **rouge** sur **+**, **orange** sur **S** (le signal). Le **–** est du côté du bord de la carte : le fil marron regarde vers l'extérieur. Suis les lettres imprimées sur la carte.

> 👤 **Avec un adulte :** il vérifie les 6 prises, le sens des fils et le cerveau avant de brancher la batterie.

**🏅 Badge : Électricien**

---

## 🧠 Mission 5 — Cerveau

*Installe le programme, connecte ton téléphone, pose les pattes et apprends au robot sa position de repos.*

### Parle à ton robot

- [ ] Avec l'animateur, branche le robot à l'ordinateur en USB‑C et clique sur **Téléverser**.
- [ ] Sur le téléphone, rejoins le Wi‑Fi **Hexapod‑XXXX** écrit sur l'étiquette de ton robot (mot de passe sur l'étiquette).
- [ ] Ouvre la page **http://192.168.4.1** : c'est la télécommande !

### Ce que la lumière bleue te dit

| Clignotement | Ça veut dire |
|---|---|
| Lent | debout, prêt |
| Rapide | il marche |
| Très rapide | batterie faible, les moteurs sont coupés → appelle un adulte |

### Le réglage (calibration)

```mermaid
flowchart LR
  A["Centre all<br/>tous les moteurs au milieu"] --> B["Poser les pattes<br/>coins à 40° · pieds du milieu à la même hauteur"] --> C{"Test<br/>la patte part dans le bon sens ?"}
  C -- "oui" --> D["Trim<br/>régler chaque moteur"] --> E["Save trims 💾"]
  C -- "non" --> F["Flip direction<br/>UNE seule fois"] --> C
```

- [ ] **Centre all** : tous les moteurs vont au milieu.
- [ ] Pose les pattes sur les palonniers, en **position de repos** : chaque patte de coin pointe à **40°** de la ligne « tout droit sur le côté » (les pattes avant vers l'avant, les pattes arrière vers l'arrière), et les **pieds du milieu** sont à la **même hauteur** que les pieds des coins. 👤 *Un adulte vérifie avant que tu visses.*
- [ ] **Test** : une patte de coin doit partir **vers l'avant**, une patte du milieu doit **appuyer vers le bas**. Sinon : **Flip direction**, une seule fois (ça vaut pour les 6 moteurs).
- [ ] Règle le **Trim** de chaque moteur jusqu'à la position de repos parfaite, puis **Save trims**. Le robot s'en souviendra même éteint.

**🏅 Badge : Cerveau**

---

## 👣 Mission 6 — Premiers pas

*Entraîne-toi sur le robot virtuel (dans [atelier.html](atelier.html)), puis tente les premiers pas du vrai robot.*

Pose le robot au sol, appuie sur **Servos on**, puis essaie les flèches. Le curseur **Speed** règle la vitesse des pas.

> Un robot qui tombe ou qui tourne en rond, ce n'est pas un échec : c'est une information !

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
| Un moteur tremble ou grésille | Vérifie que la patte ne frotte pas et que le palonnier est bien posé. Refais son Trim. |
| Les pieds des coins frottent au sol au lieu de se lever | Les pieds du milieu sont trop hauts. Refais le Trim des deux pattes du milieu, ou appelle un adulte. |
| Il tourne au lieu d'aller tout droit | Refais les Trims des pattes de coin, puis essaie un autre sol (tapis, carton). |
| Les pieds du milieu glissent un peu | C'est normal : ils glissent à chaque pas. Note‑le quand même ! |
| Une seule patte part à l'envers | Son moteur est monté dans le mauvais sens : appelle un adulte. |
| Le téléphone ne trouve pas le Wi‑Fi | La batterie est‑elle branchée ? La lumière bleue clignote‑t‑elle ? Vérifie le nom sur l'étiquette. |
| La lumière bleue clignote très vite | Batterie faible : le robot a coupé ses moteurs pour la protéger. Appelle un adulte. |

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

1. Combien de moteurs a le robot ? *(6 · 12 · 18)*
2. Que font les deux pattes du milieu ? *(elles avancent le robot · elles appuient pour le pencher · rien du tout)*
3. Une impulsion de 1 500 µs met le servo… *(tout à gauche · au milieu · tout à droite)*
4. La patte du milieu gauche appuie. Quels pieds se lèvent ? *(les coins gauches · les coins droits · tous)*
5. Sur combien de pieds tient le robot quand un côté est en l'air ? *(2 · 3 · 6)*
6. Le robot tombe pendant un essai. C'est… *(un échec · une information utile)*

<details><summary>Réponses</summary>

1. 6 · 2. elles appuient pour le pencher · 3. au milieu · 4. les coins gauches · 5. 3, un trépied · 6. une information utile

</details>

### Mes badges

| 👋 | 🦗 | 🔧 | 🔌 | 🧠 | 👣 | 🏅 |
|---|---|---|---|---|---|---|
| ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ |

Le diplôme d'ingénieur robotique s'imprime depuis [atelier.html](atelier.html), avec ton prénom et tes badges.

**🏅 Badge : Ingénieur**

---

*Robot hexapode · powered by [workshop-diy.org](https://workshop-diy.org)*
