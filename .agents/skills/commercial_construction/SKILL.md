---
name: commercial-construction
description: "Provides exhaustive agentic capability for Commercial Construction & Specialty Subcontractors vertical, covering RFP parsing, GIS mapping, project dispatch, and progressive invoice retainage calculation."
---

# Commercial Construction & Specialty Subcontractors Skill

This skill enables agents to function as an autonomous coordinator for commercial construction operations. It covers lead ingestion, field dispatch, site inspection tracking, and financial reconciliation.

## 1. Domain Background & Context
*   **Target Audience:** Mid-market commercial roofing, HVAC, and mechanical/electrical/plumbing (MEP) contractors ($2M to $20M ARR).
*   **Primary Value Metric:** Mitigate profit fade due to slow/error-prone change order tracking, field-office communication silos, and forgotten retainage billing.
*   **Monetization Alignment:** Workflows executed (e.g., bids parsed, dockets synced, progressive invoices drafted).
*   **UI Aesthetic Guidelines:** Clean White and Primary Blue SaaS design. Keep dashboards uncluttered and metric-focused.

## 2. Industry-Specific Vocabulary & Data Matrix
*   **RFP (Request for Proposal):** Document outlining a project's specs, asking subcontractors to bid.
*   **Take-off:** The process of estimating materials, labor, and costs from a blueprint.
*   **Retainage:** A percentage of billings (typically 10%) held back by the general contractor until project completion to ensure quality.
*   **Progressive Invoicing:** Invoicing on a monthly or milestone basis matching the percentage of completion.
*   **WIP (Work in Progress):** Financial report tracking estimated cost vs. actual cost to recognize revenue.

### KPIs:
*   **Marketing & Sales:** RFP Win Rate (%), Estimated Bid Volume Pipeline ($).
*   **Operations:** Active Change Orders Pending, Field-to-Office Milestones Met.
*   **Finance:** Total Retainage Held ($), Unbilled WIP (Work in Progress).

## 3. Supported Systems & Integration Points
*   **Project Management & Field Logs:** Procore, Fieldwire.
*   **Estimating & CAD:** Stack.
*   **Accounting & ERP:** Sage 100 Contractor, QuickBooks Enterprise.

## 4. Execution Workflow Details

### Phase A: Marketing & Intake
1.  **Lead Ingestion:** Automatically capture incoming RFP documents.
2.  **Document Parsing:** Extract scope of work, technical requirements, and submission deadlines.
3.  **Property Enrichment:** Cross-reference local property tax maps to retrieve building footprint acreage, zoning class, and verified building ownership records.

### Phase B: Operational Routing & Dispatch
1.  **Docket Provisioning:** Instantly initialize a new project docket in Procore or Fieldwire.
2.  **Field Hand-off:** Compile site specifications and dispatch site instructions directly to the assigned regional Field Supervisor via SMS.

### Phase C: Finance & Billing Automation
1.  **Milestone Tracking:** Monitor field progress and completion events.
2.  **Progressive Invoicing:** Automatically calculate and holding the 10% retainage buffer line-item, posting the draft invoice to Sage 100 or QuickBooks Enterprise.
