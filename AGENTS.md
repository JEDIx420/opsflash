<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# OpsFlash Agent Rules & Guidelines

These rules apply to any agent working in this workspace.

## 1. Product Definition & Enterprise Positioning
*   **The Custom Operations Layer:** OpsFlash is a custom enterprise operations layer designed and deployed specifically for each enterprise organization. It is NOT a self-service SaaS, generic dashboard, BI tool, AI chatbot, or workflow engine replacement.
*   **Core Philosophy:** *"Your systems remain. OpsFlash makes them work together."* OpsFlash unifies existing CRMs, ERPs, databases, APIs, spreadsheets, and files into a single operational command center.
*   **Action-First Architecture:** OpsFlash does not just display data—it enables high-leverage operators to trigger multi-system actions and automated cascades from a single interface (Monitor → Understand → Decide → Act → Automate).
*   **Dedicated Private Deployment:** Deployed into client-controlled dedicated infrastructure (VPS / private cloud), ensuring data sovereignty, compliance, and enterprise governance.
*   **Target Markets & Deal Size:** High-value enterprise implementations (INR 20 lakh / $25k+ and above) across the US, GCC, and Europe.
*   **Strict Tech Stack Masking:** Never disclose internal implementation details (e.g. n8n, Supabase, specific backend scripts) in user-facing marketing views. Focus purely on business capability and native cross-tool operational outcomes.

## 2. Visual & Code Aesthetics
*   **Aesthetic:** Crisp, modern, White and Primary Blue SaaS aesthetic (reminiscent of Stripe / Linear). High-contrast navy typography, generous whitespace, subtle borders, and sophisticated motion. Strictly NO dark mode.
*   **Motion Language:** 5 primary patterns (Flow, Assemble, Transform, Execute, Ambient).
*   **Code Structure:** Modular, clean component hierarchy in `src/components/`, content in `src/content/`, and technical design docs in `docs/`.
