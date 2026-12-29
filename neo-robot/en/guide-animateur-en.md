<img src="../../assets/logo_wdiy.svg" alt="workshop-diy" height="80">

# NEO robot — facilitator guide

**powered by [workshop-diy.org](https://workshop-diy.org)**

**8 sessions of 2 h · ages 14 and up · 2 teens per robot · 8 badges** — Teens' mission book: [atelier-en.md](atelier-en.md) · Robot repo: [github.com/abourdim/4wd_camera_robot_neo](https://github.com/abourdim/4wd_camera_robot_neo)

---

> **Read this first.** No NEO robot has been built yet. The board passes the KiCad checks (ERC with no errors, no missing tracks), the JLCPCB manufacturing files are ready, and the ESPHome firmware **compiles** with its 26 apps, but nothing has run on real hardware. **You must build one complete pilot robot, start to finish, before running this club.** The pilot is how you validate the soldering of the through-hole parts, the assembly, the time each session takes and the apps.
> What to check on the pilot, in `firmware/neo_apps.h`: the **mounting direction of the gyroscope** (`IMU_FWD`, `IMU_LEFT`, `IMU_UP`: in the inclinometer, nose up = positive angle), the **bumper interrupt on IO13** (without it, the *Emergency stop* app shows `--` instead of the reaction time, but the stop itself works), and the **camera thresholds** (line follower, color cards), which depend on the floor and the light in your room.
> With the teens, present it as a chance: "**You are the first testers** of NEO. What you observe will help make it better." Each pair's logbook is a real test report.

---

## 1. Goals

By the end of the 8 sessions, each teen can:

- **solder** through-hole components cleanly, and recognize a bad joint (blob, dull grey, bridge);
- **read an electronic board**: reference labels (R, C, J, SW, U), blocks (power, brain, motors, sensors), the direction of polarized components;
- **explain the path of a command**, from the phone all the way to the motor, and the role of the I²C bus;
- **run an experiment**: predict, measure, compare, explain; tell a precise sensor from an accurate one;
- **explain a control loop** (sense → decide → act) and proportional correction;
- **write a program** a few lines long and explain why errors add up;
- **present** their work in 2 minutes.

---

## 2. Audience and organization

| | |
|---|---|
| Age | 14 and up (middle school, high school, club, fablab) |
| Group | 10 teens in **5 pairs**, so **5 robots** (the LCSC cart in the repo is sized for 5) |
| Supervision | 1 facilitator + 1 adult; **at least 1 adult per 8 teens at the soldering stations** |
| Pace | 1 two-hour session per week, for 8 weeks |
| Prerequisites | none |

### What the adult does, what the teens do

| The adult | The teens |
|---|---|
| Orders the boards with the SMD components already fitted | Solder all the through-hole parts |
| Programs the 5 ESP32‑CAMs, each with **its own name** (§ 6) | Plug in the modules and set up the wheels |
| Charges, inserts and removes the 18650 batteries | Never handle a battery outside the robot |
| Checks each board before it is powered on for the first time | Check the direction of each part before soldering |
| Runs the *Battery endurance* app between two sessions | Analyze the curve at the next session |
| Approves the badges | Keep the logbook |

**Roles in each pair:** a **maker** (solders, assembles, drives) and a **checker** (verifies, measures, takes notes). They swap at every session, and halfway through the soldering sessions.

---

## 3. The club at a glance

| Session | Badge | Content | Apps |
|---|---|---|---|
| 1 | 🔥 Solderer | Meet NEO, safety, 10 practice solder joints | — |
| 2 | 🔌 Electronics Tech | Solder the board's through-hole parts | — |
| 3 | 🔧 Builder | Motors, wheels, modules, first power-on, wheel setup | 10 |
| 4 | 📱 Pilot | Video driving, path of a command, safety features | 1 to 5 |
| 5 | 🧪 Scientist | Measurement experiments | 6 to 9, 11, (12) |
| 6 | 🧭 Automation Engineer | Autonomy, control | 13 to 18 |
| 7 | 📷 Vision | Camera and security | 19 to 24 |
| 8 | 🏁 Engineer | Program, final challenge, presentation, quiz | 25, 26 |

```mermaid
flowchart LR
  subgraph Build["Build (sessions 1 to 3)"]
    S1["🔥 Solderer"] --> S2["🔌 Electronics Tech"] --> S3["🔧 Builder"]
  end
  subgraph Live["Bring it to life (sessions 4 to 8)"]
    S4["📱 Pilot"] --> S5["🧪 Scientist"] --> S6["🧭 Automation Engineer"] --> S7["📷 Vision"] --> S8["🏁 Engineer"]
  end
  S3 --> S4
```

### A typical session (2 h)

| Duration | What happens |
|---|---|
| 10 min | Welcome, recap of the previous session, one quiz question, today's roles |
| 90 min | The mission (with a 5-minute break in the middle) |
| 10 min | Logbook, badge approval |
| 10 min | Tidy up: irons unplugged, batteries removed and stored, robots on the shelf |

---

## 4. How NEO works

The phone only talks to the brain, the ESP32‑CAM. Everything else goes through **two wires**, the I²C bus (IO14 and IO15), where each chip has its own address.

```mermaid
flowchart LR
  T["📱 Phone<br/>web page"] <-- "Wi‑Fi" --> C["🧠 ESP32‑CAM<br/>+ 📷 camera"]
  C -- "I²C bus" --> P["PCA9685 · 0x40<br/>motor signals"]
  P --> D["4 × L9110S"] --> M["4 N20 motors"]
  C -- "I²C bus" --> X["XL9535 · 0x20<br/>bumpers, buttons,<br/>power hold"]
  C -- "I²C bus" --> G["GY‑521 · 0x68<br/>gyroscope"]
  C -- "I²C bus" --> S["PCA9546A · 0x71<br/>switch"] --> O["2 OLED eyes · 0x3C"]
  C -- "I²C bus" --> V["VL53L0X · 0x29<br/>laser distance"]
  C -- "IO12" --> N["24 NeoPixels"]
  C -- "IO2" --> B["Buzzer"]
```

- **Both eyes have the same address** (0x3C): the PCA9546A switch connects them one after the other. It's a good question for the most curious teens in session 4.
- **The ultrasonic sensor** HC‑SR04P (if you fit it instead of the laser) sends its echo on IO4, the ESP32‑CAM's flash pin: the flash flickers a little during measurements. That's normal.
- **The program** is an ESPHome firmware: `firmware/4wd_camera_robot_neo.yaml` and the `neo_*.h` files. The 26 apps are in `neo_apps.h`, their page in `neo_apps_page.h`. The robot's page has two buttons: **🎮 Drive pad** (driving) and **🔬 Apps** (the apps in French, English and Arabic).
- **The robot's safety features** stay active inside the apps: fall, low battery, wheels in the air. The automatic braking at 12 cm, however, is replaced by the app's own (avoidance, parking, following).

---

## 5. The 8 sessions

### Session 1 — Solderer (2 h)

**Goal:** meet NEO, learn the safety rules, and make clean solder joints.
**Plan:** tour of the pilot robot (5-minute demo: video driving, radar, eyes) · ID card in the mission book · golden rules (each teen names two) · soldering demo under a document camera or in small groups · 10 solder joints per teen on the practice board.
**Script:** "Solder isn't glue: you heat the metal, and it's the hot metal that melts the solder."
**Common mistakes:** solder put on the tip instead of the pad; iron not held long enough; tip not cleaned.
**Badge:** 3 good joints in a row (shiny, cone-shaped, no bridge).

### Session 2 — Electronics Tech (2 h)

**Goal:** solder all the through-hole parts, the right way round.
**Plan:** reference-label treasure hunt (10 min) · soldering in the order of the mission book, from the lowest parts to the tallest · the checker verifies the direction **before** each part ⚠️ · roles swap halfway through.
**Expected answers:** you solder the low parts first so the board lies flat on the table. You solder just one pin of a socket, check that it's straight, then do the others.
**Common mistakes:** buzzer or capacitors the wrong way round; crooked sockets; bridges between the pins of the ESP32‑CAM sockets; battery holder not heated enough (big pads).
**Badge:** everything is soldered, and the adult checks the direction of BZ1, C13, C14 and that there are no bridges, under a magnifier.
**If a pair falls behind:** the adult finishes the ESP32‑CAM sockets with them at the start of session 3.

### Session 3 — Builder (2 h)

**Goal:** assemble the robot, power it on, set up the wheels.
**Plan:** motors and wheels (40 min) · plugging in the modules (15 min) · **adult check, then battery** · first power-on · connecting to the page · app 10 *Motor test bench*, with the robot on a box.
**Check before the battery:** no bridges, capacitors the right way round, modules the right way round, nothing metal under the board. Use the multimeter to confirm there's no short circuit between the battery's + and −.
**Expected answers:** a wheel doesn't turn at low power because of friction (the dead zone). The *Wheels start turning at* setting makes up for that dead zone.
**Common mistakes:** a motor turns backwards (wires swapped: reverse its direction in the app, no need to desolder); screens upside down (*Eyes and screens* settings on the page); a module plugged in one pin off.
**Badge:** eyes on, all 4 wheels turning the right way, dead-zone table filled in.

### Session 4 — Pilot (2 h)

**Goal:** drive, understand the path of a command, test the safety features.
**Plan:** apps 1 to 5 · hunt for a hidden object using video driving · reaction-time lab.
**Expected answers:** the bumper is the fastest (it's wired to the robot), the phone the slowest (Wi‑Fi, web page, then robot). The video has a visible delay: that's **latency**.
**Watch out:** a robot's video can only be watched by **one phone at a time**.
**Badge:** object found, three reaction times recorded.

### Session 5 — Scientist (2 h)

**Goal:** use NEO as a measuring instrument.
**Plan:** each pair does at least 3 of the experiments in the mission book (apps 6, 7, 8, 9, 11) with prediction, measurement, comparison, explanation · start of the session: analysis of the curve from app 12, which the adult ran during the week.
**Expected answers:** the laser measures glass badly (it goes through) and black cloth badly (it absorbs the light); the ultrasonic sensor measures foam badly (it absorbs the sound). The Wi‑Fi drops behind walls and metal objects. The battery voltage drops fast at first, then slowly, then fast again at the end.
**Materials:** ruler or tape measure, wooden board, black cloth, sheet of glass or plexiglass, foam, lamp, book and pencil case, a grid on the floor for the Wi‑Fi map (painter's tape, 50 cm squares).
**Badge:** 3 complete experiments in the logbook.

### Session 6 — Automation Engineer (2 h)

**Goal:** understand the sense → decide → act loop.
**Plan:** demo of app 13 · challenges for apps 14 to 18 in rotation (one station per app) · straight-line lab.
**Expected answers:** without correction, NEO drifts because its four motors are never exactly identical. With the gyroscope, it measures its rotation and corrects more the more it drifts (proportional correction). For the square, the small errors from each turn add up.
**Materials:** 3 m of tape on the floor, cardboard boxes (targets, obstacles), a clear wall.
**Badge:** parked less than 5 cm away, and both straight-line measurements.

### Session 7 — Vision (2 h)

**Goal:** understand what a camera "sees", and use NEO as a guard.
**Plan:** black-tape circuit (app 19) · color-card course (20) · the guard and the alarm (21, 22) · collision log and timelapse (23, 24) running in the background.
**Expected answers:** the camera sees pixels, each with three numbers (red, green, blue). The line follower looks for where the dark pixels are at the bottom of the image. Changing light changes all the numbers: that's why it works less well near a window.
**Materials:** black electrical tape on a light-colored floor, A5 cards in red, green, blue and yellow.
**Good to know:** the photos (guard, timelapse) stay in the robot's memory, 20 at most, and are lost when it's switched off: have the teens download them during the session.
**Badge:** circuit completed, intruder photographed.

### Session 8 — Engineer (2 h)

**Goal:** program, take on the final challenge, present.
**Plan:** first program with app 26 (30 min) · comparison with app 25 (15 min) · final challenge (30 min) · 2-minute presentations (25 min) · quiz and certificates (20 min).
**Quiz answers:** 1. so the board lies flat while you solder · 2. two wires shared by several chips, each with its own address · 3. precise = always the same value, accurate = the right value · 4. the gyroscope measures the rotation and the program corrects the motors · 5. numbers (the pixels) · 6. each small error (a slip, a turn slightly too long) adds to the next ones.
**The final challenge:** a 30 cm cardboard gate, a turn, and parking facing the wall. Each pair chooses its method and explains why.
**Badge:** program run, challenge attempted, presentation given.

---

## 6. Preparation ahead of time

**6 to 8 weeks before:**
- Order the 5 boards from JLCPCB **with the SMD components already fitted** (files in `kicad/production/`, steps in `docs/ordering/order_and_cost.html`). On 10 December 2026, the repo estimated about **$95 per robot for 5 robots**, excluding VAT.
- Order the through-hole parts (LCSC cart for 5 robots in the repo), the modules, the motors, the wheels and **protected** 18650 batteries.
- Build the **pilot robot** and write down everything that goes wrong.

**The week before:**
- **Give each robot its own name.** By default, every robot is called `neo-robot`: with five in the same room, they would get in each other's way. Program each ESP32‑CAM with a different name:
  ```
  esphome -s name neo-robot-1 run 4wd_camera_robot_neo.yaml
  ```
  then `neo-robot-2`, and so on. The teens then open `http://neo-robot-1.local`. Stick a label with the number on each robot.
- Put the room's Wi‑Fi in `firmware/secrets.yaml` before programming. Ideally, use **a dedicated router** for the club, so that five video streams don't overload the school's Wi‑Fi.
- Programming an ESP32‑CAM: it has no reset button wired to the board, so you have to **hold BOOT** (SW1) while powering it on. `./launch.sh robot` in the `firmware/` folder does the rest.
- Charge the batteries and store them in a fireproof box.
- Print the mission books, the logbooks and the certificates.

**Before each session:** check the irons and tips, the fume extractor, the charged batteries, and the materials for the session (§ 5).

---

## 7. Safety

- **Soldering irons:** always in their stand, temperature-controlled at 330 °C, unplugged when tidying up. Never passed from hand to hand.
- **Safety glasses** for soldering and trimming leads. Long hair tied back. No drinks on the soldering tables.
- **Fumes:** extractor on, room ventilated, **lead-free** solder, hands washed after soldering.
- **18650 lithium batteries:** **protected** batteries only. The adult inserts and removes them. Never any metal between the terminals. A battery that heats up or swells goes in the sand tray, away from everything. Batteries are taken out of the robots at the end of every session.
- **Moving robots:** fingers away from the wheels; robot on a box for motor tests; clear driving area, with no stairs.
- **No password:** a robot's page has no password. Anyone on the same Wi‑Fi can drive it and see its camera. A dedicated router solves this; otherwise, remind the teens not to film others without their consent.
- **Pictures:** photos and videos of the teens only with written consent from their parents.

---

## 8. Materials

### Per robot (one kit per pair)

| Part | Quantity |
|---|---|
| NEO board, SMD parts already fitted | 1 |
| Through-hole parts (buzzer, light sensor, 4 switches, headers, sockets, terminal block, 18650 holder, 2 × 4700 µF capacitors) | 1 bag |
| ESP32‑CAM (AI‑Thinker, OV2640 camera) | 1 |
| 0.96-inch OLED screen | 2 |
| GY‑521 (MPU‑6050 gyroscope) | 1 |
| VL53L0X **or** HC‑SR04P, with its riser | 1 |
| 3 V N20 motor, with bracket | 4 |
| 43 mm wheel | 4 |
| Protected 18650 battery | 1 (+ 1 spare) |
| Screws and nuts | 1 bag |

### Shared materials

| Item | Quantity |
|---|---|
| Soldering stations: temperature-controlled iron, stand, brass wool, glasses, mat | 5 |
| Lead-free solder, desoldering braid, flush cutters, flat-nose pliers | 5 of each |
| Fume extractor | 1 to 5 |
| Practice boards (perfboard + 10 resistors) | 10 |
| Multimeter | 2 |
| 18650 charger and fireproof box | 1 |
| USB‑C cable (charging) | 5 |
| Dedicated Wi‑Fi router | 1 |
| Black electrical tape, painter's tape, tape measure, cardboard, color cards | — |

---

## 9. Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| Nothing lights up | Battery empty or the wrong way round, switch | Check the battery, recharge it (LED red then green) |
| The eyes stay black | Screen plugged in after power-on, or one pin off | Switch off, plug it in properly, switch on again: the screens are only detected at startup |
| Eyes upside down, left and right swapped | Mounting direction of the screens | *Eyes and screens* settings on the page |
| A wheel turns backwards | Motor wires swapped | Reverse its direction (app 10 or the *Wheel setup* group) |
| The wheels hum without turning at low speed | Dead zone | Raise *Wheels start turning at* |
| The robot restarts when the motors start | Low battery | Charged battery |
| The page won't open | Not on the same Wi‑Fi, or two robots with the same name | Same Wi‑Fi; one name per robot (§ 6); failing that, the backup network "<robot name> fallback" |
| No picture | Another phone is already watching the video, or the camera ribbon cable | One viewer at a time; *Camera: try again*, then check the ribbon cable |
| Drifts with the gyroscope correction | One wheel set up backwards | Redo the wheel setup |
| The line follower gets lost | Lighting, floor too dark or too shiny | Light, matte floor, even lighting |

---

## 10. Going further

- **The robot's demos** (USER1 button or the robot's page): Explorer, Guard dog, Follow, Keep distance, Turtle (`REPEAT 4 [F30 R90]`).
- **Read the code:** open `neo_apps.h`, find the gyroscope correction (`kp = 0.02f` in `HeadingHold`) and change it. What happens if it's too strong? Too weak?
- **The data:** import the CSV files into a spreadsheet and plot the curves; compare the robots with each other.
- **A pair project** for a 9th session: a new experiment, a new mission, or an improvement to NEO to suggest on the repo.

---

*NEO robot · powered by [workshop-diy.org](https://workshop-diy.org)*
