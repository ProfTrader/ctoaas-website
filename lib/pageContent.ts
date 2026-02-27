/**
 * Page-level copy for each Feature, Solution, and Integration.
 * Each has: hero, overview, use cases (with flow), detail sections, CTA.
 */

export type UseCase = {
  title: string;
  situation: string;
  flow: string[];
  outcome: string;
};

export type DetailSection = {
  heading: string;
  body: string;
};

export type PageContent = {
  slug: string;
  title: string;
  metaDescription: string;
  hero: { headline: string; subline: string };
  overview: string;
  useCases: UseCase[];
  details?: DetailSection[];
  cta: { label: string; href: string };
};

// —— FEATURES (dashboard pillars) ——
export const featurePages: PageContent[] = [
  {
    slug: "dashboard",
    title: "Dashboard for features",
    metaDescription: "Single place to see and manage architecture, stack, reviews, deployments, and human support. Part of CTOaaS.",
    hero: {
      headline: "One place for your technical reality",
      subline: "See architecture, stack, reviews, deployments, and support — without digging through docs or Slack.",
    },
    overview:
      "The Features dashboard is the single place where your technical picture lives: what you’re building, how it’s structured, what’s deployed, and where to get help. No more scattered Notion pages or lost context.",
    useCases: [
      {
        title: "Onboarding a new dev or co-founder",
        situation: "Someone joins and needs to understand the stack, deployment flow, and who handles what.",
        flow: [
          "They open the dashboard and see the current architecture and stack in one view.",
          "Deployment and review rules are visible, so they know how to ship.",
          "Support and escalation paths (Slack, office hours) are clear.",
        ],
        outcome: "They’re productive faster and don’t rely on you to repeat the same story.",
      },
      {
        title: "Preparing for a release or investor check-in",
        situation: "You need a clear snapshot of what’s live, what’s in progress, and what’s blocked.",
        flow: [
          "You open the dashboard and see features and deployment status in one place.",
          "You filter or scroll to “in progress” and “blocked” to prioritize.",
          "You export or share a high-level view for stakeholders.",
        ],
        outcome: "You give an accurate update without last-minute scrambling.",
      },
      {
        title: "Reducing “where do we document that?” chaos",
        situation: "Standards and review rules are scattered across tools and people.",
        flow: [
          "Your team and CTOaaS align on one source of truth in the dashboard.",
          "Architecture, stack, and review rules stay updated and visible.",
          "AI and humans both use the same context, so recommendations stay consistent.",
        ],
        outcome: "Fewer conflicting answers and less duplicate work.",
      },
    ],
    details: [
      {
        heading: "What you see in the dashboard",
        body: "Architecture and stack overview, active deployments, review and quality rules, and links to human support (Slack, office hours). Everything is kept in sync so the dashboard reflects how you actually build and ship.",
      },
      {
        heading: "How it stays accurate",
        body: "We tie the dashboard to your workflow: when you change stack or process, the dashboard updates. Human verification on critical changes keeps it reliable so you can trust it for decisions.",
      },
    ],
    cta: { label: "See pricing", href: "/pricing" },
  },
  {
    slug: "data-visualization",
    title: "Data visualization",
    metaDescription: "Project state, progress, health, and metrics in one place. Know where you stand with CTOaaS.",
    hero: {
      headline: "See where your project stands",
      subline: "Progress, health, and metrics in one place — so you know what’s done, what’s blocked, and what’s next.",
    },
    overview:
      "Data visualization in CTOaaS turns your project state into clear views: progress, health, and key metrics. You see what’s done, what’s in flight, and what’s blocking — without jumping between tools.",
    useCases: [
      {
        title: "Weekly or monthly health check",
        situation: "You want to know if the project is on track and what’s at risk.",
        flow: [
          "You open the data views and see progress and health at a glance.",
          "You drill into “blocked” or “at risk” items to see causes and owners.",
          "You adjust priorities or unblock with the team using the same view.",
        ],
        outcome: "You catch risks early and keep stakeholders aligned with real data.",
      },
      {
        title: "Explaining status to a non-technical stakeholder",
        situation: "A founder or client wants a simple view of progress and blockers.",
        flow: [
          "You share or walk through the dashboard’s high-level progress view.",
          "Metrics and status are in plain language, not raw logs.",
          "You point to one place for “what’s done” and “what’s next.”",
        ],
        outcome: "They trust the numbers and you avoid back-and-forth status emails.",
      },
      {
        title: "Deciding what to fix or build next",
        situation: "You have limited time and need to prioritize.",
        flow: [
          "You see completion rates, bottlenecks, and outstanding to-dos in one view.",
          "You compare “in progress” vs “blocked” to see where help is needed.",
          "You align the team on the same view so everyone works from the same facts.",
        ],
        outcome: "You invest time in the right fixes and features.",
      },
    ],
    details: [
      {
        heading: "What we visualize",
        body: "Project and feature progress, health indicators, key metrics (e.g. deployment frequency, review turnaround), and blocking issues. Views are designed to be shareable and understandable by both technical and non-technical roles.",
      },
    ],
    cta: { label: "See pricing", href: "/pricing" },
  },
  {
    slug: "competition",
    title: "Competition identification",
    metaDescription: "Understand your competitive landscape so technical and product decisions are informed. CTOaaS.",
    hero: {
      headline: "Know your competitive landscape",
      subline: "Technical and product context on competitors so your stack and roadmap decisions are informed.",
    },
    overview:
      "Competition identification gives you a structured view of how others in your space build, ship, and position — so you can differentiate technically and avoid reinventing the wheel or missing obvious gaps.",
    useCases: [
      {
        title: "Choosing a technical direction or stack",
        situation: "You’re deciding between approaches and want to see what similar products do.",
        flow: [
          "You use the competition view to see how comparable products are built and scaled.",
          "You compare tradeoffs (e.g. speed vs cost, build vs buy) in your space.",
          "You align your choice with your positioning and resources.",
        ],
        outcome: "You make stack and architecture choices with context, not guesswork.",
      },
      {
        title: "Preparing for a sales or fundraising conversation",
        situation: "You need to articulate how you’re different from alternatives.",
        flow: [
          "You review the competitive snapshot in the dashboard.",
          "You pull out differentiators (technical and product) for your narrative.",
          "You prepare concise answers to “how are you different?” and “why this stack?”",
        ],
        outcome: "You sound informed and credible in high-stakes conversations.",
      },
      {
        title: "Scoping a new feature or product line",
        situation: "You’re considering a new feature and want to avoid duplicating or lagging competitors.",
        flow: [
          "You check how competitors handle similar capabilities.",
          "You see where you can differentiate or simplify.",
          "You scope the feature with clear “must have” vs “nice to have” based on the market.",
        ],
        outcome: "You build what matters and skip what doesn’t move the needle.",
      },
    ],
    details: [
      {
        heading: "What we track",
        body: "We focus on technical and product-relevant dimensions: stack, deployment approach, key features, and positioning. The view is kept up to date so you can rely on it for roadmap and positioning decisions.",
      },
    ],
    cta: { label: "See pricing", href: "/pricing" },
  },
  {
    slug: "ideation",
    title: "Ideation",
    metaDescription: "From raw ideas to scoped, build-ready opportunities. CTOaaS ideation support.",
    hero: {
      headline: "From idea to build-ready scope",
      subline: "Turn rough ideas into clear, scoped opportunities so you can build instead of brainstorm forever.",
    },
    overview:
      "Ideation in CTOaaS is the path from “we could do X” to “here’s what we’ll build first and why.” We help you shape, prioritize, and scope ideas so they’re ready for implementation — with AI and human verification.",
    useCases: [
      {
        title: "Turning a founder’s idea into a first version",
        situation: "The founder has a vision but no clear technical scope or order of work.",
        flow: [
          "You capture the idea and constraints (timeline, team, budget) in the dashboard.",
          "We help break it into phases and a first shippable scope.",
          "You get a clear “v1” definition and optional stack recommendations.",
        ],
        outcome: "You start building a defined v1 instead of chasing moving targets.",
      },
      {
        title: "Choosing between multiple good ideas",
        situation: "You have several possible features or products and limited capacity.",
        flow: [
          "You list options and we help score them (impact, effort, fit with strategy).",
          "You see a prioritized shortlist with rough effort and dependencies.",
          "You pick the first one or two to scope in detail and schedule.",
        ],
        outcome: "You commit to a small set of bets with clear rationale.",
      },
      {
        title: "Scoping an integration or partnership",
        situation: "A partner or client wants an integration; you need to size and prioritize it.",
        flow: [
          "You describe the integration and success criteria in the ideation flow.",
          "We help outline technical approach, scope, and risks.",
          "You get a scoped “yes we can do this” or “here’s what we’d do first” with clear next steps.",
        ],
        outcome: "You give a credible answer and a clear path to delivery.",
      },
    ],
    details: [
      {
        heading: "How ideation works",
        body: "You bring ideas and context; we help structure them into phases, scope, and priorities. Outputs are build-ready descriptions you can hand to your team or use in the rest of the dashboard (e.g. to-dos, features). Human verification keeps scope realistic and aligned with your goals.",
      },
    ],
    cta: { label: "See pricing", href: "/pricing" },
  },
  {
    slug: "issues-and-todos",
    title: "Issues and to-dos, everyone informed",
    metaDescription: "Technical issues and to-dos visible to the whole team. No one out of the loop with CTOaaS.",
    hero: {
      headline: "Everyone on the same page",
      subline: "Technical issues and to-dos in one place so the whole team sees what’s done, what’s next, and what’s blocked.",
    },
    overview:
      "Issues and to-dos in CTOaaS are visible to everyone who needs them. No more “I didn’t know that was blocking us” or duplicate work. Status, owners, and next steps stay in one place and stay current.",
    useCases: [
      {
        title: "Keeping remote or async teams aligned",
        situation: "People work in different time zones or part-time; context gets lost.",
        flow: [
          "All technical issues and to-dos live in the dashboard with owners and status.",
          "Anyone can see what’s in progress, blocked, or due next.",
          "Updates are visible to everyone so there’s no “I thought you were doing that.”",
        ],
        outcome: "Fewer surprises and less rework; everyone works from the same list.",
      },
      {
        title: "Running a smooth handoff to a contractor or new hire",
        situation: "You’re bringing someone in and need to show them what’s open and what’s priority.",
        flow: [
          "You point them to the dashboard’s issues and to-dos view.",
          "They see current priorities, owners, and blockers in one place.",
          "They pick up work without you having to write a long handoff doc.",
        ],
        outcome: "Faster ramp and fewer missed items.",
      },
      {
        title: "Preparing for a sprint or planning meeting",
        situation: "You need a single source of truth for what’s done and what’s next.",
        flow: [
          "You open the dashboard and filter by status (e.g. blocked, in progress, done).",
          "You use the same view in the meeting so everyone discusses the same list.",
          "You update status and owners in one place so the dashboard stays the source of truth.",
        ],
        outcome: "Shorter meetings and clearer commitments.",
      },
    ],
    details: [
      {
        heading: "What we track",
        body: "Technical issues, to-dos, owners, status, and optional due dates. The list is tied to your workflow so it stays up to date. You can sync with your existing tools where we support it, or use the dashboard as the main list.",
      },
    ],
    cta: { label: "See pricing", href: "/pricing" },
  },
  {
    slug: "human-touch",
    title: "Human touch",
    metaDescription: "Exclusive support, Slack access, office hours. Real people when you need them. CTOaaS.",
    hero: {
      headline: "Real people when you need them",
      subline: "Exclusive support, Slack access, and office hours — so you get the optimized path without going it alone.",
    },
    overview:
      "Human touch is how CTOaaS stays practical: real people for support, Slack for quick questions, and office hours for deeper architecture and process discussions. You get AI speed with human safety and accountability.",
    useCases: [
      {
        title: "Getting unstuck without burning hours on research",
        situation: "You’re blocked on a technical or process decision and don’t want to spin.",
        flow: [
          "You ask in Slack or via support with context and what you’ve already tried.",
          "You get a direct answer or a short call to unblock.",
          "The answer is reflected in the dashboard so the next person benefits.",
        ],
        outcome: "You move forward quickly instead of tinkering alone.",
      },
      {
        title: "Having a recurring “technical sanity check”",
        situation: "You want a regular slot to review architecture, priorities, or process.",
        flow: [
          "You join office hours (Pro/Max) or book a check-in (Max).",
          "You bring your current challenges and get structured feedback.",
          "You leave with clear next steps and optional updates in the dashboard.",
        ],
        outcome: "You avoid drift and catch issues before they become fires.",
      },
      {
        title: "Onboarding and staying aligned with your technical lead",
        situation: "You want a single point of contact for direction and escalation.",
        flow: [
          "You’re introduced to your channel and, on higher plans, your dedicated contact.",
          "You use the same channel for questions, decisions, and escalations.",
          "You get consistent context and fewer “who do I ask?” moments.",
        ],
        outcome: "You have a clear technical backstop and a single thread of context.",
      },
    ],
    details: [
      {
        heading: "What you get by plan",
        body: "Mini: async support with clear SLA and optional community. Pro: shared Slack channel, onboarding call, office hours. Max: dedicated Slack or DM, success check-ins, and priority support. All plans get human verification on critical decisions.",
      },
    ],
    cta: { label: "See pricing", href: "/pricing" },
  },
];

// —— SOLUTIONS (what we offer) ——
export const solutionPages: PageContent[] = [
  {
    slug: "dashboard-visibility",
    title: "Dashboard & visibility",
    metaDescription: "One dashboard for your technical reality: features, data, competition, ideation, to-dos. CTOaaS.",
    hero: {
      headline: "One dashboard for your technical reality",
      subline: "Features, data, competition, ideation, and to-dos in one place — so you see everything that matters.",
    },
    overview:
      "Dashboard & visibility is the solution of having a single place where your technical picture lives. No more scattered tools or tribal knowledge; one source of truth that your team and our AI both use.",
    useCases: [
      {
        title: "New lead or co-founder needs the full picture",
        situation: "Someone needs to understand the product, stack, and process quickly.",
        flow: [
          "They open the dashboard and see architecture, stack, and key metrics.",
          "They see deployment and review rules and where to get help.",
          "They’re productive without you having to repeat the same story.",
        ],
        outcome: "Faster onboarding and consistent context for everyone.",
      },
      {
        title: "Investor or stakeholder asks for a status update",
        situation: "You need to show progress and health without digging through multiple tools.",
        flow: [
          "You open the dashboard and use the high-level progress and health views.",
          "You share or present from one place with real data.",
          "You answer follow-ups with the same source of truth.",
        ],
        outcome: "Credible, up-to-date updates in minutes.",
      },
    ],
    details: [
      {
        heading: "What’s in the dashboard",
        body: "Architecture and stack, feature and deployment status, progress and health metrics, competition snapshot, ideation and scoped opportunities, issues and to-dos with owners, and links to human support (Slack, office hours).",
      },
    ],
    cta: { label: "See pricing", href: "/pricing" },
  },
  {
    slug: "technical-direction",
    title: "Technical direction",
    metaDescription: "Clear technical direction from day one. Stack, architecture, and priorities without the fire drills. CTOaaS.",
    hero: {
      headline: "Clear technical direction from day one",
      subline: "Stack, architecture, and priorities defined so you build instead of experiment forever.",
    },
    overview:
      "Technical direction is the solution of having a defined path: what to build with, how to structure it, and in what order. We help you get there with AI and human verification so choices are consistent and explainable.",
    useCases: [
      {
        title: "Starting a new product or greenfield project",
        situation: "You have an idea but no clear stack or architecture.",
        flow: [
          "You describe goals, constraints, and team in the dashboard.",
          "We propose stack, architecture, and a first phase of work.",
          "You get a documented direction you can follow and iterate on.",
        ],
        outcome: "You start building on a solid base instead of trial and error.",
      },
      {
        title: "Pivoting or scaling without chaos",
        situation: "You’re growing or changing direction and need to adapt the technical foundation.",
        flow: [
          "You share current state and target state (scale, new features, new team).",
          "We help outline migration or evolution steps and risks.",
          "You get a phased plan so you can move without big-bang rewrites.",
        ],
        outcome: "Controlled evolution instead of reactive fire-fighting.",
      },
    ],
    details: [
      {
        heading: "How we define direction",
        body: "We combine your goals and constraints with our view of your competitive and technical context. Output is a clear, documented direction — stack, architecture, and priorities — with human verification so it’s realistic and actionable.",
      },
    ],
    cta: { label: "See pricing", href: "/pricing" },
  },
  {
    slug: "ideation-to-scope",
    title: "Ideation to scope",
    metaDescription: "From rough ideas to build-ready scope. CTOaaS ideation and scoping support.",
    hero: {
      headline: "From rough ideas to build-ready scope",
      subline: "Shape, prioritize, and scope ideas so you can build instead of brainstorm forever.",
    },
    overview:
      "Ideation to scope is the solution of turning “we could do X” into “here’s what we’ll build first and why.” We help you shape, prioritize, and define scope so it’s ready for implementation.",
    useCases: [
      {
        title: "Turning a founder’s vision into v1",
        situation: "The vision is clear but the first shippable scope is not.",
        flow: [
          "You capture the idea and constraints in the ideation flow.",
          "We help break it into phases and a concrete v1 scope.",
          "You get a clear definition and optional stack or timeline guidance.",
        ],
        outcome: "A defined v1 and a path to ship.",
      },
      {
        title: "Choosing what to build next",
        situation: "You have several good options and limited capacity.",
        flow: [
          "You list options; we help score impact, effort, and fit.",
          "You get a prioritized shortlist with rough effort and dependencies.",
          "You pick one or two to scope in detail and schedule.",
        ],
        outcome: "Clear priorities and less thrashing.",
      },
    ],
    details: [
      {
        heading: "What you get",
        body: "Structured ideation and scoping with AI and human verification. Outputs are build-ready descriptions you can hand to your team and tie to the rest of the dashboard (features, to-dos).",
      },
    ],
    cta: { label: "See pricing", href: "/pricing" },
  },
  {
    slug: "code-review-architecture",
    title: "Code review & architecture",
    metaDescription: "Code review and architecture beyond PRs. Full stack, deployment, testing. Human verification. CTOaaS.",
    hero: {
      headline: "Code review and architecture, beyond PRs",
      subline: "Architecture, stack, deployment, and testing — with a human CTO verifying critical decisions.",
    },
    overview:
      "Code review & architecture is the solution of getting thorough technical review and guidance: not just PR feedback, but architecture, stack choices, deployment, and testing. Every critical decision is verified by a human.",
    useCases: [
      {
        title: "Raising the bar before a launch or fundraise",
        situation: "You want confidence that your code and architecture are solid.",
        flow: [
          "You share key repos, architecture, and deployment approach.",
          "We review and provide feedback on structure, risks, and gaps.",
          "You get a clear list of improvements and optional follow-up reviews.",
        ],
        outcome: "You ship or present with confidence.",
      },
      {
        title: "Keeping a distributed team aligned on quality",
        situation: "Multiple people ship; you want consistent standards and fewer surprises.",
        flow: [
          "We help define or refine review rules and standards in the dashboard.",
          "Reviews reference the same standards so feedback is consistent.",
          "You use the dashboard to see what’s been reviewed and what’s pending.",
        ],
        outcome: "Consistent quality and fewer “how did that get in?” moments.",
      },
    ],
    details: [
      {
        heading: "What we cover",
        body: "Architecture and structure, stack and dependency choices, deployment and ops, testing and quality. We go beyond single-PR review so the whole system stays coherent. Human verification is on every critical decision.",
      },
    ],
    cta: { label: "See pricing", href: "/pricing" },
  },
  {
    slug: "mcp-api-design",
    title: "MCP & API design",
    metaDescription: "Structured API and MCP-friendly workflows for your AI tools. Consistent, reviewable technical guidance. CTOaaS.",
    hero: {
      headline: "MCP and API design for AI and tools",
      subline: "Structured API and MCP-friendly workflows so your AI tools get consistent, reviewable technical guidance.",
    },
    overview:
      "MCP & API design is the solution of giving your AI agents and tools a clear, consistent way to get technical guidance. We help you design and document APIs and MCP workflows so they’re maintainable and human-reviewable.",
    useCases: [
      {
        title: "Connecting AI agents to your technical context",
        situation: "You use agents that need to follow your stack and standards.",
        flow: [
          "You define your technical context and rules in the dashboard.",
          "We help design API or MCP surfaces so agents get consistent guidance.",
          "You get a documented, reviewable setup that stays in sync with your stack.",
        ],
        outcome: "Agents that follow your rules instead of generic defaults.",
      },
      {
        title: "Exposing a stable API for partners or internal tools",
        situation: "Partners or internal tools need a clear, versioned API.",
        flow: [
          "You describe use cases and constraints; we help design the API surface.",
          "We outline versioning, errors, and docs so it’s maintainable.",
          "You get a design you can implement and evolve with confidence.",
        ],
        outcome: "A clear API contract and a path to scale usage.",
      },
    ],
    details: [
      {
        heading: "What we deliver",
        body: "API and MCP design that fits your stack and tools. Workflows are structured so both AI and humans can use and review them. We keep designs aligned with your single source of truth in the dashboard.",
      },
    ],
    cta: { label: "Contact for API access", href: "/contact" },
  },
  {
    slug: "security-compliance",
    title: "Security & compliance",
    metaDescription: "Security review, compliance checklist, data handling. Without a full-time CTO. CTOaaS.",
    hero: {
      headline: "Security and compliance without a full-time CTO",
      subline: "Security review, compliance checklist, and data handling guidance so you’re ready for customers and audits.",
    },
    overview:
      "Security & compliance is the solution of getting security and compliance guidance tailored to your product and stage. We help you understand risks, fill gaps, and document your approach — without hiring a full-time security lead.",
    useCases: [
      {
        title: "Preparing for a first enterprise or regulated customer",
        situation: "A customer asks for a security questionnaire or compliance evidence.",
        flow: [
          "You share your product, data flows, and current practices.",
          "We help you complete a security review and compliance checklist.",
          "You get a clear list of gaps and a prioritized remediation path.",
        ],
        outcome: "You answer with confidence and know what to fix first.",
      },
      {
        title: "Designing data handling and privacy",
        situation: "You’re storing or processing sensitive data and need a clear approach.",
        flow: [
          "You describe data types, flows, and jurisdictions.",
          "We help outline data handling, retention, and privacy measures.",
          "You get documented practices you can share with customers and auditors.",
        ],
        outcome: "A defensible approach and less ad-hoc handling.",
      },
    ],
    details: [
      {
        heading: "What we cover",
        body: "Security review (architecture, access, dependencies), compliance checklist (e.g. SOC2, GDPR-relevant controls), and data handling guidance. Outputs are actionable and aligned with your stage so you’re not over- or under-investing.",
      },
    ],
    cta: { label: "See marketplace", href: "/marketplace#security" },
  },
  {
    slug: "fundraising-support",
    title: "Fundraising support",
    metaDescription: "Technical narrative, demo prep, data room support. Your technical co-pilot for fundraising. CTOaaS.",
    hero: {
      headline: "Technical co-pilot for fundraising",
      subline: "Technical narrative, demo prep, and data room support so you tell your story clearly and credibly.",
    },
    overview:
      "Fundraising support is the solution of having a technical backstop for your raise: narrative, demos, and data room. We help you articulate what you’ve built, how it works, and what’s next — so investors get a clear picture.",
    useCases: [
      {
        title: "Building the technical narrative for the deck",
        situation: "You need to explain your tech and roadmap in a way investors understand.",
        flow: [
          "You share your product, stack, and roadmap; we help shape the narrative.",
          "You get clear, concise technical slides and talking points.",
          "You align the story with your actual architecture and plans.",
        ],
        outcome: "A credible technical story that matches your product.",
      },
      {
        title: "Preparing for technical due diligence",
        situation: "An investor wants to dig into your code, architecture, or security.",
        flow: [
          "We help you organize a data room: architecture, key repos, security, and runbooks.",
          "We outline likely questions and how to answer them.",
          "You go into DD with a clear structure and no last-minute scrambling.",
        ],
        outcome: "Smooth due diligence and fewer surprises.",
      },
    ],
    details: [
      {
        heading: "What we provide",
        body: "Technical narrative and deck support, demo prep and talking points, and data room structure and Q&A prep. All tied to your real stack and dashboard so the story is accurate and defensible.",
      },
    ],
    cta: { label: "See marketplace", href: "/marketplace#fundraising" },
  },
];

// —— INTEGRATIONS (MCP, API, ecosystem) ——
export const integrationPages: PageContent[] = [
  {
    slug: "mcp-api",
    title: "MCP & API",
    metaDescription: "Structured API and MCP-friendly workflows so your AI tools get consistent, reviewable technical guidance. CTOaaS.",
    hero: {
      headline: "MCP and API for AI and tools",
      subline: "Structured API and MCP-friendly workflows so your agents and tools get consistent, reviewable technical guidance.",
    },
    overview:
      "Our MCP and API integration lets your AI agents and internal tools consume CTOaaS context and guidance in a structured way. You get a single, versioned surface that stays in sync with your dashboard and is designed for both automation and human review.",
    useCases: [
      {
        title: "Agents that follow your technical standards",
        situation: "You use AI agents for code or docs and want them to use your stack and rules.",
        flow: [
          "You configure your technical context and standards in the dashboard.",
          "Agents call our API or MCP to get guidance and constraints.",
          "Output stays consistent with your architecture and review rules.",
        ],
        outcome: "Agents that build and suggest in line with your reality.",
      },
      {
        title: "Internal tools with one source of truth",
        situation: "Your internal tools need to know current stack, status, or to-dos.",
        flow: [
          "Your tools call our API for features, to-dos, or competition data.",
          "They display or act on the same data as the dashboard.",
          "You avoid maintaining duplicate context in every tool.",
        ],
        outcome: "One source of truth across dashboard and tools.",
      },
      {
        title: "CI/CD or deployment checks",
        situation: "You want gates that enforce standards before deploy.",
        flow: [
          "Your pipeline calls our API to validate stack, review status, or checklist.",
          "Builds only proceed when criteria are met.",
          "You get automated enforcement without custom scripts everywhere.",
        ],
        outcome: "Consistent quality and fewer manual checks.",
      },
    ],
    details: [
      {
        heading: "What we expose",
        body: "Structured endpoints for technical context, standards, review rules, and optional status (features, to-dos). Responses are designed for both AI consumption and human readability. All changes are reviewable and tied to your dashboard.",
      },
      {
        heading: "Getting access",
        body: "API and MCP access are available on Pro and Max plans. Contact us for documentation, keys, and rate limits.",
      },
    ],
    cta: { label: "Contact for API access", href: "/contact" },
  },
  {
    slug: "payments-billing",
    title: "Payments & billing",
    metaDescription: "Stripe and billing integrations. CTOaaS guidance for payments and subscription flows.",
    hero: {
      headline: "Payments and billing integration",
      subline: "Guidance and patterns for Stripe and billing so you ship subscription and payment flows without reinventing the wheel.",
    },
    overview:
      "We help you integrate payments and billing (e.g. Stripe) in line with your stack and product. From subscription flows to invoicing and tax, we provide patterns and review so your implementation is correct and maintainable.",
    useCases: [
      {
        title: "Adding subscriptions to your product",
        situation: "You’re adding a paid tier and need a clear subscription flow.",
        flow: [
          "You describe your product and pricing model in the dashboard.",
          "We recommend or review your Stripe (or similar) setup and webhook handling.",
          "You get a clear implementation path and optional code review.",
        ],
        outcome: "A subscription flow that works and is auditable.",
      },
      {
        title: "Handling invoices and tax correctly",
        situation: "You need to invoice customers and handle tax and compliance.",
        flow: [
          "You share your regions and customer types.",
          "We help you design invoice and tax logic (Stripe Tax or equivalent).",
          "You implement with clear rules and fewer “why did we charge that?” bugs.",
        ],
        outcome: "Correct invoicing and tax with less custom logic.",
      },
    ],
    details: [
      {
        heading: "What we cover",
        body: "Subscription and one-time payment design, webhook and event handling, invoice and tax setup, and secure handling of keys and customer data. We align with your stack (e.g. Next.js, serverless) so the implementation fits your architecture.",
      },
    ],
    cta: { label: "See marketplace", href: "/marketplace#integrations" },
  },
  {
    slug: "analytics-observability",
    title: "Analytics & observability",
    metaDescription: "Analytics and monitoring guidance. CTOaaS for product and technical observability.",
    hero: {
      headline: "Analytics and observability",
      subline: "Guidance for product analytics and technical monitoring so you know how your product performs and how users behave.",
    },
    overview:
      "We help you add analytics and observability in a structured way: what to measure, how to instrument, and how to avoid noise. From product events to errors and performance, you get patterns that fit your stack and stage.",
    useCases: [
      {
        title: "Instrumenting a new product or feature",
        situation: "You’re launching and need to know what to track.",
        flow: [
          "You describe your product and key actions; we recommend events and properties.",
          "You implement with a clear schema (e.g. segment, posthog, or custom).",
          "You get a baseline so you can iterate with data.",
        ],
        outcome: "Useful analytics from day one without over-tracking.",
      },
      {
        title: "Setting up errors and performance monitoring",
        situation: "You want to know when things break or slow down.",
        flow: [
          "We help you choose and configure error and performance tooling.",
          "You connect your stack (e.g. Vercel, Sentry, DataDog) and define alerts.",
          "You get a monitoring setup that matches your deployment and team size.",
        ],
        outcome: "You catch issues before users do.",
      },
    ],
    details: [
      {
        heading: "What we cover",
        body: "Product analytics (events, funnels, retention), error tracking and alerting, and performance monitoring. We keep instrumentation consistent with your dashboard so you can correlate “what we built” with “how it’s doing.”",
      },
    ],
    cta: { label: "See pricing", href: "/pricing" },
  },
];

// Helpers
export function getFeatureBySlug(slug: string): PageContent | undefined {
  return featurePages.find((p) => p.slug === slug);
}

export function getSolutionBySlug(slug: string): PageContent | undefined {
  return solutionPages.find((p) => p.slug === slug);
}

export function getIntegrationBySlug(slug: string): PageContent | undefined {
  return integrationPages.find((p) => p.slug === slug);
}
