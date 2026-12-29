<img src="../../assets/logo_wdiy.svg" alt="workshop-diy" height="80">

# NEO robot — mission book

**powered by [workshop-diy.org](https://workshop-diy.org)**

**Robotics club · 8 sessions of 2 hours · ages 14 and up · 2 teens per robot**

> The guide for adults is [guide-animateur-en.md](guide-animateur-en.md). The robot's code, board and plans are on [github.com/abourdim/4wd_camera_robot_neo](https://github.com/abourdim/4wd_camera_robot_neo).

**Mission: build a camera robot from A to Z, then use it as a real lab.** Over eight sessions, your team becomes a design office: you solder the board, assemble the robot, drive it, then take measurements, make it autonomous and program it with its 26 apps.

> 🧪 **Engineer's secret:** NEO is brand new. Its board is designed and its program is written, but nobody has built a NEO yet or tested its apps on a real robot. You are one of the first testers: what you notice will help make it better. Write everything down in your **logbook**.

```mermaid
flowchart LR
  subgraph Build
    S1["🔥 1. Solderer"] --> S2["🔌 2. Electronics Tech"] --> S3["🔧 3. Builder"]
  end
  subgraph Bring it to life
    S4["📱 4. Pilot"] --> S5["🧪 5. Scientist"] --> S6["🧭 6. Automation Engineer"] --> S7["📷 7. Vision"] --> S8["🏁 8. Engineer"]
  end
  S3 --> S4
```

At the end of each session, an adult checks your work and you earn a **badge**. All 8 badges = the **NEO Robotics Engineer Diploma**.

**In your team, the roles switch every session:** one of you **does** (solders, assembles, drives), the other **checks** (inspects, measures, writes in the logbook). Next session, you swap.

---

## 🔥 Session 1 — Solderer

*Discover NEO, its parts and the safety rules, and learn to make a good solder joint.*

### ID card

| | |
|---|---|
| Name | NEO, a four-wheel-drive robot with a camera |
| Size | a 13.5 cm × 15.8 cm board, about the size of a CD case. **The board is also the chassis.** |
| Brain | an ESP32‑CAM: a tiny computer with Wi‑Fi and a camera |
| Muscles | 4 N20 motors (3 V), one per wheel, and 4 wheels of 43 mm |
| Eyes | 2 OLED screens, 0.96 inch |
| Lights | 24 colored LEDs (NeoPixels) in 4 rings, one around each wheel |
| Senses | a distance sensor (VL53L0X laser or HC‑SR04P ultrasonic), a gyroscope and accelerometer (GY‑521), a light sensor, 4 bumpers |
| Voice | a buzzer |
| Energy | an 18650 rechargeable battery (3.0 to 4.2 V), charged through a USB‑C port |
| Remote control | your phone, over Wi‑Fi: the page `http://neo-robot-1.local` (the number is on your robot's label) |

### NEO seen from above

```mermaid
flowchart TB
  subgraph Avant["⬆️ the front"]
    direction LR
    FL["🛞 Front left wheel<br/>+ LED ring"] ~~~ Y["👀 2 OLED eyes<br/>📏 distance sensor"] ~~~ FR["🛞 Front right wheel<br/>+ LED ring"]
  end
  subgraph Milieu["the middle"]
    direction LR
    G["🧭 Gyroscope"] ~~~ C["🧠 ESP32‑CAM<br/>📷 camera"] ~~~ BZ["🔊 Buzzer"]
  end
  subgraph Arriere["the back"]
    direction LR
    RL["🛞 Rear left wheel<br/>+ LED ring"] ~~~ P["🔋 18650 battery<br/>🔌 USB‑C"] ~~~ RR["🛞 Rear right wheel<br/>+ LED ring"]
  end
  Avant ~~~ Milieu ~~~ Arriere
```

| Board block | What it does |
|---|---|
| Energy | The battery, its USB‑C charger (red LED = charging, green = full), the on/off switch. |
| Brain | The ESP32‑CAM: it creates the web page, films and makes the decisions. |
| Muscles | One chip (PCA9685) makes the motor signals, four drivers (L9110S) give the motors their current. |
| Senses | The sensors send their measurements to the brain over just two wires: the **I²C** bus. |
| Expression | The eyes, the LEDs and the buzzer: NEO shows what it is doing. |

### The golden rules

1. 🔥 The iron is **always in its stand**. Never pass it from hand to hand. It heats up to 330 °C.
2. 👓 **Safety glasses** for soldering and for trimming leads. Cut toward the table, not toward your face.
3. 💨 The fume extractor is on. Wash your hands after soldering.
4. 🔋 **The adult** puts the battery in, once the board has been checked. If it gets hot or swells up: tell an adult right away.
5. 🖐️ Fingers away from the wheels when the motors are powered.

### Lab 1 · The perfect solder joint

On the practice board, make **10 solder joints**. For each one: 1) heat the pad **and** the lead together for 2 seconds, 2) feed the solder onto the pad (not onto the iron), 3) pull the solder away, then the iron.

| My joint is… | What it means | How I fix it |
|---|---|---|
| Shiny, shaped like a little volcano | ✅ Perfect | Nothing! |
| A ball sitting on the pad | Not heated enough | I reheat, holding the iron there longer |
| Grey and grainy | It moved while cooling | I reheat and keep still |
| Touching its neighbor | A **bridge**: short circuit! | Desoldering braid |

🏅 **Solderer badge:** the adult approves 3 good joints in a row.

---

## 🔌 Session 2 — Electronics Tech

*Solder all the through-hole parts on your board, in the right order and the right way round.*

The really tiny parts (the **SMD** components, mounted on the surface) were already soldered at the factory. You solder the **through-hole** parts: their leads go right through the board.

### Treasure hunt · Read your board

Every part has a **reference** printed on the board: a letter and a number. Find: `BZ1` (buzzer), `BT1` (battery holder), `J12` (gyroscope socket), `SW6` (a bumper), `C13` (a big capacitor). The letter tells you the type: **R** resistor, **C** capacitor, **J** connector, **SW** switch, **U** chip.

### Soldering order: from the lowest parts to the tallest

| Order | Part | References | ⚠️ |
|---|---|---|---|
| 1 | Buzzer | BZ1 | **Direction**: the buzzer's + on the board's + |
| 2 | Light sensor | R78 | |
| 3 | 4 bumper switches | SW6 to SW9 | Nice and flat |
| 4 | Male headers (servos) | J5, J19 to J22 | |
| 5 | Female sockets: eyes, gyroscope, sensor, ESP32‑CAM | J10, J11, J12, J23 or J24, U1 sockets | Solder **one** pin, check it is straight, then do the rest |
| 6 | Screw terminal | J3 | |
| 7 | 18650 battery holder | BT1 | Big pads: heat them longer |
| 8 | 2 big capacitors | C13, C14 | **Direction is a must**: the "−" stripe on the "−" side |

### Lab 2 · Why direction matters

An electrolytic capacitor mounted backwards can **heat up and burst**. A buzzer mounted backwards stays silent. The team's checker verifies the direction of **every** part marked ⚠️ **before** the solderer solders it.

🏅 **Electronics Tech badge:** all parts soldered, and the adult checks the direction of the buzzer and the capacitors, and that no joint makes a bridge.

---

## 🔧 Session 3 — Builder

*Mount the motors and the wheels, plug in the modules, and wake NEO up for the first time.*

### Assembly

1. Fix the 4 N20 motors onto their brackets, under the board.
2. Tin the motor wires, then solder them onto their pads (J6, J8, J15, J17).
3. Put on the 4 wheels. They must turn freely by hand.
4. Plug in the modules, **without forcing and the right way round**: the ESP32‑CAM (already programmed by the adult), the two OLED eyes, the GY‑521 gyroscope, the distance sensor on its riser.
5. **Stop.** The adult checks everything, then puts the battery in.

### Wake-up

Turn on the switch (or, if your board has a power button, hold it down until the four notes): NEO's eyes open and its rings light up. On your phone, connect to the club's Wi‑Fi and open `http://neo-robot-1.local` (with your robot's number).

### Lab 3 · The motor test bench (app 10)

**NEO on a box, wheels in the air.** Open the page, tap **🔬 Apps**, then *Motor test bench*. For each wheel:
- does it turn forward? If not, reverse its direction;
- raise the power step by step: at what % does the wheel start to turn? That's the **dead zone**.

| Wheel | Direction OK? | Starts at … % |
|---|---|---|
| Front left | | |
| Front right | | |
| Rear left | | |
| Rear right | | |

🤔 Why doesn't a wheel turn at 5 %? *(hint: friction)*

🏅 **Builder badge:** the eyes light up, all 4 wheels turn the right way, the table is filled in.

---

## 📱 Session 4 — Pilot

*Drive NEO using the camera, understand the path of a command, and test its safety features.*

### The path of a command

```mermaid
flowchart LR
  T["📱 Your finger<br/>on the joystick"] -- Wi‑Fi --> C["🧠 ESP32‑CAM"]
  C -- "I²C" --> P["PCA9685<br/>signals"]
  P --> D["L9110S<br/>current"]
  D --> M["⚙️ Motor"]
  K["📷 Camera"] --> C
  C -- "Wi‑Fi video" --> T
```

### This session's apps

| App | Your mission |
|---|---|
| 1 · Video driving | Start from one room and find a hidden object by looking **only** at the screen. |
| 2 · Telemetry dashboard | Find each sensor: battery, distance, angles, light, Wi‑Fi. Write down the units. |
| 3 · Status screens | Read the address and the battery level on NEO's eyes. |
| 4 · Car lights | Make the turn signals, brake lights, headlights and reversing light come on. |
| 5 · Emergency stop | Stop NEO with a bumper, a button, then the phone. |

### Lab 4 · Reaction time

With app 5, compare the reaction time of the three stops: bumper, button, phone. Which one is fastest? Why is the phone slower? *(hint: the path of a command)*

| Stop | Try 1 | Try 2 | Try 3 |
|---|---|---|---|
| Bumper | | | |
| Button | | | |
| Phone | | | |

> NEO has its own safety features: it brakes in front of an obstacle at 12 cm, stops if it falls or if the battery is too low, and cuts everything if it gets no command for 1 second.

🏅 **Pilot badge:** the hidden object is found, the three reaction times are written down.

---

## 🧪 Session 5 — Scientist

*Use NEO as a measuring instrument: predict, measure, compare.*

The scientist's method: **1. I predict, 2. I measure, 3. I compare, 4. I explain.** Every app can download its measurements as a **CSV** file for a spreadsheet.

| App | Experiment | My prediction | My result |
|---|---|---|---|
| 6 · Distance sensor test | Compare the sensor with a ruler on wood, black cloth, glass, foam | | |
| 7 · Light logger | Plot the light when you cover the sensor, switch on a lamp, open a shutter | | |
| 8 · Inclinometer | Measure the slope of a book resting on a pencil case, then of a ramp | | |
| 9 · Wi‑Fi signal map | Carry NEO from square to square: where is the signal weakest? | | |
| 11 · Speed test | Measure NEO's speed at 40 %, 70 % and 100 % | | |

### Lab 5 · Is the sensor wrong?

A sensor can be **precise** (it always gives the same value) without being **accurate** (the right value). With app 6, measure the same distance on the black cloth 5 times. Are the 5 values close to each other? Close to the ruler?

> 🔋 App 12 *Battery endurance* takes a long time: the adult runs it during the week, and you analyze the voltage curve at the start of the next session.

🏅 **Scientist badge:** at least 3 experiments with a prediction, a result and an explanation.

---

## 🧭 Session 6 — Automation Engineer

*Make NEO autonomous: it senses, decides and acts, without you.*

```mermaid
flowchart LR
  S["👁️ I sense<br/>sensor"] --> D["🧠 I decide<br/>threshold, math"] --> A["⚙️ I act<br/>motors"]
  A -- "the world changes" --> S
```

This loop runs **50 times per second** inside NEO.

| App | Challenge |
|---|---|
| 13 · Obstacle avoidance | Cross the room without touching anything |
| 14 · Parking assistant | Park NEO as close as possible to a wall without touching it |
| 15 · Straight line | 3 m along a strip of tape, **without** and then **with** gyroscope correction |
| 16 · Precise turns | Drive a square: does NEO come back to where it started? |
| 17 · Radar scan | Get NEO to draw the room, then compare with the real room |
| 18 · Follow a target | NEO must stay 30 cm from a box that you move |

### Lab 6 · Proportional correction

With app 15: if NEO drifts by 10°, it corrects hard; if it drifts by 1°, it corrects a little. That's **proportional control**. Measure how far off NEO ends up after the 3 m:

| | Error without correction | Error with correction |
|---|---|---|
| Try 1 | | |
| Try 2 | | |

🏅 **Automation Engineer badge:** parking within 5 cm, and the straight line with both measurements.

---

## 📷 Session 7 — Vision

*Put the camera to work and turn NEO into a guard.*

The camera doesn't see a "line" or a "color": it sees **thousands of dots** (pixels), each with three numbers: red, green and blue. NEO does math with those numbers.

| App | Challenge |
|---|---|
| 19 · Line follower | Build a track out of black tape. How tight a turn can NEO handle? |
| 20 · Color-card commands | Red = stop, green = go, blue = right, yellow = left: guide NEO to the finish |
| 21 · Intrusion guard | NEO guards the door: it takes a photo of the intruder and sounds the alarm |
| 22 · Lift and fall alarm | Try to steal NEO… |
| 23 · Collision log | How many hits during an obstacle course? |
| 24 · Timelapse | Film the session: one photo every 10 seconds |

### Lab 7 · Light changes everything

Run app 19 near the window, then in a dark corner. Does the follower work just as well? Why? Write down what you change to make it work everywhere.

🏅 **Vision badge:** the tape track is completed, and the guard has photographed an intruder.

---

## 🏁 Session 8 — Engineer

*Program NEO, take on the final challenge and present your work.*

### Your first program (app 26 · Waypoint mission)

One order per line. The distances come from the speed test (app 11): redo it if you haven't yet.

```
S 60
F 50
L 90
F 30
BEEP
W 1.5
B 20
```

The orders: `F` (forward) and `B` (back) in cm, `L` (left) and `R` (right) in degrees, `W` (wait) in seconds, `S` (speed) in %, `BEEP`.

Then compare with app 25 *Record and replay*: you drive, NEO repeats the route on its own. Which one gets closest to the goal? Why do small errors **add up**?

### The final challenge

A course laid out by the facilitator: a start, a gate, a turn, a parking spot facing the wall. Your team chooses **its method**: program, replay, or autonomous. Points:

| | Points |
|---|---|
| Go through the gate without touching it | 3 |
| Finish the course | 3 |
| Park within 5 cm of the wall | 2 |
| Explain why you chose that method | 2 |

### Present your project in 2 minutes

1. What we built. 2. The experiment that surprised us most. 3. A problem we solved. 4. What we would improve on NEO.

### Quiz

1. Why do we solder the lowest parts first?
2. What does "I²C bus" mean?
3. What is the difference between a precise sensor and an accurate sensor?
4. Why does NEO drive straighter with the gyroscope?
5. What does the camera really see: a line, or numbers?
6. Why does the replayed route never end up in exactly the same spot?

### My badges

- [ ] 🔥 Solderer
- [ ] 🔌 Electronics Tech
- [ ] 🔧 Builder
- [ ] 📱 Pilot
- [ ] 🧪 Scientist
- [ ] 🧭 Automation Engineer
- [ ] 📷 Vision
- [ ] 🏁 Engineer

🎓 All 8 badges = the **NEO Robotics Engineer Diploma**!

---

*NEO robot · powered by [workshop-diy.org](https://workshop-diy.org)*
