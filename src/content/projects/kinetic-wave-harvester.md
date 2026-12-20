---
id: "PRJ-02"
order: 2
title: "Kinetic Wave Energy Harvester"
domain: "MECH / EM"
category: "hardware"
status: "Completed"
date: "Sep 2026 – Nov 2026"
location: "Personal Project · San Antonio, TX"
role: "Sole Designer & Builder"
summary: "First-generation 300 mm omnidirectional pool wave harvester proof-of-concept exploring a 360° eccentric mass rotor and magnet-over-coil induction under a $100 budget."
headlineMetric: "300 mm omnidirectional rotor under a $100 proof-of-concept budget"
tools:
  - "Fusion CAD"
  - "3D Printing"
  - "Electromagnetics"
  - "Circuit Design"
  - "Rapid Prototyping"
featured: true
coverImage: "/images/kinetic-wave-fusion.png"
coverPosition: "50% 50%"
specs:
  - label: "Envelope"
    value: "300 mm omnidirectional housing"
  - label: "Mechanism"
    value: "360° eccentric mass rotor sweeping magnets over copper coils"
  - label: "Target Budget"
    value: "< $100 proof-of-concept"
  - label: "Focus"
    value: "Packaging, electromagnetic induction, staged risk retirement"
figures:
  - label: "FIG 2.1"
    title: "300 mm Stator Plate & Circular Housing CAD (Autodesk Fusion)"
    caption: "Autodesk Fusion model of Stator Plate V1 showing the 300 mm hull, radial spider ribs, central shaft hub, and perimeter coil-mounting bosses."
    recommendedPath: "/images/kinetic-wave-fusion.png"
    src: "/images/kinetic-wave-fusion.png"
  - label: "FIG 2.2"
    title: "Omnidirectional Rotor & Electromagnetic Induction Schematic"
    caption: "Gen-1 schematic: 360° eccentric rotor sweeps magnets over stationary stator coils into a full-wave diode bridge and load sweep, highlighting sealing and velocity takeaways behind Rev D."
    recommendedPath: "/images/kinetic-wave-electrical-schematic.svg"
    src: "/images/kinetic-wave-electrical-schematic.svg"
---

## Problem & Objective

Low-frequency pool waves provide a human-scale testbed for electromechanical harvesting. This project explores an **omnidirectional kinetic harvester** that extracts voltage from multi-axis surface motion regardless of orientation.

## Constraints & Approach

- **Budget ceiling:** Kept under **$100** with off-the-shelf hardware and 3D-printed parts.
- **Omnidirectional capture:** A **360° eccentric mass rotor** converts waves from any direction into rotation.
- **Staged validation:** Isolated rotor motion, flux linkage, and electrical output sequentially before sealing.

## Architecture & Design

- **Mechanical core:** 300 mm housing enclosing the eccentric rotor and permanent-magnet array.
- **Electromagnetic stage:** Wave-driven rotor swing sweeps magnets across stationary copper coils.
- **Modular testability:** Adjustable clearances, coil spacing, and rotor balance for rapid bench/water iteration.

## Outcomes & Evolution

Completed in November 2026, this study exposed the difficulty of sealing submerged electronics and testing in uncontrolled waves—directly shaping the [Side-Wall Wave Energy Harvester](/portfolio/projects/side-wall-wave-harvester/), which moves electronics dry onto the deck with a bidirectional belt drive and benchtop wave-emulator.
