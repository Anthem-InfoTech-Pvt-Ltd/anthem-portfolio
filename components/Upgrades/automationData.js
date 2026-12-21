export const AI_TERMS = [
  "Agentic AI",
  "Generative AI",
  "AI Agents",
  "RAG",
  "LLM Integration",
  "AI Copilots",
  "MCP",
  "n8n",
  "Make.com",
  "Intelligent Document Processing",
];

export const TICKER_TERMS = [
  "Agentic AI",
  "Generative AI",
  "AI Agents",
  "LLM Integration",
  "RAG on Your Data",
  "AI Copilots",
  "MCP Servers",
  "AI Workflow Automation",
  "n8n",
  "Make.com",
  "Intelligent Document Processing",
  "Predictive Analytics",
  "Computer Vision",
  "Voice AI",
  "Prompt Engineering",
];

export const PLATFORMS = [
  {
    id: "n8n",
    name: "n8n",
    tag: "Self-hosted and flexible",
    best: "Complex, AI-heavy workflows where you want full control of your data. Self-host it, add custom code nodes and wire in LLM agents.",
  },
  {
    id: "make",
    name: "Make.com",
    tag: "Visual and fast",
    best: "Fast-moving teams that want a visual builder, deep app coverage and clear branching logic without writing code.",
  },
  {
    id: "zapier",
    name: "Zapier",
    tag: "Quick wins",
    best: "Simple trigger-and-action automations and rapid pilots that connect thousands of everyday apps in an afternoon.",
  },
  {
    id: "power",
    name: "Power Automate",
    tag: "Microsoft stack",
    best: "Organisations already on Microsoft 365, Dynamics and Azure that need governed, enterprise-grade flows.",
  },
  {
    id: "agents",
    name: "Custom AI Agents",
    tag: "Code-first",
    best: "Agentic workflows with LLMs, RAG and MCP tools that reason, decide and act beyond what no-code builders can do.",
  },
];

export const WORKFLOWS = [
  {
    id: "leads",
    label: "Lead to Revenue",
    icon: "fa-bullseye",
    outcome:
      "Every enquiry is scored, routed and followed up within seconds, so your sales team only spends time on leads worth calling.",
    steps: [
      {
        type: "Trigger",
        title: "New lead arrives",
        icon: "fa-bolt",
        detail:
          "A web form, LinkedIn or WhatsApp enquiry is captured the moment it is submitted.",
      },
      {
        type: "AI",
        title: "Enrich and score",
        icon: "fa-wand-magic-sparkles",
        detail:
          "An LLM reads the enquiry, enriches the company profile and scores buying intent.",
      },
      {
        type: "Logic",
        title: "Route by fit",
        icon: "fa-code-branch",
        detail:
          "Hot leads go straight to sales. Everyone else enters a personalised nurture sequence.",
      },
      {
        type: "Action",
        title: "Update the CRM",
        icon: "fa-database",
        detail:
          "Contact, deal and notes are created in HubSpot, Zoho or Salesforce with no copy and paste.",
      },
      {
        type: "Notify",
        title: "Alert the team",
        icon: "fa-paper-plane",
        detail:
          "Slack or Teams receives an AI-written summary with the suggested next step.",
      },
    ],
  },
  {
    id: "finance",
    label: "Finance and Invoicing",
    icon: "fa-file-invoice",
    outcome:
      "Invoices are read, checked and posted automatically. Your finance team only reviews the exceptions.",
    steps: [
      {
        type: "Trigger",
        title: "Invoice received",
        icon: "fa-envelope",
        detail:
          "Supplier invoices arrive by email or upload and are picked up automatically.",
      },
      {
        type: "AI",
        title: "Extract the data",
        icon: "fa-wand-magic-sparkles",
        detail:
          "Intelligent document processing reads vendor, line items, tax and totals from any format.",
      },
      {
        type: "Logic",
        title: "Validate the rules",
        icon: "fa-code-branch",
        detail:
          "Amounts are matched against purchase orders and approval limits before anything is posted.",
      },
      {
        type: "Action",
        title: "Post to accounts",
        icon: "fa-database",
        detail:
          "Entries are created in Tally, QuickBooks, Zoho Books or your ERP.",
      },
      {
        type: "Notify",
        title: "Request approval",
        icon: "fa-paper-plane",
        detail:
          "Approvers get a one-tap request, and exceptions are flagged with the reason.",
      },
    ],
  },
  {
    id: "support",
    label: "Customer Support",
    icon: "fa-headset",
    outcome:
      "Routine questions are answered instantly from your own knowledge base, and complex cases reach the right person with full context.",
    steps: [
      {
        type: "Trigger",
        title: "Ticket created",
        icon: "fa-bolt",
        detail:
          "A message arrives from email, chat, WhatsApp or your helpdesk.",
      },
      {
        type: "AI",
        title: "Classify and read tone",
        icon: "fa-wand-magic-sparkles",
        detail:
          "The AI detects intent, urgency and sentiment so every ticket starts in the right queue.",
      },
      {
        type: "AI",
        title: "Draft with RAG",
        icon: "fa-brain",
        detail:
          "A reply is drafted from your documents and past tickets, with sources attached.",
      },
      {
        type: "Logic",
        title: "Resolve or escalate",
        icon: "fa-code-branch",
        detail:
          "High-confidence answers are sent automatically. Everything else goes to an agent.",
      },
      {
        type: "Notify",
        title: "Human approves",
        icon: "fa-user-check",
        detail:
          "Sensitive replies wait for a person to review them before they leave the building.",
      },
    ],
  },
  {
    id: "reports",
    label: "Reporting and Insights",
    icon: "fa-chart-line",
    outcome:
      "Leadership gets a clear weekly narrative with the numbers behind it, without anyone building a spreadsheet.",
    steps: [
      {
        type: "Trigger",
        title: "Scheduled run",
        icon: "fa-clock",
        detail:
          "The workflow starts every morning, week or month, or on demand from a chat command.",
      },
      {
        type: "Action",
        title: "Pull the data",
        icon: "fa-database",
        detail:
          "Sales, finance and operations data are collected from APIs, databases and spreadsheets.",
      },
      {
        type: "AI",
        title: "Find the story",
        icon: "fa-wand-magic-sparkles",
        detail:
          "An LLM summarises trends, flags anomalies and explains what changed and why.",
      },
      {
        type: "Action",
        title: "Build the report",
        icon: "fa-chart-column",
        detail:
          "A dashboard, PDF or slide is generated using your brand and your metrics.",
      },
      {
        type: "Notify",
        title: "Deliver it",
        icon: "fa-paper-plane",
        detail:
          "The right people receive it in email, Slack or Teams, ready to act on.",
      },
    ],
  },
  {
    id: "hr",
    label: "HR and Onboarding",
    icon: "fa-user-plus",
    outcome:
      "New joiners have accounts, documents and a plan on day one, and HR stops chasing checklists.",
    steps: [
      {
        type: "Trigger",
        title: "Offer accepted",
        icon: "fa-bolt",
        detail:
          "Signing the offer letter starts the onboarding workflow automatically.",
      },
      {
        type: "Action",
        title: "Create accounts",
        icon: "fa-key",
        detail:
          "Email, Slack, HR and project tools are provisioned with the right access.",
      },
      {
        type: "AI",
        title: "Personalise the plan",
        icon: "fa-wand-magic-sparkles",
        detail:
          "An AI assistant builds a role-specific 30-60-90 day plan and learning path.",
      },
      {
        type: "Logic",
        title: "Assign the tasks",
        icon: "fa-code-branch",
        detail:
          "Tasks are sent to IT, the manager and the new joiner with reminders and deadlines.",
      },
      {
        type: "Notify",
        title: "Welcome them",
        icon: "fa-paper-plane",
        detail:
          "A friendly welcome message goes out with everything they need on day one.",
      },
    ],
  },
];
