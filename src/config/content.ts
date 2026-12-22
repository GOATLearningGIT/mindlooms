/**
 * Long-form content that is reused across the landing page and dedicated routes.
 * Mindlooms Property is available for demos and guided onboarding. Immersive 3D projects are taken on inquiry. No pricing,
 * delivery guarantees, client names or statistics appear here (none are confirmed).
 */

export const principles = [
  {
    title: "Product-first thinking",
    text: "We build proprietary products and maintain them over time. That discipline, from roadmaps to real users, shapes every project we take on.",
  },
  {
    title: "Engineering-led decisions",
    text: "Architecture, data models and trade-offs are chosen on technical merit, then explained in plain language.",
  },
  {
    title: "Intelligent automation",
    text: "Automation goes where it removes repetitive work or errors. People stay in control of the decisions that matter.",
  },
  {
    title: "Design in the details",
    text: "Typography, motion and interaction are designed deliberately, then tested on real devices, including mid-range Android phones.",
  },
  {
    title: "Business-oriented problem solving",
    text: "We ask where enquiries fall through, which tasks slow people down and what would help them decide.",
  },
  {
    title: "Scalable architecture",
    text: "Foundations that can carry a second society, a tenth project or a new market without a rewrite.",
  },
  {
    title: "Long-term technology value",
    text: "Maintainable code, documentation and clear ownership, so what we build keeps paying back long after launch.",
  },
] as const;

export const commitments = [
  { title: "Status is always labelled", text: "Concepts, prototypes and planned capabilities are marked as exactly that." },
  { title: "No borrowed credibility", text: "No client logos, testimonials or statistics that we cannot stand behind." },
  { title: "Inquiries reach the builders", text: "Every inquiry is read by the team that would be building the work." },
] as const;

export const processSteps = [
  {
    n: "01",
    title: "Discover",
    text: "We trace one task from start to finish with the people who do it. Where do they wait, repeat work or lose information?",
    gets: ["Shared definition of the problem", "Users, constraints and success measures", "Clear recommendation on scope"],
  },
  {
    n: "02",
    title: "Design & Engineer",
    text: "We map the screens, connect them to the data and build a working flow you can try.",
    gets: ["Information architecture and visual direction", "Working software and automation", "Documentation for long-term ownership"],
  },
  {
    n: "03",
    title: "Refine & Evolve",
    text: "We watch people use the product, check it across devices and use what we learn to plan the next release.",
    gets: ["Performance, accessibility and device checks", "Fixes based on user feedback", "Roadmap that follows what you learn"],
  },
] as const;

export const faqs = [
  {
    q: "What does Mindlooms build?",
    a: "Mindlooms (also written Mind Looms) is an India-origin technology company based in Mumbai. We build proprietary software products, starting with a society management platform, alongside interactive 3D websites and digital experiences for real estate developers and ambitious businesses.",
  },
  {
    q: "Who is Mindlooms Property for, and how can we get started?",
    a: "Residential societies and their committees, property managers, developers, security staff and residents, starting in Mumbai with expansion across India. Mindlooms Property is available for demonstrations and guided onboarding.",
  },
  {
    q: "What makes an immersive 3D website different?",
    a: "Instead of static brochure pages, visitors move through the property via a cinematic exterior, camera moves, amenities and interactive hotspots, ending in a clear enquiry step built with WebGL and accessible fallbacks.",
  },
  {
    q: "Where is Mindlooms based?",
    a: "Mindlooms is headquartered in Ghatkopar West, Mumbai, Maharashtra, India, and works with societies, developers and businesses across India.",
  },
  {
    q: "How does a project begin?",
    a: "With a conversation. Tell us what you are building, improving or imagining using the inquiry form. We follow up to understand goals and constraints, then propose a sensible next step.",
  },
] as const;

export const platformModules = [
  { name: "Society administration", text: "Committees, members, roles, documents and decisions in one governed workspace." },
  { name: "Visitor and gate management", text: "Pre-approved entries, guest passes and an auditable log at the gate." },
  { name: "Security operations", text: "Guard workflows, patrol checkpoints, alerts and incident records." },
  { name: "Accounting and finance", text: "Maintenance billing, collections, expenses and committee-ready summaries." },
  { name: "Maintenance and complaints", text: "Requests routed by category and priority, tracked until they are resolved." },
  { name: "Resident communication", text: "Notices, polls and conversations, delivered where residents actually look." },
  { name: "Intelligent automation", text: "Rules that route, remind and escalate so routine work does not need chasing." },
  { name: "Hardware and access control", text: "Integrations with gates, boom barriers, intercoms and access devices." },
  { name: "Developer and property tools", text: "Multi-property oversight, handover and post-possession management." },
] as const;

export const realEstateProducts = [
  {
    code: "01",
    name: "Mindlooms Sales",
    category: "Property sales & marketing system",
    status: "Specification · pilot scoping",
    audience: "Developer sales & marketing teams, agencies",
    outcome: "Turn digital property discovery into structured, trackable enquiries, site visits, reservations and bookings.",
    modules: [
      "Project showroom CMS & interactive unit inventory",
      "3D showcase, virtual tours & floor plan comparisons",
      "Unified lead inbox, duplicate detection & CRM pipeline",
      "Campaign attribution & omnichannel templates",
      "Site visit scheduling, exclusive holds & versioned quotes",
      "Channel partner portal, attribution & commission tracking",
    ],
    href: "/experiences",
    ctaLabel: "Explore 3D showroom",
  },
  {
    code: "02",
    name: "Mindlooms Develop",
    category: "Project & homebuyer lifecycle system",
    status: "Specification · pilot scoping",
    audience: "Developers & redevelopment operators",
    outcome: "One operational record from land intake and redevelopment obligations through construction, possession and warranty.",
    modules: [
      "Redevelopment member register, entitlements & agreements",
      "Obligation ledger & displacement rent schedules",
      "Construction milestones, daily site reports & drawings",
      "Buyer onboarding, payment plan & demand visibility",
      "Quality inspections, defect register & rectification",
      "Digital possession handover, property passport & warranty",
    ],
    href: "/contact?interest=society-management",
    ctaLabel: "Discuss a pilot",
  },
  {
    code: "03",
    name: "Mindlooms Property",
    category: "Society & property management system",
    status: "Flagship · available for demos",
    audience: "Societies, property managers, developers & facility operators",
    outcome: "Reliable day-to-day community operations, resident services, visitor/gate security, billing and asset maintenance.",
    modules: [
      "Community setup, owner/tenant lifecycle & move-in/out",
      "Resident app, notices, governance, polls & digital forms",
      "Visitor, delivery, parcel & offline-capable gate security",
      "Complaints, SLA routing, amenities & parking bookings",
      "Maintenance billing, payment gateways & society accounting",
      "Assets, preventive AMC, leasing & portfolio dashboards",
    ],
    href: "/products/society-management",
    ctaLabel: "Explore Mindlooms Property",
  },
  {
    code: "04",
    name: "Mindlooms ERP",
    category: "Real estate enterprise resource planning",
    status: "Planned · enterprise phase",
    audience: "Medium & large developers and portfolio operators",
    outcome: "Control over organizational finances, project budgets, procurement, materials, contractor billing and treasury.",
    modules: [
      "Multi-entity chart of accounts, GL & maker-checker close",
      "Project accounting, budgets & commitment control",
      "Procure-to-pay: requisitions, RFQs, POs & 3-way match",
      "Materials, site stores, stock transfers & valuation",
      "Contractor RA bills, measurements & retention tracking",
      "AP/AR, bank reconciliation, fixed assets & tax compliance",
    ],
    href: "/contact?interest=business-software",
    ctaLabel: "Register enterprise interest",
  },
] as const;

/** Software development services: shared by /services, its schema and /llms.txt. */
export const services = [
  {
    name: "Custom software development",
    text: "Business software built around how your team actually works: internal tools, portals, dashboards and workflow systems, with documentation for long-term ownership.",
  },
  {
    name: "SaaS product development",
    text: "From first specification to a multi-tenant product in production. We build and run our own SaaS platform, Mindlooms Property, so we design for real users, billing and scale from day one.",
  },
  {
    name: "AI and intelligent automation",
    text: "Automation and AI features placed where they remove repetitive work or errors: routing, reminders, document handling and decision support, with people kept in control.",
  },
  {
    name: "Web application development",
    text: "Fast, accessible web applications and premium corporate websites, tested on real devices including mid-range Android phones.",
  },
  {
    name: "Immersive 3D and WebGL websites",
    text: "Interactive architectural models, virtual property tours and scroll-driven 3D storytelling for real estate developers and ambitious brands.",
  },
  {
    name: "Cloud systems and integrations",
    text: "Scalable architecture, databases and integrations with CRMs, payment gateways, access-control hardware and existing business tools.",
  },
  {
    name: "Product design (UI/UX)",
    text: "Information architecture, interface and interaction design, and motion, designed deliberately and validated with the people who will use it.",
  },
  {
    name: "Real estate and property technology",
    text: "Society management, property sales, development lifecycle and ERP software for housing societies, property managers and developers.",
  },
] as const;

export const serviceFaqs = [
  {
    q: "What does Mindlooms do as a software development company?",
    a: "Mindlooms is a software development company in Mumbai, India. It designs and builds custom software, SaaS products, AI and automation systems, web applications and immersive 3D websites for businesses, startups and real estate developers.",
  },
  {
    q: "Why choose Mindlooms as a software development partner?",
    a: "Mindlooms builds and maintains its own software products, so client work gets the same product discipline: engineering-led architecture, design in the details, honest status labels and maintainable code. Every inquiry is read by the team that would build the work.",
  },
  {
    q: "Does Mindlooms build AI and automation solutions?",
    a: "Yes. Mindlooms adds AI and intelligent automation where it removes repetitive work or errors, such as routing requests, reminders, escalations and document handling, while people stay in control of important decisions.",
  },
  {
    q: "Which industries does Mindlooms work with?",
    a: "Mindlooms has deep focus in real estate and property technology, including housing societies, property managers and developers, and also builds custom software and websites for ambitious businesses across India.",
  },
  {
    q: "What technologies does Mindlooms use?",
    a: "Modern web and cloud technology including TypeScript, React, Next.js, Node.js, PostgreSQL, Three.js and WebGL, chosen per project on technical merit.",
  },
] as const;
