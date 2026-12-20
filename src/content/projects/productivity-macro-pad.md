---
id: "PRJ-05"
order: 5
title: "Custom Productivity Macro Pad"
domain: "EE / PCB"
category: "hardware"
status: "Completed"
date: "Jul 2026 – Aug 2026"
location: "Personal Project · Houston, TX"
role: "Electrical & PCB Designer"
summary: "A custom wireless input device designed from schematic capture through a DRC-verified two-layer PCB in KiCad, integrating Bluetooth, OLED display, dual rotary encoders, and LiPo power management."
headlineMetric: "Custom 2-layer KiCad PCB verified against electrical design rules (DRC)"
tools:
  - "KiCad"
  - "2-Layer PCB"
  - "Bluetooth MCU"
  - "OLED Display"
  - "LiPo Power Mgmt"
  - "DRC Verification"
featured: true
coverImage: "/images/macro-pad-pcb.png"
coverPosition: "50% 50%"
specs:
  - label: "Board Stackup"
    value: "2-layer PCB with continuous ground plane"
  - label: "Architecture"
    value: "Bluetooth MCU, OLED display, dual rotary encoders, LiPo power"
  - label: "Verification"
    value: "KiCad ERC & DRC verified"
  - label: "Scope"
    value: "Schematic capture to fabrication-ready PCB layout"
figures:
  - label: "FIG 5.1"
    title: "Two-Layer PCB Layout in KiCad PCB Editor"
    caption: "Routed 2-layer PCB with nice!nano controller, 2×3 switch matrix (SW1–SW6), dual encoders (ENC1–ENC2), OLED I2C header (J1), battery header (J2), and bottom ground pour."
    recommendedPath: "/images/macro-pad-pcb.png"
    src: "/images/macro-pad-pcb.png"
  - label: "FIG 5.2"
    title: "Full Circuit Schematic in KiCad (macropad.kicad_sch)"
    caption: "KiCad schematic mapping nice!nano (U1) GPIOs to six switches, dual quadrature encoders with pushbuttons, I2C OLED (SCL/SDA), and battery input (BATIN)."
    recommendedPath: "/images/macro-pad-schematic.png"
    src: "/images/macro-pad-schematic.png"
---

## Problem & Objective

Off-the-shelf macro pads rarely match CAD and coding workflows, and breakout boards skip PCB fundamentals. This project delivers a **custom wireless macro pad from schematic to fabrication-ready 2-layer PCB** in KiCad.

## System Architecture

- **Controller:** Bluetooth MCU driving key scanning, encoder decoding, OLED output, and wireless HID.
- **Interface:** Dual rotary encoders for parameter tuning and an OLED display for layer status.
- **Power:** Integrated LiPo charging and regulation for untethered use.
- **Return path:** Continuous bottom ground plane for signal integrity and clean routing.

## PCB Design & Verification

- Completed full **schematic capture and footprint assignment** in KiCad.
- Balanced encoder ergonomics, antenna clearance, and short trace lengths in placement.
- Routed all **two-layer traces** over a dedicated ground pour.
- Passed **ERC and DRC** checks for clearances, trace widths, and net connectivity.

## Lessons Learned & Next Steps

Building from scratch in KiCad reinforced footprint verification, decoupling, and return-path planning. Next: enclosure CAD, custom firmware, and board bring-up.
