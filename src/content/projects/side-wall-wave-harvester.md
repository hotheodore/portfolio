---
id: "PRJ-01"
order: 1
title: "Side-Wall Wave Energy Harvester"
domain: "POWER / EM"
category: "hardware"
status: "In Progress"
date: "Nov 2026 – Present"
location: "Personal Project · San Antonio, TX"
role: "Sole Designer & Builder"
summary: "A side-wall mounted pool wave harvester with dry deck-side electronics, coupling a guided float to a bidirectional belt drive and a benchtop linear wave-emulator for stage-by-stage loss characterization."
headlineMetric: "Bidirectional belt drive · Instrumented benchtop wave-emulator (<$300)"
tools:
  - "Autodesk Fusion"
  - "3D Printing"
  - "3-Phase Generator"
  - "Power Electronics"
  - "Data Acquisition"
  - "Bench Testing"
featured: true
coverImage: "/images/sw-weh-fusion.png"
coverPosition: "52% 52%"
specs:
  - label: "Architecture"
    value: "Side-wall cantilevered frame; 100% dry deck-side electronics"
  - label: "Drive Stage"
    value: "Guided float with bidirectional timing-belt speed-up stage"
  - label: "Bench Rig"
    value: "Linear wave-emulator with force, velocity, and power sensors"
  - label: "Target Budget"
    value: "< $300 total (harvester + bench instrumentation)"
figures:
  - label: "FIG 1.1"
    title: "Rev D Mechanical Subassembly in Autodesk Fusion"
    caption: "CAD assembly: cantilevered PVC deck arm, 3D-printed brackets, dual-bearing guide block, 316 stainless guide rod with split collars, ballasted foam float, and 50 mm torque lever."
    recommendedPath: "/images/sw-weh-fusion.png"
    src: "/images/sw-weh-fusion.png"
  - label: "FIG 1.2"
    title: "3-Phase Electrical Power Pipeline & 5-Stage Conversion Waterfall"
    caption: "Power path: belt-driven 3-phase generator → 6-diode Schottky rectifier → TVS clamp → TI BQ25570 IC → fused LiFePO4 cell, logged by HX711, AS5600, and dual INA228 monitors."
    recommendedPath: "/images/sw-weh-electrical-schematic.svg"
    src: "/images/sw-weh-electrical-schematic.svg"
  - label: "FIG 1.3"
    title: "Rev D Power Management & Metrology Schematic in KiCad (sw_weh_pmic_rev1.kicad_sch)"
    caption: "Full KiCad schematic of the dry-side power and DAQ board: 3-phase generator input (J1) with active-rectifier header (J2) into a 6-diode PMEG2010EA Schottky bridge, TVS clamp (D7), 470 µF filter, and dump-load header (J3); TI BQ25570 boost-buck harvester (U1) feeding a 500 mA fused IFR14500 3.2 V LiFePO4 cell (BT1) with load/battery selector (J4/J5); and dual INA228 I2C power monitors (U2/U3) across 0.1 Ω shunts (R7/R8) measuring input and storage efficiency over J6."
    recommendedPath: "/images/sw-weh-kicad-schematic.png"
    src: "/images/sw-weh-kicad-schematic.png"
  - label: "FIG 1.4"
    title: "Benchtop Linear Wave-Emulator & Pool Side-Wall Architecture"
    caption: "NEMA 17 linear rail replays recorded pool waves for repeatable A/B efficiency tests ahead of pool-deck deployment."
    recommendedPath: "/images/sw-weh-bench-schematic.svg"
    src: "/images/sw-weh-bench-schematic.svg"
---

## Problem & Objective

Building on the Gen-1 [Kinetic Wave Energy Harvester](/portfolio/projects/kinetic-wave-harvester/), this **instrumented bench-to-pool platform** tackles slow, irregular pool wakes. The side-wall harvester captures both upward and downward heave while validating every conversion stage on a repeatable desktop rig before pool testing.

## Mechanical Architecture

- **Dry electronics:** Weighted deck frame keeps the 3-phase generator, rectifier, converter, and battery above water.
- **Bidirectional belt drive:** Ballasted foam float drives a preloaded timing-belt speed-up stage on both heave strokes.
- **Pool-safe wetted parts:** Only 316 stainless hardware, closed-cell foam, and polymer sleeve bearings contact chlorinated water.

## Bench-First Testing Plan

Four-stage plan under a **$300 budget**:

1. **Generator characterization:** Measure resistance, inductance, back-EMF constant, and cogging torque to size the belt ratio and protection limits.
2. **Linear wave-emulator:** Drive the harvester via a stepper rail while logging synchronized force, velocity, voltage, and current.
3. **Loss mapping:** Integrate power across mechanical input, 3-phase AC, rectified DC, conditioned output, and battery storage.
4. **Converter & pool validation:** A/B-test passive rectification against active conversion on identical wave profiles before pool runs.

## Current Status

Mechanical architecture, CAD, and test plan are complete; currently characterizing the generator and assembling the wave-emulator rig.
