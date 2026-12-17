<img src="../../assets/logo_wdiy.svg" alt="workshop-diy" height="80">

# Hexapod robot — facilitator guide

**powered by [workshop-diy.org](https://workshop-diy.org)**

**One day (6 hours) · kids around 12 years old · 2 kids per robot · 7 missions, 7 badges**

Project repo: https://github.com/abourdim/hexapod-robot
Kids' mission book: [atelier-en.html](atelier-en.html) (text version: [atelier-en.md](atelier-en.md))
**Interactive version of this guide** (live timeline, calculator, room plan, guided troubleshooting): [guide-animateur-en.html](guide-animateur-en.html)

> **Read this first.** This robot has never been built or tested on real hardware: the boards pass the KiCad checks, the chassis has no collisions in CAD across ±30° of travel, the firmware compiles, and that's it. **You must build one complete pilot robot, start to finish, before running this workshop.** The pilot is how you validate the printed parts, the calibration, the time each mission takes and the gait settings (`CORNER_AMP`, `MID_AMP` and `GAIT_PERIOD_S` in `firmware/hexapod/hexapod.ino`), which will probably need adjusting.
> Two things to watch on the pilot: the **torque of the middle legs** (estimated at about 0.7 kg·cm out of the 1.8 kg·cm an SG90 can give: there's margin on paper, but it hasn't been measured yet) and the **servo voltage** (5.9 V, at the top of the SG90's 4.8–6 V range: keep an eye on how hot they get; see section 6 to switch to 5.0 V).
> With the kids, the end of the day is an **attempt at first steps**, never a promise. Present it as a chance: "**You are the first testers** of this robot. Nobody has made it walk yet. What you observe today will help make it better."

---

## 1. Goals

By the end of the day, each kid can:

- explain how a robot with **just one motor per leg** can walk: the corner legs swing, and the middle legs **tilt** the body to lift one side;
- explain what a **servo** is: a small motor that goes to the position you ask for;
- recognize a **tripod**: while one side swings forward in the air, the robot stands on 3 feet;
- assemble a chassis by following a plan, with the right screws in the right place;
- plug 6 servos into the right sockets (S1 to S6), the right way round;
- upload a program to the robot and **calibrate** it (rest pose, direction, fine tuning);
- drive the robot from a phone, **observe** and suggest an improvement.

On top of that: work as a pair, read a plan, test and hunt down a fault without giving up.

---

## 2. Audience and organization

| | |
|---|---|
| Age | Around 12 |
| Prerequisites | None. Knowing how to use a screwdriver and a phone. |
| Groups | **2 kids per robot** |
| Recommended group size | 8 to 12 kids, so 4 to 6 robots |
| Supervision | **1 adult per 2 robots**, **at least 2 adults** (including you, who built the pilot) |
| Venue | Large tables, power outlets, good lighting, a clear floor area for testing, a screen or projector |

**Roles in each pair**, swapped at every mission: the **reader** reads the step from the mission book out loud, the **builder** does it. Both check together before ticking the box.

**No soldering and no hot iron for the kids.** The soldering and the threaded inserts (set with the iron) are done by the facilitator before the workshop (see the checklist).

### What the adult does, what the kids do

Some steps are too delicate for 12-year-olds. An adult does them or checks them:

```mermaid
flowchart TB
    subgraph AV["🧑‍🏫 Before the workshop: adult only"]
        direction LR
        A1[Soldering] --> A2[M3 inserts<br/>with the iron] --> A3[Super Mini<br/>5V on 5V] --> A4[Pre-drilling<br/>1.5 mm] --> A5[2S batteries<br/>charged]
    end
    subgraph JJ["🧒 + 🧑‍🏫 On the day"]
        direction LR
        K1[Kids<br/>screw] --> V1{{Adult<br/>checks}} --> K2[Kids<br/>plug in] --> V2{{Adult<br/>checks}} --> B[🔋 Adult<br/>plugs in the battery]
    end
    AV --> JJ
```

| Step | Who |
|---|---|
| Soldering (2 female 1 × 8 headers, 6 servo 1 × 3 pin headers, 1 × 5 AUX header, XT30 connector, Super Mini pins) | **Adult, before the workshop** |
| Threaded M3 inserts melted into the middle brackets with the iron (4 per bracket) | **Adult, before the workshop** |
| Super Mini plugged into the board the right way round (5V on 5V) and marked with a marker pen | **Adult, before the workshop**; checked again before power-on |
| Pre-drilling the servo horn seats in the 6 legs at 1.5 mm | **Adult, before the workshop** |
| Screwing the corner servos into the bottom plate (screws from the bag) | Kids |
| Middle servos into their brackets, brackets under the plate (M3 × 6) | Kids, **adult checks the shaft direction** before the bracket is screwed on |
| M3 × 20 standoffs, top plate, M3 × 10 standoffs and board | Kids, adult checks |
| Plugging in the 6 servos (S1 to S6) | Kids, **adult checks every robot** before plugging in the battery |
| Plugging in the battery (XT30) | **Adult**, or a kid with the adult watching, once the wiring is approved |
| Rest pose of the legs | **Adult checks** (corners at 40°, middle feet level with the corners) before the kids screw them in |
| Servo horn screws in the pre-drilled holes | Kids, with a precision screwdriver |
| Uploading | Kids click, adult prepares the computer |
| Charging the 2S batteries (balance charger) | **Adult only** |

---

## 3. The day at a glance

```mermaid
flowchart TB
    subgraph MATIN["☀️ Morning"]
        direction LR
        M1["👋 1 · Meet<br/>9:00 a.m."] --> M2["🦗 2 · Walking<br/>9:30 a.m."] --> P1(("☕")) --> M3["🔧 3 · Builder<br/>10:30 a.m."]
    end
    L(("🍽️ lunch<br/>noon"))
    subgraph APM["🌤️ Afternoon"]
        direction LR
        M4["🔌 4 · Electrician<br/>1:00 p.m."] --> M5["🧠 5 · Brain<br/>1:30 p.m."] --> P2(("☕")) --> M6["👣 6 · First steps<br/>2:40 p.m."] --> M7["🏅 7 · Engineer<br/>3:25 p.m."]
    end
    MATIN --> L --> APM
```

**Where the 5 h 20 min of missions go** (one square = 10 min)

| Part | Duration | |
|---|---|---|
| 🧭 Understand (missions 1, 2) | 1 h 15 min | 🟨🟨🟨🟨🟨🟨🟨🟨 |
| 🔧 Build and wire (missions 3, 4) | 1 h 50 min | 🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦 |
| 🧠 Program, fit the legs, calibrate (mission 5) | 55 min | 🟪🟪🟪🟪🟪🟪 |
| 👣 Test and present (missions 6, 7) | 1 h 20 min | 🟩🟩🟩🟩🟩🟩🟩🟩 |

**Recommended room plan**

```mermaid
flowchart TB
    E["📽️ Screen: mission book + timeline"] --- AN["🧑‍🏫 Facilitator table<br/>+ pilot robot"]
    AN --- T1["🤖🤖 Table 1"] & T2["🤖🤖 Table 2"] & T3["🤖🤖 Table 3"]
    AN --- Z["👣 Test area<br/>on the floor, clear"]
    Z --- PC["💻 Computers<br/>uploading"]
    Z --- LI["🔋 LiPo area<br/>2S charger, fireproof bag, sand"]
    style Z fill:#e6f6ec,stroke:#1f9d55
    style LI fill:#fde3e1,stroke:#e0483e
    style AN fill:#dfe8ff
```

| Time | Duration | Mission | Badge |
|---|---|---|---|
| 9:00 – 9:30 a.m. | 30 min | 1. Meet your robot | "Meet your robot" |
| 9:30 – 10:15 a.m. | 45 min | 2. The secret of walking | "The secret of walking" |
| 10:15 – 10:30 a.m. | 15 min | *Break (move around, drink)* | |
| 10:30 – 11:15 a.m. | 45 min | 3. Builder, part 1: the 6 servos in the bottom plate | |
| 11:15 – 11:25 a.m. | 10 min | *Movement break: the tilt game* | |
| 11:25 a.m. – noon | 35 min | 3. Builder, part 2: battery, standoffs, top plate, board | "Builder" |
| noon – 1:00 p.m. | 1 h | *Lunch* | |
| 1:00 – 1:30 p.m. | 30 min | 4. Electrician | "Electrician" |
| 1:30 – 2:25 p.m. | 55 min | 5. Brain (program, legs, calibration) | "Brain" |
| 2:25 – 2:40 p.m. | 15 min | *Break* | |
| 2:40 – 3:25 p.m. | 45 min | 6. First steps | "First steps" |
| 3:25 – 4:00 p.m. | 35 min | 7. Engineer | "Engineer" |

Adjust the times using the times you measured on your pilot robot. If a mission runs over, shorten mission 6 rather than rushing the assembly or the fitting of the legs.

---

## 4. How the robot is controlled and how it walks

Show this during mission 2, and keep it in mind for troubleshooting.

```mermaid
flowchart LR
    T["📱 Phone<br/>page http://192.168.4.1"] -- "Wi‑Fi<br/>network Hexapod‑XXXX" --> E["ESP32‑C3 Super Mini<br/>the brain"]
    E -- "6 PWM signals<br/>GPIO 5, 6, 7, 0, 1, 3" --> S["6 SG90 servos<br/>4 corners + 2 middles"]
    B["🔋 2S LiPo<br/>6.0 – 8.4 V"] --> K["2 × 5.9 V converters<br/>cut off by GPIO 10"]
    K --> S
    B --> L["3.3 V converter"] --> E
```

Kid version: "The phone talks to the brain over Wi‑Fi. The brain sends each of the 6 motors, directly, the position it has to go to. The board transforms the battery voltage: 5.9 V for the motors, 3.3 V for the brain."

**Walking, beat by beat** (`gait()` in the firmware: the corners follow a cosine, the middles a sine, a quarter turn ahead):

```mermaid
sequenceDiagram
    participant MG as Middle left (S2)
    participant CG as Left corners (S1, S3)
    participant CD as Right corners (S4, S6)
    participant MD as Middle right (S5)
    Note over MG,MD: Beat 1
    MG->>MG: pushes down 20° → the body tilts, left side lifted (~12 mm)
    Note over MG,MD: Beat 2
    CG->>CG: swing forward 22° in the air
    CD->>CD: swing back 22° on the ground: the robot moves forward
    Note over MG,MD: Beat 3
    MD->>MD: pushes down 20° → right side lifted
    Note over MG,MD: Beat 4
    CD->>CD: swing forward in the air
    CG->>CG: swing back on the ground
```

One cycle takes 2.0 s at full speed (`GAIT_PERIOD_S`); the *Speed* slider changes the pace (from 40% to 100%), not the stride. While one side is lifted, the robot stands on a **tripod**: the two corners of one side and the middle of the other, like an insect. To turn, one side steps forward while the other steps backward.

---

## 5. The 7 missions

Each mission has a page in the kids' mission book ([atelier-en.html](atelier-en.html)). Project it at the start of the mission, then let the pairs follow it on their screen or on paper.

### Mission 1 — Meet your robot (30 min)

- **Goal:** get them excited, set the rules, form the pairs.
- **The kids:** introduce themselves, form pairs, receive their kit box (closed) and the label with their robot's Wi‑Fi network. They watch the 3D robot spin, walk and come apart.
- **What to project:** the 3D viewer `robot_3d/index.html#lang=en` (*Walk*, *Exploded view*, *Labels* buttons), then the Mission 1 page of the mission book; also show the real pilot robot.
- **What you say:**
  - "This robot has 6 legs but only 6 small motors: one per leg. How is it going to walk? That's this morning's mystery."
  - "You're the first testers: nobody has made it walk yet. We're going to try together. If it doesn't work the first time, that's normal, and that's exactly what we're here to learn."
  - The 3 battery rules (section 7), repeated out loud by each pair.
- **Checkpoint:** each pair has its kit, knows its robot's name (`Hexapod-XXXX`) and can repeat the 3 battery rules.
- **Badge:** "Meet your robot".

### Mission 2 — The secret of walking (45 min)

- **Goal:** understand what the robot will do before building it.
- **The kids:**
  1. **The servo** (10 min): in the mission book's **servo explorer**, they move the slider and watch the arm turn. Then they watch a real servo move on the pilot robot (*Test* button).
  2. **The tilt** (10 min): in the **tilt lab**, they make the middle leg push down and watch the body tilt and the corner feet on that side lift off. Goal: lift the feet by at least 10 mm.
  3. **Walking in 4 beats** (15 min): they watch the **walking animation** from above, beat by beat, then do it themselves standing up: lean to the right, move the left foot forward, lean to the left, move the right foot forward.
  4. **The inventory** (10 min): they take out the parts and tick the list in the mission book.
- **What to project / use:** Mission 2 page of the mission book (servo explorer, tilt lab, walking animation), then the diagram in section 4.
- **What you say:**
  - "A servo is a motor that obeys: you give it a position, it goes there."
  - "With a single motor, a leg can swing, but it can't lift. So the robot leans, just like you do when you walk."
  - "When one side is in the air, 3 feet stay on the ground: a tripod, like an ant."
- **Checkpoint:** each pair can say which feet lift when the left middle leg pushes down (the left corners), and has ticked its parts list.
- **Badge:** "The secret of walking".

### Mission 3 — Builder (45 min + 35 min, with a movement break in the middle)

```mermaid
flowchart TB
    subgraph P1["Part 1 · 45 min"]
        direction LR
        C["4 corner servos<br/>from below, shaft down"] --> M["2 middle servos<br/>in their brackets"] --> C1{{"🧑‍🏫 direction<br/>checked?"}}
        C1 -- yes --> S["Brackets under the plate<br/>8 × M3 × 6"]
        C1 -- no --> M
    end
    P(("🏃 tilt game · 10 min"))
    subgraph P2["Part 2 · 35 min"]
        direction LR
        BA["Battery + Velcro<br/>⚠️ unplugged"] --> CO["6 M3 × 20 standoffs<br/>+ top plate"] --> CA["4 M3 × 10 standoffs<br/>+ board, USB‑C at the front"] --> CB["Cables<br/>up to the board"]
    end
    P1 --> P --> P2
```

- **Goal:** assemble the complete body with its 6 servos, **without the legs or the servo horns** (they go on in mission 5).
- **Part 1, the servos (45 min):**
  1. Push each **corner servo** into its cutout in the bottom plate, **from underneath**: the servo body goes up into the space between the plates, the ears rest under the plate, and the shaft points **downward**. Screw it in with the self-tapping screws from the bag (1.7 mm pilot holes in the printed version).
  2. Mount each **middle servo** in its bracket, **shaft along the length of the body, facing the center of the robot**.
  3. **Show an adult** the 2 brackets before going on.
  4. Screw each bracket **under** the bottom plate with 4 M3 × 6 screws put in from the top, into the inserts.
- **Movement break (10 min):** the tilt game. The whole room stands up, feet apart. At the signal "middle left!", everyone leans onto their right leg and moves their left foot forward; "middle right!", the other way round.
- **Part 2, the body (35 min):**
  5. Place the battery on the bottom plate, between the servos, with the Velcro strap. **Don't plug it in.**
  6. Screw on the 6 M3 × 20 standoffs (M3 × 6 screws), then the top plate.
  7. Screw the 4 M3 × 10 standoffs onto the top plate, then the board with the M3 × 6 screws, **Super Mini USB‑C facing forward**.
  8. Bring the 6 servo cables up to the board, without pinching them between the plates.
- **What to project / use:** Mission 3 page of the mission book, step by step; the 3D viewer in exploded view to show where each part goes.
- **What you say:**
  - "The reader reads the step, the builder does it, then you swap."
  - "Before screwing on the brackets, we check which way the middle servos face. Once it's screwed on, it takes a long time to undo."
  - "Screws go in a tray: a lost screw means a robot that has to wait."
- **Your role:** check the direction of the 2 middle servos **before** the brackets are screwed on, check that the shaft of the 4 corner servos points downward, keep the pace. A pair that's ahead helps another pair.
- **Checkpoint:** rigid chassis, 6 servos mounted the right way, board attached, battery strapped in and unplugged, legs and servo horns still in the bag.
- **Badge:** "Builder".

### Mission 4 — Electrician (30 min)

```mermaid
flowchart LR
    subgraph G["Left side · LEFT LEGS"]
        S1["S1 · corner FL"]
        S2["S2 · middle L"]
        S3["S3 · corner RL"]
    end
    subgraph D["Right side · RIGHT LEGS"]
        S4["S4 · corner FR"]
        S5["S5 · middle R"]
        S6["S6 · corner RR"]
    end
    G & D --> V{{"🧑‍🏫 checks every robot"}} --> B["🔋 battery plugged in (XT30)<br/>blue LED: slow blink"]
```

- **Goal:** plug the 6 servos into the right sockets.
- **The kids:** plug in each servo according to the table, following the direction printed on the board: **–** (brown wire) on the board-edge side, **S** (orange wire) on the inner side; check this on your pilot board. They tidy the cables so they don't get in the way of the legs.

| Socket | Leg | Socket | Leg |
|---|---|---|---|
| S1 | front left corner | S4 | front right corner |
| S2 | middle left | S5 | middle right |
| S3 | rear left corner | S6 | rear right corner |

- **What to project / use:** Mission 4 page of the mission book (wiring map, path of the power); a photo of the pilot robot's wired board.
- **What you say:**
  - "Each motor has its own socket, just like each student has their own seat. S1 is the front left corner."
  - "No chip in between here: the brain has exactly 6 outputs, one per motor."
  - "We don't plug in the battery: an adult checks first."
- **Your role:** check **every robot** before the first power-on: sockets, connector direction, Super Mini direction (5V on 5V), battery polarity. Then plug in the battery, or have it plugged in while you watch.
- **Checkpoint:** wiring approved by an adult and noted in the mission book. Battery plugged in: the servos stay off (the firmware switches off their converters at startup) and the Super Mini's blue LED blinks slowly.
- **Badge:** "Electrician".

### Mission 5 — Brain (55 min)

```mermaid
flowchart TD
    U["⬆️ Upload"] --> W["📶 Wi‑Fi Hexapod‑XXXX<br/>http://192.168.4.1"] --> CA["Centre all"]
    CA --> PA["Fit the legs<br/>corners at 40° · middle feet level"] --> AV{{"🧑‍🏫 pose OK?"}}
    AV -- no --> PA
    AV -- yes --> T["Test, servo by servo"]
    T --> Q{"Right direction?"}
    Q -- "all reversed" --> F["Flip direction<br/>⚠️ ONLY once"] --> T
    Q -- "just one reversed" --> M["Recheck how<br/>that servo is mounted"]
    Q -- yes --> TR["Trim −30…+30<br/>until the rest pose"] --> SV["💾 Save trims"]
```

- **Goal:** put the program into the robot, fit the legs, then teach it its rest pose.
- **The kids:**
  1. **Uploading** (10 min): connect the Super Mini to the prepared computer, click *Upload*. The firmware is already installed from the prep: if the upload gets stuck, just move on.
  2. **Connecting**: on the phone, join their robot's `Hexapod-XXXX` network (password `robot1234`, or the one you chose in `AP_PASSWORD`) and open **http://192.168.4.1**.
  3. **Centre all**: all the servos go to the middle (1,500 µs + their trim). Still no servo horns.
  4. **Fit the legs**: each servo horn goes into the seat of its leg (pre-drilled holes). The corner legs point **40° away from the line perpendicular to the body** (the front ones toward the front, the rear ones toward the back); the middle legs are fitted so that their **feet are at the same height** as the corner feet. **An adult checks**, then the kids screw the horn onto the shaft and the leg onto the horn.
  5. **Test**: pick a servo and press *Test*. A corner leg should swing **forward**; a middle leg should **push its foot down**. If it goes the other way: *Flip direction*, **only once** (it applies to all the servos).
  6. **Trim**: for each servo, adjust the slider (from −30 to +30, in steps of 0.5) until the rest pose is perfect. Then **Save trims**: the robot remembers them even when switched off.
- **What to project / use:** Mission 5 page of the mission book (rest pose drawn with the 40° angle); the pilot robot in its rest pose on the facilitator table, as a model.
- **What you say:**
  - "The program is the brain. We put it into the little blue board."
  - "Calibrating means teaching the robot how to stand at rest. If the middle feet are too high, it won't be able to tilt."
  - "*Flip direction* is a one-time thing. If you're not sure, call me."
- **Your role:** help with uploading, check the leg positions (especially the height of the middle feet), make sure no pair presses *Flip direction* more than once.
- **Checkpoint:** the 4 corners are symmetrical, all 6 feet touch the ground at rest, trims saved.
- **Badge:** "Brain".

### Mission 6 — First steps (45 min)

```mermaid
flowchart LR
    O["👀 Observe<br/>moves forward? turns? scrapes?"] --> N["📝 Write it down"] --> C["🔧 Change<br/>ONLY one thing"] --> E["▶️ Try again"] --> CO["⚖️ Compare"] --> O
```

- **Goal:** try to make the robot walk, observe, understand.
- **The kids:**
  1. Put the robot on the floor in the test area. *Servos on*: it should stand on its 6 feet.
  2. Try the arrows (forward, backward, turn left, turn right) and **STOP**. The *Speed* slider sets the pace of the steps.
  3. Write in the mission book: does it move forward? turn? do the corner feet lift off? does a leg scrape?
  4. Change **only one thing** (speed, a trim, the floor surface), try again, compare.
  5. Film at least one try.
- **What to project / use:** Mission 6 page of the mission book (observation grid).
- **What you say:**
  - "A real engineer doesn't say 'it doesn't work.' They say what they see, they change one thing, they try again."
  - "If your robot doesn't walk well yet, your observation is valuable: it's what will make the robot better."
- **Your role:** encourage the testing approach. For motivated pairs, show the 3 settings `CORNER_AMP` (22°), `MID_AMP` (20°), `GAIT_PERIOD_S` (2.0 s) on a computer and upload a variant together. The middle feet slide a little at every step: that's part of the design.
- **Checkpoint:** each pair has done at least one filmed try and written down its observations.
- **Badge:** "First steps".

### Mission 7 — Engineer (35 min)

- **Goal:** share what they learned, receive the badges, put everything away safely.
- **The kids:** each pair presents its robot in 2 minutes, one success and one problem they ran into. They unplug the battery and put away tools and screws. Badge ceremony.
- **What to project / use:** Mission 7 page of the mission book (badge board, big quiz, diploma).
- **What you say:**
  - "Today you built, wired, programmed and tested a robot. That's exactly what an engineer does."
  - "Your observations will help build the next version of the robot."
- **Your role:** connect it back to the goals (servo, tilt, tripod, calibration, testing), note the feedback to improve the workshop and the robot, collect and store the batteries.
- **Checkpoint:** all batteries unplugged and stored in the fireproof bag, room tidied, feedback noted.
- **Badge:** "Engineer".

---

## 6. Preparation ahead of time

Lead times are estimates to confirm when you order (manufacturing, stock and shipping vary).

```mermaid
timeline
    title Countdown to the workshop
    D‑60 : Read the repo : Print the fit test : Order boards, servos, 2S batteries
    D‑45 : Start the prints
    D‑30 : Build the pilot robot : Time the missions : Tune the gait
    D‑21 : Solder the boards : M3 inserts : Super Mini 5V on 5V
    D‑14 : Flash the Super Minis : Pre-drill the legs
    D‑7 : Charge the batteries : Prepare computers and kits
    D‑1 : Set up the room : Test a robot
```

| When | Task | Done |
|---|---|---|
| D‑60 | Read `README.md`, `ORDERING.md`, `mechanical/BUILD.md`, `firmware/README.md` in the repo | ☐ |
| D‑60 | Print `mechanical/fit_test/fit_test.stl` and check it with **the SG90 servos and servo horns you will actually use** (the servo slides in without forcing, ears flat; the single-arm horn drops flat into its seat without turning). If not, adjust the dimensions at the top of `mechanical/src/cadlib.py` and rerun `mechanical/src/build.sh`. | ☐ |
| D‑60 | Order the boards from JLCPCB (files in `hexapod_controller/fab/`, top-side assembly, 2 oz copper recommended), **+ at least 1 spare board**. Check the rotation of polarized components in the JLCPCB preview. 7 "extended" parts (loading fees). Check stock for the TPS565208 (438 in stock as of Dec 15, 2026, see `ORDERING.md`). | ☐ |
| D‑60 | Order servos, 2S LiPo batteries (800–1000 mAh, XT30, 80 × 36 × 18 mm max), a 2S balance charger, screws and nuts, M3 inserts, Super Minis, connectors (section 8), **+ 2 spare servos per robot** | ☐ |
| D‑45 | Start the prints (PLA or PETG, 0.2 mm layers, 4 perimeters, 30–40% infill, no supports; PETG recommended for the legs and the brackets). Less than 150 g of filament per robot. Measure the print time on your machine. The plates can also be laser-cut (`dxf/*_3mm.dxf`, M2 bolts + nuts for the servos) or ordered in FR4 (`hexapod_plates_pcb/`). | ☐ |
| D‑30 | **Build the complete pilot robot** and note the real time each mission takes | ☐ |
| D‑30 | On the pilot: flash, calibrate, test the gait, **adjust `CORNER_AMP`, `MID_AMP`, `GAIT_PERIOD_S`** if needed, and copy the chosen values into the other robots' firmware. Measure whether the corner feet really lift off (≈ 12 mm expected) and whether the middle legs lift the body without straining. | ☐ |
| D‑30 | On the pilot: touch the servos after 5 minutes of walking. If they get hot, consider lowering the servo supply from 5.9 V to about 5.0 V: replace the 68 kΩ upper feedback resistor (R4, R6) of each converter with a 56 kΩ one (see `mechanical/BUILD.md`). | ☐ |
| D‑30 | Photograph the pilot's wired board and the pilot in its rest pose (for missions 4 and 5) | ☐ |
| D‑21 | Solder onto each board: 2 female 1 × 8 headers (8.5 mm), 6 male 1 × 3 pin headers (servos), the 1 × 5 AUX header, the XT30 connector. Solder the pins onto the Super Minis. | ☐ |
| D‑21 | Melt the **8 M3 inserts** (M3 × 4, 4.0 mm hole) into the 2 middle brackets of each robot with the iron | ☐ |
| D‑21 | **Plug each Super Mini in the right way round**: the pin marked **5V** under the Super Mini must line up with the **5V** label on the board. Components facing up, USB‑C at the board edge. Mark the right direction with a marker pen on the board and on the Super Mini. | ☐ |
| D‑14 | Flash each Super Mini with the validated firmware, note its `Hexapod-XXXX` network, label the kit (network name + password) | ☐ |
| D‑14 | Pre-drill the servo horn seats of the 6 legs at 1.5 mm, using a horn of the same model as a template (the holes are not in the printed parts) | ☐ |
| D‑14 | Optional: glue a rubber or TPU tip onto the 4 corner feet only; leave the middle feet smooth (they slide at every step) | ☐ |
| D‑7 | Charge all the 2S batteries with the balance charger, supervised, in a fireproof bag | ☐ |
| D‑7 | Prepare the computers: Arduino IDE, "esp32 by Espressif Systems" board package 3.x, **ESP32C3 Dev Module**, **USB CDC On Boot: Enabled**, sketch `firmware/hexapod` open, test upload done | ☐ |
| D‑7 | Prepare one kit per pair in a labeled box (section 8) | ☐ |
| D‑7 | Print one mission book per kid ([atelier-en.html](atelier-en.html), print from the browser) and prepare 7 badges per kid | ☐ |
| D‑1 | Set up the room, open the 3D viewer (`robot_3d/index.html#lang=en`) and the mission book (`atelier-en.html`) on the projection screen, test one robot's network from a phone | ☐ |

---

## 7. Safety

Present this during mission 1, in 5 minutes, and put it up on the wall.

**The 3 battery rules (have the kids repeat them)**
1. The battery stays **unplugged** until an adult has checked the wiring.
2. Never pierce, bend or crush a battery, and never touch both pins of the connector at the same time.
3. If the robot stops on its own, it needs recharging: call an adult.

**For the facilitator**
- A swollen or damaged battery is set aside immediately.
- The 2S LiPo is charged **only with a 2S balance charger**, supervised, in a fireproof bag, never without an adult in the room. The Super Mini's USB‑C port only powers the logic: it doesn't charge the battery and doesn't run the servos.
- The firmware cuts the servos below **6.6 V** (3.3 V per cell): that's the signal to recharge. It warns you from 7.0 V ("charge soon").
- **Super Mini:** always in the marked direction. Plugged in backward, the 3.3 V and 5 V supplies land on data pins and can destroy it.
- **Soldering iron and inserts:** only before the workshop, by an adult. No hot iron in the room on the day.

**What the robot does depending on battery voltage**

```mermaid
stateDiagram-v2
    direction LR
    OK: ✅ OK (7.0 to 8.4 V)
    SOON: 🟠 (charge soon) below 7.0 V
    LOW: 🔴 LOW - servos off below 6.6 V
    OK --> SOON: the battery drains
    SOON --> LOW: even more
    LOW --> OK: recharge with the 2S balance charger
```

**Servos and robot**
- Fingers away from the legs when the servos are powered: a servo can move suddenly during *Centre all*, *Test* or an arrow.
- Don't force a leg by hand when the servos are on.
- Test on the floor, in the clear area, never on the edge of a table.

**Tools**
- No craft knives or drills for the kids: deburring and drilling are done by an adult.
- Small screws go in a tray or a lid, not on the table.

---

## 8. Materials

### Per robot (one kit per pair)

| Item | Qty | Note |
|---|---|---|
| Bottom plate | 1 | printed, laser-cut from 3 mm sheet, or in FR4 (`hexapod_plates_pcb/`) |
| Top plate | 1 | same |
| Middle servo bracket | 2 | printed, **4 M3 inserts already set** in each |
| Corner leg | 4 | printed (or in FR4, see `hexapod_legs_pcb/`), seat pre-drilled |
| Middle leg | 2 | printed (or in FR4), seat pre-drilled |
| SG90 servo with horns and screws | 6 | + 2 spares per robot |
| `hexapod_controller` board rev. B | 1 | assembled, connectors soldered |
| ESP32‑C3 Super Mini | 1 | pins soldered, plugged in and marked, flashed |
| 2S LiPo battery with XT30 | 1 | 800–1000 mAh, 80 × 36 × 18 mm max, charged |
| M3 × 20 female-female standoffs + M3 × 6 screws | 6 + 12 | between the plates |
| M3 × 6 screws | 8 | middle brackets (into the inserts) |
| M3 × 10 standoffs + M3 × 6 screws | 4 + 8 | board mounting |
| 10 mm Velcro strap | 1 | battery |
| USB‑C cable (data) | 1 | programming |
| Label with the Wi‑Fi network name and password | 1 | |
| Printed mission book | 1 per kid | [atelier-en.html](atelier-en.html) |
| Badges | 7 per kid | |

If the plates are FR4: 8 M2 × 8 bolts + nuts for the corner servos, and M3 × 5 screws instead of M3 × 6 for the middle brackets. If they are laser-cut: M2 bolts + nuts for the corner servos (no self-tapping screws in acrylic).

### Shared equipment

| Item | Qty |
|---|---|
| Precision Phillips screwdrivers (servo and horn screws) | 1 per pair |
| Screwdriver or hex key for the M3 screws | 1 per pair |
| 5.5 mm open-end wrench (M3 standoffs), for the adult | 1 per adult |
| Tweezers | 1 per pair |
| Small trays or lids for the screws | 1 per pair |
| Computers prepared for uploading | at least 1 per 2 pairs |
| Phones or tablets with Wi‑Fi | 1 per pair (ideally provided by the venue) |
| 2S LiPo balance charger | 1 per 2 to 3 batteries (depending on charging time) |
| Spare 2S battery, charged | 1 or 2 |
| Multimeter | 1–2 |
| Drill or mini drill with a 1.5 mm bit (touch-ups, adult) | 1 |
| Fireproof LiPo safety bag | 1 per charging battery |
| Bucket of sand or metal tray (LiPo area) | 1 |
| Screen or projector | 1 |
| Assembled pilot robot | 1 |

---

## 9. Troubleshooting

```mermaid
flowchart TD
    Q{"What's happening?"}
    Q --> L["💡 LED very fast"]
    L --> L1["Battery below 6.6 V:<br/>servos cut, recharge"]
    Q --> W["📶 No Wi‑Fi"]
    W -- "LED off" --> W1["Battery, Super Mini<br/>or firmware"]
    W -- "LED blinking" --> W2["Compare with the label<br/>Hexapod‑XXXX"]
    Q --> S["🦵 Servos"]
    S -- "none move" --> S1["Servos on / Centre all<br/>battery plugged in?"]
    S -- "all reversed" --> S2["Flip direction, once"]
    S -- "just one reversed" --> S3["Recheck its mounting"]
    S -- "one doesn't respond" --> S4["Socket S1…S6, wire direction"]
    Q --> M["🚶 Walking"]
    M -- "corners scrape" --> M1["Middle feet too high:<br/>trims S2 and S5"]
    M -- "it turns" --> M2["Corner trims,<br/>another floor"]
    Q --> U["⬆️ Upload stuck"] --> U1["BOOT + RESET,<br/>another USB‑C cable"]
```

| Symptom | Likely cause | What to do |
|---|---|---|
| The blue LED blinks **very fast**, servos cut | Battery below 6.6 V | The page shows `LOW - servos off`. Recharge with the 2S balance charger. The firmware doesn't restart the servos on its own: restart the robot after recharging. |
| The page shows "(charge soon)" | Battery below 7.0 V | Finish the current try and recharge. |
| The robot does nothing on USB alone | Normal: USB only powers the logic | The servos only run on the battery. |
| The upload doesn't start | Super Mini not in programming mode | Hold **BOOT**, press **RESET**, release **BOOT**, restart the upload. Check the settings: *ESP32C3 Dev Module*, *USB CDC On Boot: Enabled*. Try another USB‑C cable (some are charge-only). |
| The phone can't find the robot's network | Battery unplugged, no firmware, or wrong network | Check that the LED is blinking. Compare with the robot's label. The firmware transmits at reduced power (8.5 dBm): move closer to the robot. |
| The servos don't move | Servos not powered | Press *Servos on* or *Centre all*. They are off at startup, that's normal. |
| A servo **shakes** or buzzes | It's pushing against an end stop or the leg is rubbing | Check the servo horn position, redo the trim. Check that the leg isn't touching the plate or a cable. If it keeps happening, replace the servo. |
| A servo doesn't respond to *Test* | Wrong socket or connector plugged in backward | Compare with the socket table, check the connector direction. |
| All the legs go the wrong way | Global direction reversed | *Flip direction* **once**. |
| Only one leg goes the wrong way | Servo mounted backward | Go back to the matching assembly step (shaft pointing down for the corners, toward the center for the middles). |
| The corner feet scrape instead of lifting off | Middle feet too high at rest, or a middle leg giving way under the load | Redo the trims of S2 and S5 so the middle feet are properly level with the corners. If the middle servo is straining, increase `MID_AMP` carefully or make the robot lighter (800 mAh battery). Write down the observation: this is the least validated part of the design. |
| The robot turns instead of going straight | Uneven trims, slippery floor | Redo the trims of the 4 corners, try a rug or cardboard. |
| The middle feet slide | Part of the design | They must stay smooth; only the corner feet get a rubber tip. |
| The servo horn turns in its seat | Printed part out of tolerance | Check with the fit test, screw it back into the pre-drilled holes. |
| The servos get hot | 5.9 V, at the top of the SG90's range, or a leg that's forcing | Let them cool down, check for rubbing; on the next batch, switch to 5.0 V (section 6). |

---

## 10. Going further

For a second workshop or for kids who finish early:

- **Change the gait**: longer step (`CORNER_AMP`), stronger tilt (`MID_AMP`), faster pace (`GAIT_PERIOD_S`), and compare.
- **Drive from the computer** through the serial monitor (115200 baud): `w` `s` `a` `d` to walk, space to stop, `c` to center.
- **Invent a move**: waddle, wave with a corner leg, nod "yes" with the middle legs.
- **Add a sensor** on the AUX header (3.3 V, GND, I2C SDA GPIO 20, SCL GPIO 21, GPIO 2): distance, light, button.
- **Replace the printed legs and plates** with the FR4 circuit-board version (`hexapod_legs_pcb/`, `hexapod_plates_pcb/`): the corner legs are soldered at 90°, a great soldering project for older kids, with an adult.

---

*Hexapod robot · powered by [workshop-diy.org](https://workshop-diy.org)*
