"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { WavyBackground } from "@/components/ui/wavy-background";
import { AuroraBackground } from "@/components/ui/aurora-background";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend
} from "recharts";
import {
  Building2,
  Scale,
  Compass,
  Sun,
  ChevronRight
} from "lucide-react";

type Vertical = "construction" | "law" | "architecture" | "solar";
type View = "welcome" | "loading" | "dashboard" | "contact";
type Tab = "sales" | "ops" | "finance";

interface KPIDetail {
  id: string;
  name: string;
  value: string;
  capture: string;
  routing: string;
  benefits: string;
  chartData: { name: string; value: number }[];
}

interface VerticalData {
  title: string;
  integrations: string[];
  icon: React.ReactNode;
  sales: {
    kpis: KPIDetail[];
    chart: React.ReactNode;
  };
  ops: {
    kpis: KPIDetail[];
    chart: React.ReactNode;
  };
  finance: {
    kpis: KPIDetail[];
    chart: React.ReactNode;
  };
}

const COLORS = ["#2563eb", "#6366f1", "#10b981", "#f59e0b", "#ec4899"];

const getTabLogos = (tab: Tab, industry: Vertical): { name: string; src: string }[] => {
  if (tab === "sales") {
    return [
      { name: "Google Analytics", src: "/logos/google_analytics.png" },
      { name: "Google Ads", src: "/logos/google_ads.png" },
      { name: "Meta Ads", src: "/logos/meta.png" },
      { name: "HubSpot", src: "/logos/hubspot.png" }
    ];
  } else if (tab === "ops") {
    switch (industry) {
      case "construction":
        return [
          { name: "Procore", src: "/logos/procore.png" },
          { name: "Fieldwire", src: "/logos/fieldwire.png" },
          { name: "STACK", src: "/logos/stack.png" }
        ];
      case "law":
        return [
          { name: "Clio", src: "/logos/clio.png" },
          { name: "NetDocuments", src: "/logos/netdocuments.png" }
        ];
      case "architecture":
        return [
          { name: "Buildertrend", src: "/logos/buildertrend.png" },
          { name: "Houzz Pro", src: "/logos/houzz.png" }
        ];
      case "solar":
        return [
          { name: "Aurora Solar", src: "/logos/aurorasolar.png" },
          { name: "Salesforce CRM", src: "/logos/salesforce.png" }
        ];
      default:
        return [];
    }
  } else {
    // finance tab
    if (industry === "law") {
      return [
        { name: "QuickBooks Online", src: "/logos/quickbooks.png" },
        { name: "LawPay", src: "/logos/lawpay.png" },
        { name: "Stripe", src: "/logos/stripe.png" }
      ];
    } else {
      return [
        { name: "QuickBooks Online", src: "/logos/quickbooks.png" },
        { name: "Sage", src: "/logos/sage.png" },
        { name: "Stripe", src: "/logos/stripe.png" }
      ];
    }
  }
};

const getTraditionalBottlenecks = (kpiId: string): string[] => {
  switch (kpiId) {
    // Construction
    case "const-winrate":
      return [
        "Estimators manually track bid invites in scattered spreadsheets.",
        "Award letters sit in project manager email folders, delaying analysis.",
        "Unable to calculate real-time win rates to adjust bidding margins."
      ];
    case "const-volume":
      return [
        "Inbound project specification PDFs are parsed manually for line items.",
        "Estimating queue is updated by hand, leading to double-booking of resources.",
        "Lack of visibility into bid volume pipeline blocks materials procurement planning."
      ];
    case "const-changeorders":
      return [
        "Field crews perform change-order work on verbal agreements.",
        "Paper forms wait days in the truck before being typed into PM software.",
        "Back-office billings lag, causing unbilled work and significant margin drift."
      ];
    case "const-milestones":
      return [
        "Superintendents spend hours compiling daily reports from site logs.",
        "Progress photo uploads require manual organization and email threads.",
        "Executives lack real-time visibility into project schedule health."
      ];
    case "const-retainage":
      return [
        "Retainage terms are verified manually from static PDF contracts.",
        "Calculations of WIP minus retainage are done manually on monthly invoices.",
        "Unbilled retainage sits in outstanding accounts for months post-completion."
      ];
    case "const-wip":
      return [
        "WIP worksheets are compiled manually by copying data from accounting system.",
        "Under-billings and over-billings are identified weeks after the close of the month.",
        "No early warning systems for project cost overruns."
      ];

    // Law
    case "law-mandates":
      return [
        "Intake coordinators copy consultation details from website forms to Clio.",
        "Conflict checks require manually searching old client folders and databases.",
        "No automated follow-up, causing potential clients to choose other firms."
      ];
    case "law-retainer":
      return [
        "Outstanding retainer requests are tracked on manual sheets and followed up ad-hoc.",
        "Retainer payments are verified by bank log checks, causing reconciliation delays.",
        "New client onboarding waits for retainer clearance, losing momentum."
      ];
    case "law-conflicts":
      return [
        "Checking database conflicts is delayed by staff bottlenecks.",
        "No central search query across marketing, billing, and matter platforms.",
        "Accidental intake of adverse parties results in ethics violations and disqualification."
      ];
    case "law-discovery":
      return [
        "Documents received from opposing counsel are manually sorted into subfolders.",
        "Review deadlines are kept on personal calendar invites rather than centralized matter files.",
        "Attorneys waste hours searching for key exhibits in unindexed document repositories."
      ];
    case "law-iolta":
      return [
        "Trust funds (IOLTA) must be manually reconciled with billing ledger in Clio.",
        "Retainer depletion alerts are calculated manually, leading to work without active trust balances.",
        "Manual invoice creation for trust disbursements takes hours of bookkeeping time."
      ];
    case "law-hours":
      return [
        "Attorneys keep track of hours on scratchpads, leading to missed billing entries.",
        "Manual time reconciliation at the end of the month delays invoice generation.",
        "Partners lack visibility into active matter utilization and billing efficiency."
      ];

    // Architecture
    case "arch-approvals":
      return [
        "Client feedback on schematic design sheets is scattered across email threads.",
        "Revision requests are transcribed manually into architect task logs.",
        "Schematic design phases drag on without structured client sign-offs."
      ];
    case "arch-leads":
      return [
        "Architectural leads from design portals sit in email inboxes with slow response times.",
        "Budget and feasibility requirements are not collected during intake calls.",
        "Lead records are not synced with design proposals, causing loss of context."
      ];
    case "arch-permits":
      return [
        "Zoning bylaws and parcel constraints are compiled manually from GIS databases.",
        "Ordinance updates are tracked by checking municipal websites weekly.",
        "Feasibility studies require manual layout checks, delaying site selection."
      ];
    case "arch-audits":
      return [
        "Architects manually transcribe site inspection notes and photos into field reports.",
        "Discrepancies between physical site and plans are emailed ad-hoc to engineers.",
        "Site report generation lags by days, delaying critical foundation approvals."
      ];
    case "arch-payments":
      return [
        "Drafting hours are manually aggregated against design fee phases.",
        "Hourly progress invoices are created manually, leading to invoicing errors.",
        "Lack of real-time fee-to-burn tracking results in unexpected project overruns."
      ];
    case "arch-recovery":
      return [
        "Material variance costs are verified manually by comparing purchase orders against specs.",
        "Cost recovery claims lag by weeks, letting variance terms expire.",
        "No automated log of material substitution requests and manufacturer quotes."
      ];

    // Solar
    case "solar-offset":
      return [
        "Solar leads from Meta and Google Ads sit in inboxes, delaying contact time.",
        "Manually entering lead details into CRMs causes data fragmentation.",
        "Sales reps lack pre-qualification details like utility bills during calls."
      ];
    case "solar-contracts":
      return [
        "EPC contracts are drafted by copying client details from CRM manually.",
        "Contract revisions require emailing Word documents back and forth.",
        "Completed contract signatures do not automatically update scheduling queues."
      ];
    case "solar-pto":
      return [
        "Utility interconnection applications are manually filled from project records.",
        "Inspection approval notices must be physically scanned and emailed.",
        "Permission to Operate (PTO) delays extend project cash-flow cycles."
      ];
    case "solar-audits":
      return [
        "Crew schedules are managed on whiteboard calendars, causing dispatch errors.",
        "Warehouse inventory for panels, inverters, and racks is checked manually.",
        "Crew site checklist completions and photo uploads are sent via chat apps."
      ];
    case "solar-fees":
      return [
        "Utility interconnection fee schedules are verified manually for each jurisdiction.",
        "Fee payments are processed via checks, causing project schedule delays.",
        "No central log of fees paid vs accrued across active projects."
      ];
    case "solar-rebates":
      return [
        "State and utility solar rebates are calculated manually from online tables.",
        "SREC registrations are completed by hand on multiple portal interfaces.",
        "Incentive claims wait weeks for manual compilation of post-PTO documentation."
      ];
    default:
      return [
        "Information is tracked manually in decentralized databases.",
        "Data silos cause long communication lags and operational inefficiencies.",
        "Manual reconciliation requires hours of administrative work."
      ];
  }
};

const getOpsFlashROI = (kpiId: string): string[] => {
  switch (kpiId) {
    // Construction
    case "const-winrate":
      return [
        "Instant tracking of RFP win status directly from contract award webhooks.",
        "Centralized estimating database evaluates bidding margin success rates automatically.",
        "Empowers management to bid with 15% higher accuracy."
      ];
    case "const-volume":
      return [
        "Automated extraction of specification scope items from uploaded blueprints.",
        "Estimating logs auto-assign incoming bids to estimators, removing schedule conflicts.",
        "Accelerates bid preparation cycles from days to under 4 hours."
      ];
    case "const-changeorders":
      return [
        "Instant field-to-office change order routing with digital supervisor signing.",
        "Back-office PM systems receive cost impact logs in real-time, preventing unapproved work.",
        "Protects project profitability by avoiding unauthorized field work delays."
      ];
    case "const-milestones":
      return [
        "Site updates automatically update target milestone progress bars.",
        "Photo proof upload processes auto-tag records to corresponding daily schedules.",
        "Eliminates 3 hours per day of administrative manual reporting."
      ];
    case "const-retainage":
      return [
        "Automation layer checks retainage terms and computes withholdings per invoice phase.",
        "Tracks outstanding retainage and triggers release applications automatically on project completion.",
        "Improves average collection time for retainage from 90 days to under 30 days."
      ];
    case "const-wip":
      return [
        "Bidirectional sync between accounting ledgers and project progress metrics.",
        "Automatically identifies over/under billings on a rolling daily basis.",
        "Dramatically reduces month-end closing cycles and prevents cash flow shocks."
      ];

    // Law
    case "law-mandates":
      return [
        "Leads from website intake are immediately validated and enriched inside Clio.",
        "Triggers automated client scheduling and sends pre-consultation intake questionnaires.",
        "Reduces average intake response time from hours to under 3 minutes."
      ];
    case "law-retainer":
      return [
        "Generates and sends secure trust/retainer payment links automatically upon intake approval.",
        "Reconciles incoming client retainer payments directly with LawPay/Clio ledgers.",
        "Accelerates retainer collection, reducing matter activation lag by 4.5 days."
      ];
    case "law-conflicts":
      return [
        "Automated background conflict checking triggers instantly upon intake submission.",
        "Scans practice management databases, billing, and CRM for adverse matches.",
        "Secures onboarding compliance and protects the firm from conflict-of-interest risks."
      ];
    case "law-discovery":
      return [
        "Scans and uploads files directly into case files with OCR indexing.",
        "AI-assisted folder categorization and discovery deadline calendar population.",
        "Saves attorneys up to 8 hours per case in indexing and discovery preparation."
      ];
    case "law-iolta":
      return [
        "Real-time visibility into trust accounts and depleted retainer alerts.",
        "Integrated payment gateways deposit client trust funds into the IOLTA ledger.",
        "Maintains audit compliance with strict automated ledger verification."
      ];
    case "law-hours":
      return [
        "Attorneys record activities directly via integrated matter shortcuts.",
        "Reconciles calendar entries, email replies, and document updates into billable hours draft.",
        "Prevents billable leakage, boosting monthly billing accuracy by up to 12%."
      ];

    // Architecture
    case "arch-approvals":
      return [
        "Centralized client design hub tracks drawing feedback and schematic versions.",
        "Sign-offs are digitally captured and automatically advance the project to design development.",
        "Speeds up schematic design approval cycles by up to 30%."
      ];
    case "arch-leads":
      return [
        "Client design portals collect inspiration, project goals, and site imagery in one place.",
        "Synchronizes pre-design details directly into CAD and modeling files.",
        "Prevents misaligned project scopes and establishes clear project baselines."
      ];
    case "arch-permits":
      return [
        "Pre-populates site zoning constraints and parcel dimensions directly into feasibility files.",
        "Triggers municipal zoning change alerts for active project coordinates.",
        "Cuts preliminary architectural site analysis times by 80%."
      ];
    case "arch-audits":
      return [
        "Field survey application maps photos and voice notes directly to CAD drawings.",
        "Autogenerates site audit reports and shares them with project stakeholders instantly.",
        "Reduces site audit documentation time from 4 hours to 15 minutes."
      ];
    case "arch-payments":
      return [
        "Real-time tracking of team hours burned against design milestone caps.",
        "Drafts hourly and milestone progress invoices automatically.",
        "Allows management to track budget burn-down rates on demand."
      ];
    case "arch-recovery":
      return [
        "Checks purchase invoice details against contract specs and highlights variance lines.",
        "Auto-drafts cost recovery claims and routes them to material suppliers.",
        "Protects architecture project margins against supplier-driven material cost inflation."
      ];

    // Solar
    case "solar-offset":
      return [
        "Leads from advertising campaigns are instantly pushed to sales queues.",
        "Auto-enriches lead profiles with public property records and utility details.",
        "Boosts lead-to-appointment conversion rate by up to 35%."
      ];
    case "solar-contracts":
      return [
        "Autogenerates EPC contracts pre-populated with design specs and CRM fields.",
        "Enables clients to review and sign contracts inside the client hub.",
        "Synchronizes signature webhooks to immediately dispatch the project's engineering queue."
      ];
    case "solar-pto":
      return [
        "Pushes completed inspections directly to utility interconnection queues.",
        "Utility approvals automatically trigger solar array activation workflows.",
        "Decreases time-to-energize from weeks to days, freeing up project cash."
      ];
    case "solar-audits":
      return [
        "Optimizes crew dispatch coordinates and routes based on calendar requirements.",
        "Checks warehouse inventories and reserves solar hardware for scheduled installs.",
        "Provides crews with interactive site installation and checklist verification apps."
      ];
    case "solar-fees":
      return [
        "Pulls interconnection fee structures from utility databases automatically.",
        "Triggers digital fee payment routing from project escrow to utility portals.",
        "Eliminates administrative paper checks and billing bottlenecks, saving 6 days per project."
      ];
    case "solar-rebates":
      return [
        "Automated utility incentive and state solar rebate calculation.",
        "Files SREC portal registrations directly using project installation details.",
        "Saves administrative hours while accelerating payback periods for clients."
      ];
    default:
      return [
        "Automatic bidirectional synchronization between native operations applications.",
        "Removes data fragmentation and administrative bottlenecks.",
        "Saves hours of overhead work per project weekly."
      ];
  }
};

export default function OverhauledDashboard() {
  const [view, setView] = useState<View>("welcome");
  const [selectedIndustry, setSelectedIndustry] = useState<Vertical>("construction");
  const [activeTab, setActiveTab] = useState<Tab>("sales");
  const [activeModalMetric, setActiveModalMetric] = useState<KPIDetail | null>(null);
  const [showToast, setShowToast] = useState(false);
  
  // Loading screen text cycle states
  const [loadingText, setLoadingText] = useState("Authenticating Integrations...");
  
  // Lead form states
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [leadIndustry, setLeadIndustry] = useState<Vertical>("construction");
  const [formSubmitted, setFormSubmitted] = useState(false);

  // SSR hydration mount state
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  // Handle industry click with interstitial loading delay
  const handleSelectIndustry = (vertical: Vertical) => {
    setSelectedIndustry(vertical);
    setLeadIndustry(vertical); // Pre-populate form
    setActiveTab("sales"); // Reset tab
    setShowToast(false);
    setView("loading");
  };

  // Cycling interstitial text + 3s timer
  useEffect(() => {
    if (view === "loading") {
      const texts = [
        "Authenticating Integrations...",
        "Generating Dashboards...",
        "Finalizing Command Center..."
      ];
      let index = 0;
      
      const textInterval = setInterval(() => {
        index = (index + 1) % texts.length;
        setLoadingText(texts[index]);
      }, 1000);

      const timer = setTimeout(() => {
        clearInterval(textInterval);
        setView("dashboard");
      }, 3000);

      return () => {
        clearInterval(textInterval);
        clearTimeout(timer);
      };
    }
  }, [view]);

  // Trigger Toast 1 second after dashboard loads
  useEffect(() => {
    if (view === "dashboard") {
      const timer = setTimeout(() => {
        setShowToast(true);
      }, 1000);
      return () => {
        clearTimeout(timer);
        setShowToast(false);
      };
    }
  }, [view]);

  // Reset form
  const handleReset = () => {
    setView("welcome");
    setFormSubmitted(false);
    setFullName("");
    setEmail("");
    setCompany("");
    setShowToast(false);
  };

  // Submit Lead
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !company) return;
    setFormSubmitted(true);
  };

  // Define data matrix with actual Recharts visualization elements
  const dataMatrix: Record<Vertical, VerticalData> = {
    construction: {
      title: "Commercial Construction & Specialty Subcontractors",
      icon: <Building2 className="h-6 w-6 text-blue-600" />,
      integrations: ["Procore", "Fieldwire", "Stack", "Sage 100", "QuickBooks Enterprise"],
      sales: {
        kpis: [
          {
            id: "const-winrate",
            name: "RFP Win Rate (%)",
            value: "72.4%",
            capture: "Compiled automatically from contract award letters and incoming bid invitation statuses.",
            routing: "Synchronized directly between your project bidding dashboard and estimating logs.",
            benefits: "Identifies highest-margin client bidding opportunities, maximizing estimator efficiency and win yield.",
            chartData: [
              { name: "Month 1", value: 62 },
              { name: "Month 2", value: 65 },
              { name: "Month 3", value: 68 },
              { name: "Month 4", value: 72.4 }
            ]
          },
          {
            id: "const-volume",
            name: "Estimated Bid Volume Pipeline ($)",
            value: "$14.8M",
            capture: "Parsed from incoming project specification packages, requirements, and blueprints.",
            routing: "Maps project scopes directly to your active estimating queue.",
            benefits: "Provides real-time visibility into upcoming project volume to plan manpower and material commitments.",
            chartData: [
              { name: "Q1", value: 2.8 },
              { name: "Q2", value: 5.4 },
              { name: "Q3", value: 9.1 },
              { name: "Q4", value: 14.8 }
            ]
          }
        ],
        chart: mounted ? (
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={[
              { name: 'Q1', Volume: 2.8 },
              { name: 'Q2', Volume: 5.4 },
              { name: 'Q3', Volume: 9.1 },
              { name: 'Q4', Volume: 14.8 }
            ]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} unit="M" />
              <Tooltip formatter={(value) => [`$${value}M`, 'Pipeline Volume']} />
              <Area type="monotone" dataKey="Volume" stroke="#2563eb" fillOpacity={0.1} fill="url(#colorBlue)" strokeWidth={2.5} />
              <defs>
                <linearGradient id="colorBlue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                </linearGradient>
              </defs>
            </AreaChart>
          </ResponsiveContainer>
        ) : null
      },
      ops: {
        kpis: [
          {
            id: "const-changeorders",
            name: "Active Change Orders Pending",
            value: "18",
            capture: "Logged directly by field supervisors on-site when unforeseen project modifications arise.",
            routing: "Routes change requests from field devices to back-office project managers for immediate authorization.",
            benefits: "Eliminates unauthorized work delays and protects the firm against profit fade and cost leakage.",
            chartData: [
              { name: "Month 1", value: 8 },
              { name: "Month 2", value: 12 },
              { name: "Month 3", value: 15 },
              { name: "Month 4", value: 18 }
            ]
          },
          {
            id: "const-milestones",
            name: "Field-to-Office Milestones Met",
            value: "94%",
            capture: "Documented from daily construction logs, progress reports, and subcontractor updates.",
            routing: "Synchronizes completed field milestones directly with office scheduling calendars.",
            benefits: "Ensures projects stay on track, reduces operational bottlenecks, and improves client trust.",
            chartData: [
              { name: "Month 1", value: 88 },
              { name: "Month 2", value: 90 },
              { name: "Month 3", value: 92 },
              { name: "Month 4", value: 94 }
            ]
          }
        ],
        chart: mounted ? (
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={[
              { name: 'Jan', ActiveOrders: 5, MilestonesMet: 12 },
              { name: 'Feb', ActiveOrders: 8, MilestonesMet: 18 },
              { name: 'Mar', ActiveOrders: 18, MilestonesMet: 24 }
            ]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="ActiveOrders" fill="#2563eb" radius={[4, 4, 0, 0]} name="Active Change Orders" />
              <Bar dataKey="MilestonesMet" fill="#10b981" radius={[4, 4, 0, 0]} name="Milestones Completed" />
            </BarChart>
          </ResponsiveContainer>
        ) : null
      },
      finance: {
        kpis: [
          {
            id: "const-retainage",
            name: "Total Retainage Held ($)",
            value: "$245,000",
            capture: "Calculated as a standard percentage buffer withheld from completed project phases.",
            routing: "Tracks outstanding retention buffers and maps them to client milestone release dates.",
            benefits: "Ensures deferred cash reserves are recovered promptly upon final project handover.",
            chartData: [
              { name: "Month 1", value: 150000 },
              { name: "Month 2", value: 180000 },
              { name: "Month 3", value: 210000 },
              { name: "Month 4", value: 245000 }
            ]
          },
          {
            id: "const-wip",
            name: "Unbilled WIP (Work in Progress)",
            value: "$380,000",
            capture: "Derived from actual on-site labor hours and material deliveries that have not been invoiced.",
            routing: "Aggregates field operations expenses and matches them against draft invoicing ledgers.",
            benefits: "Guarantees every dollar of field outlay is recorded and billed, improving cash flow.",
            chartData: [
              { name: "Month 1", value: 280000 },
              { name: "Month 2", value: 310000 },
              { name: "Month 3", value: 350000 },
              { name: "Month 4", value: 380000 }
            ]
          }
        ],
        chart: mounted ? (
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={[
              { name: 'Proj A', Retainage: 45000, WIP: 80000 },
              { name: 'Proj B', Retainage: 120000, WIP: 180000 },
              { name: 'Proj C', Retainage: 80000, WIP: 120000 }
            ]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} />
              <Tooltip formatter={(value) => `$${value}`} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="Retainage" stackId="a" fill="#2563eb" name="Retainage Held ($)" />
              <Bar dataKey="WIP" stackId="a" fill="#6366f1" name="Unbilled WIP ($)" />
            </BarChart>
          </ResponsiveContainer>
        ) : null
      }
    },
    law: {
      title: "Boutique Corporate Law Firms",
      icon: <Scale className="h-6 w-6 text-blue-600" />,
      integrations: ["Clio Manage", "LawPay", "NetDocuments", "Smokeball"],
      sales: {
        kpis: [
          {
            id: "law-mandates",
            name: "New Tier-1 Mandates",
            value: "12",
            capture: "Auto-profiled from executive intake details, company sizes, and venture funding rounds.",
            routing: "Prioritizes high-value corporate inquiries and flags them directly inside partner review queues.",
            benefits: "Ensures immediate response to premium mandates, increasing client conversion rates.",
            chartData: [
              { name: "Month 1", value: 4 },
              { name: "Month 2", value: 6 },
              { name: "Month 3", value: 9 },
              { name: "Month 4", value: 12 }
            ]
          },
          {
            id: "law-retainer",
            name: "Retainer Pipeline Value ($)",
            value: "$450,000",
            capture: "Captured from proposed engagement agreements and initial partner consultations.",
            routing: "Connects agreement terms directly to secure payment links.",
            benefits: "Provides a clear overview of incoming firm revenue before legal work is initiated.",
            chartData: [
              { name: "Month 1", value: 200000 },
              { name: "Month 2", value: 280000 },
              { name: "Month 3", value: 370000 },
              { name: "Month 4", value: 450000 }
            ]
          }
        ],
        chart: mounted ? (
          <ResponsiveContainer width="100%" height={240}>
            <BarChart
              layout="vertical"
              data={[
                { stage: 'Inquiries', count: 120 },
                { stage: 'Conflict Checks', count: 85 },
                { stage: 'Retained', count: 12 }
              ]}
              margin={{ left: 40 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis type="number" stroke="#94a3b8" fontSize={11} />
              <YAxis type="category" dataKey="stage" stroke="#94a3b8" fontSize={11} />
              <Tooltip />
              <Bar dataKey="count" fill="#2563eb" radius={[0, 4, 4, 0]} name="Volume" />
            </BarChart>
          </ResponsiveContainer>
        ) : null
      },
      ops: {
        kpis: [
          {
            id: "law-conflicts",
            name: "Conflict Checks Cleared (24h)",
            value: "100%",
            capture: "Scanned from corporate registers, executive rosters, and opposing counsel listings.",
            routing: "Sweeps client conflict databases to check for adverse parties before legal consultation.",
            benefits: "Safeguards ethical compliance and avoids delays in clearing new matters.",
            chartData: [
              { name: "Month 1", value: 95 },
              { name: "Month 2", value: 98 },
              { name: "Month 3", value: 99 },
              { name: "Month 4", value: 100 }
            ]
          },
          {
            id: "law-discovery",
            name: "Active Discovery Dockets",
            value: "34",
            capture: "Initialized upon file receipt and client document uploads.",
            routing: "Establishes secure matter workspaces and routes litigation records to corresponding folders.",
            benefits: "Ensures critical client evidence and contract agreements are organized and immediately accessible.",
            chartData: [
              { name: "Month 1", value: 18 },
              { name: "Month 2", value: 24 },
              { name: "Month 3", value: 29 },
              { name: "Month 4", value: 34 }
            ]
          }
        ],
        chart: mounted ? (
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={[
                  { name: 'M&A', value: 15 },
                  { name: 'IP Litigation', value: 10 },
                  { name: 'Corporate Immigration', value: 9 }
                ]}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {[0, 1, 2].map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        ) : null
      },
      finance: {
        kpis: [
          {
            id: "law-iolta",
            name: "IOLTA Trust Balances ($)",
            value: "$1.2M",
            capture: "Reconciled from bank deposit alerts and verified client retainer payments.",
            routing: "Coordinates secure client funds directly with corresponding matter ledgers.",
            benefits: "Maintains absolute trust accounting compliance and prevents mixing with operating cash.",
            chartData: [
              { name: "Month 1", value: 800000 },
              { name: "Month 2", value: 950000 },
              { name: "Month 3", value: 1100000 },
              { name: "Month 4", value: 1200000 }
            ]
          },
          {
            id: "law-hours",
            name: "Unbilled Partner Hours",
            value: "185 hrs",
            capture: "Logged automatically from partner calendar blocks, client calls, and meeting records.",
            routing: "Pushes partner billing details directly into draft invoice files.",
            benefits: "Prevents billable time leakage and accelerates monthly invoicing review cycles.",
            chartData: [
              { name: "Month 1", value: 120 },
              { name: "Month 2", value: 145 },
              { name: "Month 3", value: 168 },
              { name: "Month 4", value: 185 }
            ]
          }
        ],
        chart: mounted ? (
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={[
              { name: 'Wk 1', Trust: 400000, Hours: 45 },
              { name: 'Wk 2', Trust: 750000, Hours: 90 },
              { name: 'Wk 3', Trust: 980000, Hours: 130 },
              { name: 'Wk 4', Trust: 1200000, Hours: 185 }
            ]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
              <YAxis yAxisId="left" stroke="#2563eb" fontSize={11} />
              <YAxis yAxisId="right" orientation="right" stroke="#10b981" fontSize={11} />
              <Tooltip formatter={(value, name) => name === "Trust" ? [`$${value}`, "Trust Account"] : [`${value} hrs`, "Unbilled Hours"]} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Line yAxisId="left" type="monotone" dataKey="Trust" stroke="#2563eb" strokeWidth={2} activeDot={{ r: 6 }} name="Trust" />
              <Line yAxisId="right" type="monotone" dataKey="Hours" stroke="#10b981" strokeWidth={2} name="Hours" />
            </LineChart>
          </ResponsiveContainer>
        ) : null
      }
    },
    architecture: {
      title: "Luxury Architecture & Custom Builders",
      icon: <Compass className="h-6 w-6 text-blue-600" />,
      integrations: ["Buildertrend", "Houzz Pro", "BuilderPrime", "CoConstruct"],
      sales: {
        kpis: [
          {
            id: "arch-approvals",
            name: "Schematic Design Approvals",
            value: "92%",
            capture: "Logged when clients verify floorplans, specifications, and digital renderings.",
            routing: "Moves approved designs directly into the structural scheduling timeline.",
            benefits: "Maintains momentum in the design phase and minimizes expensive redraw overhead.",
            chartData: [
              { name: "Month 1", value: 85 },
              { name: "Month 2", value: 88 },
              { name: "Month 3", value: 90 },
              { name: "Month 4", value: 92 }
            ]
          },
          {
            id: "arch-leads",
            name: "High-Value Custom Leads",
            value: "26",
            capture: "Analyzed using geographic location, property valuations, and custom build requests.",
            routing: "Links site assessor parameters directly to prospective client profiles.",
            benefits: "Targets marketing spend on high-net-worth parcel areas and waterfront designs.",
            chartData: [
              { name: "Month 1", value: 12 },
              { name: "Month 2", value: 16 },
              { name: "Month 3", value: 21 },
              { name: "Month 4", value: 26 }
            ]
          }
        ],
        chart: mounted ? (
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={[
              { name: 'Bel Air', Leads: 12 },
              { name: 'Malibu', Leads: 8 },
              { name: 'Atherton', Leads: 6 }
            ]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} />
              <Tooltip />
              <Bar dataKey="Leads" fill="#2563eb" radius={[4, 4, 0, 0]} name="High-Value Leads Sourced" />
            </BarChart>
          </ResponsiveContainer>
        ) : null
      },
      ops: {
        kpis: [
          {
            id: "arch-permits",
            name: "Variance Permits Pending",
            value: "4",
            capture: "Tracked against city building departments and zoning variance submittals.",
            routing: "Coordinates permit status records directly with client dashboard schedules.",
            benefits: "Highlights permitting bottlenecks early to adjust material and subcontractor schedules.",
            chartData: [
              { name: "Month 1", value: 1 },
              { name: "Month 2", value: 2 },
              { name: "Month 3", value: 3 },
              { name: "Month 4", value: 4 }
            ]
          },
          {
            id: "arch-audits",
            name: "Completed Site Audits",
            value: "48",
            capture: "Logged during foundation, framing, and final walk-through inspections.",
            routing: "Pushes site status updates and progress photos directly to client portal dashboards.",
            benefits: "Reinforces structural alignment and improves client reassurance during construction.",
            chartData: [
              { name: "Month 1", value: 28 },
              { name: "Month 2", value: 35 },
              { name: "Month 3", value: 42 },
              { name: "Month 4", value: 48 }
            ]
          }
        ],
        chart: mounted ? (
          <ResponsiveContainer width="100%" height={240}>
            <BarChart
              layout="vertical"
              data={[
                { stage: 'Schematic Design', completed: 42 },
                { stage: 'Variance Filings', completed: 15 },
                { stage: 'Site Audits Run', completed: 48 }
              ]}
              margin={{ left: 50 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis type="number" stroke="#94a3b8" fontSize={11} />
              <YAxis type="category" dataKey="stage" stroke="#94a3b8" fontSize={11} />
              <Tooltip />
              <Bar dataKey="completed" fill="#6366f1" radius={[0, 4, 4, 0]} name="Completed Tasks" />
            </BarChart>
          </ResponsiveContainer>
        ) : null
      },
      finance: {
        kpis: [
          {
            id: "arch-payments",
            name: "Milestone Progress Payments ($)",
            value: "$620,000",
            capture: "Triggered automatically when a custom build stage is certified complete by the architect.",
            routing: "Syncs physical milestone signatures directly with QuickBooks/BuilderPrime invoices.",
            benefits: "Sustains project cash flow to cover supplier bills and subcontractor outlays.",
            chartData: [
              { name: "Month 1", value: 350000 },
              { name: "Month 2", value: 450000 },
              { name: "Month 3", value: 540000 },
              { name: "Month 4", value: 620000 }
            ]
          },
          {
            id: "arch-recovery",
            name: "Material Variance Cost Recovery",
            value: "$15,400",
            capture: "Tracked by comparing estimated cost codes with supplier invoicing updates.",
            routing: "Alerts management of material cost increases, linking variances to change orders.",
            benefits: "Shields builder margins from volatile supply chain prices and material inflation.",
            chartData: [
              { name: "Month 1", value: 5000 },
              { name: "Month 2", value: 8200 },
              { name: "Month 3", value: 11000 },
              { name: "Month 4", value: 15400 }
            ]
          }
        ],
        chart: mounted ? (
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={[
              { name: 'Stage 1', Payments: 150000, Recovery: 2200 },
              { name: 'Stage 2', Payments: 320000, Recovery: 5400 },
              { name: 'Stage 3', Payments: 620000, Recovery: 15400 }
            ]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} />
              <Tooltip formatter={(value) => `$${value}`} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Area type="monotone" dataKey="Payments" stroke="#2563eb" fillOpacity={0.05} fill="#2563eb" strokeWidth={2} name="Payments" />
              <Area type="monotone" dataKey="Recovery" stroke="#10b981" fillOpacity={0.05} fill="#10b981" strokeWidth={2} name="Cost Recovery" />
            </AreaChart>
          </ResponsiveContainer>
        ) : null
      }
    },
    solar: {
      title: "Solar & Clean Energy EPC",
      icon: <Sun className="h-6 w-6 text-blue-600" />,
      integrations: ["Aurora Solar", "Scoop Solar", "Bodhi", "Salesforce"],
      sales: {
        kpis: [
          {
            id: "solar-offset",
            name: "Total kW Offset Projected",
            value: "94.8%",
            capture: "Calculated from historical utility usage bills and satellite shading calculations.",
            routing: "Syncs shading yields directly into preliminary proposal documents.",
            benefits: "Gives prospects precise offset projections, speeding up agreement signatures.",
            chartData: [
              { name: "Month 1", value: 85 },
              { name: "Month 2", value: 88 },
              { name: "Month 3", value: 92 },
              { name: "Month 4", value: 94.8 }
            ]
          },
          {
            id: "solar-contracts",
            name: "Signed EPC Contracts",
            value: "58",
            capture: "Captured from digital signature approvals on clean energy contracts.",
            routing: "Triggers immediate structural layout files and permit submittals.",
            benefits: "Accelerates time-to-install metrics and optimizes installer scheduling.",
            chartData: [
              { name: "Month 1", value: 20 },
              { name: "Month 2", value: 34 },
              { name: "Month 3", value: 48 },
              { name: "Month 4", value: 58 }
            ]
          }
        ],
        chart: mounted ? (
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={[
              { name: 'M1', kWOffset: 120 },
              { name: 'M3', kWOffset: 340 },
              { name: 'M6', kWOffset: 680 },
              { name: 'M12', kWOffset: 1240 }
            ]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} unit=" kW" />
              <Tooltip formatter={(value) => [`${value} kW`, 'Projected Offset']} />
              <Line type="monotone" dataKey="kWOffset" stroke="#2563eb" strokeWidth={2.5} activeDot={{ r: 6 }} name="kW Offset" />
            </LineChart>
          </ResponsiveContainer>
        ) : null
      },
      ops: {
        kpis: [
          {
            id: "solar-pto",
            name: "PTOs Submitted",
            value: "24",
            capture: "Compiled from finished installation certificates and local inspector signatures.",
            routing: "Transmits interconnection documents directly to utility grid review portals.",
            benefits: "Shortens utility wait times to activate clean energy generation faster.",
            chartData: [
              { name: "Month 1", value: 12 },
              { name: "Month 2", value: 16 },
              { name: "Month 3", value: 20 },
              { name: "Month 4", value: 24 }
            ]
          },
          {
            id: "solar-audits",
            name: "Drone Audits Scheduled",
            value: "12",
            capture: "Organized based on engineering design parameters and physical roof constraints.",
            routing: "Delivers GPS flight paths and site checklists directly to drone operators.",
            benefits: "Eliminates manual climbing risks and speeds up roof dimensions calculations.",
            chartData: [
              { name: "Month 1", value: 4 },
              { name: "Month 2", value: 6 },
              { name: "Month 3", value: 9 },
              { name: "Month 4", value: 12 }
            ]
          }
        ],
        chart: mounted ? (
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={[
                  { name: 'Pending Interconnect', value: 8 },
                  { name: 'Approved PTO', value: 24 }
                ]}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {[0, 1].map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        ) : null
      },
      finance: {
        kpis: [
          {
            id: "solar-fees",
            name: "Interconnection Fees Tracked",
            value: "$18,200",
            capture: "Retrieved from local utility grid connection fee schedules.",
            routing: "Coordinates municipal tariff parameters directly with project cost ledgers.",
            benefits: "Prevents connection fee overruns from eroding project profitability.",
            chartData: [
              { name: "Month 1", value: 5000 },
              { name: "Month 2", value: 9000 },
              { name: "Month 3", value: 13000 },
              { name: "Month 4", value: 18200 }
            ]
          },
          {
            id: "solar-rebates",
            name: "State Rebates Processed ($)",
            value: "$95,000",
            capture: "Generated when solar system activation is verified by utility meters.",
            routing: "Syncs rebate status documents with accounts receivable files.",
            benefits: "Accelerates return-on-investment timelines for clean energy adopters.",
            chartData: [
              { name: "Month 1", value: 40000 },
              { name: "Month 2", value: 62000 },
              { name: "Month 3", value: 80000 },
              { name: "Month 4", value: 95000 }
            ]
          }
        ],
        chart: mounted ? (
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={[
              { name: 'Q1', FeesPaid: 4500, RebatesProcessed: 25000 },
              { name: 'Q2', FeesPaid: 8200, RebatesProcessed: 48000 },
              { name: 'Q3', FeesPaid: 18200, RebatesProcessed: 95000 }
            ]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} />
              <Tooltip formatter={(value) => `$${value}`} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="FeesPaid" fill="#2563eb" radius={[4, 4, 0, 0]} name="Interconnection Fees Paid" />
              <Bar dataKey="RebatesProcessed" fill="#10b981" radius={[4, 4, 0, 0]} name="Rebates Processed ($)" />
            </BarChart>
          </ResponsiveContainer>
        ) : null
      }
    }
  };

  const activeData = dataMatrix[selectedIndustry];

  // Map tab content
  const renderTabContent = () => {
    let tabData;
    if (activeTab === "sales") tabData = activeData.sales;
    else if (activeTab === "ops") tabData = activeData.ops;
    else tabData = activeData.finance;

    return (
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.3 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
      >
        {/* Left Side: KPIs list (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            {tabData.kpis.map((kpi) => (
              <div
                key={kpi.id}
                onClick={() => setActiveModalMetric(kpi)}
                className="p-5 bg-white border border-slate-200 hover:border-blue-400 hover:shadow-sm rounded-xl cursor-pointer transition-all group"
              >
                <div className="flex justify-between items-start">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">
                    {kpi.name}
                  </span>
                  <span className="text-[10px] text-slate-400 group-hover:text-blue-500 font-semibold transition-colors flex items-center gap-0.5">
                    Drill Down <ChevronRight className="h-3 w-3" />
                  </span>
                </div>
                <div className="text-3xl font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors mt-2">
                  {kpi.value}
                </div>
                <p className="text-[10px] text-slate-400 mt-2 italic">
                  Projected ROI: +35% efficiency increase.
                </p>
              </div>
            ))}
          </div>

          {/* Interactive Tooltip Card */}
          <div className="bg-blue-50/50 border border-blue-100/60 rounded-xl p-4 flex items-start gap-3">
            <svg className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-xs text-blue-800 font-semibold leading-relaxed">
              Click on any card or chart in this tab to open the secure ROI drill-down modal.
            </p>
          </div>
        </div>

        {/* Right Side: Recharts Chart rendering (7 cols) */}
        <div 
          onClick={() => setActiveModalMetric(tabData.kpis[0])}
          className="lg:col-span-7 bg-white border border-slate-200 hover:border-blue-400 rounded-xl p-5 shadow-2xs hover:shadow-sm transition-all cursor-pointer flex flex-col justify-center min-h-[300px]"
        >
          <div className="flex justify-between items-center mb-4">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
              Integration Flow Analytics
            </span>
            <span className="text-[10px] text-blue-600 font-bold uppercase">
              Click to Zoom
            </span>
          </div>
          {tabData.chart}
        </div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900 flex flex-col relative">
      
      {/* Background container: used only for non-welcome screens */}
      {view !== "welcome" && (
        <div className="fixed inset-0 z-0 pointer-events-none opacity-30 bg-slate-50"></div>
      )}

      {/* Top Header */}
      <header className={
        view === "welcome" 
          ? "absolute top-0 left-0 w-full z-50 bg-transparent py-4 px-6" 
          : "bg-white/80 border-b border-slate-200 py-4 px-6 sticky top-0 z-40 shadow-xs backdrop-blur-md"
      }>
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div 
            onClick={handleReset}
            className="flex items-center gap-2 cursor-pointer group z-10"
          >
            <div className="h-8 w-8 rounded bg-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-sm group-hover:bg-blue-700 transition-colors">
              O
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight text-slate-900">OpsFlash</span>
              <span className="text-[10px] block text-slate-500 font-semibold tracking-wider uppercase -mt-1">Command Center</span>
            </div>
          </div>
          
          {view !== "welcome" && (
            <button
              onClick={handleReset}
              className="text-xs font-bold text-slate-600 hover:text-blue-600 bg-slate-100 hover:bg-slate-200/80 px-4 py-2 rounded-lg transition-all z-10"
            >
              ← Main Menu
            </button>
          )}
        </div>
      </header>

      {/* VIEW 1: WELCOME SCREEN (Full-bleed distinct viewports) */}
      {view === "welcome" && (
        <div className="flex-1 flex flex-col">
          {/* Viewport 1: The Hero (100vh) */}
          <section className="h-screen w-full relative">
            <WavyBackground
              backgroundFill="#ffffff"
              colors={["#2563eb", "#3b82f6", "#60a5fa", "#93c5fd", "#1d4ed8"]}
              waveOpacity={0.15}
              containerClassName="w-full h-full flex items-center justify-center bg-white"
              className="max-w-3xl mx-auto w-full px-6 text-center flex flex-col items-center justify-center"
            >
              
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl leading-tight">
                One Command Center.<br />
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Every Core Application.
                </span>
              </h1>
              
              <p className="text-slate-500 text-lg mt-6 leading-relaxed max-w-xl mx-auto">
                OpsFlash consolidates your business operations into a single pane of glass.
              </p>

              {/* Scroll Down Indicator */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-400">
                <span className="text-[10px] uppercase font-bold tracking-widest">Select Industry</span>
                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </motion.div>
              </div>
            </WavyBackground>
          </section>

          {/* Viewport 2: The Industry Selector (Aurora Background) */}
          <section className="min-h-screen w-full relative">
            <AuroraBackground className="bg-white py-16 px-6 border-t border-slate-100">
              <div className="relative z-20 flex flex-col items-center w-full max-w-7xl mx-auto">
                <div className="text-center max-w-2xl mx-auto mb-12">
                  <h2 className="text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight">
                    Select Your Industry
                  </h2>
                  <p className="text-slate-500 mt-2 text-sm sm:text-base">
                    Choose your vertical to configure your automated operational pipeline.
                  </p>
                </div>

                <div className="max-w-6xl w-full mx-auto grid grid-cols-1 sm:grid-cols-2 gap-8 p-8">
                  {(Object.keys(dataMatrix) as Vertical[]).map((key, index) => {
                    const item = dataMatrix[key];
                    return (
                      <motion.button
                        key={key}
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.4 }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleSelectIndustry(key)}
                        className="p-8 bg-white border border-slate-100 shadow-xl shadow-slate-200/50 rounded-xl transition-all text-left flex justify-between items-start cursor-pointer hover:border-blue-400 group"
                      >
                        <div className="space-y-3">
                          <div className="h-10 w-10 rounded-lg bg-blue-50 flex items-center justify-center group-hover:bg-blue-100/50 transition-colors">
                            {item.icon}
                          </div>
                          <h3 className="font-bold text-slate-900 group-hover:text-blue-600 text-base transition-colors leading-tight">
                            {item.title}
                          </h3>
                          <p className="text-xs text-slate-500 line-clamp-2">
                            View custom data mapping, system integrations ribbon, and metric drill-downs.
                          </p>
                        </div>
                        <span className="text-slate-400 group-hover:text-blue-600 font-semibold text-lg transition-colors pt-2 pl-3">
                          →
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </AuroraBackground>
          </section>
        </div>
      )}

      {/* Main Content Area: For other views, render the standard centered container */}
      {view !== "welcome" && (
        <main className="max-w-6xl w-full mx-auto px-6 py-12 flex-1 flex flex-col justify-center z-10 relative">
          <AnimatePresence mode="wait">

          {/* VIEW 2: INTERSTITIAL LOADING SCREEN */}
          {view === "loading" && (
            <motion.section
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-24 max-w-md mx-auto w-full flex flex-col items-center justify-center min-h-[40vh]"
            >
              <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                {loadingText}
              </h3>
              <p className="text-xs text-slate-500 mt-2">
                Syncing client ledgers and dashboard layouts for <span className="font-semibold text-blue-600">{activeData.title}</span>.
              </p>
              
              {/* Horizontal Progress Bar */}
              <div className="w-full bg-slate-200/80 h-1.5 rounded-full mt-6 overflow-hidden border border-slate-200/30">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 3, ease: "easeInOut" }}
                  className="bg-blue-600 h-full rounded-full"
                ></motion.div>
              </div>
            </motion.section>
          )}

          {/* VIEW 3: THE COMMAND CENTER DASHBOARD */}
          {view === "dashboard" && (
            <motion.section
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="space-y-8 w-full"
            >
              
              {/* Top info and switcher */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-2xs">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold tracking-wider text-blue-600 uppercase bg-blue-50 px-2.5 py-1 rounded">
                      Client-Facing Command Console
                    </span>
                  </div>
                  <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 mt-2 sm:text-3xl flex items-center gap-2.5">
                    {activeData.icon}
                    {activeData.title}
                  </h1>
                  <p className="text-sm text-slate-500">
                    Real-time operational dashboard with integrated tools.
                  </p>
                </div>
              </div>

              {/* Integrations Ribbon */}
              <div className="bg-slate-100 border border-slate-200 rounded-xl px-6 py-4 flex flex-col sm:flex-row items-center gap-4">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block shrink-0">
                  Connected Platforms
                </span>
                <div className="h-px w-full bg-slate-200 sm:w-px sm:h-5 hidden sm:block"></div>
                <div className="flex flex-wrap gap-2.5 justify-center sm:justify-start items-center">
                  {getTabLogos(activeTab, selectedIndustry).map((sys) => (
                    <div 
                      key={sys.src}
                      className="flex items-center gap-2 bg-white border border-slate-200 px-3 py-1.5 rounded-lg shadow-3xs hover:border-slate-300 transition-colors"
                      title={sys.name}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={sys.src}
                        alt={sys.name}
                        className="h-5 w-auto object-contain grayscale hover:grayscale-0 transition-all opacity-70 hover:opacity-100 cursor-help"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                      <span className="text-xs font-semibold text-slate-700 select-none">
                        {sys.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Department Tabs */}
              <div className="border-b border-slate-200">
                <div className="flex gap-6 -mb-px">
                  {(["sales", "ops", "finance"] as Tab[]).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`pb-4 text-sm font-semibold border-b-2 transition-all relative ${
                        activeTab === tab 
                          ? "border-blue-600 text-blue-600" 
                          : "border-transparent text-slate-400 hover:text-slate-600"
                      }`}
                    >
                      {tab === "sales" && "Marketing & Sales"}
                      {tab === "ops" && "Operations"}
                      {tab === "finance" && "Finance"}
                      
                      {activeTab === tab && (
                        <motion.span 
                          layoutId="activeTabUnderline" 
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tab Content Panel */}
              <div className="min-h-[300px]">
                {renderTabContent()}
              </div>

              {/* Global CTA Block */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-center gap-6 shadow-2xs">
                <div className="text-center sm:text-left">
                  <h3 className="text-lg font-bold text-slate-900">
                    Want to connect your systems into one command center?
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Deploy a custom-branded interface matching your company&apos;s native workflow tools.
                  </p>
                </div>
                <button
                  onClick={() => setView("contact")}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-6 py-3 rounded-lg shadow-sm transition-all whitespace-nowrap cursor-pointer"
                >
                  Request Integration / Learn More
                </button>
              </div>

            </motion.section>
          )}

          {/* VIEW 5: CONTACT US PAGE */}
          {view === "contact" && (
            <motion.section
              key="contact"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 max-w-lg mx-auto shadow-sm w-full"
            >
              {!formSubmitted ? (
                <>
                  <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                    Request Integration Briefing
                  </h2>
                  <p className="text-sm text-slate-500 mt-2">
                    Submit details to configure a custom branding layer connecting your native tools.
                  </p>

                  <form onSubmit={handleFormSubmit} className="space-y-4 mt-6">
                    <div>
                      <label htmlFor="fullName" className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                        Full Name
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. John Doe"
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:bg-white"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                        Work Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. john@company.com"
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:bg-white"
                      />
                    </div>

                    <div>
                      <label htmlFor="company" className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                        Company Name
                      </label>
                      <input
                        id="company"
                        type="text"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="e.g. Acme Construction Inc."
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:bg-white"
                      />
                    </div>

                    <div>
                      <label htmlFor="industry" className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                        Industry Focus
                      </label>
                      <select
                        id="industry"
                        value={leadIndustry}
                        onChange={(e) => setLeadIndustry(e.target.value as Vertical)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:bg-white"
                      >
                        <option value="construction">Commercial Construction</option>
                        <option value="law">Boutique Corporate Law</option>
                        <option value="architecture">Luxury Architecture</option>
                        <option value="solar">Solar & Clean Energy</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm py-3 rounded-lg shadow-sm transition-all mt-4 cursor-pointer"
                    >
                      Submit Configuration Request
                    </button>
                  </form>
                </>
              ) : (
                <div className="text-center py-8 space-y-4">
                  <div className="h-12 w-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto text-xl font-bold shadow-3xs">
                    ✓
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900">
                    Request Received Successfully
                  </h3>
                  <p className="text-sm text-slate-500 max-w-sm mx-auto">
                    Thank you, <span className="font-semibold text-slate-900">{fullName}</span>. An integration engineer will contact you at <span className="font-semibold text-slate-900">{email}</span> to orchestrate a demo custom-branded to your team&apos;s specifications.
                  </p>
                  <div className="pt-4">
                    <button
                      onClick={handleReset}
                      className="text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline cursor-pointer"
                    >
                      ← Return to main menu
                    </button>
                  </div>
                </div>
              )}
            </motion.section>
          )}

        </AnimatePresence>
      </main>
      )}

      {/* VIEW 4: METRIC DRILL-DOWN MODAL */}
      <AnimatePresence>
        {activeModalMetric && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-950/45 backdrop-blur-xs">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModalMetric(null)}
              className="absolute inset-0"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white border border-slate-200 rounded-2xl max-w-3xl w-full shadow-2xl p-6 relative overflow-hidden z-10 flex flex-col gap-5 max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveModalMetric(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-900 font-bold text-lg p-1.5 hover:bg-slate-100 rounded-full transition-all cursor-pointer"
                aria-label="Close modal"
              >
                ✕
              </button>

              <div>
                <span className="text-[9px] font-bold text-blue-600 uppercase tracking-widest block bg-blue-50 px-2 py-0.5 rounded w-max">
                  ROI & Operational Analysis
                </span>
                <h2 className="text-xl font-black tracking-tight text-slate-900 mt-2">
                  {activeModalMetric.name}
                </h2>
                <div className="text-2xl font-extrabold text-blue-600 mt-1">
                  Current Benchmark: {activeModalMetric.value}
                </div>
              </div>

              {/* Side-by-Side Problems vs. ROI Comparison */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
                
                {/* Left Column: Traditional Bottlenecks */}
                <div className="bg-red-50/50 border border-red-100/60 rounded-xl p-5 space-y-3 flex flex-col">
                  <h3 className="text-sm font-bold text-red-800 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse shrink-0"></span>
                    Traditional Bottlenecks
                  </h3>
                  <div className="flex-1">
                    <ul className="space-y-2.5">
                      {getTraditionalBottlenecks(activeModalMetric.id).map((point, idx) => (
                        <li key={idx} className="text-xs text-red-700/90 leading-relaxed flex items-start gap-2">
                          <span className="text-red-400 select-none mt-0.5 shrink-0">✕</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-2 border-t border-red-100/40">
                    <span className="text-[10px] text-red-500 font-bold uppercase tracking-wider block">
                      Information Capture
                    </span>
                    <p className="text-[11px] text-red-600/80 mt-0.5 leading-relaxed">
                      {activeModalMetric.capture}
                    </p>
                  </div>
                </div>

                {/* Right Column: The OpsFlash ROI */}
                <div className="bg-blue-50/50 border border-blue-100/60 rounded-xl p-5 space-y-3 flex flex-col">
                  <h3 className="text-sm font-bold text-blue-800 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-blue-500 shrink-0"></span>
                    The OpsFlash ROI
                  </h3>
                  <div className="flex-1">
                    <ul className="space-y-2.5">
                      {getOpsFlashROI(activeModalMetric.id).map((point, idx) => (
                        <li key={idx} className="text-xs text-blue-700/90 leading-relaxed flex items-start gap-2">
                          <span className="text-blue-500 select-none mt-0.5 shrink-0">✓</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-2 border-t border-blue-100/40 space-y-2">
                    <div>
                      <span className="text-[10px] text-blue-500 font-bold uppercase tracking-wider block">
                        Platform Integration & Routing
                      </span>
                      <p className="text-[11px] text-blue-700/80 mt-0.5 leading-relaxed">
                        {activeModalMetric.routing}
                      </p>
                    </div>
                    <div>
                      <span className="text-[10px] text-blue-500 font-bold uppercase tracking-wider block">
                        Target Business Benefits
                      </span>
                      <p className="text-[11px] text-blue-700/80 mt-0.5 leading-relaxed">
                        {activeModalMetric.benefits}
                      </p>
                    </div>
                  </div>
                </div>

              </div>

              {/* Bottom close CTA */}
              <button
                onClick={() => setActiveModalMetric(null)}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-3 rounded-lg transition-colors cursor-pointer mt-2"
              >
                Close Analysis
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 max-w-sm w-full bg-white border border-slate-200 rounded-xl shadow-xl p-4 flex gap-3"
          >
            <div className="h-8 w-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm shrink-0">
              ℹ
            </div>
            <div className="flex-1 space-y-1">
              <h4 className="text-xs font-bold text-slate-900">Dashboard Initialized</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Note: This is a representative layout displaying typical industry KPIs. OpsFlash engineers custom dashboards tailored to your exact operational requirements.
              </p>
            </div>
            <button
              onClick={() => setShowToast(false)}
              className="text-slate-400 hover:text-slate-950 font-bold text-xs p-1 h-fit hover:bg-slate-100 rounded cursor-pointer"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer: Hides during Loading View */}
      {view !== "loading" && (
        <footer className="bg-white border-t border-slate-200 py-6 px-6 mt-auto">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
            <span>
              Custom branding and layout active. Powered by the OpsFlash Enterprise Automation Layer.
            </span>
            <span>
              &copy; 2026 OpsFlash Technologies Inc. All rights reserved.
            </span>
          </div>
        </footer>
      )}

    </div>
  );
}
