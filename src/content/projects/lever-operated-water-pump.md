---
id: "PRJ-04"
order: 4
title: "Lever-Operated Water Pump"
domain: "MECH / FLUIDS"
category: "hardware"
status: "Completed"
date: "Aug 2026 – Dec 2026"
location: "Trinity University · San Antonio, TX"
role: "Mechanical Design & Fabrication (4-Person Team)"
summary: "A manually operated PVC lift pump engineered in a 4-person team using Autodesk Fusion and 3D-printed check valves, lifting water 3.25 ft at 1.54–3.42 GPM with 5.21 W continuous input power."
headlineMetric: "1.54 GPM official (+54% vs. target) · 3.42 GPM peak · 5.21 W power"
tools:
  - "Autodesk Fusion"
  - "3D Printing"
  - "Fluid Mechanics"
  - "Statics Analysis"
  - "Force & Flow Testing"
  - "Potable BOM"
featured: true
coverImage: "/images/water-pump-testing.png"
coverPosition: "52% 45%"
specs:
  - label: "Flow & Head"
    value: "1.54 GPM official (+54% vs. target); 3.42 GPM peak at 3.25 ft head"
  - label: "Ergonomics"
    value: "5.5–6 lb handle force (1:2 lever); 5.21 W power (< 15 W limit)"
  - label: "Portability & Setup"
    value: "9.92 lb mass (< 20 lb); 4-min solo setup (< 15 min)"
  - label: "Cost & Compliance"
    value: "$62.29 build; $70.75 NSF 61 / FDA 21 CFR potable BOM (< $75)"
figures:
  - label: "FIG 4.1"
    title: "Full-Scale Lab Lift Testing at 3.25 ft Head"
    caption: "Bench-clamped 2-inch PVC pump lifting water from floor reservoir to elevated bucket via the 1:2 wooden lever."
    recommendedPath: "/images/water-pump-testing.png"
    src: "/images/water-pump-testing.png"
  - label: "FIG 4.2"
    title: "Complete Assembly CAD Model (Autodesk Fusion)"
    caption: "Fusion model (PumpPrototypeV2): PVC chamber, wooden spine, clamp bracket, top guide cap, discharge adapter, and lever."
    recommendedPath: "/images/water-pump-fusion.png"
    src: "/images/water-pump-fusion.png"
  - label: "FIG 4.3"
    title: "Internal Section Analysis — Piston, Rod & Check Valves"
    caption: "CAD cutaway: pumping rod, 3D-printed piston with flap valve, bottom ball check valve, and side discharge."
    recommendedPath: "/images/water-pump-analysis.png"
    src: "/images/water-pump-analysis.png"
  - label: "FIG 4.4"
    title: "Potable Material Compliance Bill of Materials"
    caption: "NSF 61 / FDA 21 CFR BOM covering wetted PVC, silicone, stainless fasteners, EPDM seals, and PETG under $75."
    recommendedPath: "/images/water-pump-bom.png"
    src: "/images/water-pump-bom.png"
---

## Problem & Objective

For ENGR-2181 (Fall 2026) at Trinity University, our 4-person team built a **manual water lifter** for a rural Texas park well. Targets: **≥ 1 GPM** at **3.25 ft head**, **≤ 15 W** power, **< 20 lb** mass, **≤ 15 min** setup, and **≤ $75** with NSF 61 / FDA 21 CFR compliance.

## Iterative Design & Testing

A decision matrix across four concepts (diaphragm, peristaltic, PVC piston, Archimedes screw) selected a **submerged 2-inch PVC piston pump** (83/100). Testing drove four revisions:

- **Piston seal & valve:** Replaced dual wipers and a rigid flapper with a circumferential rubber seal and flexible flap over six ports, eliminating bypass leakage.
- **1:2 lever:** Replaced the direct T-handle (**12.5 lb**, **35.5 W**) with a 3 ft wooden lever (12 in. / 24 in. arms) and stops, cutting force to **5.5–6 lb**.
- **Submerged intake:** Placed the chamber in the source bucket with a TPU ball check valve and mesh retainer for simple priming.
- **Support spine:** Added a clamped 2×4 spine (18 lb clamp load) and bucket ring for stable solo pumping.

## Verified Performance Results

| Requirement | Target | Result |
| :--- | :--- | :--- |
| **Flow (3.25 ft head)** | ≥ 1.00 GPM | **1.54 GPM** official (39 s/gal); **3.42 GPM** peak |
| **Consistency** | Repeatable | **20 strokes/gal** across all trials |
| **Handle Force** | Low effort | **5.5 lb up / 6.0 lb down** (from 12.5 lb) |
| **Input Power** | ≤ 15 W | **5.21 W** at 1 GPM |
| **Mass & Setup** | < 20 lb · ≤ 15 min | **9.92 lb** · **4-min** solo setup |
| **Cost** | ≤ $75.00 | **$62.29** build · **$70.75** potable BOM |

## Takeaways & Next Steps

Teardown showed seepage into the hollow rod at its mounting bolt and wood wear at threaded pivots. Next iteration: sealed one-piece NSF 61 piston, smooth bushings, and solid stops.
