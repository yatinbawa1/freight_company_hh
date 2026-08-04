---
name: frontend-design
description: Custom skill to enforce unique, hand-crafted UI design and prevent generic AI aesthetics.
---

# Frontend Design Rules

When writing HTML, CSS, React, or frontend components, follow these strict aesthetic guidelines to ensure the design feels unique and production-crafted.

## 1. Aesthetic Direction & Tone
* **Pick an explicit style direction** before generating code (e.g., *Editorial/Magazine, Industrial/Utilitarian, Brutalist/Raw, Neo-SaaS, or Retro-Futuristic*).
* Do **NOT** default to a standard centered hero section with floating rounded cards and generic purple/blue dark mode gradients.

## 2. Typography
* **Banned Fonts:** Inter, Roboto, Arial, standard system-ui defaults.
* Pair a distinct, high-character display font (e.g., Playfair Display, Space Grotesk, Syne, Instrument Serif, Cabinet Grotesk) with a clean, readable body font (e.g., Plus Jakarta Sans, Satoshi, DM Sans).
* Use optical sizing, deliberate line-heights (`1.1` to `1.2` for titles), and varied typographic weight contrasts.

## 3. Color & Atmosphere
* Use **OKLCH** color values for smooth gradients and consistent light perception.
* Establish a high-contrast palette: 1 rich primary dominant color, 1 strong accent color, and subtle, textured neutral tones.
* Incorporate subtle atmospheric depth: noise textures, subtle border highlights, gradient meshes, or glassmorphism accents.

## 4. Layout & Spatial Composition
* Avoid uniform, copy-paste 3-column card grids.
* Break symmetry with asymmetrical layouts, overlapping elements, sticky sidebars, and varied visual density.
* Ensure deliberate negative space—either very tight/dense (utility style) or spacious/breathable (luxury style).

## 5. Micro-Interactions & Motion
* Add tactile hover states (`scale`, `translate`, custom border illuminations).
* Include smooth page load or section reveal animations using standard CSS transitions or Framer Motion / Motion One.
* Style scrollbars, selection highlights, and active/focus ring states.
