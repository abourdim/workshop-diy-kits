<img src="../../assets/logo_wdiy.svg" alt="workshop-diy" height="80">

# Quadruped robot — mission book

**powered by [workshop-diy.org](https://workshop-diy.org)**

**One-day workshop · ages 12 and up · 2 kids per robot**

> 🎮 The interactive version of this book, with the animations, labs and games, is [atelier-en.html](atelier-en.html). The guide for adults is [guide-animateur-en.md](guide-animateur-en.md).

**Mission: teach a robot… to walk!** Today, your team becomes a real robotics lab. You will build a four-legged robot, give it a brain, tune it and try its very first steps.

> 🧪 **Engineer's secret:** this robot is brand new. Nobody has made it walk for real yet. You are one of the very first testers!

```mermaid
flowchart LR
  subgraph Morning
    M1["👋 1. Meet your robot"] --> M2["🦵 2. The secret of walking"] --> M3["🔧 3. Builder"]
  end
  subgraph Afternoon
    M4["🔌 4. Electrician"] --> M5["🧠 5. Brain"] --> M6["👣 6. First steps"] --> M7["🏅 7. Engineer"]
  end
  M3 -- "🍽️ lunch" --> M4
```

At the end of each mission, an adult checks your work and you earn a **badge**. All 7 badges = the **Robotics Engineer Diploma**!

---

## 👋 Mission 1 — Meet your robot

*Discover your robot, its parts and the safety rules.*

### ID card

| | |
|---|---|
| Name | Quadruped robot |
| Legs | 4, each with a hip and a knee |
| Muscles | 8 SG90 servo motors |
| Brain | ESP32‑C3 Super Mini |
| Conductor | the PCA9685 chip |
| Energy | a LiPo battery, charged over USB‑C |
| Body | 13 cm × 8 cm |
| Leg | femur 4.5 cm + tibia 5.5 cm |
| Weight | about 220 g, like an apple and a half |
| Remote control | a phone, over Wi‑Fi |

### The robot seen from above

```mermaid
flowchart TB
  subgraph Robot["Robot seen from above — the front is at the top"]
    direction TB
    FL["🦵 Front left leg<br/>hip servo + knee servo"] ~~~ FR["🦵 Front right leg<br/>hip servo + knee servo"]
    Board["🟩 The board<br/>🧠 ESP32‑C3 brain + 🎼 PCA9685"]
    RL["🦵 Rear left leg"] ~~~ RR["🦵 Rear right leg"]
    FL --- Board --- FR
    RL --- Board --- RR
    Batt["🔋 Battery, hidden underneath"] -.- Board
  end
```

| Part | What it does |
|---|---|
| Frame | Two plates squeezed together like a sandwich: the robot's skeleton. |
| Board | It connects everything: battery, brain, conductor and the 8 motor plugs. |
| Brain (ESP32‑C3) | It creates the Wi‑Fi, shows the remote control and works out where to put each foot. |
| Conductor (PCA9685) | It sends each of the 8 motors its pulse. |
| Hip servo (× 4) | It swings the leg forward or backward. |
| Knee servo (× 4) | It bends or straightens the leg. |
| Femur / tibia | The two "bones" of the leg: 4.5 cm and 5.5 cm. |
| Battery | The energy tank, charged through the board's USB‑C port. |

### The golden rules

1. 🔋 The battery stays **unplugged** until an adult has checked your wiring.
2. 🚫 Never hit, bend or pierce the battery. If it swells up, give it to an adult.
3. 🖐️ Keep your fingers out of the joints when the motors are on: they can move suddenly.
4. 🛑 If the robot stops on its own, it's hungry: it needs charging.

**🏅 Badge: Meet your robot**

---

## 🦵 Mission 2 — The secret of walking

*Find out how one motor, one leg, then four legs together make the robot move forward.*

### Lab 1 · The servo motor

The brain sends the servo a tiny electric pulse, **50 times per second** (every 20 milliseconds). The longer the pulse, the further the arm turns.

| Pulse | Arm position (about) |
|---|---|
| 500 µs | all the way to one side (0°) |
| **1,500 µs** | **in the middle (90°)**: that's "Centre all" |
| 2,500 µs | all the way to the other side (180°) |

```mermaid
flowchart LR
  A["⚡ pulse<br/>1.5 ms"] --> B["😴 pause<br/>18.5 ms"] --> A
```

### Lab 2 · The leg

A leg is two bones: the **femur** (4.5 cm) and the **tibia** (5.5 cm). The brain works out the hip angle and the knee angle to put the foot in the right spot: that's called **inverse kinematics**.

Standing pose: femur tilted backward by about **52°**, tibia turned about **92°** from the femur, foot right under the hip.

### Lab 3 · The trot

```mermaid
flowchart LR
  A["Beat 1<br/>🟡 front left + rear right lift up<br/>⚫ the other two push"] --> B["Beat 2<br/>🟡 front right + rear left lift up<br/>⚫ the other two push"] --> A
```

- The legs that lift together are **diagonal**.
- One full step takes **0.9 seconds**. The foot lifts **1.8 cm** and moves forward **4.6 cm** at most.

> 💡 **Did you know?** Horses, dogs and cats trot too: their diagonal legs move together. Two feet always stay on the ground, so they don't fall.

> 🤸 **Your turn!** Get down on all fours with your team and trot like the robot: left hand + right knee, then right hand + left knee.

**🏅 Badge: The secret of walking**

---

## 🔧 Mission 3 — Builder

*Put the body and the legs together. The servo horns (the little white arms) stay in their bag until mission 5.*

### The sandwich

```mermaid
flowchart TB
  C["🟩 The board (brain on top)"] --- P1["⬛ Top plate"] --- S["🟦 4 hip brackets + servos"] --- P2["⬛ Bottom plate"] --- B["🔋 Battery (Velcro)"]
```

### The steps

- [ ] 1. Screw a **hip servo** into each bracket, from the outside. The motor shaft points outward.
- [ ] 2. Put the 4 brackets between the two plates with the long M3 × 30 screws. 👤 *An adult checks which way the servos face, then tightens the nuts.*
- [ ] 3. Stick the **battery** under the bottom plate with the Velcro. **Don't plug it in!**
- [ ] 4. Slide each **knee servo** into its femur and screw it in.
- [ ] 5. Screw the 4 standoffs onto the top plate, then the **board** on top, USB‑C port facing forward. 👤 *The brain is already in place and marked by an adult.*
- [ ] 6. Pull the cables of the 8 servos up through the slots.

> 💡 A lost screw means a limping leg! Keep all the screws in your team's little tray.

**Take turns:** at each step, a **reader** reads out loud, a **builder** screws, and everyone **checks** before ticking the box.

**🏅 Badge: Builder**

---

## 🔌 Mission 4 — Electrician

*Plug each motor into the right socket.*

### The path of a command

```mermaid
flowchart LR
  T["📱 Phone<br/>you press ▲"] -- "Wi‑Fi waves" --> E["🧠 Brain<br/>ESP32‑C3"] -- "I2C wires" --> P["🎼 Conductor<br/>PCA9685"] -- "8 cables" --> S["🦵 8 servos"]
```

### Wiring map

| Socket | Motor | Socket | Motor |
|---|---|---|---|
| S1 | front left hip | S5 | front right hip |
| S2 | front left knee | S6 | front right knee |
| S3 | rear left hip | S7 | rear right hip |
| S4 | rear left knee | S8 | rear right knee |

Sockets S1 to S4 are on the left side of the board, S5 to S8 on the right side, just like the legs.

**The color code:** each socket has 3 pins, **–**, **+** and **S**. **Brown** wire on **–**, **red** on **+**, **orange** on **S** (the signal). Follow the letters printed on the board.

> 👤 **With an adult:** they check the 8 sockets, the wire direction and the brain before plugging in the battery.

**🏅 Badge: Electrician**

---

## 🧠 Mission 5 — Brain

*Install the program, connect your phone and teach the robot to stand up straight.*

### Talk to your robot

- [ ] With the workshop leader, plug the robot into the computer with USB‑C and click **Upload**.
- [ ] On the phone, join the Wi‑Fi **Quadruped‑XXXX** written on your robot's label.
- [ ] Open the page **http://192.168.4.1**: that's the remote control!

### What the blue light tells you

| Blinking | It means |
|---|---|
| Slow | standing, ready |
| Fast | it's walking |
| Very fast | low battery or a problem → call an adult |

### Tuning (calibration)

```mermaid
flowchart LR
  A["Centre all<br/>all motors to the middle"] --> B["Fit the servo horns<br/>standing pose 52° / 92°"] --> C{"Test<br/>does the leg go the right way?"}
  C -- "yes" --> D["Trim<br/>fine-tune each motor"] --> E["Save trims 💾"]
  C -- "no" --> F["Flip direction<br/>ONLY once"] --> C
```

- [ ] **Centre all**: all the motors go to the middle.
- [ ] Fit the servo horns: femur tilted backward (≈ 52°), tibia at ≈ 92° from the femur, foot under the hip. 👤 *An adult checks the angle before you screw them in.*
- [ ] **Test**: the hip sends the foot forward, the knee bends. If not: **Flip direction**, only once.
- [ ] Set the **Trim** of each motor, then **Save trims**. The robot will remember, even when it's switched off.

**🏅 Badge: Brain**

---

## 👣 Mission 6 — First steps

*Practice on the virtual robot (in [atelier-en.html](atelier-en.html)), then try the real robot's first steps.*

Put the robot on the floor, press **Servos on**, then try the arrows. The **Speed** slider sets how long the steps are.

> A robot that falls is not a failure: it's information!

### Test log

| Try | What I changed | What I saw |
|---|---|---|
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |

### Detective work: is your robot doing something weird?

| 🔎 What you see | What to do |
|---|---|
| A motor shakes or buzzes | Check that the leg isn't rubbing and that the servo horn is in the standing pose. Redo its Trim. |
| The robot sags | Redo the Trims. If it keeps happening, an adult tests the motor. |
| It slides without moving forward | Lower the speed, or try a less slippery floor (rug, cardboard). |
| Just one leg goes the wrong way | Its motor is mounted the wrong way round: call an adult. |
| The phone can't find the Wi‑Fi | Is the battery plugged in? Is the blue light blinking? Check the name on the label. |
| The blue light blinks very fast | Low battery or a board problem: call an adult. |

**🏅 Badge: First steps**

---

## 🏅 Mission 7 — Engineer

*Present your robot, answer the big quiz and get your diploma.*

### 2 minutes for your team

- [ ] Present your robot: its name, its color, its personality.
- [ ] Tell us about **one success** from today.
- [ ] Tell us about **one problem** and how you tracked it down.
- [ ] Unplug the battery and put away the tools and screws.

### Big quiz

1. How many motors does the robot have? *(4 · 8 · 12)*
2. What does the PCA9685 chip do? *(charge the battery · send their pulses to the 8 motors · make the Wi‑Fi)*
3. A 1,500 µs pulse puts the servo… *(all the way left · in the middle · all the way right)*
4. What is the robot's gait called? *(the gallop · the trot · swimming)*
5. How many feet stay on the ground during the trot? *(1 · 2 · 4)*
6. The robot falls during a test. That's… *(a failure · useful information)*

<details><summary>Answers</summary>

1. 8 · 2. send their pulses to the 8 motors · 3. in the middle · 4. the trot · 5. 2 · 6. useful information

</details>

### My badges

| 👋 | 🦵 | 🔧 | 🔌 | 🧠 | 👣 | 🏅 |
|---|---|---|---|---|---|---|
| ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ |

Print the Robotics Engineer Diploma from [atelier-en.html](atelier-en.html), with your first name and your badges.

**🏅 Badge: Engineer**

---

*Quadruped robot · powered by [workshop-diy.org](https://workshop-diy.org)*
