# OpsFlash | Master Product & Vertical Matrix Document

## 1. System Architectural Strategy & Core Pitch
*   **The Agentic Command Center Positioning:** OpsFlash is never pitched as a replacement for a client's existing software infrastructure. Instead, it is positioned as an intelligent, centralized "pane of glass" that brings all their siloed applications together. It unifies Marketing, Operations, and Finance into a single automated ecosystem, allowing users to execute cross-platform actions and trigger autonomous workflows directly from one dashboard, eliminating app-fatigue.
*   **Customizable Interface Notice:** The demo's job is purely to visualize what the platform *could* look like. Prospects must be explicitly informed that the dashboard views, color schemes, and data fields are entirely modular and will be custom-branded to their specific operational requirements.
*   **The Client-Facing Stack Rule:** Do not disclose the underlying developer tech stack to the prospect[cite: 1]. Explaining the engineering mechanics creates unnecessary tech fatigue and procurement friction[cite: 1]. Instead, pitch the solution as an enterprise-grade, AI-driven automation layer that talks natively to *their* tools[cite: 1].
*   **Pricing & Monetization Strategy (Added Context):** Avoid per-seat pricing. Because OpsFlash is an orchestration layer, per-seat pricing incentivizes clients to limit adoption. Instead, utilize **Value-Based Volume Pricing**—tiering the platform based on the number of autonomous workflows executed, data synced, or API calls made per month.

---

## 2. Dynamic Vertical Configurations

### Vertical 1: Commercial Construction & Specialty Subcontractors
*   **Target Market:** Mid-market commercial roofing, HVAC, and mechanical/electrical/plumbing (MEP) contractors ($2M to $20M ARR)[cite: 1].
*   **Core Industry Pain Points:** Profit fade due to delayed change orders, manual data entry errors between field supervisors and back-office accounting, and lost retainage from poorly tracked project milestones.
*   **Expanded Systems Coverage:** 
    *   *Project Management & Field Operations:* Procore, Fieldwire[cite: 1], Autodesk Build, Rhumbix, Bluebeam.
    *   *Estimating & Bidding:* Stack, Takeoff Live[cite: 1], ProEst.
    *   *Accounting & ERP:* Sage 100 Contractor, QuickBooks Enterprise[cite: 1], Foundation Software.
*   **Vertical Vocabulary:** RFPs, Blueprints, Take-offs, Field Supervisors, Change Orders, Retainage, Progressive Invoicing, Cost Codes[cite: 1], WIP (Work in Progress), Submittals.

#### Interactive Agentic Demo Flow:
*   **[01] Marketing & Intake View:**
    *   *What to show in UI:* A live-updating bidding pipeline[cite: 1]. A high-value commercial request for proposal (RFP) lands in real-time for a multi-family HVAC retrofit[cite: 1].
    *   *The Agentic Action:* Instead of a human manually reading the RFP, OpsFlash's AI agent intercepts the unstructured PDF. It autonomously parses the document, extracting the exact scope of work, materials needed, and deadlines. It simultaneously pulls local Geographic Information System (GIS) layers to append property acreage, geospatial intelligence mapping, and verified building ownership records to the lead card[cite: 1].
*   **[02] Operational Routing & Dispatch View:**
    *   *What to show in UI:* A visual project layout map split by geographic regions[cite: 1], alongside an active command terminal.
    *   *The Agentic Action:* From the OpsFlash dashboard, the user clicks "Approve." The system autonomously auto-generates an active estimation docket inside Procore or Fieldwire, populates the standard cost codes based on the property data, and sends an immediate high-priority SMS containing the digital site specifications directly to the regional Field Supervisor's device[cite: 1].
*   **[03] Finance & Billing Automation View:**
    *   *What to show in UI:* A back-office ledger displaying active accounts receivable and project milestones[cite: 1].
    *   *The Agentic Action:* The system tracks project milestone handoffs from the field[cite: 1]. The moment a site phase is marked complete in Rhumbix or Procore, OpsFlash executes an API call to Sage 100 or QuickBooks Enterprise to generate a draft Progressive Invoice, automatically calculating and holding the mandatory 10% retainage buffer line-item without human intervention[cite: 1].



### Vertical 4: High-End Solar & Clean Energy EPCs
*   **Target Market:** Independent, mid-tier Engineering, Procurement, and Construction (EPC) companies executing residential and commercial clean energy projects ($5M to $20M ARR)[cite: 1].
*   **Core Industry Pain Points:** Extreme permitting bottlenecks, prolonged Permission to Operate (PTO) timelines, and complex multi-agency compliance documentation.
*   **Expanded Systems Coverage:** 
    *   *Solar CRM & Project Pipeline:* Bodhi, Salesforce Clean Energy Cloud[cite: 1], HubSpot, Sighten.
    *   *Remote Shading & Engineering Data:* Aurora Solar, HelioScope[cite: 1], Enphase Enlighten, SolarEdge.
    *   *Field Installation Operations:* Scoop Solar[cite: 1], SiteCapture, DocuSign.
*   **Vertical Vocabulary:** Interconnection, Shading Analysis, PTO (Permission to Operate), Site Audits, EPC Contracts, Net Metering, Inverter Specs[cite: 1], Single Line Diagrams (SLD), Kilowatt Offset.

#### Interactive Agentic Demo Flow:
*   **[01] Marketing & Intake View:**
    *   *What to show in UI:* A high-velocity solar utility intake interface[cite: 1]. A homeowner uploads their monthly energy bill and site address[cite: 1].
    *   *The Agentic Action:* OpsFlash's AI instantly reads and extracts the kW usage data from the unstructured utility bill. It triggers an instantaneous API call directly to Aurora Solar or HelioScope[cite: 1]. Using remote satellite parsing algorithms, the platform calculates a preliminary shading analysis, maps out the total solar offset potential, and appends an optimal panel array count to the dashboard card before a sales agent ever makes a call[cite: 1].
*   **[02] Operational Routing & Dispatch View:**
    *   *What to show in UI:* An engineering docket and field technician tracking grid[cite: 1].
    *   *The Agentic Action:* The contract is digitally authorized[cite: 1]. The system routes the project details straight into Scoop Solar via API, automatically establishes the engineering permitting layout, and schedules an autonomous SMS dispatch containing safety compliance checklists directly to the field drone site-auditor[cite: 1].
*   **[03] Finance & Billing Automation View:**
    *   *What to show in UI:* A multi-agency regulatory compliance and closing tracking window[cite: 1].
    *   *The Agentic Action:* The municipal utility inspector logs a successful physical system audit[cite: 1]. OpsFlash intercepts the webhook, programmatically compiles the engineering data packet, submits the digital "Permission to Operate" (PTO) application to the utility grid network API, and kicks off an automated post-install text loop to capture a 5-star Google Review[cite: 1].

---

## 3. Web Implementation & Engineering Architecture (Internal Only)

### Architecture Diagram

```mermaid
flowchart TD
    A[OpsFlash Next.js Dashboard<br/>Dynamic Theme & Agentic Hub] --> B{Supabase Central DB<br/>Live Configuration & Profiles}
    
    B --> C(Commercial Construction)
    B --> F(Solar EPC)

    C -.-> C1[n8n Webhook Listener] -.-> C2[Procore/Sage 100]
    F -.-> F1[n8n Autonomous Dispatch] -.-> F2[Aurora Solar/Scoop Solar]