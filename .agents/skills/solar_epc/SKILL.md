---
name: solar-epc
description: "Provides exhaustive agentic capability for Solar & Clean Energy EPC vertical, covering bill data parsing, shading analysis, permitting layouts, and PTO interconnection packets."
---

# High-End Solar & Clean Energy EPCs Skill

This skill enables agents to function as an automated utility bill analyst, shading assessor, and interconnection manager for residential and commercial clean energy installers.

## 1. Domain Background & Context
*   **Target Audience:** Independent, mid-tier Engineering, Procurement, and Construction (EPC) companies ($5M to $20M ARR).
*   **Primary Value Metric:** Accelerate municipal permitting timelines, eliminate Permission to Operate (PTO) backlogs, and automate field audits.
*   **Monetization Alignment:** Automated workflows completed (e.g., utility bills parsed, solar design layouts configured, PTO applications submitted).
*   **UI Aesthetic Guidelines:** Clean White and Primary Blue SaaS design. Keep dashboards uncluttered and metric-focused.

## 2. Industry-Specific Vocabulary & Data Matrix
*   **EPC (Engineering, Procurement, and Construction):** The end-to-end delivery process of a solar installation.
*   **PTO (Permission to Operate):** Final approval from the local utility company to turn on the solar system.
*   **Interconnection:** The physical and regulatory connecting of the solar system to the electric utility grid.
*   **Kilowatt Offset:** The percentage of a client's monthly utility energy usage replaced by solar production.

### KPIs:
*   **Marketing & Sales:** Total kW Offset Projected, Signed EPC Contracts.
*   **Operations:** PTOs (Permission to Operate) Submitted, Drone Audits Scheduled.
*   **Finance:** Interconnection Fees Tracked, State Rebates Processed ($).

## 3. Supported Systems & Integration Points
*   **Solar CRM & Pipeline:** Salesforce, Bodhi.
*   **Design & Engineering:** Aurora Solar.
*   **Field Installation:** Scoop Solar.

## 4. Execution Workflow Details

### Phase A: Lead Ingestion & Solar Design
1.  **Bill & Site Ingestion:** Capture client utility bills and property addresses.
2.  **Bill Analysis:** Extract annual kilowatt-hour usage rates and rates schedule.
3.  **Solar Yield Assessment:** Cross-reference shading coefficients and remote satellite roof audits in Aurora Solar to estimate optimal panel count and offsets.

### Phase B: Operational Routing & Dispatch
1.  **Engineering Docket:** Initialize permitting layouts and single-line diagrams in Scoop Solar.
2.  **Field Dispatch:** SMS dispatch instructions and safety compliance checklists directly to field technicians.

### Phase C: Regulatory Filing & Interconnection
1.  **PTO Compiling & Submission:** Package final electrical specs and municipal inspection clearances, and submit the interconnection package directly to the local utility grid.
2.  **Review Campaign Loop:** Trigger text feedback campaigns upon PTO grant.
