# OpsFlash Motion System

## 1. Core Motion Philosophy
Motion in OpsFlash is intentional, architectural, and physics-grounded. It is never decorative filler; it visually demonstrates data movement, multi-system orchestration, and operational state transitions.

All animations strictly adhere to:
- Smooth easing curves (`[0.16, 1, 0.3, 1]` or standard cubic bezier ease-out)
- `prefers-reduced-motion` compliance across all components
- High frame-rate SVG & CSS transforms (hardware-accelerated `translate3d`, `scale`, and `opacity`)

## 2. The Five Primary Motion Patterns

### Pattern 1: FLOW
- **Purpose:** Illustrates data, signals, and payloads traveling between systems.
- **Visual Style:** Smooth moving energy pulses along SVG connection paths, dynamic stroke-dashoffset animations, and glowing packet nodes.
- **Where Used:** System Map, Connect phase, Pipeline routing.

### Pattern 2: ASSEMBLE
- **Purpose:** Shows architecture drawing itself together and establishing structural integrity.
- **Visual Style:** Linear SVG line-draw effects, staggered container entrances, and expanding grid boundaries.
- **Where Used:** Enterprise Deployment architecture diagram, System topology view.

### Pattern 3: TRANSFORM
- **Purpose:** Depicts unstructured data transforming into structured operational concepts.
- **Visual Style:** Morphing shape transitions, stream-to-entity consolidations, and layout cross-fades.
- **Where Used:** Connect → Understand → Act narrative stages.

### Pattern 4: EXECUTE
- **Purpose:** Demonstrates single-action trigger propagating outwards to multiple connected backend systems.
- **Visual Style:** Immediate responsive button pulse followed by staggered cascading completion checks and node ripple flashes.
- **Where Used:** Interactive Action Demo, Workflow execution previews.

### Pattern 5: AMBIENT
- **Purpose:** Establishes depth, calm energy, and modern computational life in the background.
- **Visual Style:** Subtle blue/indigo wave oscillations, slow background gradient meshes, and gentle particle drift.
- **Where Used:** Hero background, Section dividers, Final CTA backdrop.
