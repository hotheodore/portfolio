---
name: design-taste
description: Theodore Ho's personal design-taste rules for his engineering portfolio. Enforces an understated, human-designed, high-readability aesthetic inspired by edrisajobe.com/hero with restrained colors and zero generic AI flourishes.
---

# Theodore Ho — Design Taste

## North Star
Inspired by the **confidence, airy whitespace, and personal polish** of `edrisajobe.com/hero`, dialed back for an engineering student pursuing power engineering research: modern, tactile, high-contrast, and unmistakably crafted—never a sterile wireframe and never a flashy neon template.

## Palette & Surface Depth
- **Light-first canvas:** Soft architectural off-white (`#F8F9FB`) paired with crisp white (`#FFFFFF`) elevated cards and subtle alternating section surfaces.
- **Single confident accent:** Clean blueprint royal blue (`#1D4ED8`, hover `#1E40AF`, tint `#EFF6FF`) — carries the energy of `edrisajobe.com` without cobalt-to-purple gradients, yellow emoji pills, or rainbow tech badges.
- **Material depth:** Multi-layered soft ambient shadows (`--shadow-sm` / `--shadow-md`) + low-opacity borders (`rgba(15, 23, 42, 0.08)`), never flat `1px` wireframe boxes everywhere.
- **Anchor contrast:** Use a deep slate (`#0F172A`) contact anchor card at the bottom of the page for deliberate visual closure.
- **High readability floor:** Body copy `#334155`, primary ink `#0F172A`, metadata `#475569`.

## Typography & Hierarchy
- **Display headings:** `Plus Jakarta Sans` (700/800, tight negative tracking) for confident, modern personality.
- **Body prose:** `Inter` (400/500/600) for clean readability (`max-width: 68ch`).
- **Technical metadata:** `IBM Plex Mono` for project IDs (`PRJ-01`), specs, dates, and metrics.

## Tactile Interaction & Craft
- Custom `ease-out` curve (`cubic-bezier(0.23, 1, 0.32, 1)`), durations 140–220ms, exact properties only (never `transition: all`).
- Pressable controls scale down subtly (`transform: scale(0.97)`) on `:active`.
- Hover elevation gated behind `@media (hover: hover) and (pointer: fine)` with `prefers-reduced-motion` respected.
- Radial-masked drafting grid behind the full-viewport hero so the texture fades smoothly into whitespace.
- Custom minimal monochrome/accent SVG technical schematics inside project card headers until real hardware photos/renders are added.

## Anti-Patterns (Never Add)
- Purple/indigo gradients or multicolor tech-stack pill clouds.
- Floating code rain, tilted cards, blinking giant cursors, or overlapping emoji badges.
- Flat, unstyled wireframe tables repeated for every section.
- Scroll-triggered fade-ins that hide content or leave blank vertical gaps.
