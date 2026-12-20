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
    value: "Side-wall cantilevered frame with 100% dry deck-side electronics"
  - label: "Drive Stage"
    value: "Guided float coupled to a bidirectional timing-belt speed-up stage"
  - label: "Bench Rig"
    value: "Linear wave-emulator with synchronized force, velocity, and power sensors"
  - label: "Target Budget"
    value: "< $300 total for harvester hardware and bench instrumentation"
figures:
  - label: "FIG 1.1"
    title: "Rev D Mechanical Subassembly in Autodesk Fusion"
    caption: "Parametric CAD assembly showing the cantilevered PVC deck arm, 3D-printed frame brackets, dual-bearing vertical guide block, 316 stainless guide rod with split end-stop collars, translucent cylindrical foam float with central ballast core, and 50 mm torque calibration lever."
    recommendedPath: "/images/sw-weh-fusion.png"
    src: "/images/sw-weh-fusion.png"
  - label: "FIG 1.2"
    title: "3-Phase Electrical Power Pipeline & 5-Stage Conversion Waterfall"
    caption: "End-to-end electrical architecture from the bidirectional belt-driven 3-phase generator through the 6-diode Schottky rectifier, TVS overvoltage clamp, TI BQ25570 harvester IC, and fused LiFePO4 storage cell, with synchronized HX711, AS5600, and dual INA228 power monitors."
    recommendedPath: "/images/sw-weh-electrical-schematic.svg"
    src: "/images/sw-weh-electrical-schematic.svg"
  - label: "FIG 1.3"
    title: "Benchtop Linear Wave-Emulator & Pool Side-Wall Architecture"
    caption: "Two-phase validation plan: a NEMA 17 stepper-driven linear rail replays recorded pool waves for repeatable A/B efficiency tests before deploying the weighted, dry-electronics side-wall frame at the pool."
    recommendedPath: "/images/sw-weh-bench-schematic.svg"
    src: "/images/sw-weh-bench-schematic.svg"
---

## Problem & Objective

Building on lessons from the first-generation [Kinetic Wave Energy Harvester](/portfolio/projects/kinetic-wave-harvester/), this project reframes pool wave harvesting as an **instrumented bench-to-pool engineering platform**. Swimming pool wakes are slow, irregular, and difficult to reproduce for clean comparisons. The goal is to design a side-wall mounted harvester that captures energy across both upward and downward wave motion while validating every conversion stage on a repeatable desktop test rig before pool deployment.

## Mechanical Architecture

- **Dry deck-side electronics:** A weighted, non-destructive frame anchors on the pool deck so the 3-phase generator, rectifier, power-conditioning hardware, and battery remain completely above the waterline.
- **Bidirectional belt drive:** A guided foam float with sealed stainless ballast drives a preloaded timing-belt speed-up stage, harvesting energy on both heave strokes instead of wasting the upstroke.
- **Pool-safe materials:** Only 316 stainless steel hardware, closed-cell foam, and polymer sleeve bearings contact chlorinated water—eliminating corrosion risks and submerged wiring.

## Bench-First Testing Plan

Rather than guessing output power in uncontrolled water, development follows a stage-gate testing plan under a **$300 budget**:

1. **Generator characterization:** Measure electrical resistance, inductance, back-EMF constant, and cogging torque across realistic wave speeds to size the belt speed-up ratio and protection limits.
2. **Benchtop linear wave-emulator:** Drive the harvester mechanically with a stepper-powered linear rail while logging synchronized force, velocity, and voltage/current data.
3. **Stage-by-stage loss mapping:** Integrate real power at each boundary—mechanical input, 3-phase AC output, rectified DC, conditioned converter output, and stored energy—to pinpoint where losses occur.
4. **Power-electronics & pool validation:** Compare passive diode rectification against improved conversion and storage circuits on identical replayed wave profiles before approved pool testing.

## Current Status

The mechanical architecture, CAD models, and stage-gate test plan are complete, and current work focuses on generator bench characterization and assembling the instrumented linear wave-emulator rig.
