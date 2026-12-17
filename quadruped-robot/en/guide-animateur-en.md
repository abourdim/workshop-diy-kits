<img src="../../assets/logo_wdiy.svg" alt="workshop-diy" height="80">

# Quadruped robot — facilitator guide

**powered by [workshop-diy.org](https://workshop-diy.org)**

**One day (6 hours) · kids around 12 years old · 2 kids per robot · 7 missions, 7 badges**

Project repo: https://github.com/abourdim/quadruped-robot
Kids' mission book: [atelier-en.html](atelier-en.html) (text version: [atelier-en.md](atelier-en.md))
**Interactive version of this guide** (live timeline, calculator, room plan, guided troubleshooting): [guide-animateur-en.html](guide-animateur-en.html)

> **Read this first.** This robot has never been built or tested on real hardware: the board passes the KiCad checks, the chassis has no collisions in CAD, the firmware compiles, and that's it. **You must build one complete pilot robot, start to finish, before running this workshop.** The pilot is how you validate the printed parts, the calibration, the time each mission takes and the gait settings (`STAND_DEPTH`, `STRIDE`, `LIFT`, `TROT_PERIOD_S` in `firmware/quadruped/quadruped.ino`), which will probably need adjusting.
> With the kids, the end of the day is an **attempt at first steps**, never a promise. Present it as a chance: "**You are the first testers** of this robot. Nobody has made it walk yet. What you observe today will help make it better."

---

## 1. Goals

By the end of the day, each kid can:

- explain how a legged robot moves: 2 motors per leg (hip and knee), and the **trot** (diagonal legs move together);
- explain what a **servo** is: a small motor that goes to the position you ask for;
- assemble a chassis by following a plan, with the right screws in the right place;
- plug 8 servos into the right sockets (S1 to S8);
- upload a program to the robot and **calibrate** it (standing pose, direction, fine tuning);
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

**No soldering for the kids.** All soldering is done by the facilitator before the workshop (see the checklist).

### What the adult does, what the kids do

Some steps are too delicate for 12-year-olds. An adult does them or checks them:

```mermaid
flowchart TB
    subgraph AV["🧑‍🏫 Before the workshop: adult only"]
        direction LR
        A1[Soldering] --> A2[Super Mini<br/>5V on 5V] --> A3[Pre-drilling<br/>1.5 mm] --> A4[Batteries<br/>charged]
    end
    subgraph JJ["🧒 + 🧑‍🏫 On the day"]
        direction LR
        K1[Kids<br/>screw] --> V1{{Adult<br/>checks}} --> K2[Kids<br/>plug in] --> V2{{Adult<br/>checks}} --> B[🔋 Adult<br/>plugs in the battery]
    end
    AV --> JJ
```

| Step | Who |
|---|---|
| Soldering (headers, servo connectors, XT30, AUX header, Super Mini pins) | **Adult, before the workshop** |
| Super Mini plugged into the board the right way round (5V on 5V) and marked with a marker pen | **Adult, before the workshop**; checked again before power-on |
| Pre-drilling the servo horn seats at 1.5 mm | **Adult, before the workshop** |
| Screwing the servos into the brackets and femurs (screws from the bag) | Kids |
| M3 × 30 screws + nylon lock nuts for the hip brackets | Kids: put the screws in place. **Adult: holds the wrench and does the final tightening** (after checking which way the servos face) |
| Board standoffs and M3 × 6 screws | Kids, adult checks |
| Plugging in the 8 servos (S1 to S8) | Kids, **adult checks every robot** before plugging in the battery |
| Plugging in the battery | **Adult**, or a kid with the adult watching, once the wiring is approved |
| Servo horn position | **Adult checks the angle** (standing pose) before the kids screw them in |
| Servo horn screws in the pre-drilled holes | Kids, with a precision screwdriver |
| Uploading | Kids click, adult prepares the computer |
| Charging the batteries | **Adult only** |

---

## 3. The day at a glance

```mermaid
flowchart TB
    subgraph MATIN["☀️ Morning"]
        direction LR
        M1["👋 1 · Meet<br/>9:00 a.m."] --> M2["🦵 2 · Walking<br/>9:30 a.m."] --> P1(("☕")) --> M3["🔧 3 · Builder<br/>10:30 a.m."]
    end
    L(("🍽️ lunch<br/>noon"))
    subgraph APM["🌤️ Afternoon"]
        direction LR
        M4["🔌 4 · Electrician<br/>1:00 p.m."] --> M5["🧠 5 · Brain<br/>1:30 p.m."] --> P2(("☕")) --> M6["👣 6 · First steps<br/>2:30 p.m."] --> M7["🏅 7 · Engineer<br/>3:25 p.m."]
    end
    MATIN --> L --> APM
```

**Where the 5 h 20 min of missions go** (one square = 10 min)

| Part | Duration | |
|---|---|---|
| 🧭 Understand (missions 1, 2) | 1 h 15 min | 🟨🟨🟨🟨🟨🟨🟨🟨 |
| 🔧 Build and wire (missions 3, 4) | 1 h 50 min | 🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦 |
| 🧠 Program and calibrate (mission 5) | 45 min | 🟪🟪🟪🟪🟪 |
| 👣 Test and present (missions 6, 7) | 1 h 30 min | 🟩🟩🟩🟩🟩🟩🟩🟩🟩 |

**Recommended room plan**

```mermaid
flowchart TB
    E["📽️ Screen: mission book + timeline"] --- AN["🧑‍🏫 Facilitator table<br/>+ pilot robot"]
    AN --- T1["🤖🤖 Table 1"] & T2["🤖🤖 Table 2"] & T3["🤖🤖 Table 3"]
    AN --- Z["👣 Test area<br/>on the floor, clear"]
    Z --- PC["💻 Computers<br/>uploading"]
    Z --- LI["🔋 LiPo area<br/>fireproof bag + sand"]
    style Z fill:#e6f6ec,stroke:#1f9d55
    style LI fill:#fde3e1,stroke:#e0483e
    style AN fill:#dfe8ff
```

| Time | Duration | Mission | Badge |
|---|---|---|---|
| 9:00 – 9:30 a.m. | 30 min | 1. Meet your robot | "Meet your robot" |
| 9:30 – 10:15 a.m. | 45 min | 2. The secret of walking | "The secret of walking" |
| 10:15 – 10:30 a.m. | 15 min | *Break (move around, drink)* | |
| 10:30 – 11:15 a.m. | 45 min | 3. Builder, part 1: hips and plates | |
| 11:15 – 11:25 a.m. | 10 min | *Movement break: the trot game* | |
| 11:25 a.m. – noon | 35 min | 3. Builder, part 2: knees, battery, board | "Builder" |
| noon – 1:00 p.m. | 1 h | *Lunch* | |
| 1:00 – 1:30 p.m. | 30 min | 4. Electrician | "Electrician" |
| 1:30 – 2:15 p.m. | 45 min | 5. Brain | "Brain" |
| 2:15 – 2:30 p.m. | 15 min | *Break* | |
| 2:30 – 3:25 p.m. | 55 min | 6. First steps | "First steps" |
| 3:25 – 4:00 p.m. | 35 min | 7. Engineer | "Engineer" |

Adjust the times using the times you measured on your pilot robot. If a mission runs over, shorten mission 6 rather than rushing the assembly.

---

## 4. How the robot is controlled

Show this during mission 2, and keep it in mind for troubleshooting.

```mermaid
flowchart LR
    T["📱 Phone<br/>page http://192.168.4.1"] -- "Wi‑Fi<br/>network Quadruped‑XXXX" --> E["ESP32‑C3 Super Mini<br/>the brain"]
    E -- "I2C" --> P["PCA9685<br/>16 servo outputs"]
    P -- "8 signals S1…S8" --> S["8 SG90 servos<br/>4 hips + 4 knees"]
    B["🔋 LiPo 1S<br/>3.0 – 4.2 V"] --> C["USB‑C charger<br/>+ 5.2 V boost"]
    C -- "power" --> S
    C -- "power" --> E
```

Kid version: "The phone talks to the brain over Wi‑Fi. The brain tells a little chip which position to give each motor. The chip sends a signal to each of the 8 motors."

---

## 5. The 7 missions

Each mission has a page in the kids' mission book ([atelier-en.html](atelier-en.html)). Project it at the start of the mission, then let the pairs follow it on their screen or on paper.

### Mission 1 — Meet your robot (30 min)

- **Goal:** get them excited, set the rules, form the pairs.
- **The kids:** introduce themselves, form pairs, receive their kit box (closed) and the label with their robot's Wi‑Fi network. They watch the 3D robot spin, walk and come apart.
- **What to project:** the 3D viewer `robot_3d/index.html#lang=en` (*Walk*, *Exploded*, *Labels* buttons), then the Mission 1 page of the mission book; also show the real pilot robot.
- **What you say:**
  - "This robot has 4 legs and 8 small motors. Today, each team builds its own."
  - "You're the first testers: nobody has made it walk yet. We're going to try together. If it doesn't work the first time, that's normal, and that's exactly what we're here to learn."
  - The 3 battery rules (section 7), repeated out loud by each pair.
- **Checkpoint:** each pair has its kit, knows its robot's name (`Quadruped-XXXX`) and can repeat the 3 battery rules.
- **Badge:** "Meet your robot".

### Mission 2 — The secret of walking (45 min)

- **Goal:** understand what the robot will do before building it.
- **The kids:**
  1. **The servo** (10 min): in the mission book's **servo explorer**, they move the slider and watch the arm turn. Then they watch a real servo move on the pilot robot (*Test* button).
  2. **The leg** (10 min): in the **leg lab**, they change the hip and knee angles and see where the foot lands. 45 mm femur, 55 mm tibia.
  3. **The trot** (15 min): they watch the **trot animation**, then do it themselves on all fours or with their hands: front left + rear right, then front right + rear left.
  4. **The inventory** (10 min): they take out the parts and tick the list in the mission book.
- **What to project / use:** Mission 2 page of the mission book (servo explorer, leg lab, trot animation), then the "How the robot is controlled" diagram (section 4).
- **What you say:**
  - "A servo is a motor that obeys: you give it a position, it goes there."
  - "Each leg has two servos: the hip swings the leg forward, the knee bends it."
  - "In a trot, the diagonal legs move together. A full step takes less than a second (0.9 s). The foot lifts 18 mm, almost 2 cm."
- **Checkpoint:** each pair can show which legs move together and has ticked its parts list.
- **Badge:** "The secret of walking".

### Mission 3 — Builder (45 min + 35 min, with a movement break in the middle)

```mermaid
flowchart TB
    subgraph P1["Part 1 · 45 min"]
        direction LR
        H["4 hip servos<br/>in the brackets"] --> C1{{"🧑‍🏫 direction<br/>checked?"}}
        C1 -- yes --> S["Sandwich:<br/>plates + 8 × M3 × 30"] --> N["🧑‍🏫 tightens<br/>the lock nuts"]
        C1 -- no --> H
    end
    P(("🏃 trot game · 10 min"))
    subgraph P2["Part 2 · 35 min"]
        direction LR
        BA["Battery under the plate<br/>⚠️ unplugged"] --> G["4 knee servos<br/>in the femurs"] --> CA["Standoffs + board<br/>USB‑C facing forward"] --> CB["Cables<br/>routed upward"]
    end
    P1 --> P --> P2
```

- **Goal:** assemble the complete chassis, **without attaching the servo horns** (they go on in mission 5).
- **Part 1, hips and plates (45 min):**
  1. Screw a hip servo into each bracket, **from the outside**: the servo's mounting tabs on the outer face, the shaft pointing outward (forward for the front legs, backward for the rear legs).
  2. **Show an adult** the 4 brackets before going on.
  3. Sandwich the 4 brackets between the two plates and put in the 8 M3 × 30 screws. **The adult tightens the nylon lock nuts** with the wrench.
- **Movement break (10 min):** the trot game. The whole room trots on all fours at the signal "diagonal 1!", "diagonal 2!".
- **Part 2, knees, battery, board (35 min):**
  4. Strap the battery under the bottom plate with the Velcro strap. **Don't plug it in.**
  5. Slide each knee servo into the femur cutout, from the outside, and screw it in. Its shaft comes out on the same side as the mounting tabs.
  6. Attach the 4 M3 × 10 standoffs to the top plate, then the board on top with the M3 × 6 screws, **Super Mini USB‑C facing forward**.
  7. Route the servo cables upward through the slots.
- **What to project / use:** Mission 3 page of the mission book, step by step; the 3D viewer in exploded view to show where each part goes.
- **What you say:**
  - "The reader reads the step, the builder does it, then you swap."
  - "Before tightening, we check which way the servos face. Once it's tight, it takes a long time to undo."
  - "Screws go in a tray: a lost screw means a robot that has to wait."
- **Your role:** check the direction of the 4 hip servos **before** tightening the M3 × 30 screws, tighten the nuts, keep the pace. A pair that's ahead helps another pair.
- **Checkpoint:** rigid chassis, 8 servos mounted the right way, board attached, battery strapped in and unplugged, servo horns still in their bag.
- **Badge:** "Builder".

### Mission 4 — Electrician (30 min)

```mermaid
flowchart LR
    subgraph G["Left side of the board"]
        S1["S1 · hip FL"]
        S2["S2 · knee FL"]
        S3["S3 · hip RL"]
        S4["S4 · knee RL"]
    end
    subgraph D["Right side of the board"]
        S5["S5 · hip FR"]
        S6["S6 · knee FR"]
        S7["S7 · hip RR"]
        S8["S8 · knee RR"]
    end
    G & D --> V{{"🧑‍🏫 checks every robot"}} --> B["🔋 battery plugged in<br/>blue LED: slow blink"]
```

- **Goal:** plug the 8 servos into the right sockets.
- **The kids:** plug in each servo according to the table, following the connector direction marked on the board (brown/black wire on the "−" side, yellow/orange on the "S" side: check this on your pilot board). They tidy the cables so they don't get in the way of the legs.

| Socket | Joint | Socket | Joint |
|---|---|---|---|
| S1 | front left hip | S5 | front right hip |
| S2 | front left knee | S6 | front right knee |
| S3 | rear left hip | S7 | rear right hip |
| S4 | rear left knee | S8 | rear right knee |

- **What to project / use:** Mission 4 page of the mission book (wiring map); a photo of the pilot robot's wired board.
- **What you say:**
  - "Each motor has its own socket, just like each student has their own seat. S1 is the front left hip."
  - "We don't plug in the battery: an adult checks first."
- **Your role:** check **every robot** before the first power-on: sockets, connector direction, Super Mini direction (5V on 5V). Then plug in the battery, or have it plugged in while you watch.
- **Checkpoint:** wiring approved by an adult and noted in the mission book. Battery plugged in: the servos stay off and the Super Mini's blue LED blinks slowly.
- **Badge:** "Electrician".

### Mission 5 — Brain (45 min)

```mermaid
flowchart TD
    U["⬆️ Upload"] --> W["📶 Wi‑Fi Quadruped‑XXXX<br/>http://192.168.4.1"] --> CA["Centre all"]
    CA --> PA["Fit the servo horns<br/>femur 52° · tibia 92°"] --> AV{{"🧑‍🏫 angle OK?"}}
    AV -- no --> PA
    AV -- yes --> T["Test, servo by servo"]
    T --> Q{"Right direction?"}
    Q -- "all reversed" --> F["Flip direction<br/>⚠️ ONLY once"] --> T
    Q -- "just one reversed" --> M["Recheck how<br/>that servo is mounted"]
    Q -- yes --> TR["Trim −30…+30<br/>until the standing pose"] --> SV["💾 Save trims"]
```

- **Goal:** put the program into the robot, then teach it its standing pose.
- **The kids:**
  1. **Uploading** (10 min): connect the Super Mini to the prepared computer, click *Upload*. The firmware is already installed from the prep: if the upload gets stuck, just move on.
  2. **Connecting**: on the phone, join their robot's `Quadruped-XXXX` network and open **http://192.168.4.1**.
  3. **Centre all**: all the servos go to the middle. The servo horns are still not fitted.
  4. **Fit the servo horns** in the standing pose: femur tilted about **52° backward** (knee pointing back), tibia at about **92° from the femur**, foot under the hip. **An adult checks the angle**, then the kids screw them into the pre-drilled holes.
  5. **Test**: pick a servo and press *Test*. A hip should swing the foot forward, a knee should bend more. If it goes the other way: *Flip direction*, **only once** (it applies to all the servos).
  6. **Trim**: for each servo, adjust the slider (from −30 to +30) until the leg is properly in the standing pose. Then **Save trims**: the robot remembers them even when switched off.
- **What to project / use:** Mission 5 page of the mission book (standing pose drawn with the angles); the pilot robot standing on the facilitator table as a model.
- **What you say:**
  - "The program is the brain. We put it into the little blue board."
  - "Calibrating means teaching the robot how to stand up."
  - "*Flip direction* is a one-time thing. If you're not sure, call me."
- **Your role:** help with uploading, check the servo horn angles, make sure no pair presses *Flip direction* more than once.
- **Checkpoint:** all 4 legs look the same in the standing pose, trims saved.
- **Badge:** "Brain".

### Mission 6 — First steps (55 min)

```mermaid
flowchart LR
    O["👀 Observe<br/>moves forward? slips? leans?"] --> N["📝 Write it down"] --> C["🔧 Change<br/>ONLY one thing"] --> E["▶️ Try again"] --> CO["⚖️ Compare"] --> O
```

- **Goal:** try to make the robot walk, observe, understand.
- **The kids:**
  1. Put the robot on the floor in the test area. *Servos on*: it should stand up.
  2. Try the arrows (forward, backward, turn left, turn right) and **STOP**. The *Speed* slider sets the step length and speed.
  3. Write in the mission book: does it move forward? slip? lean? fall? does a leg rub?
  4. Change **only one thing** (speed, a trim, the floor surface), try again, compare.
  5. Film at least one try.
- **What to project / use:** Mission 6 page of the mission book (observation grid).
- **What you say:**
  - "A real engineer doesn't say 'it doesn't work.' They say what they see, they change one thing, they try again."
  - "If your robot doesn't walk well yet, your observation is valuable: it's what will make the robot better."
- **Your role:** encourage the testing approach. For motivated pairs, show the 4 settings `STAND_DEPTH`, `STRIDE`, `LIFT`, `TROT_PERIOD_S` on a computer and upload a variant together.
- **Checkpoint:** each pair has done at least one filmed try and written down its observations.
- **Badge:** "First steps".

### Mission 7 — Engineer (35 min)

- **Goal:** share what they learned, receive the badges, put everything away safely.
- **The kids:** each pair presents its robot in 2 minutes, one success and one problem they ran into. They unplug the battery and put away tools and screws. Badge ceremony.
- **What to project / use:** Mission 7 page of the mission book (badge board, "what I learned").
- **What you say:**
  - "Today you built, wired, programmed and tested a robot. That's exactly what an engineer does."
  - "Your observations will help build the next version of the robot."
- **Your role:** connect it back to the goals (servo, trot, calibration, testing), note the feedback to improve the workshop and the robot, collect and store the batteries.
- **Checkpoint:** all batteries unplugged and stored in the fireproof bag, room tidied, feedback noted.
- **Badge:** "Engineer".

---

## 6. Preparation ahead of time

Lead times are estimates to confirm when you order (manufacturing, stock and shipping vary).

```mermaid
timeline
    title Countdown to the workshop
    D‑60 : Read the repo : Print the fit test : Order boards, servos, batteries
    D‑45 : Start the prints
    D‑30 : Build the pilot robot : Time the missions : Tune the gait
    D‑21 : Solder the boards : Super Mini 5V on 5V
    D‑14 : Flash the Super Minis : Pre-drill the servo horn seats
    D‑7 : Charge the batteries : Prepare computers and kits
    D‑1 : Set up the room : Test a robot
```

| When | Task | Done |
|---|---|---|
| D‑60 | Read `README.md`, `ORDERING.md`, `mechanical/BUILD.md`, `firmware/README.md` in the repo | ☐ |
| D‑60 | Print `mechanical/fit_test/fit_test.stl` and check it with **the SG90 servos and servo horns you will actually use** (the servo slides in without forcing, the single-arm horn drops flat into its seat without turning). If not, adjust `src/cadlib.py` and rerun `src/build.sh`. | ☐ |
| D‑60 | Order the boards from JLCPCB (files in `quadruped_controller/fab/`, top-side assembly), **+ at least 1 spare board**. Check the rotation of polarized components in the JLCPCB preview. Check stock for inductor L1 (low stock as of Dec 15, 2026, see `ORDERING.md`). | ☐ |
| D‑60 | Order servos, batteries, screws and nuts, Super Minis, connectors (section 8), **+ 2 spare servos per robot** | ☐ |
| D‑45 | Start the prints (PLA or PETG, 0.2 mm layers, 4 perimeters, 30–40% infill, no supports; PETG recommended for legs and hip brackets). Less than 150 g of filament per robot. Measure the print time on your machine. | ☐ |
| D‑30 | **Build the complete pilot robot** and note the real time each mission takes | ☐ |
| D‑30 | On the pilot: flash, calibrate, test the gait, **adjust `STAND_DEPTH`, `STRIDE`, `LIFT`, `TROT_PERIOD_S`** if needed, and copy the chosen values into the other robots' firmware | ☐ |
| D‑30 | Photograph the pilot's wired board and the pilot in the standing pose (for missions 4 and 5) | ☐ |
| D‑21 | Solder onto each board: 2 female 1×8 headers (8.5 mm), 8 male 1×3 pin headers (servos), the 1×8 AUX header, the XT30 connector. Solder the pins onto the Super Minis. | ☐ |
| D‑21 | **Plug each Super Mini in the right way round**: the pin marked **5V** under the Super Mini must line up with the **5V** label on the board. Components facing up, USB‑C at the board edge. Mark the right direction with a marker pen on the board and on the Super Mini. | ☐ |
| D‑14 | Flash each Super Mini with the validated firmware, note its `Quadruped-XXXX` network, label the kit | ☐ |
| D‑14 | Pre-drill the servo horn seats in the femurs and tibias at 1.5 mm, using a horn of the same model as a template (the holes are not in the printed parts) | ☐ |
| D‑7 | Charge all the batteries (through the board's USB‑C, supervised) | ☐ |
| D‑7 | Prepare the computers: Arduino IDE, "esp32 by Espressif Systems" board package 3.x, **ESP32C3 Dev Module**, **USB CDC On Boot: Enabled**, sketch open, test upload done | ☐ |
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
- Charge only through the board's USB‑C, supervised, in a fireproof bag, never without an adult in the room.
- The firmware cuts the servos below **3.4 V**: that's the signal to recharge.
- **Super Mini:** always in the marked direction. Plugged in backward, the 3.3 V and 5 V supplies land on data pins and can destroy it.

**What the robot does depending on battery voltage**

```mermaid
stateDiagram-v2
    direction LR
    OK: ✅ OK (3.6 to 4.2 V)
    SOON: 🟠 (charge soon) below 3.6 V
    LOW: 🔴 LOW - servos off below 3.4 V
    OK --> SOON: the battery drains
    SOON --> LOW: even more
    LOW --> OK: recharge through the board's USB‑C
```

**Servos and robot**
- Fingers away from the joints when the servos are powered: a servo can move suddenly during *Centre all* or *Test*.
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
| Bottom plate | 1 | printed, or laser-cut from 3 mm sheet |
| Top plate | 1 | same |
| Hip bracket | 4 | printed |
| Femur | 4 | printed (or PCB version, see `quad_femur_pcb/`), seats pre-drilled |
| Tibia | 4 | printed, seats pre-drilled |
| SG90 servo with horns and screws | 8 | + 2 spares per robot |
| `quadruped_controller` board rev. B | 1 | assembled, connectors soldered |
| ESP32‑C3 Super Mini | 1 | pins soldered, plugged in and marked, flashed |
| LiPo 1S battery with XT30 | 1 | approx. 2,000 mAh (103450), 54 × 40 × 18 mm max |
| M3 × 30 screws + nylon lock nuts | 8 + 8 | hip brackets |
| M3 × 10 standoffs + M3 × 6 screws | 4 + 8 | board mounting |
| 10 mm Velcro strap | 1 | battery |
| USB‑C cable | 1 | programming and charging |
| Label with the Wi‑Fi network name | 1 | |
| Printed mission book | 1 per kid | [atelier-en.html](atelier-en.html) |
| Badges | 7 per kid | |

### Shared equipment

| Item | Qty |
|---|---|
| Precision Phillips screwdrivers (servo and horn screws) | 1 per pair |
| 5.5 mm open-end or socket wrench (M3 nuts), for the adult | 1 per adult |
| Screwdriver or wrench for the M3 screws | 1 per pair |
| Tweezers | 1 per pair |
| Small trays or lids for the screws | 1 per pair |
| Computers prepared for uploading | at least 1 per 2 pairs |
| Phones or tablets with Wi‑Fi | 1 per pair (ideally provided by the venue) |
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
    L -- "right from startup" --> L1["PCA9685 not found:<br/>Super Mini pushed in, right way round"]
    L -- "after a while" --> L2["Battery below 3.4 V:<br/>recharge"]
    Q --> W["📶 No Wi‑Fi"]
    W -- "LED off" --> W1["Battery or firmware"]
    W -- "LED blinking" --> W2["Compare with the label<br/>Quadruped‑XXXX"]
    Q --> S["🦵 Servos"]
    S -- "none move" --> S1["Servos on / Centre all"]
    S -- "all reversed" --> S2["Flip direction, once"]
    S -- "just one reversed" --> S3["Recheck its mounting"]
    S -- "one doesn't respond" --> S4["Socket S1…S8, wire direction"]
    Q --> U["⬆️ Upload stuck"] --> U1["BOOT + RESET,<br/>another USB‑C cable"]
```

| Symptom | Likely cause | What to do |
|---|---|---|
| The blue LED blinks **very fast** right from startup | PCA9685 chip not found | Check that the Super Mini is pushed all the way in and the right way round. Open the serial monitor (115200 baud): the message says `PCA9685 NOT FOUND`. Swap the board if it persists. |
| The LED blinks very fast **after** a while in use, servos cut | Low battery (below 3.4 V) | The page shows `LOW - servos off`. Recharge through the board's USB‑C. The servos come back when the battery voltage rises again. |
| The page shows "(charge soon)" | Battery below 3.6 V | Finish the current try and recharge. |
| The upload doesn't start | Super Mini not in programming mode | Hold **BOOT**, press **RESET**, release **BOOT**, restart the upload. Check the settings: *ESP32C3 Dev Module*, *USB CDC On Boot: Enabled*. Try another USB‑C cable (some are charge-only). |
| The phone can't find the robot's network | Battery unplugged, no firmware, or wrong network | Check that the LED is blinking. Compare with the robot's label. |
| The servos don't move | Servos not powered | Press *Servos on* or *Centre all*. They are off at startup, that's normal. |
| A servo **shakes** or buzzes | It's pushing against an end stop or the leg is badly fitted | Check the servo horn position (standing pose), redo the trim. Check that the leg isn't rubbing. If it keeps happening, replace the servo. |
| A servo doesn't respond to *Test* | Wrong socket or connector plugged in backward | Compare with the socket table, check the connector direction. |
| All the joints go the wrong way | Global direction reversed | *Flip direction* **once**. |
| Only one joint goes the wrong way | Servo mounted backward | Go back to the matching assembly step (shaft direction). |
| The robot sags when standing | Standing pose badly set or faulty servo | Redo the trims. The estimated torque at the knee is about 0.6 kg·cm out of the 1.8 kg·cm an SG90 can give: a clear sag points more to a faulty servo or a badly fitted servo horn. |
| The robot slips or doesn't move forward | Gait settings | Lower the speed. Facilitator: adjust `STRIDE`, `LIFT`, `TROT_PERIOD_S`, `STAND_DEPTH`. Try a less slippery surface. |
| The servo horn turns in its seat | Printed part out of tolerance | Check with the fit test, screw it back into the pre-drilled holes. |

---

## 10. Going further

For a second workshop or for kids who finish early:

- **Change the gait**: longer step, higher foot, faster pace, and compare.
- **Drive from the computer** through the serial monitor: `w` `s` `a` `d` to walk, space to stop, `c` to center.
- **Invent a move**: sit, wave with a leg, dance.
- **Add a sensor** on the AUX header (GPIO pins 2, 3, 20, 21): distance, light, button.
- **Replace the printed femurs** with the circuit-board version (`quad_femur_pcb/`), which is stiffer.

---

*Quadruped robot · powered by [workshop-diy.org](https://workshop-diy.org)*
