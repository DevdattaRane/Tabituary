<div align="center">

<img src="public/tabituary-logo.png" alt="TABITUARY logo" width="140" />

# TABITUARY™

### *Closure for your closures.*

**An unnecessarily sophisticated digital funeral home for deceased browser tabs.**

![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-r181-000000?logo=threedotjs&logoColor=white)
![Tests](https://img.shields.io/badge/tests-6%20passing-2ea44f)
![Valuation](https://img.shields.io/badge/valuation-%241.2B%20(fictional)-d6b47c)
![Revenue](https://img.shields.io/badge/revenue-%240.00-8a1c2b)

</div>

---

## Table of Contents

- [What is this?](#what-is-this)
- [The Experience](#the-experience)
- [Quickstart](#quickstart)
- [90-Second Demo Script](#90-second-demo-script)
- [Routes](#routes)
- [Pricing (Fictional)](#pricing-fictional)
- [How It Works](#how-it-works)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Accessibility & Performance](#accessibility--performance)
- [Testing](#testing)
- [Audio Credits](#audio-credits)
- [Known Quirks & Roadmap](#known-quirks--roadmap)
- [License](#license)

---

## What is this?

Every day, billions of browser tabs are closed without recognition, remembrance, or emotional support. Tabituary fixes that.

**TABITUARY™** is a satirical "Funeral-as-a-Service (FaaS)" startup for the digitally departed, built for **Uselessathon**: a hackathon where being useless is the goal, and being *extremely well-produced* about it is the strategy.

| | |
|---|---|
| **Fictional valuation** | $1.2 Billion |
| **Actual revenue** | $0.00 |
| **Industry** | Funeral-as-a-Service (FaaS) |
| **Addressable market** | 14.7 trillion tab deaths |
| **Refund policy** | *All tab deaths are final. No refunds after burial.* |

Under the joke is a real, fully working single-page app: a cinematic 3D gothic mausoleum, a multi-step intake flow, a seven-stage burial ceremony with layered audio, a persistent explorable cemetery, enterprise-style analytics, and an investor portal. All of it runs in the browser with no backend.

---

## The Experience

| Place | What happens there |
|---|---|
| **The Mausoleum** (Home) | A scroll-driven camera glides through a procedurally built Victorian-gothic nave with fluted pillars, pointed arches, a black-green marble floor, fog, and a "ghostlight" cursor that follows you. |
| **The Preparation Chamber** (Arrange Funeral) | A four-step intake: *Identify the Departed → Funeral Package → Coffin Selection → Final Arrangements.* Pick from simulated "casualty" tabs or enter your own, with cause of death, age, RAM footprint, last words, eulogy tone, and add-ons. |
| **The Coffin Atelier** (Pricing) | Four procedurally modeled 3D caskets to inspect and compare, plus the three service tiers and add-on catalogue. |
| **The Chamber of Eternal Loading** (Ceremony) | A seven-stage cinematic burial: the sacred entrance, remembrance, the eulogy, the lid opening, particle disintegration into ash, and eternal archival. It ends with a printable **Certificate of Digital Death**. |
| **The Necropolis** (Digital Cemetery) | An explorable 3D cemetery. Every completed funeral becomes a tombstone. Leave flowers, light candles, or press **F** to pay respects. |
| **Tab Heaven / Tab Hell** | Two alternate afterlives. Heaven is for tabs that finished their assignments and paid their bills. Hell is for infinite loops, autoplay banners, and cookie prompts. |
| **Grief Analytics** | The Department of Emotional Intelligence reports RAM released, cause-of-death breakdowns, a daily trend, package mix, memorial activity, and an "attachment index" that sorts tabs into *Passing interest*, *Fondly remembered*, and *Emotionally load-bearing*. |
| **Investor Relations** | Fictional market data, a satirical Chrome / Safari / Firefox / Tabituary capability comparison, and a simulated investment engine. |
| **Unsuccessful Resurrection Service** | A seven-stage resurrection protocol that climbs to 99%, then fails with: *"Resurrection denied. Closure is company policy."* |

### Eulogy tones

Eulogies are personalized from the tab's title, age, RAM usage, cause of death, and last words, in one of five tones: **Emotional**, **Corporate**, **Developer**, **Shakespearean-inspired**, and **Overdramatic**.

> *"We gather to remember Learn Python in 10 Hours. For 183 days, it held its place in the browser, asking only for 247 MB of RAM. Its cause of departure was academic procrastination. Its last words were "I thought you would come back." May its bookmarks lead it home."*

(The "AI-style" eulogies are deterministic templates, so the same tab always gets the same send-off.)

---

## Quickstart

**Requirements:** Node.js 22 or newer and npm.

```bash
# 1. Clone
git clone https://github.com/DevdattaRane/Tabituary.git
cd Tabituary

# 2. Install
npm install

# 3. Run the dev server
npm run dev
```

Vite prints a local URL (usually `http://localhost:5173`). Open it and click anywhere once: browsers block audio until the first interaction, and that click starts the funeral music.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the Vite dev server with hot reload |
| `npm test` | Run the test suite with Node's built-in test runner |
| `npm run build` | Type-check (`tsc --noEmit`) and create a production build in `dist/` |
| `npm run preview` | Serve the production build locally |

---

## 90-Second Demo Script

Showing this to judges, friends, or the recently bereaved? Follow this route.

| Time | Do this |
|---|---|
| **0–15s** | Open **The Mausoleum** (`#home`). Scroll slowly and let the camera move through the nave. |
| **15–30s** | Go to **Arrange Funeral** (`#arrange`). Select the sample tab *"Learn Python in 10 Hours"* (open for 183 days) and pick the **Antique Gold** coffin. |
| **30–55s** | Advance to the **Ceremony** (`#ceremony/:id`). Take in the eulogy, the particle dissolution, and the Certificate of Digital Death. |
| **55–70s** | Visit the **Digital Cemetery** (`#cemetery`). Find the new grave, light a candle, press `F` to pay respects, then attempt a resurrection and watch it fail at 99%. |
| **70–90s** | Enter **Investor Relations** (`#investors`). Point out the $1.2B valuation, $0 revenue, and 14.7T addressable tab deaths, then commit a fictional investment. |

---

## Routes

Tabituary uses hash-based routing, so it works on any static host with no server config.

| Route | Page |
|---|---|
| `#home` | The Mausoleum |
| `#arrange` | Preparation Chamber (funeral intake) |
| `#ceremony/:id` | Burial ceremony for a specific funeral |
| `#cemetery` | The Necropolis |
| `#cemetery/heaven` | Tab Heaven |
| `#cemetery/hell` | Tab Hell |
| `#analytics` | Grief Analytics |
| `#pricing` | Coffin Atelier and pricing |
| `#investors` | Investor Relations |

---

## Pricing (Fictional)

All prices are in rupees and no money ever changes hands.

### Service tiers

| Tier | Price | Coffins | Highlights |
|---|---|---|---|
| **Free** (Economy) | ₹0 | Cardboard | One fictional funeral per month, basic tombstone, standard emotional closure |
| **Pro RIP** (Premium Gold) | ₹499 | Polished wood, Antique gold | Unlimited funerals, personalized eulogies, premium grief analytics, priority access to the afterlife |
| **Enterprise** | ₹4,999 | All four | Mass funerals (up to 50 tabs), dedicated cemetery section, org-level analytics, carbon-fibre coffins, a Dedicated Bereavement Success Manager |

### The caskets

| Model | Material | Tier |
|---|---|---|
| **The Humble Carton** | Folded industrial kraft with reinforced seams | Economy |
| **The Sovereign Mahogany** | Dark polished wood with brass hardware | Premium |
| **The Gilded Reliquary** | Brushed 24k antique gold with hand-turned handles | Premium |
| **The Carbon Sarcophagus** | Woven carbon with matte titanium trims | Enterprise |

### Add-ons

| Add-on | Price |
|---|---|
| Platinum coffin finish | ₹999 |
| RAM memorial plaque | ₹149 |
| Digital flower arrangement | ₹99 |
| Premium funeral narration | ₹199 |
| Extended afterlife storage | ₹299 |
| Priority resurrection rejection | ₹49 |

---

## How It Works

### Funeral lifecycle

Each funeral is a small state machine:

```
draft → details entered → package selected → coffin selected
      → ready for ceremony → ceremony running ⇄ ceremony paused → completed
                                                                 ↘ cancelled
```

- Completing a funeral assigns a grave index and creates a tombstone in the cemetery.
- Enterprise **batch burials** bury several simulated tabs at once, each getting its own grave and eulogy.
- Completed funerals are locked: they can't be overwritten by a later draft save.

### Persistence

There is no backend. State lives in `localStorage` under the `tabituary:v1:` namespace, with an in-memory fallback if storage is blocked (private mode, strict browser settings).

| Key | Holds |
|---|---|
| `tabituary:v1:funerals` | All funerals and their statuses (three demo graves are seeded on first load) |
| `tabituary:v1:simulated-tabs` | The eight sample tabs and whether they're still open or closed |
| `tabituary:v1:memorials` | Flowers, candles, respects, and resurrection attempts per grave |
| `tabituary:v1:preferences` | Sound, motion, and quality settings |
| `tabituary:v1:investor` | Your fictional investment |

Stored data is validated when read, so corrupted or hand-edited entries are discarded instead of crashing the app. To reset everything, clear this site's local storage in your browser's dev tools.

### Layered audio

A central audio manager runs three independent channels with smooth fades:

1. **Background music:** a funeral march that fades in over 2 seconds after your first interaction and loops.
2. **Funeral ambience:** crowd crying that fades in when a ceremony begins, with intensity that follows the ceremony stage.
3. **Sound effects:** a dramatic death sting at the key moment of the ceremony.

Music ducks automatically during the eulogy so you can hear it. There is a master volume slider and mute button in the header.

---

## Tech Stack

| Area | Choice |
|---|---|
| **Framework** | React 19 + TypeScript (strict) |
| **Build tool** | Vite 8 |
| **3D** | Three.js with fully procedural geometry, canvas-generated PBR textures (marble, grain, veining), dynamic lighting, fog, and particle systems. No imported models or texture files. |
| **Icons** | lucide-react |
| **Typography** | Cinzel (monumental headings), Inter (body and data), Cormorant Garamond (eulogies and certificates), all via `@fontsource` |
| **Styling** | Hand-written CSS with design tokens: Obsidian, Antique Gold, Burgundy, Ivory, Charcoal. A 1.25 type scale on an 8px grid. |
| **Persistence** | `localStorage` with in-memory fallback |
| **Testing** | Node's built-in test runner with native TypeScript stripping |

---

## Project Structure

The project keeps its source files at the repository root.

```
Tabituary/
├── index.html              # Entry HTML (title, meta, favicon)
├── main.tsx                # React entry point and font imports
├── App.tsx                 # Header, hash router, audio and motion controls, footer
├── Home.tsx                # The Mausoleum (scroll-driven 3D landing page)
├── Journey.tsx             # Arrange Funeral: four-step intake flow
├── Ceremony.tsx            # Seven-stage burial ceremony and printable certificate
├── Cemetery.tsx            # Necropolis, Tab Heaven, Tab Hell, resurrection protocol
├── Business.tsx            # Pricing, Grief Analytics, and Investor Relations pages
├── Scene.tsx               # React wrapper that owns the WebGL renderer
├── 3d/
│   ├── assets.ts           # Procedural arches, pillars, coffins, candles, gravestones, materials
│   └── scenes.ts           # Scene controllers: mausoleum, ceremony, cemetery, heaven, hell...
├── data.ts                 # Data model, pricing, eulogy generator, storage layer
├── audio.ts                # Three-channel audio manager
├── prefs.ts                # User preferences (sound, motion, quality)
├── global.css              # Design tokens and global styles
├── business.css            # Styles for pricing, analytics, investor pages
├── journey.css             # Styles for the intake flow
├── tests/
│   └── tabituary.test.ts   # Test suite
├── public/
│   ├── audio/              # Music and sound effects served to the browser
│   ├── seal.svg            # Favicon
│   └── tabituary-logo.png  # Logo
└── spring-choreography/    # Standalone WebGPU particle demo (see Known Quirks)
```

---

## Accessibility & Performance

- **Reduced motion:** the header toggle (and your OS `prefers-reduced-motion` setting) switches the app to reduced-motion mode.
- **Quality modes:** `auto`, `high`, `balanced`, and `low` control antialiasing, shadows, and pixel ratio, so lower-powered machines stay smooth.
- **Audio is opt-out:** nothing plays until you interact, and your mute choice is remembered.
- **Keyboard:** the cemetery supports `F` to pay respects, and navigation uses standard links.
- **Print stylesheet-friendly:** the ceremony page has a **Print Certificate** button for your Certificate of Digital Death.

---

## Testing

```bash
npm test
```

Six tests cover the parts that matter most to a funeral home:

1. **Funeral drafts and pricing:** new drafts, `TB-` grave IDs, and tier prices.
2. **Coffin rules:** Economy gets cardboard only, Premium gets wood and gold, Enterprise gets all four.
3. **Eulogy generator:** output is personalized and includes title, lifespan, RAM, and cause of death.
4. **Simulated tab flow:** closing a tab moves it to the `closed` state.
5. **Memorial interactions:** flowers, candles, and respects counters increment correctly.
6. **Audio assets:** every required audio file exists and isn't empty.

---

## Audio Credits

The audio files in `public/audio/` come from third parties and are **not** covered by this project's code license.

| Track | Source |
|---|---|
| *Memorial Day* (funeral music) | Alex Productions, released as free music. Check the license terms and credit the artist wherever required. |
| Crowd crying sound effect | Credited in the filename to the *paracetamolsounds* channel |
| Death sound effect (`star-wars-death.mp3`) | A *Star Wars* sound. It is not original to this project, and it was included as a joke for a hackathon. Replace it with a licensed or original sound before using Tabituary commercially. |

---

## Known Quirks & Roadmap

Honest notes for anyone reading the code:

- **`spring-choreography/` is not wired in.** It is a standalone WebGPU/WGSL particle-swarm demo built on `motion`. The app doesn't import it, and the `motion`, `vgpu`, `@vgpu/wgsl-std`, `lil-gui`, and `@webgpu/types` dependencies are only used there.
- **Duplicate audio folders.** The same files exist in `audio/` and `public/audio/`. Only `public/audio/` is served and tested.
- **Build warnings.** `npm run build` succeeds but prints harmless `"use client"` directive warnings from `lucide-react`.
- **Ideas for later:** a real browser extension that detects closed tabs, shareable memorial links, an "anniversary" visit mode for old graves, and a Tab Heaven / Tab Hell verdict engine.

---

## License

No license has been chosen yet, so all rights are reserved by default. If you'd like others to reuse the code, add a `LICENSE` file (MIT is a common choice for hackathon projects).

---

<div align="center">

*"No browser tab should leave this world without a proper goodbye."*

**TABITUARY™** — Serving the digitally departed since 2026.
Fictional deathtech institution · Created for Uselessathon

*All tab deaths are final. No refunds after burial.*

</div>
