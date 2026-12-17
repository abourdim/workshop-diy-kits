<img src="../../assets/logo_wdiy.svg" alt="workshop-diy" height="80">

# Hexapod robot — teasers

**powered by [workshop-diy.org](https://workshop-diy.org)**

Repository: https://github.com/abourdim/hexapod-robot

> Brand rule: every piece of content shows the **project title** ("Hexapod robot"), the **workshop-diy logo** and the line **"powered by workshop-diy.org"**.

> Nothing has run on the real hardware yet: the boards pass the KiCad checks, the chassis has no collisions in CAD and the firmware compiles. The teasers talk about "first steps" still to come, never about a robot that already walks.

---

## Short hooks (bio, repo tagline, alt text)

- **Hexapod robot**: a six-legged robot that needs only six motors, driven from your phone. Board, chassis, firmware: it's all in one repo.
- 6 legs, 6 servos, 1 ESP32‑C3, 0 external libraries.
- One servo per leg: the middle legs tilt the body, the corner legs push it forward.

---

## X / Bluesky

**1**

> 🦗 Hexapod robot
> Six legs. Six servos. Not one more.
> The trick: the two middle legs tilt the body to lift one side, and the four corner legs move it forward.
> github.com/abourdim/hexapod-robot
> powered by workshop-diy.org

**2**

> 🦗 Hexapod robot
> A leg with a single motor can't lift and step forward at the same time. So we cheat: we tilt the whole robot. 20° on the middle leg, and the corner feet on that side lift off by about 12 mm.
> powered by workshop-diy.org

**3**

> 🦗 Hexapod robot — countdown to the first steps:
> ✅ Board designed (KiCad checks pass)
> ✅ Chassis ready to print, collision-free in CAD
> ✅ Firmware compiled
> ⬜ It walks
> powered by workshop-diy.org

**4**

> 🦗 Hexapod robot
> Every part comes out of a script: the KiCad board, the FreeCAD chassis, the order files, and even circuit-board legs if you prefer FR4 to PLA.
> github.com/abourdim/hexapod-robot
> powered by workshop-diy.org

---

## LinkedIn

> 🦗 **Hexapod robot**
>
> After the quadruped, here is its six-legged cousin, with one constraint: **a single servo per leg**, so 6 SG90s in total.
>
> • **The gait:** a servo on its own can only swing its leg forward and back. So that's what the four corner legs do, while the two middle legs act as jacks: by pushing down on one side, they tilt the body and lift the corner legs on that side by about 12 mm. Those legs swing forward in the air while the others push along the ground.
> • **Electronics:** a KiCad 9 board with a plug-in ESP32‑C3 Super Mini that drives the 6 servos directly, with no chip in between. Three buck converters step down the voltage of a 2S LiPo battery: two give the servos 5.9 V, one gives the logic 3.3 V. It's ready to order and have assembled at JLCPCB.
> • **Mechanics:** a FreeCAD chassis as print-ready STLs, or as DXFs for laser cutting. In CAD, no part collides anywhere across the servos' full range of motion. As an option, the legs and plates also exist as FR4 circuit boards.
> • **Firmware:** a Wi‑Fi control page on your phone, built-in servo calibration and an automatic cut-off when the battery runs low.
>
> Everything checks out on the software side: KiCad checks, collision sweep, compilation. Nothing has been built yet. Now comes the real test: the hardware. Follow the journey, or build it with me.
> 🔗 github.com/abourdim/hexapod-robot
>
> powered by workshop-diy.org

---

## Short video script (15–20 s)

Rendered video: [teaser_en_9x16.mp4](../videos/en/teaser_en_9x16.mp4). Fixed header for the whole video: workshop‑diy logo, "Hexapod robot", "powered by workshop-diy.org"; large logo on the final shot.

| Shot | Image | On-screen text |
|---|---|---|
| 1 | The 3D robot, three-quarter view | "Six legs, **six motors.**" |
| 2 | The circuit board (KiCad render) | "Its board: **designed.**" — *ESP32‑C3 · 6 servo outputs · 2S LiPo* |
| 3 | The robot seen from the front, tilted to one side | "It tilts to **lift its legs.**" — *20° in the middle = 12 mm of lift* |
| 4 | The Wi‑Fi remote on a phone | "You drive it **from your phone.**" |
| 5 | Final shot with the logo | "First steps, **coming soon.**" + repo link |

---

## Series ideas

Each episode starts with "Hexapod robot —" and ends with "powered by workshop-diy.org".

- "Why six legs and only six motors?"
- "The tilt: how one middle leg lifts a whole side"
- "An ESP32‑C3 has exactly 6 PWM channels. My robot has exactly 6 servos."
- "Circuit-board legs, soldered at 90°"
- "The boards are here: first power-on, no servos"
- "First steps: will it walk forward or go round in circles?"

---

## Hashtags

\#HexapodRobot #workshopdiy #robotics #hexapod #ESP32 #3Dprinting #KiCad #FreeCAD #DIY #maker #opensource

---

*Hexapod robot · powered by [workshop-diy.org](https://workshop-diy.org)*
