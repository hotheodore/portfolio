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
    value: "Custom 2-layer PCB with dedicated ground plane"
  - label: "Architecture"
    value: "Bluetooth microcontroller, OLED display, dual rotary encoders, LiPo charging/power"
  - label: "Verification"
    value: "KiCad Electrical & Design Rule Checks (ERC / DRC)"
  - label: "Scope"
    value: "End-to-end schematic capture to fabrication-ready PCB layout"
figures:
  - label: "FIG 5.1"
    title: "Two-Layer PCB Layout in KiCad PCB Editor"
    caption: "Routed 2-layer board featuring the nice!nano Bluetooth controller, 2×3 mechanical switch matrix (SW1–SW6), dual rotary encoders (ENC1–ENC2), 4-pin OLED I2C header (J1), battery header (J2), top-layer copper traces, and continuous bottom ground pour."
    recommendedPath: "/images/macro-pad-pcb.png"
    src: "/images/macro-pad-pcb.png"
  - label: "FIG 5.2"
    title: "Full Circuit Schematic in KiCad (macropad.kicad_sch)"
    caption: "Complete schematic capture mapping GPIO assignments from the nice!nano controller (U1) to six push switches, dual quadrature rotary encoders with pushbuttons, I2C OLED display header (SCL/SDA), and battery power input (BATIN)."
    recommendedPath: "/images/macro-pad-schematic.png"
    src: "/images/macro-pad-schematic.png"
---

## Problem & Objective

Commercial macro pads rarely match the exact layout and wireless ergonomics needed for CAD, coding, and study workflows—and building one from breakout boards skips the fundamentals of real electrical hardware. The objective was to design a **custom wireless macro pad from schematic to fabrication-ready PCB** completely in KiCad.

## System Architecture

The board integrates four primary subsystems around a single compact footprint:

- **Wireless controller:** Bluetooth-enabled microcontroller handling key scanning, encoder decoding, display output, and wireless HID communication.
- **User interface:** Dual rotary encoders for continuous scrolling/parameter tuning alongside a compact OLED display for layer and status feedback.
- **Power management:** Integrated LiPo battery charging and regulation circuitry for untethered desk operation.
- **Interconnect & return path:** Dedicated ground plane on the two-layer stackup to maintain signal integrity and simplify routing.

## PCB Design & Verification

- Completed full **schematic capture and footprint assignment** from scratch in KiCad.
- Laid out **component placement** balancing ergonomic encoder positioning, antenna clearance, and compact trace lengths.
- Routed all **copper traces across two layers** over a continuous ground plane.
- Ran **electrical and design rule checks (DRC)** to verify clearances, trace widths, and net connectivity ahead of PCB fabrication.

## Lessons Learned & Next Steps

Designing directly in KiCad forced careful attention to footprint accuracy, power-path decoupling, and ground return paths—details that are easy to overlook with off-the-shelf dev boards. Future iterations can expand directly into enclosure CAD, firmware customization, and board bring-up validation photos.
