# Design

## Theme
Moonlit graveyard: dark, foggy, a bit funny. Not horror or gore.

## Colours
| Use | Hex |
|---|---|
| Background | `#0B0F14` |
| Surface | `#151B23` |
| Stone | `#8B949E` |
| Stone dark | `#3D444D` |
| Text | `#E6EDF3` |
| Moon (accent) | `#F2E9C9` |
| Moss (resurrect/links) | `#7BA05B` |

## Fonts (Google Fonts via next/font)
- Logo: `Pirata One`
- Headings and tombstone names: `Cinzel`
- Body and inputs: `Inter`

## Components
- Tombstone: rounded top, stone gradient, repo name, years, language, "RIP"
- Tombstone text must stay readable (dark text on light stone, or light on dark)
- Background: moon, soft CSS fog, grass line
- Grid: 2 columns mobile, 3 tablet, 4 desktop

## Motion (https://motion.dev/docs/spring)
Install `motion`. In React:
```tsx
"use client";
import { motion } from "motion/react";

<motion.div
  initial={{ y: 80, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
  transition={{ type: "spring", stiffness: 120, damping: 12 }}
  whileHover={{ y: -8, rotate: -2 }}
/>
```
- Tombstones rise from the ground, staggered 0.06s (cap total delay at 1s)
- Hover: small lift and tilt
- Section change: soft spring fade
- Respect reduced motion: wrap in `<MotionConfig reducedMotion="user">`