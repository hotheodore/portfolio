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
    value: "1.54 GPM official (54% above 1 GPM target), up to 3.42 GPM peak at 3.25 ft head"
  - label: "Ergonomics"
    value: "5.5–6 lb handle force (down from 12.5 lb via 1:2 lever); 5.21 W continuous power (< 15 W limit)"
  - label: "Portability & Setup"
    value: "9.92 lb total mass (< 20 lb limit); 4-minute single-person setup (< 15 min limit)"
  - label: "Cost & Compliance"
    value: "$62.29 prototype build; $70.75 NSF 61 / FDA 21 CFR potable BOM (< $75 budget)"
figures:
  - label: "FIG 4.1"
    title: "Full-Scale Lab Lift Testing at 3.25 ft Head"
    caption: "Live single-operator demonstration in the Trinity University lab: the 2-inch PVC lift pump clamped to the workbench draws from the floor reservoir into the elevated collection bucket via vinyl discharge tubing using the 1:2 wooden lever."
    recommendedPath: "/images/water-pump-testing.png"
    src: "/images/water-pump-testing.png"
  - label: "FIG 4.2"
    title: "Complete Assembly CAD Model (Autodesk Fusion)"
    caption: "Native Autodesk Fusion model (PumpPrototypeV2) showing the vertical PVC chamber, wooden support spine and table clamp bracket, top guide cap, discharge adapter, and pivoted lever linkage."
    recommendedPath: "/images/water-pump-fusion.png"
    src: "/images/water-pump-fusion.png"
  - label: "FIG 4.3"
    title: "Internal Section Analysis — Piston, Rod & Check Valves"
    caption: "Cross-sectional CAD cutaway exposing the concentric pumping rod, 3D-printed piston head with internal flap valve, bottom ball check valve seated in the intake end cap, and side-mounted discharge fitting."
    recommendedPath: "/images/water-pump-analysis.png"
    src: "/images/water-pump-analysis.png"
  - label: "FIG 4.4"
    title: "Potable Material Compliance Bill of Materials"
    caption: "NSF 61 and FDA 21 CFR food-contact component breakdown mapping every wetted PVC pipe, silicone sealant, stainless fastener, EPDM seal, and PETG print while staying under the $75 project budget."
    recommendedPath: "/images/water-pump-bom.png"
    src: "/images/water-pump-bom.png"
---

## Problem & Objective

For a Fall 2026 Trinity University Engineering Design project (ENGR-2181), our four-person team designed, built, and tested a **low-cost, manually operated water lifter** intended for a rural Texas park well. The prototype had to lift at least **1 gallon per minute (1 GPM)** across a **3.25 ft vertical head** using under **15 W** of continuous human power, weighing under **20 lb**, setting up in under **15 minutes**, and staying within a **$75 material budget** with a path to NSF 61 / FDA 21 CFR potable compliance.

## Iterative Design & Testing

After evaluating four concepts (diaphragm, peristaltic, PVC piston, and Archimedes screw) in a weighted decision matrix, we selected a **submerged 2-inch PVC piston lift pump** (83/100) for its simplicity and iteration potential. Component and prototype testing drove four key design revisions:

- **Piston seal & internal check valve:** Replaced dual wiper-style flaps and a rigid 3D-printed flapper with a single circumferential rubber seal and a flexible rubber flap over six piston ports, eliminating bypass leakage and establishing reliable one-way flow.
- **1:2 wooden lever arm:** Replaced the initial direct-pull T-handle (which required **12.5 lb** per stroke and **35.5 W**) with a 3 ft wooden lever (12 in. load arm, 24 in. effort arm) and mechanical stroke stops, cutting peak handle force to **5.5–6 lb**.
- **Submerged intake & ball check valve:** Repositioned the PVC chamber directly into the source bucket with a 3D-printed TPU ball check valve and mesh retainer at the bottom cap to simplify priming.
- **Table-to-floor spine & bucket ring:** Built a clamped 2×4 support spine validated by static clamp-force analysis (18 lb required clamp load) plus a circular bucket ring so one operator could pump without tipping or movement.

## Verified Performance Results

| Requirement | Target | Verified Result |
| :--- | :--- | :--- |
| **Volumetric Flow Rate (3.25 ft head)** | ≥ 1.00 GPM | **1.54 GPM** official (39 s/gal); up to **3.42 GPM** peak (17.5 s/gal) |
| **Stroke Consistency** | Repeatable | **20 strokes/gallon** across all prototype and official trials |
| **Peak Handle Force** | Low effort | **5.5 lb upstroke / 6.0 lb downstroke** (cut from 12.5 lb) |
| **Continuous Operating Power** | ≤ 15 W | **5.21 W** at 1 GPM (lower end of 5–30 W light arm exercise) |
| **Mass & Setup Time** | < 20 lb · ≤ 15 min | **9.92 lb** total mass · **4-minute** single-person setup |
| **Material Cost** | ≤ $75.00 | **$62.29** prototype · **$70.75** NSF 61 / FDA 21 CFR potable BOM |

## Takeaways & Next-Iteration Recommendations

Post-test teardown identified two wear modes for future deployment: slow seepage into the hollow piston rod around its mounting bolt, and gradual wood wear at threaded lever pivots. Recommended next steps include a sealed one-piece NSF 61 piston head, smooth pivot bushings, and solid mechanical stops.
