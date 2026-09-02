# OpsFlash Design System

## 1. Design Philosophy
- **Aesthetic:** Minimal enterprise interface + cinematic system animations. Crisp white surfaces, deep navy typography, electric blue accents, and generous whitespace.
- **Tone:** Expensive, calm, technically precise, and authoritative.
- **Rule of Restraint:** One strong visual concept per section. No unnecessary cards, glassmorphism overload, or dark mode.

## 2. Color Palette & Tokens
- **Backgrounds:**
  - Base White: `#ffffff`
  - Subtle Surface: `#f8fafc` (slate-50) / `#f1f5f9` (slate-100)
  - Subtle Blue Mesh Tint: `#eff6ff` (blue-50)
- **Typography & Foreground:**
  - Primary / Headings: `#0f172a` (slate-900 / dark navy)
  - Body Text: `#475569` (slate-600)
  - Muted / Captions: `#94a3b8` (slate-400)
- **Brand & Accents:**
  - Primary Brand Blue: `#2563eb` (blue-600)
  - Active / Hover Blue: `#1d4ed8` (blue-700)
  - Electric Indigo: `#4f46e5` (indigo-600)
  - Success Green: `#10b981` (emerald-500)
  - Alert Amber: `#f59e0b` (amber-500)
- **Borders & Dividers:**
  - Subtle Border: `#e2e8f0` (slate-200)
  - Interactive / Focus Border: `#93c5fd` (blue-300)
  - Card Border: `rgba(226, 232, 240, 0.8)`

## 3. Typography Hierarchy
- **Font Sans:** Geist / Inter, sans-serif
- **Font Mono:** Geist Mono, monospace (for terminal, system nodes, payload traces)
- **Display 1 (Hero Title):** `text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight text-slate-900`
- **Section Heading:** `text-3xl md:text-5xl font-medium tracking-tight text-slate-900`
- **Section Subtitle / Kicker:** `text-xs md:text-sm font-semibold uppercase tracking-widest text-blue-600`
- **Body Large:** `text-lg md:text-xl text-slate-600 font-normal leading-relaxed`
- **Body Standard:** `text-sm md:text-base text-slate-600 font-normal leading-normal`

## 4. Spacing & Container Rules
- **Max Width Containers:**
  - Standard Container: `max-w-7xl mx-auto px-6 sm:px-8 lg:px-12`
  - Reading / Focal Container: `max-w-4xl mx-auto px-6`
  - Narrative Split Container: `max-w-6xl mx-auto px-6`
- **Vertical Rhythm:**
  - Section Spacing: `py-24 md:py-36 lg:py-44`
  - Element Spacing: `gap-6`, `gap-12`, `mb-8`, `mb-16`

## 5. Shadows & Borders
- **Shadows:** Minimal and diffused. `shadow-sm`, `shadow-md` (with slate-900/5 tint).
- **Radii:** Clean rounded corners (`rounded-xl` / `rounded-2xl` for containers; `rounded-lg` for buttons and badges).
