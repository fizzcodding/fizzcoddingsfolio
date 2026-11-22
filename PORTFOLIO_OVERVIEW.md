# Complete Content & Walkthrough of the `fizzcodding` Portfolio

This document describes **everything currently shown on the portfolio** from top to bottom—including the visual look, interactive behavior, and **all exact text, copy, projects, roles, images, stats, and links** a visitor sees.

---

## Global Page Setup & Navigation

- **Browser Tab Title:** `fizzcodding — Design, Robotics & Systems`
- **Favicon:** White `fz` monogram (`/assets/fz-logo-white.svg`)
- **Overall Look & Feel:**
  - Strictly **monochrome black, white, and silver**—zero accent colors.
  - Alternates between **Dark sections** (near-black `#070708` background, off-white `#f5f5f3` text) and **Light sections** (warm off-white `#f5f5f3` background, black `#0a0a0b` text).
  - Every section has a subtle **72px square grid** behind it that fades out toward the edges in a radial vignette.
  - **Custom Physics Cursor** on desktop: replaces the default cursor with a spring-animated pointer that rotates slightly with movement and shows small floating helper pills on interactive elements (e.g., *"Click or scroll to step angle"*, *"Inspect LifeSphere"*, *"Scrub blueprint vs production"*, *"Interactive sketch"*).
- **Navigation (No Top Navbar):**
  - Instead of a top bar, there is a **floating macOS-style dock pinned to the bottom** of the screen (magnifies icons on desktop hover; collapses into a floating menu button on mobile) with 10 items:
    1. **Home** → `#top`
    2. **Projects** → `#projects`
    3. **LifeSphere** → `#lifesphere`
    4. **Blueprint** → `#construction`
    5. **fizzcodding** (`fz` logo) → `#top`
    6. **About** → `#about`
    7. **A–Z Roles** → `#disciplines`
    8. **FALSCHEN** → `#falschen`
    9. **Lab** → `#engineering`
    10. **Contact** → `#contact`

---

## Section 1 — Hero (`#top`, Dark)

A full-screen dark opening with a faint `23.6°` diagonal line crossing the background.

### Top Strip
- **Left (decodes with an encrypted scramble effect on load):**
  > `fizzcodding // FZ — Engineering & Design Portfolio`
- **Right (cycles every 2.8 seconds with a text-scramble animation):**
  > `Role /` followed by one of:
  - `Robotics Engineer`
  - `Firmware Engineer — ESP32 & 16 Sensors`
  - `Artificial Intelligence Engineer`
  - `Systems Integration Engineer`
  - `Technical Lead · FALSCHEN`
  - `Competitive Programmer — Codeforces Expert`
  - `Mechanical Design Engineer — Onshape CAD`
  - `Optics & Physics Researcher`

### Center Split Stage (3 Columns)
- **Left Column:**
  - Eyebrow: `01 · CAD & ARCHITECTURE`
  - Big Headline (3D flips on hover): **`I design it.`**
  - Description:
    > Onshape mechanical assemblies, 16-sensor wearable PCBs, Mach-Zehnder optics setups, and monochrome interface systems.
- **Center Focal Point:**
  - A large square interactive **`fz` monogram** drawn with its geometric construction circles, dashed extension datum lines, pivot crosshair, and `015°` angle callout.
  - A `23.6°` angled cutting line sweeps across the logo—one side is a **crisp white wireframe outline** and the other side is a **solid white fill**.
  - Scrolling down or clicking the logo steps the diagonal reveal forward.
- **Right Column:**
  - Eyebrow: `02 · FIRMWARE & CODE`
  - Big Headline (3D flips on hover): **`I build it.`**
  - Description:
    > ESP32 C++ firmware, ROS 2 SLAM navigation, FastAPI & MQTT pipelines, and full-stack React applications shipped to production.

### Bottom HUD Bar
- **Left — Angle Progression Scrubber:**
  - Label: `ANGLE PROGRESSION // CLICK TO SCRUB`
  - Starts on `054° [handoff]` and lets you click through (or scroll through) 6 clickable degree pills:
    - **`000°`** `[drawings]` — *Initial axis & four Tangency circles*
    - **`015°`** `[drawings]` — *015° primary stem inclination locked*
    - **`054°`** `[handoff]` — *Vector wireframe & extension datum*
    - **`104°`** `[gap]` — *23.6° angled plane bisection*
    - **`128°`** `[production]` — *Solid surface extrusion & boolean union*
    - **`169°`** `[production]` — *Shipped hardware & production code*
- **Right — 3 Key Stats:**
  - **`16+`** — `SENSORS INTEGRATED`
  - **`21`** — `ACTIVE DISCIPLINES`
  - **`015°`** — `SIGNATURE AXIS`

---

## Section 2 — Selected Projects & LifeSphere Deep-Dive (`#projects` & `#lifesphere`, Light)

### Part A: "Drawn, then shipped." Project Index (`#projects`)
- **Eyebrow:** `SELECTED INDEX // 01 — 03`
- **Headline:** **`Drawn, then shipped.`**
- **Subtitle:**
  > Hover or focus any project row below to inspect the core problem solved, technical architecture, and shipped outcomes — pure typographic clarity with zero clutter.
- **How it works:** A clean numbered list of 3 projects on the left; hovering or clicking any row smoothly swaps the sticky white specification card on the right (text-only, no thumbnail cards).

#### Project `01` — LifeSphere (`2026`)
- **Category:** Trimodal Emotion AI & 16-Sensor Wearable Dispenser
- **Brief:** End-to-end wearable biosensing, emotion inference, and automated pill dispenser ecosystem.
- **Core Problem:** Fragmented health wearables log raw numbers without closed-loop intervention or multimodal emotional context.
- **Technical Architecture:** ESP32 wearable sampling 16 sensors wired into a deterministic sensor-to-dispenser state machine, streaming via MQTT & FastAPI to Firebase and a real-time clinical web interface.
- **Shipped Outcomes:** Shipped full trimodal emotion AI pipeline, thoroughly tested dispense state machine, and sub-50ms live telemetry sync.
- **Role:** Lead Architect — Firmware, AI, Mechanical Onshape Carousel & Full-Stack UI
- **Stack Tags:** `ESP32`, `16 Sensors`, `FastAPI`, `MQTT`, `Firebase`, `Trimodal AI`, `Onshape`

#### Project `02` — Autonomous LiDAR & UWB Rover (`2026`)
- **Category:** Full-Suspension Robotics & SLAM Navigation
- **Brief:** Custom-suspended field rover with LiDAR mapping, wheel encoders, and ultra-wideband SLAM comms.
- **Core Problem:** Rough terrain induces severe IMU drift and wheel slip that breaks standard 2D indoor SLAM pipelines.
- **Technical Architecture:** Custom mechanical suspension modeled in Onshape, closed-loop servo drivers & quadrature encoders, fused with 360° LiDAR and Ultra-Wideband (UWB) ranging nodes over ROS 2.
- **Shipped Outcomes:** Stable autonomous traversal and real-time map convergence under high-vibration field testing.
- **Role:** Hardware, Mechanical, Network & Robotics Engineer
- **Stack Tags:** `ROS 2`, `LiDAR`, `UWB SLAM`, `Servo Drivers`, `Encoders`, `Onshape CAD`

#### Project `03` — Vital32 (`2025`)
- **Category:** Edge Biometric Telemetry & Automated IoT Node
- **Brief:** High-reliability embedded vitality monitor and real-time MQTT cloud synchronization engine.
- **Core Problem:** Low-power edge nodes frequently drop packets or stall during concurrent multi-sensor ADC sampling.
- **Technical Architecture:** Non-blocking C++ firmware architecture on dual-core ESP32 with ring-buffered DMA sampling, hardware watchdog recovery, and MQTT/Firebase cloud hooks.
- **Shipped Outcomes:** Zero packet loss during continuous multi-hour stress tests and instant web dashboard alerting.
- **Role:** Firmware & IoT Systems Engineer
- **Stack Tags:** `ESP32`, `C++`, `FreeRTOS`, `MQTT`, `Firebase`, `React`

---

### Part B: LifeSphere Ecosystem Showcase (`#lifesphere`)
- **Eyebrow:** `FLAGSHIP DEEP-DIVE // 01`
- **Headline:** **`LifeSphere Ecosystem`**
- **Top-right icons:** Grayscale thumbnails of `LifeSphere1.png` and `LifeSphere2.png`.
- **Left Panel — Interactive ASCII Art Field:**
  - Renders `LifeSphere2.png` live as black-and-white ASCII characters.
  - Controls in the top bar: character-set buttons (`classic`, `dense`, `binary`) and a resolution toggle button cycling `68px` → `84px` → `54px`.
- **Right Panel — 3D Hover Tilt Card:**
  - Badge: `Flagship Hardware` | Tag: `16 Sensors`
  - Image: Grayscale `LifeSphere1.png` emblem
  - Title: **`LifeSphere Core & Wearable`**
  - Description:
    > ESP32 wearable integrating 16 biosensors, Onshape mechanical pill-carousel with solved fillets, and deterministic dispense state machine.
  - Footer line: `ESP32 · ONSHAPE · MQTT · FASTAPI` | `SHIPPED →` (clicking jumps to `#disciplines`).

---

## Section 3 — Mark Construction & Blueprint Scrubber (`#construction`, Dark)

Showcases the geometry behind the `fz` logo and ties it to the design-to-production philosophy.

### Top 3 Philosophy Columns
1. **`01 / Geometry` — One angle, eleven points.**
   > Every curve and stem of the fz monogram locks to a 015° primary inclination and four tangential construction circles.
2. **`02 / Execution` — Drawn, then built.**
   > No throwaway mockups. Schematic geometry translates directly into Onshape CAD, KiCad traces, and production code.
3. **`03 / Unity` — One project. Both sides of the line.**
   > Move your cursor across the frame below to scrub the 23.6° angled split between structural blueprint and solid production form.

### Interactive Split-Line Comparison Frame
- Moving your mouse/pointer horizontally slides a `15°`-tilted divider line across the box (defaults to `52%` / `48%`).
- **Left Side (Dark — `[WIREFRAME // CONSTRUCTION]`):**
  - Displays the blueprint construction SVG (`fz-sketch-on-dark.svg`).
  - Left specs: `PIVOT: (740.1, 824.0)`, `STEM AXIS: 015.0°`, `OUTER RADIUS: R 1035.4`, `F-LOOP RADIUS: R 275.9`, `Z-LOOP RADIUS: R 228.8`.
  - Right specs: `LAYER 01 · GUIDES`, `LAYER 02 · EXTENSIONS`, `LAYER 03 · OUTLINE`.
- **Right Side (Light — `[SOLID // PRODUCTION]`):**
  - Displays the solid black `fz` logo (`fz-logo-dark.svg`) on `#f5f5f3`.
  - Right specs: `[SOLID // PRODUCTION]`, `BOOLEAN UNION COMPLETE`, `SHIPPED MARK`.
- **Bottom Badges:** `← Blueprint Wireframe (XX%)` and `Production Solid (XX%) →`.

---

## Section 4 — Quick Action Dock + About & Methodology (`#about`, Light)

### Floating Between-Space Action Bar
A small gently bobbing white pill bar centered at the top of the section with 5 quick utility icons:
1. **Copy Email** — copies `hello@fizzcodding.dev` to clipboard (switches to checkmark & *"Copied Email"* for 1.8s).
2. **015° Construction** — scrolls to `#construction`.
3. **A–Z Keyboard** — scrolls to `#disciplines`.
4. **Interferometry Graph** — scrolls to `#engineering`.
5. **Contact Poster** — scrolls to `#contact`.

### About & Methodology Content
- **Eyebrow:** `ABOUT & METHODOLOGY`
- **Headline (reveals word by word on scroll):**
  > **Hardware, firmware, optics, and software built from first principles — never stitched together from templates.**

- **Left Column — Narrative Copy (with hand-drawn highlights & hover preview cards):**
  - **Paragraph 1:**
    > I work across the **[entire physical-to-digital stack]** *(black highlight)* — wiring sixteen sensors into an ESP32 wearable and coding a trimodal emotion AI pipeline for **LifeSphere**, or directing autonomous rovers, LiDAR SLAM, and experimental physics as Technical Lead at **FALSCHEN**.
  - **Paragraph 2:**
    > My mechanical parts are modeled in **Onshape**, my backend and telemetry buses run on **FastAPI & MQTT**, and my interfaces are engineered with **Next.js & React** and **Motion**.
  - **Paragraph 3:**
    > Whether aligning a **Mach-Zehnder interferometer** *(hand-drawn underline)*, earning a **Codeforces Expert rating** *(hand-drawn brackets)*, or mentoring youth robotics cohorts through **MentorMind** *(hand-drawn circle)*, every title I claim is backed by real hardware and shipped code.

  - **Interactive Hover Preview Popups in the Text:**
    - **LifeSphere** (`#lifesphere`, tag `SHIPPED`, image `LifeSphere1.png`) — *Trimodal emotion AI, 16-sensor wearable, Onshape pill-carousel, and automated dispenser pipeline.*
    - **FALSCHEN** (`#falschen`, tag `TEAM`, image `falschen-full.png`) — *Research and Engineering Team of Rouf — hardware, autonomous robotics, CAD, and optics collective.*
    - **Onshape** (`onshape.com`, tag `MECHANICAL`) — *Parametric mechanical design for pill-dispensing carousels, solved fillets, and rover suspension assemblies.*
    - **FastAPI & MQTT** (`fastapi.tiangolo.com`, tag `BACKEND`) — *Low-latency sensor-to-dispenser data pipelines, real-time MQTT telemetry brokers, and live cloud sync.*
    - **Next.js & React** (`nextjs.org`, tag `INTERFACE`) — *Production web interfaces built with React, TypeScript, Tailwind CSS, and spring-driven motion.*
    - **Motion** (`motion.dev`, tag `PHYSICS`) — *Critically damped spring animations and scroll-linked geometry transitions.*

- **Right Column — "VERIFIED MILESTONES" White Card (with `fz` logo):**
  - **`01 / Hardware & Firmware` — 16-Sensor ESP32 Wearable & Full LiDAR Rover**
    > Custom servo drivers, wheel encoders, UWB SLAM comms, and thoroughly tested dispense state machines.
  - **`02 / Algorithms & AI` — Codeforces Expert & Trimodal Emotion AI**
    > Competitive programming rigor paired with multimodal affective computing and structured judge-pillar LLM tooling.
  - **`03 / Physics & Mentorship` — Mach-Zehnder Interferometry & MentorMind**
    > Hands-on optical testing and active mentorship for emerging robotics and coding engineers.
  - **Card Footer:** `DHAKA · BST` | `FIZZCODDING`

---

## Section 5 — A–Z Engineering Index & Interactive Keyboard (`#disciplines`, Dark)

- **Eyebrow:** `A – Z Engineering Index`
- **Headline:** **`Every role backed by shipped work.`**
- **Subtitle:**
  > Click any key on the board or type `A – Z` on your physical keyboard. Disabled slots (J, V, W, Z) stay locked rather than forcing filler titles.

### Interactive Layout
- **Left (7 cols):**
  - A full **monochrome QWERTY keyboard** you can click or actually type on, complete with a **mechanical key-click sound** (with a mute/unmute speaker button).
  - Below the keyboard sits the **Proof of Work** card showing the active key's letter badge, role title, and shipped proof. Defaults to **`R` — Robotics Engineer**.
- **Right (5 cols):**
  - An interactive **2:1 Isometric Line Drawing** box that reacts as you move your mouse across it (with a live state readout in the top-right corner). Every active letter has its own distinct animated isometric engineering illustration; **`G`** renders a custom 5-plate stacked **`fz` Monolith** sculpture (`01 · base-z`, `02 · loop-f`, `03 · 015°`, `04 · datum`, `05 · crown`).

### All 26 Keys (`A` through `Z`)
| Key | Status | Title Shown | Proof of Work Shown |
| :-: | :-: | :--- | :--- |
| **A** | Active | Artificial Intelligence Engineer | — trimodal emotion AI shipped |
| **B** | Active | Backend Developer | — FastAPI, Firebase, MQTT live |
| **C** | Active | Competitive Programmer | — Codeforces Expert rating earned |
| **D** | Active | Data Systems Engineer | — sensor-to-dispenser pipelines fully built |
| **E** | Active | Electrical Engineer | — servo drivers, encoders wired |
| **F** | Active | Firmware Engineer | — ESP32 wearable, sixteen sensors coded |
| **G** | Active | Graphic Designer | — 015° brand systems, vector geometry & editorial visual craft |
| **H** | Active | Hardware Engineer | — Lidar, suspension, full rover |
| **I** | Active | Internet of Things Engineer | — MQTT, Firebase automation shipped |
| **J** | Locked | *(Disabled)* | Locked key |
| **K** | Active | Kernel Developer | — low-level scheduling, deterministic execution & memory control |
| **L** | Active | Large Language Model Developer | — structured judge-pillar pitch decks |
| **M** | Active | Mechanical Design Engineer | — Onshape carousel, fillets solved |
| **N** | Active | Network Engineer | — ultra-wideband, SLAM comms integrated |
| **O** | Active | Optics Engineer | — Mach-Zehnder interferometer, real testing |
| **P** | Active | Physics Researcher | — experimental interferometry, kinematics & wave modeling |
| **Q** | Active | Quality Assurance Engineer | — dispense state machine tested thoroughly |
| **R** | Active | Robotics Engineer | — autonomous locomotion, ROS 2 navigation & mechatronic control |
| **S** | Active | Systems Integration Engineer | — hardware plus software plus mechanical glued |
| **T** | Active | Technical Lead | — leading cross-disciplinary robotics & systems execution at FALSCHEN |
| **U** | Active | User Interface Developer | — Multiple Web Made |
| **V** | Locked | *(Disabled)* | Locked key |
| **W** | Locked | *(Disabled)* | Locked key |
| **X** | Active | no honest real title exists here, I ain’t forcing garbage | — Zero filler buzzwords — only roles backed by shipped hardware and code. |
| **Y** | Active | Youth Mentor | — robotics and coding mentor, MentorMind |
| **Z** | Locked | *(Disabled)* | Locked key |

---

## Section 6 — Leadership: FALSCHEN (`#falschen`, Light)

Positioned explicitly as the team you lead rather than a single project.

- **Eyebrow:** `WHAT I AM LEADING RIGHT NOW`
- **Headline:** **`FALSCHEN`**
- **Subhead:** `Research and Engineering Team of Rouf`
- **Intro Paragraph:**
  > FALSCHEN is not a single project — it is the robotics and research collective I lead, uniting mechanical CAD, embedded firmware, autonomous rovers, and experimental physics under one forge.

### Left Card — Collective Insignia
- Header: `COLLECTIVE INSIGNIA` | `TECHNICAL LEAD`
- Center visual: Large monochrome FALSCHEN team logo (`falschen-full.png`).
- Bottom bar: Transparent crest (`falschen-nobg.png`) + **`Forged Hardware & Systems`** / `Birshreshtha Munshi Abdur Rouf Public College`.

### Right Card — Leadership Mandate & 4 Divisions
- **Headline:** *Where theory hits aluminum, **soldering iron** (underlined), and real field testing.*
- **Body:**
  > As Technical Lead of FALSCHEN, I direct end-to-end R&D across four engineering divisions — taking raw ideas from Onshape CAD and breadboards all the way to competition-ready autonomous machines.
- **4 Division Sub-Cards:**
  1. **`01 / Division` — Autonomous Rovers & SLAM:** Full-suspension chassis, LiDAR mapping, wheel encoders, and ultra-wideband SLAM comms.
  2. **`02 / Division` — Embedded & IoT Systems:** ESP32 multi-sensor wearables, servo driver stages, and MQTT/Firebase telemetry pipelines.
  3. **`03 / Division` — Mechanical & Onshape CAD:** Precision dispensing carousels, custom fillets, and structural load analysis.
  4. **`04 / Division` — Optics & AI Research:** Mach-Zehnder interferometer testing, trimodal emotion AI, and judge-pillar technical defence.

---

## Section 7 — Capabilities Matrix, Math Lab & Tech Stack (`#engineering`, Dark)

### Part A: Capabilities Matrix
- **Eyebrow:** `Capabilities Matrix`
- **Headline:** **`Hardware & Design vs. Production & Code.`**
- **Top-Right Widget:** Two animated 6×6 white dot-cluster grids that subtly shift pattern whenever you hover over any capability row below.
- **Column 1 — `01 // PHYSICAL & DESIGN` (`CAD · PCB · OPTICS`):**
  - **Mechanical CAD & Fillets:** Onshape multi-part carousels, rover suspension geometry, and 3D-printable tolerances.
  - **Electrical & PCB Layout:** 16-sensor wearable schematics, servo driver stages, encoder wiring, and power regulation.
  - **Optics & Experimental Physics:** Mach-Zehnder interferometer alignment, fringe analysis, and physical sensor calibration.
  - **Brand & Interface Systems:** 015° geometric monograms, monochrome editorial layouts, and tactile motion design.
- **Column 2 — `02 // PRODUCTION & CODE` (`FIRMWARE · AI · WEB`):**
  - **Bare-Metal Firmware & IoT:** ESP32 C++ firmware, deterministic dispense state machines, MQTT brokers, and Firebase sync.
  - **Robotics, SLAM & UWB Comms:** LiDAR point-cloud mapping, ultra-wideband localization, and closed-loop actuator control.
  - **Trimodal AI & LLM Pipelines:** Emotion inference models, FastAPI inference servers, and structured judge-pillar LLM tooling.
  - **Full-Stack Web & Algorithms:** React, Next.js, TypeScript telemetry apps backed by Codeforces Expert algorithmic rigor.

### Part B: Interactive Signal & Interferometry Plotter
- **Eyebrow:** `Signal & Interferometry Plotter`
- **Headline:** **`Mach-Zehnder Fringes & Control Loops.`**
- **Description:**
  > Interactive function evaluator for optical interference intensity `cos(2.5x)^2`, underdamped PID step responses, and harmonic kinematics.
- **Interactive Graph:**
  - Opens plotting `cos(2.5*x)^2` and `sin(2.5*x)^2` from `-π` to `π`.
  - Visitors can type their own math equations (up to 4 curves), drag/pan the x-axis, hover to inspect exact `(x, y)` values, or click 4 built-in presets:
    - **Mach-Zehnder Fringe** (`cos(2.5*x)^2`, `sin(2.5*x)^2`)
    - **PID Damped Step** (`1 - exp(-0.4*x)*cos(2.8*x)`, `exp(-0.4*x)`)
    - **Harmonic Kinematics** (`sin(x)`, `cos(x)`)
    - **Gaussian Wavepacket** (`exp(-(x^2)/2)*cos(4*x)`, `exp(-(x^2)/2)`)

### Part C: Shipped Stack Dual Marquee
- **Header:** `Shipped Stack // Hardware & Software` | `Hover to pause`
- **Row 1 (scrolls left, pauses on hover, pills invert to white on hover):**
  - `ESP32 Firmware` *(16 SENSORS)* · `ROS 2 & SLAM` *(AUTONOMY)* · `Onshape CAD` *(MECHANICAL)* · `LiDAR & UWB` *(NAVIGATION)* · `Servo & Encoders` *(ACTUATION)* · `Mach-Zehnder` *(OPTICS)* · `MQTT Telemetry` *(IOT BUS)* · `KiCad PCB` *(HARDWARE)*
- **Row 2 (scrolls right):**
  - `FastAPI` *(BACKEND)* · `Firebase` *(REALTIME DB)* · `Trimodal AI` *(EMOTION ML)* · `C / C++` *(CODEFORCES EXPERT)* · `Python` *(AI / SYSTEMS)* · `TypeScript` *(FULL-STACK)* · `React & Next.js` *(INTERFACE)* · `Linux Kernel` *(SYSTEMS)*

---

## Section 8 — Contact & Dual Interactive Footers (`#contact`, Dark)

### Part A: Pushpin Tear Poster
An interactive dark paper poster pinned at the top with a silver pushpin—pulling the pin tears a new procedurally jagged paper edge.
- **Identity:** `fz` logo + `fizzcodding.` / `fizz · robotics & systems` / mark `FZ / 015°`
- **Live Clock & Status:** Live `Asia/Dhaka` (`BST`) time + status pill **`open for robotics & systems collaborations`**
- **Email & CTA:** `hello@fizzcodding.dev` + **`say hi`** button (`mailto:hello@fizzcodding.dev`)
- **Newsletter Input (UI only):** Label `hardware notes & engineering dispatches`, placeholder `you@domain.com`
- **Link Columns:**
  - **`index`:** `Projects` (`#projects`), `LifeSphere` (`#lifesphere`), `A–Z Roles` (`#disciplines`) + CTA `work.` (`#projects`)
  - **`leadership`:** `FALSCHEN` (`#falschen`), `Blueprint` (`#construction`), `Math Lab` (`#engineering`) + CTA `talk.` (`mailto:hello@fizzcodding.dev`)
- **Side Links:** `dhaka · bst` (`#top`), `a–z roles` (`#disciplines`)
- **Social Links & Handle:**
  - `GitHub` → `https://github.com` *(placeholder root URL)*
  - `LinkedIn` → `https://linkedin.com` *(placeholder root URL)*
  - `X` → `https://x.com` *(placeholder root URL)*
  - Handle: `@fizzcodding` → `https://github.com`
- **Bottom Line:** `© 2026 fizzcodding` · `pull the silver pin to tear a new edge`

### Part B: Interactive Halftone Wordmark Footer
- Full-width dark canvas displaying **`fizzcodding`** made out of hundreds of silver/white halftone dots that scatter and spring back as your mouse moves through them.
- Top/meta text: `FIZZCODDING // FZ 015°` and `©2026 · DHAKA / FALSCHEN & LIFESPHERE`.

---

## Quick Content Notes / Placeholders Currently on the Site

A few spots you might want to keep in mind when editing content later:
- **Social URLs** in the footer (`GitHub`, `LinkedIn`, `X`, and `@fizzcodding`) currently point to root domains (`https://github.com`, `https://linkedin.com`, `https://x.com`) rather than specific profile URLs.
- **Email address** used across the utility dock and footer is `hello@fizzcodding.dev`.
- **Newsletter box** in the Pushpin Tear footer is front-end UI only (no backend subscription endpoint wired yet).
- **Hero stat** says `21 Active Disciplines`, while the A–Z keyboard has 21 engineering/mentorship roles + `X` (*"no honest real title exists here, I ain’t forcing garbage"*) and 4 locked keys (`J`, `V`, `W`, `Z`).
