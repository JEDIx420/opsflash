# OpsFlash Enterprise Website

[Explore OpsFlash](https://opsflash.cloud/) · Built by [Eagle Eye Systems](https://eagleeyesystems.in/)

> **"Your systems remain. OpsFlash makes them work together."**

OpsFlash is a custom enterprise operations layer designed and deployed specifically for each enterprise organization. It unifies disparate systems (CRMs, ERPs, databases, APIs, email, spreadsheets, and files) into a unified operational command center deployed into client-controlled dedicated infrastructure.

## Key Features & Architecture
- **Centralized Operations Layer:** Unifies CRMs, ERPs, internal databases, and external feeds.
- **Action-Driven Workflows:** Single-click operational execution across multiple underlying enterprise systems.
- **Dedicated Private Deployment:** Runs within dedicated client VPS/cloud environments with strict RBAC and auditability.
- **Modern Minimal UI:** White & Primary Blue design system built with Next.js App Router, Tailwind CSS v4, and Framer Motion.

## Project Structure
```
opsflash/
├── docs/                      # Architectural, Product, Design & Motion documentation
│   ├── PRODUCT.md             # Core product definition & positioning
│   ├── WEBSITE.md             # Website strategy & narrative arc
│   ├── DESIGN_SYSTEM.md       # Visual tokens, typography, and color palette
│   ├── MOTION_SYSTEM.md       # Flow, Assemble, Transform, Execute, Ambient motion rules
│   └── BUILD_PLAN.md          # Step-by-step implementation milestones
├── src/
│   ├── app/                   # Next.js App Router (layout, page, globals.css)
│   ├── components/
│   │   ├── layout/            # Navbar, Footer, Container
│   │   ├── home/              # Homepage sections (Hero, Problem, SystemMap, etc.)
│   │   ├── diagrams/          # Interactive SVG architectural diagrams
│   │   ├── motion/            # Reusable motion primitives
│   │   └── ui/                # UI utilities & canvas backgrounds
│   ├── content/               # Content configurations & copy matrices
│   └── lib/                   # Utility helpers
```

## Getting Started

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## Build & Test

```bash
npm run lint
npm run build
```
