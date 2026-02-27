/**
 * CTOaaS website copy — plan-aligned content (Section 1–12).
 */

export const hero = {
  options: {
    a: {
      headline: "One dashboard. Your technical reality, competition, and to-dos.",
      subline:
        "See your features, visualize your data, identify competition, shape ideation, keep everyone informed — with AI and human verification.",
    },
    b: {
      headline: "Stop tinkering. Start shipping.",
      subline:
        "Without a CTO you're burning tokens, testing agents, and fighting fires. With CTOaaS you get direction, clarity, and a dashboard so you actually ship.",
    },
    c: {
      headline: "Ship like you have a CTO. Without the fire drills.",
      subline:
        "One dashboard, clear technical identity, less token burn — so you're building, not troubleshooting.",
    },
  },
  primaryCta: "Start free trial",
  secondaryCta: "Get a demo",
  trustLine: "No credit card · 14-day trial",
  trustLineAlt: "Optimized path. No hassles.",
};

export const tinkering = {
  headline: "Stop tinkering. Start shipping.",
  subline: "The optimized path. No hassles.",
  withoutCto: {
    title: "Without a CTO (tinkering path)",
    points: [
      "Endless troubleshooting and testing; you're the one debugging.",
      "API / token burn — trying APIs and models, burning budget to find what works.",
      "Testing AI agents to find what suits your needs — trial and error with agents and tools.",
      "Technical identity — figuring out positioning, stack, and who does what, alone.",
      "Result: You're always fixing the fire instead of shipping. Reactive, costly, slow.",
    ],
  },
  withCtoaas: {
    title: "With CTOaaS (optimized path, no hassles)",
    points: [
      "Clear technical direction from day one.",
      "Right APIs and agents chosen for your use case — less token burn.",
      "Technical identity and ownership defined.",
      "You actually ship — then iterate. Proactive, efficient.",
    ],
  },
};

export const featurePillars = [
  {
    title: "Dashboard for features",
    description:
      "Single place to see and manage architecture, stack, reviews, deployments, human support.",
  },
  {
    title: "Data visualization",
    description:
      "Project state, progress, health, metrics — always know where you stand.",
  },
  {
    title: "Competition identification",
    description:
      "Competitive landscape so technical and product decisions are informed.",
  },
  {
    title: "Ideation",
    description: "From raw ideas to scoped, build-ready opportunities.",
  },
  {
    title: "Issues and to-dos, everyone informed",
    description:
      "Technical issues and to-dos visible to the whole team; no one out of the loop.",
  },
  {
    title: "Human touch",
    description:
      "Exclusive support, Slack access, and real people when you need them. Optimized path — no constant troubleshooting or token burn.",
  },
];

export const plans = [
  {
    id: "mini",
    name: "Mini",
    tagline: "Entry: limited hours/scope. Async support with clear SLA.",
    for: "Solos and side projects. Optional Slack community.",
    price: "From $X/mo",
    features: [
      "Full dashboard access (features, data, competition, ideation, to-dos)",
      "Async support with clear SLA",
      "Optional Slack community",
      "AI + human verification on key decisions",
      "Best for: solos, side projects",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "Core CTOaaS: ideation, creation, deployment, testing; human verification.",
    for: "Slack (shared channel), onboarding call, office hours. Small teams and serious vibe coders.",
    price: "From $X/mo",
    features: [
      "Everything in Mini",
      "Shared Slack channel",
      "Onboarding call + office hours",
      "Ideation, creation, deployment, testing",
      "Human verification on critical work",
      "Best for: small teams, serious builders",
    ],
  },
  {
    id: "max",
    name: "Max",
    tagline: "Full partnership: more hours, exclusive/priority human support.",
    for: "Dedicated Slack channel or DM, success check-ins. Agencies and funded startups.",
    price: "From $X/mo",
    features: [
      "Everything in Pro",
      "Dedicated Slack channel or DM",
      "More hours, priority support",
      "Success check-ins",
      "Best for: agencies, funded startups",
    ],
  },
];

export const marketplacePackages = [
  {
    id: "security",
    name: "Security & compliance",
    outcomes: ["Security review", "Compliance checklist", "Data handling"],
    price: "From $X",
  },
  {
    id: "scale",
    name: "Scale & performance",
    outcomes: ["Scaling review", "DB and API optimization"],
    price: "From $X",
  },
  {
    id: "integrations",
    name: "Integrations",
    outcomes: ["MCP setup", "API design", "Stripe, analytics, etc."],
    price: "From $X",
  },
  {
    id: "launch",
    name: "Launch",
    outcomes: ["Pre-launch checklist", "Deployment pipeline", "Monitoring"],
    price: "From $X",
  },
  {
    id: "fundraising",
    name: "Fundraising",
    outcomes: ["Technical narrative", "Demo prep", "Data room support"],
    price: "From $X",
  },
];

/** Concise list of solutions we offer (for nav dropdown) */
export const solutionsOffered = [
  "Dashboard & visibility",
  "Technical direction",
  "Ideation to scope",
  "Code review & architecture",
  "MCP & API design",
  "Security & compliance",
  "Fundraising support",
];

export const personas = [
  "Vibe coder / no-code builder who needs a technical backstop",
  "AI creator (agents, apps, tools)",
  "Lawyer (legal tech, workflows, compliance)",
  "Vibe marketer / growth lead",
  "Social engineer / social media engineer",
  "Ad agency (client products, internal tools)",
  "Startup founder (pre-CTO)",
  "Indie hacker / solopreneur",
  "Product manager who owns technical outcomes",
];

export const outcomes = [
  "To ship instead of tinkering — stop troubleshooting, token burn, and fire-fighting; get the optimized path with no hassles",
  "One dashboard for my technical reality — features, data, and to-dos",
  "To visualize where my project stands and what's blocking",
  "To understand my competition so technical choices are informed",
  "Ideation support: from rough ideas to clear, buildable scope",
  "Everyone on my team informed on issues and to-dos (no surprises on the CTO side)",
  "Technical identity clear — which APIs, agents, and stack fit my needs without endless testing",
  "Code review and architecture beyond Greptile",
  "MCP/API design and routing for AI agents",
  "A technical co-pilot for fundraising (demos, docs, due diligence)",
  "Compliance and security without a full-time CTO",
];

export const faq = [
  {
    q: "What is CTOaaS?",
    a: "CTOaaS is a CTO-as-a-Service: a dashboard plus AI and human verification so you get full visibility on the technical side — features, data, competition, ideation, and issues/to-dos — without hiring a full-time CTO.",
  },
  {
    q: "Who is it for?",
    a: "Vibe coders, AI creators, lawyers, vibe marketers, social/social media engineers, ad agencies, startup founders, indie hackers, and product managers who need technical leadership and clarity.",
  },
  {
    q: "What's in the dashboard?",
    a: "One place for: dashboard for features, data visualization, competition identification, ideation support, and issues/to-dos so everyone is informed. Plus human touch (exclusive support, Slack, office hours) by plan.",
  },
  {
    q: "How does AI + human work?",
    a: "Every critical decision is double-checked by a human. You get AI speed with human safety and accountability — and a direct line (Slack, support, office hours) when you need it.",
  },
  {
    q: "What's the difference between tinkering on my own vs using CTOaaS?",
    a: "Without a CTO you're troubleshooting, burning tokens on APIs/agents, figuring out technical identity, and fixing fires. With CTOaaS you get the optimized path — direction, right tools, clarity — and you ship.",
  },
  {
    q: "How do I get help?",
    a: "By plan: Mini = async support with SLA; Pro = Slack (shared channel), onboarding call, office hours; Max = exclusive support, dedicated Slack or DM, success check-ins.",
  },
  {
    q: "Do I get Slack access?",
    a: "Pro gets shared channel; Max gets dedicated channel or DM. Mini can get optional community access.",
  },
];

export const testimonials = [
  {
    quote:
      "We stopped fire-fighting and started shipping. One place to see everything.",
    author: "Founder",
    role: "AI creator",
  },
  {
    quote: "Everyone's finally aligned on to-dos. No more surprises on the CTO side.",
    author: "Tech lead",
    role: "Startup",
  },
  {
    quote: "No more burning tokens figuring out which agent to use. The optimized path is real.",
    author: "Vibe coder",
    role: "Indie hacker",
  },
];

export const differentiation = {
  vsAlone:
    "Without a CTO you're troubleshooting, burning tokens, and fixing fires. We give you the optimized path — clear technical identity, right tools — so you ship instead of tinker.",
  vsGreptile:
    "More than PR review — we cover architecture, stack, deployment, and testing, with a human CTO verifying every critical decision.",
  mcpApi:
    "Structured API and MCP-friendly workflows so your AI tools get consistent, reviewable technical guidance.",
  ideationDeployment:
    "From first idea to production: scope, stack, implementation (including vibe coding), testing and deployment protocols.",
  singleSource:
    "One place for technical standards, review rules, and deployment checklists — your team and our AI stay aligned.",
};

export const nav = {
  home: "Home",
  solutions: "Solutions",
  features: "Features",
  pricing: "Pricing",
  marketplace: "Marketplace",
  integrations: "Integrations",
  security: "Security",
  about: "About",
  blog: "Blog",
  contact: "Contact",
  faq: "FAQ",
  demo: "Get a demo",
};

export const footer = {
  product: "Product",
  solutions: "Solutions",
  resources: "Resources",
  company: "Company",
  legal: "Legal",
  cta: "Ship instead of fighting fires.",
  tellCto: "Tell your co-founder about CTOaaS",
};
