<img src="../../assets/logo_wdiy.svg" alt="workshop-diy" height="80">

# Robot hexapode — teasers

**powered by [workshop-diy.org](https://workshop-diy.org)**

Dépôt : https://github.com/abourdim/hexapod-robot

> Règle de marque : chaque contenu affiche le **titre du projet** (« Robot hexapode »), le **logo workshop-diy** et la mention **« powered by workshop-diy.org »**.

> Rien n'a encore tourné sur le vrai matériel : les cartes passent les contrôles KiCad, le châssis n'a aucune collision en CAO et le firmware compile. Les teasers parlent de « premiers pas » à venir, jamais d'un robot qui marche déjà.

---

## Accroches courtes (bio, slogan du dépôt, texte alternatif)

- **Robot hexapode** : un robot à six pattes qui ne demande que six moteurs, piloté depuis ton téléphone. Carte, châssis, firmware : tout est dans un seul dépôt.
- 6 pattes, 6 servos, 1 ESP32‑C3, 0 bibliothèque externe.
- Un servo par patte : les pattes du milieu font basculer le corps, les pattes des coins le font avancer.

---

## X / Bluesky

**1**

> 🦗 Robot hexapode
> Six pattes. Six servos. Pas un de plus.
> L'astuce : les deux pattes du milieu font basculer le corps pour soulever un côté, les quatre pattes des coins avancent.
> github.com/abourdim/hexapod-robot
> powered by workshop-diy.org

**2**

> 🦗 Robot hexapode
> Une patte avec un seul moteur ne peut pas à la fois se lever et avancer. Alors on triche : on penche tout le robot. 20° sur la patte du milieu gauche, et le corps bascule sur ses pieds de droite : les pieds de coin gauches décollent d'environ 12 mm.
> powered by workshop-diy.org

**3**

> 🦗 Robot hexapode — compte à rebours avant les premiers pas :
> ✅ Carte conçue (contrôles KiCad OK)
> ✅ Châssis prêt à imprimer, sans collision en CAO
> ✅ Firmware compilé
> ⬜ Il marche
> powered by workshop-diy.org

**4**

> 🦗 Robot hexapode
> Toutes les pièces sortent d'un script : la carte KiCad, le châssis FreeCAD, les fichiers de commande, et même des pattes en circuit imprimé si tu préfères le FR4 au PLA.
> github.com/abourdim/hexapod-robot
> powered by workshop-diy.org

---

## LinkedIn

> 🦗 **Robot hexapode**
>
> Après le quadrupède, voici son cousin à six pattes, avec une contrainte : **un seul servo par patte**, soit 6 SG90 en tout.
>
> • **La marche :** un servo seul ne sait que balancer sa patte d'avant en arrière. Les quatre pattes des coins font donc ça, et les deux pattes du milieu jouent les vérins : en appuyant d'un côté, elles font basculer le corps sur les pieds de l'autre côté, et les pattes de coin du côté qui appuie décollent d'environ 12 mm. Ces pattes avancent en l'air pendant que les autres poussent au sol.
> • **Électronique :** une carte KiCad 9 avec un ESP32‑C3 Super Mini enfiché, qui pilote les 6 servos directement, sans puce intermédiaire. Trois convertisseurs abaissent la tension d'une batterie LiPo 2S : deux donnent 5,9 V aux servos, un donne 3,3 V à la logique. Elle est prête à commander et à faire assembler chez JLCPCB.
> • **Mécanique :** un châssis FreeCAD en STL prêts à imprimer, ou en DXF pour la découpe laser. En CAO, aucune pièce n'entre en collision sur toute l'amplitude des servos. En option, les pattes et les plaques existent en circuit imprimé FR4.
> • **Firmware :** une page de pilotage Wi‑Fi sur le téléphone, la calibration des servos intégrée et une coupure automatique quand la batterie faiblit.
>
> Tout est validé côté logiciel : contrôles KiCad, balayage de collisions, compilation. Rien n'a encore été construit. Reste la vraie épreuve, le matériel. Suis l'aventure, ou construis‑le avec moi.
> 🔗 github.com/abourdim/hexapod-robot
>
> powered by workshop-diy.org

---

## Script vidéo courte (15–20 s)

Vidéo rendue : [teaser_fr_9x16.mp4](../videos/fr/teaser_fr_9x16.mp4). En‑tête fixe sur toute la vidéo : logo workshop‑diy, « Robot hexapode », « powered by workshop-diy.org » ; logo en grand sur le plan final.

| Plan | Image | Texte à l'écran |
|---|---|---|
| 1 | Le robot en 3D, vue de trois quarts | « Six pattes, **six moteurs.** » |
| 2 | La carte électronique (rendu KiCad) | « Sa carte : **conçue.** » — *ESP32‑C3 · 6 sorties servo · LiPo 2S* |
| 3 | Le robot vu de face, penché sur un côté | « Il penche pour **lever ses pattes.** » — *20° au milieu = 12 mm de levée* |
| 4 | La télécommande Wi‑Fi sur un téléphone | « Tu le pilotes **depuis ton téléphone.** » |
| 5 | Plan final avec le logo | « Premiers pas, **bientôt.** » + lien du dépôt |

---

## Idées pour une série

Chaque épisode commence par « Robot hexapode — » et se termine par « powered by workshop-diy.org ».

- « Pourquoi six pattes et seulement six moteurs ? »
- « La bascule : comment une patte du milieu soulève tout un côté »
- « Un ESP32‑C3 a exactement 6 canaux PWM. Mon robot a exactement 6 servos. »
- « Des pattes en circuit imprimé, soudées à 90° »
- « Les cartes arrivent : premier allumage, sans servos »
- « Premiers pas : va‑t‑il avancer ou tourner en rond ? »

---

## Hashtags

\#RobotHexapode #workshopdiy #robotique #hexapode #ESP32 #impression3D #KiCad #FreeCAD #DIY #maker #opensource

---

*Robot hexapode · powered by [workshop-diy.org](https://workshop-diy.org)*
