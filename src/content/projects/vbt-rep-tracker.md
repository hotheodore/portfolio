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
    value: "ESP32 microcontroller, MPU-6050 IMU, LiPo battery charging circuit"
  - label: "Enclosure"
    value: "Custom 3D-printed wrist-worn housing"
  - label: "Firmware"
    value: "Arduino C++ with baseline calibration & velocity-loss recommendation algorithm"
  - label: "Performance"
    value: ">95% rep detection accuracy; <50 ms end-to-end Bluetooth latency"
figures:
  - label: "FIG 3.1"
    title: "Breadboard Prototype — ESP32, MPU-6050 IMU & OLED Display"
    caption: "Bench prototype integrating the ESP-32D microcontroller, MPU-6050 6-axis accelerometer/gyroscope, and 0.96-inch I2C OLED display over a shared I2C bus prior to enclosure packaging."
    recommendedPath: "/images/vbt-img_2119.png"
    src: "/images/vbt-img_2119.png"
  - label: "FIG 3.2"
    title: "Companion Web Application (RepTracker on GitHub Pages)"
    caption: "Live smartphone readout from hotheodore.github.io showing a completed 6-rep set, per-rep durations (1.53s–1.12s), 1.70s baseline, computed velocity loss, and automated VBT load guidance."
    recommendedPath: "/images/vbt-webapp.png"
    src: "/images/vbt-webapp.png"
  - label: "FIG 3.3"
    title: "Compact ESP32 + MPU-6050 Breadboard Layout"
    caption: "Compact wiring iteration pairing the ESP-32D with the MPU-6050 breakout directly on a mini breadboard to validate I2C communication and raw motion sampling before adding the OLED display."
    recommendedPath: "/images/vbt-img_2061.png"
    src: "/images/vbt-img_2061.png"
  - label: "FIG 3.4"
    title: "Initial Bench Bring-Up — ESP32 Wired to MPU-6050"
    caption: "First hardware bring-up connecting the ESP-32D development board to the MPU-6050 accelerometer over jumper leads for initial sensor verification."
    recommendedPath: "/images/vbt-img_2059.png"
    src: "/images/vbt-img_2059.png"
  - label: "FIG 3.5"
    title: "Initial Arduino C++ Accelerometer Bring-Up & Serial Monitor"
    caption: "First firmware verification reading live 3-axis raw acceleration telemetry (X, Y, Z) over I2C pins 21/22 at 115200 baud to establish baseline calibration offsets."
    recommendedPath: "/images/vbt-first-code.png"
    src: "/images/vbt-first-code.png"
---

## Problem & Objective

Velocity-based training (VBT) helps athletes regulate intensity by stopping or adjusting a set when barbell or movement speed drops below a target threshold. Dedicated commercial VBT trackers are expensive and closed-source. The goal was to build a **low-cost, wrist-worn wearable** capable of real-time rep detection and live feedback directly on a smartphone.

## Hardware & Packaging

- **Compute & sensing:** Paired an **ESP32 microcontroller** with an **MPU-6050 6-axis accelerometer/gyroscope** for compact motion capture and onboard wireless output.
- **Power:** Integrated a **LiPo battery charging circuit** for rechargeable, cable-free gym sessions.
- **Enclosure:** Designed and **3D-printed a custom wrist-worn enclosure** to house the electronics securely during dynamic movement.

## Embedded Firmware & Algorithm

Written in **Arduino C++**, the firmware handles the full sensing-to-recommendation pipeline on the device:

- **Baseline calibration:** Establishes sensor reference offsets prior to tracking to minimize drift and orientation error.
- **Real-time rep detection:** Segments movement cycles directly on the ESP32, achieving **above 95% rep detection accuracy**.
- **VBT recommendation engine:** Tracks velocity drop across repetitions using **velocity-loss thresholds** to flag when a set should stop or adjust load.

## Wireless Companion Web App

- Streams live Bluetooth telemetry from the ESP32 directly to a **custom web application hosted on GitHub Pages**.
- Displays real-time rep tracking and post-set summaries on a smartphone with **under 50 ms latency**—requiring no native app store install.

## Results & Reflection

Combining embedded signal processing, custom 3D-printed packaging, and a zero-install web client produced a responsive, end-to-end training tool that stays lightweight during real lifts. Source code and technical details are available in the [reptracker repository](https://github.com/hotheodore/reptracker).
