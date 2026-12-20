---
id: "PRJ-03"
order: 3
title: "VBT Wearable Rep Tracker"
domain: "EMBEDDED"
category: "embedded"
status: "Completed"
date: "Mar 2026 – Aug 2026"
location: "Personal Project · Houston, TX"
role: "Sole Hardware, Firmware & Web Developer"
summary: "A wrist-worn velocity-based training device built on ESP32 and MPU-6050 that detects reps in real time, computes velocity-loss recommendations, and streams live set summaries over Bluetooth."
headlineMetric: ">95% rep detection accuracy · <50 ms Bluetooth web latency"
tools:
  - "ESP32"
  - "MPU-6050"
  - "Arduino C++"
  - "Bluetooth"
  - "3D Printing"
  - "LiPo Charging"
  - "GitHub Pages"
repoUrl: "https://github.com/hotheodore/reptracker"
featured: true
coverImage: "/images/vbt-img_2119.png"
coverPosition: "50% 48%"
specs:
  - label: "Hardware"
    value: "ESP32, MPU-6050 IMU, LiPo charging circuit"
  - label: "Enclosure"
    value: "Custom 3D-printed wrist housing"
  - label: "Firmware"
    value: "Arduino C++ with calibration & velocity-loss algorithm"
  - label: "Performance"
    value: ">95% rep accuracy; <50 ms Bluetooth latency"
figures:
  - label: "FIG 3.1"
    title: "Breadboard Prototype — ESP32, MPU-6050 IMU & OLED Display"
    caption: "ESP-32D, MPU-6050 6-axis IMU, and 0.96-inch OLED on a shared I2C bus prior to enclosure packaging."
    recommendedPath: "/images/vbt-img_2119.png"
    src: "/images/vbt-img_2119.png"
  - label: "FIG 3.2"
    title: "Companion Web Application (RepTracker on GitHub Pages)"
    caption: "Live phone readout (hotheodore.github.io): 6-rep set, rep durations (1.53s–1.12s), 1.70s baseline, velocity loss, and load guidance."
    recommendedPath: "/images/vbt-webapp.png"
    src: "/images/vbt-webapp.png"
  - label: "FIG 3.3"
    title: "Compact ESP32 + MPU-6050 Breadboard Layout"
    caption: "Mini breadboard pairing ESP-32D and MPU-6050 to verify I2C and raw motion sampling before adding the OLED."
    recommendedPath: "/images/vbt-img_2061.png"
    src: "/images/vbt-img_2061.png"
  - label: "FIG 3.4"
    title: "Initial Bench Bring-Up — ESP32 Wired to MPU-6050"
    caption: "Initial jumper-lead bring-up connecting ESP-32D to the MPU-6050 for sensor verification."
    recommendedPath: "/images/vbt-img_2059.png"
    src: "/images/vbt-img_2059.png"
  - label: "FIG 3.5"
    title: "Initial Arduino C++ Accelerometer Bring-Up & Serial Monitor"
    caption: "Live 3-axis raw acceleration (X, Y, Z) on I2C pins 21/22 at 115200 baud for baseline calibration."
    recommendedPath: "/images/vbt-first-code.png"
    src: "/images/vbt-first-code.png"
---

## Problem & Objective

Velocity-based training (VBT) regulates intensity by stopping or adjusting sets when bar speed drops below a threshold. Because commercial trackers are costly and closed-source, this project builds a **low-cost, wrist-worn wearable** for real-time rep detection and phone feedback.

## Hardware & Packaging

- **Compute & sensing:** **ESP32** + **MPU-6050 6-axis IMU** for compact motion capture and Bluetooth.
- **Power:** Integrated **LiPo charging circuit** for cable-free gym use.
- **Enclosure:** Custom **3D-printed wrist housing** built for dynamic lifts.

## Embedded Firmware & Algorithm

**Arduino C++** firmware runs the full pipeline on-device:

- **Calibration:** Sets baseline offsets before tracking to curb drift and orientation error.
- **Rep detection:** Segments movement cycles on-device with **>95% accuracy**.
- **VBT guidance:** Tracks per-rep **velocity loss** to flag stop-set or load adjustments.

## Wireless Companion Web App

- Streams Bluetooth telemetry to a **GitHub Pages web app** with zero app-store install.
- Displays live rep counts and set summaries in **<50 ms**.

## Results & Reflection

Combining embedded signal processing, 3D-printed packaging, and a zero-install web client produced a lightweight, responsive training tool. Code is in the [reptracker repository](https://github.com/hotheodore/reptracker).
