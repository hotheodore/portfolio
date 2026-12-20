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
    value: "360° eccentric mass rotor with aligned magnet array sweeping over copper coils"
  - label: "Target Budget"
    value: "< $100 proof-of-concept"
  - label: "Focus"
    value: "Mechanical packaging, electromagnetic induction, risk-retired milestones"
figures:
  - label: "FIG 2.1"
    title: "300 mm Stator Plate & Circular Housing CAD (Autodesk Fusion)"
    caption: "Isometric Autodesk Fusion model of the first-generation Stator Plate V1 assembly, detailing the 300 mm circular hull, radial structural spider ribs, central shaft hub, and perimeter coil-mounting bosses."
    recommendedPath: "/images/kinetic-wave-fusion.png"
    src: "/images/kinetic-wave-fusion.png"
  - label: "FIG 2.2"
    title: "Omnidirectional Rotor & Electromagnetic Induction Schematic"
    caption: "System diagram of the Gen-1 proof-of-concept showing the 360° eccentric mass rotor sweeping magnets over stationary copper stator coils into a full-wave diode bridge and bench load sweep, plus key sealing and velocity takeaways that motivated the Rev D side-wall architecture."
    recommendedPath: "/images/kinetic-wave-electrical-schematic.svg"
    src: "/images/kinetic-wave-electrical-schematic.svg"
---

## Problem & Objective

Low-frequency, irregular wave energy in swimming pools offers a practical sandbox for exploring electromechanical energy harvesting at human scale. The goal of this project is to design and validate an **omnidirectional kinetic energy harvester** capable of extracting usable voltage from multi-axis surface motion without requiring fixed orientation.

## Constraints & Approach

- **Budget ceiling:** Keep the entire proof-of-concept under **$100** to prioritize clever geometry and off-the-shelf materials over custom machined components.
- **Omnidirectional capture:** Rather than a single-axis pendulum, the system uses a **360° eccentric mass rotor** so tilting or surging pool waves from any direction drive rotational motion.
- **Risk-managed milestones:** Work is structured in progressive stages—isolating mechanical motion, magnet-to-coil flux linkage, and electrical output—before committing to final sealing and packaging.

## Architecture & Design

- **Mechanical core:** A 300 mm outer-diameter envelope houses the rotating eccentric mass assembly aligned with a circular array of permanent magnets.
- **Electromagnetic stage:** As the rotor swings in response to pool waves, the rotating magnets sweep directly over stationary copper coils to induce voltage.
- **Test-first iteration:** Mechanical clearances, coil positioning, and rotor balance are designed for straightforward adjustment during bench and water testing.

## Outcomes & Evolution

Completed in November 2026 as a foundational design and fabrication study, this proof-of-concept highlighted the practical challenges of sealing submerged electronics and testing in uncontrolled pool waves. Those findings directly drove the architecture of the next-generation [Side-Wall Wave Energy Harvester](/portfolio/projects/side-wall-wave-harvester/), which moves all electronics dry onto the pool deck and pairs a bidirectional belt drive with a repeatable benchtop wave-emulator rig.
