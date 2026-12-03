/**
 * Content config for /sofi.
 * To make a new company page (e.g. /acorns): copy this file and themes/sofi.css,
 * edit the copies, and add a page HTML + rewrite in vercel.json.
 * Everything company-specific lives here or in the theme file. The renderer
 * (portfolio.js) has no SoFi-specific text in it.
 */
window.PORTFOLIO = {
  company: "SoFi",
  pageTitle: "Nathan Hamilton for SoFi",
  role: "Principal Product Manager",

  // Top nav
  photo: "/assets/profile.png",
  resume: {
    href: "/assets/Nathan%20Hamilton%20Resume%20Product%20Manager%20SoFi.pdf",
    file: "Nathan Hamilton Resume Product Manager SoFi.pdf",
    label: "Download resume",
  },
  aiPillLabel: "Ask Nathan AI",

  // Greeting
  greeting: "Good day, SoFi team",
  mission: "I build products that help people get their money right.",
  // PLACEHOLDER: Nathan to finalize these two pills.
  pills: [
    { icon: "briefcase", text: "10+ yrs consumer finance" },
    { icon: "coin", text: "$100M product builder" },
  ],

  // The big accordion (open by default)
  intro: {
    title: "Meet Nathan",
    subtitle: "",
    meta: "2:14",
    metaSub: "Video",
    // Self-hosted video: set src to the MP4 (e.g. "/assets/video/nathan-sofi.mp4" or a Vercel Blob URL)
    // and poster to a still frame. While src is null, a styled "coming soon" frame shows instead.
    video: { src: "/assets/video/nathan-sofi.mp4", poster: "/assets/video/nathan-sofi-poster.jpg", captions: "/assets/video/nathan-sofi.vtt", portrait: true, embedUrl: null, caption: "" },
  },

  // PLACEHOLDER: Nathan to finalize these four tiles.
  achievements: {
    title: "", // no heading; the link still shows
    link: { label: "See experience", target: "experience" },
    cards: [
      { label: "Product revenue", value: "$100M", sup: "+", sub: "0-to-1 consumer finance", chart: "columns", columns: [{ value: 0 }, { value: 1, label: "$100M" }] },
      { label: "Founder", value: "2x", unit: "exits", chart: "exits", exits: 2 },
      { label: "User LTV", value: "+119", sup: "%", sub: "Dividend Watch turnaround in under 12 months", chart: "line-step" },
      { label: "Trustpilot rating", value: "1→5", unit: "stars", sub: "Dividend Watch growth built on user trust", chart: "stars", from: 1, to: 5 },
    ],
  },

  // Skill bars: position is 0 (red, left) to 1 (green, right). No numbers are shown.
  skills: {
    title: "Skills",
    items: [
      { name: "0-to-1 consumer finance product", level: 0.93, note: "Owned 6-vertical roadmap spanning credit, banking, investing, mortgage, loans, and insurance" },
      { name: "Member-obsessed product", level: 0.93, note: "Deep focus on user research drives outcomes for users" },
      { name: "Owning P&L and business outcomes", level: 0.93, note: "Full P&L as a founder and at $100M+ scale" },
      { name: "Experimentation and metrics", level: 0.93, note: "Experimentation lead at 10M MAU scale" },
      { name: "AI-powered consumer products", level: 0.7, note: "Shipped LLM import and an AI copilot" },
      { name: "Technical and platform fluency", level: 0.8, note: "Owned CMS, attribution, testing platforms" },
      { name: "Regulated environments and compliance", level: 0.8, note: "Founding compliance lead, AI evals & guardrails" },
    ],
  },

  // Experience (content from the main site, product variant)
  experience: {
    title: "Experience",
    roles: [
      {
        title: "Head of Product & Growth",
        org: "Dividend Watch (NH82 Media)",
        years: "2022 – 2026",
        items: [
          "Acquired an investing SaaS with a 1-star Trustpilot rating. Took full P&L ownership and refocused the product around the core user — now consistently rated 5 stars with 39,000 users.",
          "Led a user research-grounded portfolio overhaul (8 features shipped, 3 sunset) sequenced around ICP re-engagement, completing the turnaround 50% ahead of forecast and enabling a profitable exit.",
          "Defined product roadmap spanning 3 stakeholder groups, delivering a turnaround 50% faster than forecasted and leading to a profitable exit.",
          "Increased trial-to-paid conversion from 28% to 73% by diagnosing drop-off through user surveys, analytics, and UX audits and rebuilding onboarding around TTV.",
          "Identified key 0 to 90-day retention levers and reduced churn from 11% to 5% partnering with engineering to prioritize data accuracy, API reliability, and user-requested feature updates.",
          "Identified pricing and feature portfolio opportunities, sequencing Pro tier feature releases and simplifying pricing to raise annual plan adoption from 40% to 85%, driving 119% LTV growth.",
          "Increased free-to-trial conversion from 8% to 15% through A/B testing pricing promos targeting behavioral and feature adoption user signals.",
          "Owned product lifecycle for AI-powered PDF portfolio import feature, using LLM document extraction to compress TTV to 2 minutes (80% improvement). Ran model training and golden dataset evals.",
          "Owned product lifecycle for a Claude-powered dividend investing copilot, including system prompt engineering, guardrail design for regulatory compliance, evals strategy, and direct API integration.",
          "Accelerated engineering velocity shipping 15+ lifecycle product updates leveraging AI-assisted engineering workflows (Cursor, Claude Code, Figma).",
        ],
      },
      {
        title: "Director, Product & Growth",
        org: "The Motley Fool",
        years: "2016 – 2022",
        items: [
          "Created and launched a 0-to-1 consumer finance product that grew to $100M+ revenue. Built and led the founding product, GTM, and growth marketing team.",
          "Secured $5M in internal seed funding using a 50,000-respondent research survey that set credit and banking as launch verticals, shaped core UX, and won CEO buy-in to prioritize the MVP.",
          "Owned the product roadmap across 6 product verticals (credit cards, banking, mortgage, investing, insurance, personal loans), aligning 7 cross-functional teams behind a shared product vision.",
          "Led product rationalization of two absorbed business lines, recommending sunset of ~$6M annual revenue based on ICP misalignment.",
          "Built the SEO function from zero, scaling organic to 5M MAUs and $7.2M revenue with #1 rankings in competitive categories, including credit cards, banking, mortgage, investing and personal loans.",
          "Launched 8+ paid acquisition channels (PPC, display, social, sponsored email) that scaled spend to a $50M+ annual budget while improving paid ROI from -20% to +15%.",
          "Owned platform infrastructure that powered lifecycle funnel optimization and scaling, including a custom CMS, reporting systems, attribution modeling, and self-serve A/B testing infrastructure.",
          "Optimized post-launch UX through behavioral analysis, usability interviews, and A/B testing, focused on information hierarchy and TTV, targeting 20%+ lift per experiment.",
          "Recruited and built a 20-person team spanning product, GTM, paid acquisition marketing, and freelancers, directing cross-functional partnership with engineering, data science, and design.",
          "Targeted coaching accelerated 3 direct reports from IC to people-management roles in less than 12 months.",
        ],
      },
      {
        title: "Earlier at The Motley Fool",
        org: "3 roles",
        years: "2014 – 2016",
        sub: [
          { title: "Director, International Growth Marketing", years: "2016", desc: "Growth marketing spanning Canada, UK, Singapore, Germany, and Japan territories" },
          { title: "Performance Marketing Manager", years: "2015 – 2016", desc: "Lifecycle marketing managing a $20M budget across SEM, social, display, email, and native sponsorship channels" },
          { title: "Editorial Lead", years: "2014", desc: "Growth lead overseeing tech sector strategy, doubling revenue and traffic in 6 months" },
        ],
      },
      {
        title: "Investing and research",
        org: "Tamro Capital, Smithsonian, Schwab",
        years: "2008 – 2013",
        sub: [
          { title: "Equity Research Intern, Tamro Capital", years: "2013", desc: "Conducted fundamental equity research and built valuation models across technology, industrials, healthcare, and energy sectors for a $2.2B AUM mutual fund." },
          { title: "Hedge Fund Research Analyst, Smithsonian Endowment", years: "2013", desc: "Performed quantitative and qualitative due diligence on hedge fund managers across long/short equity, global macro, and event-driven strategies for a $1.4B endowment portfolio." },
          { title: "Sr. Specialist, Equities & Options, Charles Schwab", years: "2008 – 2011", desc: "Advised high-net-worth clients on equity and options strategies, ranking in the 94th percentile for performance, earning peer- and senior-leader-nominated awards for client service and teamwork." },
        ],
      },
    ],
  },

  // AI job fit tool. Uses the main site's /api/chat and its system prompt, unchanged.
  jobFit: {
    title: "Ask Nathan AI",
    intro: "Ask Nathan's AI assistant how his background lines up with this role. The AI copilot reads the job description below and matches it against his experience for an honest assessment of where he's strongest and where his experience is lighter.",
    jobLabel: "SoFi · Principal Product Manager",
    jobMeta: "SF / NYC / Seattle",
    runLabel: "Analyze Nathan's fit for this role",
    steps: [
      "Reading the SoFi job description",
      "Pulling out the core requirements",
      "Matching Nathan's experience to each one",
      "Writing the breakdown",
    ],
    followUpPlaceholder: "Ask a follow-up question",
    jd: `Principal Product Manager, SoFi (SF / NYC / Seattle)
Senior IC product leader for a strategic area (borrow, save, spend, invest, protect). Team scoped during hiring.

What you'll do
- Own vision, strategy, multi-year roadmap
- Break vision into phases, prioritize, drive backlogs with eng teams
- Platform strategy: scalability, reliability, security, regulatory compliance
- Partner with eng on architecture and long-term investments
- Work with risk, compliance, legal, security
- Define success metrics, measure member impact and business outcomes
- Lead build-vs-buy and vendor evaluations
- Lead experiments on member outcomes, engagement, revenue
- Influence company strategy, mentor PMs, raise product craft
- Communicate vision to highest levels of leadership

Need
- 8+ yrs PM; technically complex/strategic products at scale; deep technical fluency
- Balance long-term platform vs near-term delivery
- Cross-functional leadership (eng, design, DS, security, compliance, legal, analytics)
- Exceptional communication, present to C-level
- Owned end-to-end delivery and P&L or key outcomes
- Comfort with ambiguity

Nice to have
- MBA/advanced degree; fintech/regulated industry; data-driven, personalized or AI consumer products; building and mentoring PM teams; passion for members' financial independence`,
  },

  // Links (contact info from the main site)
  links: {
    title: "Contact",
    items: [
      { kind: "email", label: "Email", value: "nathanhamilton82@gmail.com", href: "mailto:nathanhamilton82@gmail.com" },
      { kind: "linkedin", label: "LinkedIn", value: "nathan-hamilton-8492456", href: "https://www.linkedin.com/in/nathan-hamilton-8492456/" },
      { kind: "github", label: "GitHub", value: "itsnathanham", href: "https://github.com/itsnathanham" },
    ],
  },

  footer: "A concept by Nathan Hamilton. Not affiliated with SoFi.",
};
