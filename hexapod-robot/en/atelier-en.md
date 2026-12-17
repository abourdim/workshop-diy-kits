<img src="../../assets/logo_wdiy.svg" alt="workshop-diy" height="80">

# Hexapod robot — mission book

**powered by [workshop-diy.org](https://workshop-diy.org)**

**One-day workshop · ages 12 and up · 2 kids per robot**

> 🎮 The interactive version of this book, with the animations, labs and games, is [atelier-en.html](atelier-en.html). The guide for adults is [guide-animateur-en.md](guide-animateur-en.md).

**Mission: make a six-legged robot walk… with only six motors!** Today, your team becomes a real robotics design lab. You will build a hexapod robot, give it a brain, tune it and try its very first steps.

> 🧪 **Engineer's secret:** this robot is brand new. Nobody has made it walk for real yet. You are one of the first testers!

```mermaid
flowchart LR
  subgraph Morning
    M1["👋 1. Meet your robot"] --> M2["🦗 2. The secret of walking"] --> M3["🔧 3. Builder"]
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
| Name | Hexapod robot ("hexa" = six, "pod" = foot) |
| Legs | 6: 4 corner legs that swing, 2 middle legs that push down |
| Muscles | 6 SG90 servo motors, **just one per leg** |
| Brain | ESP32‑C3 Super Mini, which drives the 6 motors itself |
| Energy | a 2S LiPo battery (7.4 V), charged by an adult |
| Body | two plates, 16.4 cm × 9.6 cm |
| Step | the foot lifts about 1.2 cm and moves forward about 3 cm |
| Weight | 210 to 230 g, about the same as a smartphone |
| Remote control | a phone, over Wi‑Fi |

### The robot seen from above

```mermaid
flowchart TB
  subgraph Robot["Robot seen from above — the front is at the top"]
    direction TB
    FL["🦵 Front left corner<br/>swings"] ~~~ FR["🦵 Front right corner<br/>swings"]
    ML["🦵 Middle left<br/>pushes down"] --- Carte["🟩 The board<br/>🧠 ESP32‑C3 brain"] --- MR["🦵 Middle right<br/>pushes down"]
    RL["🦵 Rear left corner<br/>swings"] ~~~ RR["🦵 Rear right corner<br/>swings"]
    FL --- Carte --- FR
    RL --- Carte --- RR
    Batt["🔋 Battery, between the two plates"] -.- Carte
  end
```

| Part | What it does |
|---|---|
| Frame | Two plates joined by 6 standoffs: the robot's skeleton. |
| Board | It connects everything: the battery, the brain and the 6 motor plugs. It also makes the right voltages: 5.9 V for the motors, 3.3 V for the brain. |
| Brain (ESP32‑C3) | It creates the Wi‑Fi, shows the remote control and sends each motor its position. |
| Corner servo (× 4) | It swings its leg forward or backward. |
| Middle servo (× 2) | It pushes its leg down or lifts it back up: it makes the robot tilt. |
| Middle bracket (× 2) | It holds a middle servo under the bottom plate. |
| Legs | 4 L-shaped corner legs and 2 middle legs, 3D printed. |
| Battery | The energy tank. An adult charges it with a special charger. |

### The golden rules

1. 🔋 The battery stays **unplugged** until an adult has checked your wiring.
2. 🚫 Never hit, bend or pierce the battery. If it swells up, give it to an adult. Only an adult charges it.
3. 🖐️ Keep your fingers away from the legs when the motors are on: they can move suddenly.
4. 🛑 If the robot stops on its own, it's hungry: an adult needs to recharge the battery.

**🏅 Badge: Meet your robot**

---

## 🦗 Mission 2 — The secret of walking

*Find out how a robot with just one motor per leg can still walk.*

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

### Lab 2 · The tilt

A servo on its own can only do one thing: turn one way, then the other. So a corner leg can **swing** forward and backward… but it can't lift!

The trick: **tilt the whole robot**. When the left middle leg pushes down, the body tips over onto the right feet, and the two left corner feet **lift off the ground**.

| The middle leg pushes down by… | The corner feet on that side rise by about… |
|---|---|
| 10° | 7 mm |
| **20°** (the robot's gait) | **12 mm** |
| 30° | 16 mm |

### Lab 3 · Walking in 4 beats

```mermaid
flowchart LR
  A["Beat 1<br/>🟡 middle left pushes down<br/>the left side lifts"] --> B["Beat 2<br/>🟡 left corners swing forward in the air<br/>⚫ right corners push on the ground"] --> C["Beat 3<br/>🟡 middle right pushes down<br/>the right side lifts"] --> D["Beat 4<br/>🟡 right corners swing forward in the air<br/>⚫ left corners push on the ground"] --> A
```

- One full cycle (left, then right) takes about **2 seconds** at full speed.
- While one side is in the air, the robot stands on **3 feet**: the two corners of one side and the middle of the other. A **tripod**!

> 💡 **Did you know?** Ants and beetles walk on tripods too: the front and back legs on one side, plus the middle leg on the other side. Three feet on the ground is as steady as a stool.

> 🤸 **Your turn!** Stand up with your feet apart and lean onto your right leg: your left foot gets light and you can move it forward without scraping. Then lean to the left. That's exactly what the robot does!

**🏅 Badge: The secret of walking**

---

## 🔧 Mission 3 — Builder

*Put the body and the motors together. The legs and the servo horns (the little white arms) stay in their bag until mission 5.*

### The robot's floors

```mermaid
flowchart TB
  C["🟩 The board (brain on top)"] --- E1["4 short M3 × 10 standoffs"] --- P1["⬛ Top plate"] --- E2["6 M3 × 20 standoffs<br/>🔋 the battery in the middle"] --- P2["⬛ Bottom plate<br/>4 corner servos in the holes"] --- S["🟦 2 brackets + middle servos, underneath"]
```

### The steps

- [ ] 1. Slide each **corner servo** into its hole in the bottom plate, **from underneath**. The servo's little ears rest under the plate, and the motor shaft points **downward**. Screw it in with the 2 screws from its bag.
- [ ] 2. Slide each **middle servo** into its bracket, shaft toward the center of the robot. 👤 *An adult checks the direction.* Then screw the bracket **under** the bottom plate, with 4 M3 × 6 screws put in from the top.
- [ ] 3. Place the **battery** on the bottom plate, between the servos, and tighten the Velcro strap. **Don't plug it in!**
- [ ] 4. Screw the **6 standoffs** (M3 × 20) onto the bottom plate, then the **top plate** on top of them.
- [ ] 5. Screw the 4 short M3 × 10 standoffs onto the top plate, then the **board** on top, with the brain's USB‑C port **facing forward**. 👤 *The brain (Super Mini) is already in place and marked by an adult.*
- [ ] 6. Bring the cables of the 6 servos up to the board, without pinching them.

> 💡 A lost screw means a limping leg! Keep all the screws in your team's little tray.

**Take turns:** at each step, a **reader** reads out loud, a **builder** screws, and everyone **checks** before ticking the box.

**🏅 Badge: Builder**

---

## 🔌 Mission 4 — Electrician

*Plug each motor into the right socket.*

### The path of a command

```mermaid
flowchart LR
  T["📱 Phone<br/>you press ▲"] -- "Wi‑Fi waves" --> E["🧠 Brain<br/>ESP32‑C3"] -- "6 signal wires<br/>one per motor" --> S["🦵 6 servos"]
```

No conductor on this robot: the ESP32‑C3 has **exactly 6 outputs** for driving motors. One per leg, just what it needs!

### The path of the power

```mermaid
flowchart LR
  B["🔋 2S battery<br/>7.4 V"] --> D1["⬇️ Converters<br/>5.9 V"] --> S["🦵 6 servos"]
  B --> D2["⬇️ Converter<br/>3.3 V"] --> E["🧠 Brain"]
```

### Wiring map

| Socket | Motor | Socket | Motor |
|---|---|---|---|
| S1 | front left corner | S4 | front right corner |
| S2 | middle left | S5 | middle right |
| S3 | rear left corner | S6 | rear right corner |

Sockets S1 to S3 are on the left side of the board ("LEFT LEGS"), S4 to S6 on the right side ("RIGHT LEGS"), just like the legs.

**The color code:** each socket has 3 pins, **–**, **+** and **S**. **Brown** wire on **–**, **red** on **+**, **orange** on **S** (the signal). The **–** is always on the side of the board's edge: the brown wire faces outward.

> 👤 **With an adult:** they check the 6 sockets, the wire direction and the brain before plugging in the battery.

**🏅 Badge: Electrician**

---

## 🧠 Mission 5 — Brain

*Install the program, connect your phone, fit the legs and teach the robot its rest pose.*

### Talk to your robot

- [ ] With the workshop leader, plug the robot into the computer with USB‑C and click **Upload**.
- [ ] On the phone, join the Wi‑Fi **Hexapod‑XXXX** written on your robot's label (the password is on the label).
- [ ] Open the page **http://192.168.4.1**: that's the remote control!

### What the blue light tells you

| Blinking | It means |
|---|---|
| Slow | standing, ready |
| Fast | it's walking |
| Very fast | low battery, the motors are switched off → call an adult |

### Tuning (calibration)

```mermaid
flowchart LR
  A["Centre all<br/>all motors to the middle"] --> B["Fit the legs<br/>corners at 40° · middle feet at the same height"] --> C{"Test<br/>does the leg go the right way?"}
  C -- "yes" --> D["Trim<br/>fine-tune each motor"] --> E["Save trims 💾"]
  C -- "no" --> F["Flip direction<br/>ONLY once"] --> C
```

- [ ] **Centre all**: all the motors go to the middle.
- [ ] Fit the legs onto the servo horns, in the **rest pose**: each corner leg points **40°** away from the "straight out to the side" line (the front legs toward the front, the rear legs toward the back), and the **middle feet** are at the **same height** as the corner feet. 👤 *An adult checks before you screw them in.*
- [ ] **Test**: a corner leg should swing **forward**, a middle leg should **push down**. If not: **Flip direction**, only once (it applies to all 6 motors).
- [ ] Set the **Trim** of each motor until the rest pose is perfect, then **Save trims**. The robot will remember, even when it's switched off.

**🏅 Badge: Brain**

---

## 👣 Mission 6 — First steps

*Practice on the virtual robot (in [atelier-en.html](atelier-en.html)), then try the real robot's first steps.*

Put the robot on the floor, press **Servos on**, then try the arrows. The **Speed** slider sets how fast the steps go.

> A robot that falls over or goes round in circles is not a failure: it's information!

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
| A motor shakes or buzzes | Check that the leg isn't rubbing and that the servo horn is fitted properly. Redo its Trim. |
| The corner feet scrape the floor instead of lifting | The middle feet are too high. Redo the Trim of the two middle legs, or call an adult. |
| It turns instead of going straight | Redo the Trims of the corner legs, then try another floor (rug, cardboard). |
| The middle feet slide a little | That's normal: they slide at every step. Write it down anyway! |
| Just one leg goes the wrong way | Its motor is mounted the wrong way round: call an adult. |
| The phone can't find the Wi‑Fi | Is the battery plugged in? Is the blue light blinking? Check the name on the label. |
| The blue light blinks very fast | Low battery: the robot switched off its motors to protect it. Call an adult. |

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

1. How many motors does the robot have? *(6 · 12 · 18)*
2. What do the two middle legs do? *(they move the robot forward · they push down to tilt it · nothing at all)*
3. A 1,500 µs pulse puts the servo… *(all the way left · in the middle · all the way right)*
4. The left middle leg pushes down. Which feet lift? *(the left corners · the right corners · all of them)*
5. How many feet does the robot stand on when one side is in the air? *(2 · 3 · 6)*
6. The robot falls during a test. That's… *(a failure · useful information)*

<details><summary>Answers</summary>

1. 6 · 2. they push down to tilt it · 3. in the middle · 4. the left corners · 5. 3, a tripod · 6. useful information

</details>

### My badges

| 👋 | 🦗 | 🔧 | 🔌 | 🧠 | 👣 | 🏅 |
|---|---|---|---|---|---|---|
| ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ |

Print the Robotics Engineer Diploma from [atelier-en.html](atelier-en.html), with your first name and your badges.

**🏅 Badge: Engineer**

---

*Hexapod robot · powered by [workshop-diy.org](https://workshop-diy.org)*
