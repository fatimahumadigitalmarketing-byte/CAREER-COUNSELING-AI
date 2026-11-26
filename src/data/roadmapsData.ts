export interface RoadmapMilestone {
  id: string;
  title: string;
  detail: string;
  resourceHint: string;
}

export interface RoadmapPhase {
  id: string;
  phaseNumber: number;
  title: string;
  duration: string;
  goal: string;
  milestones: RoadmapMilestone[];
}

export interface FieldRoadmap {
  id: string;
  title: string;
  category: string;
  summary: string;
  estimatedDuration: string;
  entrySalaryRange: string;
  targetRoles: string[];
  recommendedCertifications: string[];
  isCustom?: boolean;
  phases: RoadmapPhase[];
}

export const FIELD_ROADMAPS: FieldRoadmap[] = [
  {
    id: "software_dev",
    title: "Software Engineering & Full-Stack Web Development",
    category: "Information Technology",
    summary:
      "A step-by-step track to build real web applications, ship production APIs, and qualify for Pakistani software houses or remote engineering roles.",
    estimatedDuration: "6 to 9 Months",
    entrySalaryRange: "PKR 80,000 to 160,000/month (entry)",
    targetRoles: [
      "Junior Full-Stack Developer",
      "Frontend React Engineer",
      "Backend Node.js Developer",
      "Freelance Web Application Builder",
    ],
    recommendedCertifications: [
      "NAVTTC High-Tech Full-Stack Web Development (NVQF Level 4)",
      "Meta Front-End / Back-End Developer Certificate (Coursera)",
      "AWS Cloud Practitioner (Foundational)",
    ],
    phases: [
      {
        id: "sw_p1",
        phaseNumber: 1,
        title: "Web Foundations & Programming Logic",
        duration: "Weeks 1 to 6",
        goal: "Build responsive layouts and write clean JavaScript and Git workflows confidently.",
        milestones: [
          {
            id: "sw_p1_m1",
            title: "Semantic HTML5 & Modern CSS (Flexbox and Grid)",
            detail: "Recreate 3 real-world landing pages that work cleanly across mobile and desktop screens.",
            resourceHint: "MDN Web Docs & freeCodeCamp Responsive Web Design",
          },
          {
            id: "sw_p1_m2",
            title: "Core JavaScript (ES6+, Async/Await, DOM)",
            detail: "Practice arrays, objects, promises, fetch API, and error handling by building interactive utilities.",
            resourceHint: "JavaScript.info & daily coding exercises",
          },
          {
            id: "sw_p1_m3",
            title: "Git, GitHub & Clean Commit Habits",
            detail: "Initialize repositories, manage branches, resolve merge conflicts, and write helpful README files.",
            resourceHint: "GitHub Skills interactive labs",
          },
          {
            id: "sw_p1_m4",
            title: "Mini Milestone: Deploy 2 Live Static Projects",
            detail: "Host a personal portfolio and a live API-driven web app (like a weather or currency tool).",
            resourceHint: "Vercel or GitHub Pages",
          },
        ],
      },
      {
        id: "sw_p2",
        phaseNumber: 2,
        title: "Frontend Engineering with React & TypeScript",
        duration: "Weeks 7 to 14",
        goal: "Design modular, type-safe user interfaces connected to real backend data.",
        milestones: [
          {
            id: "sw_p2_m1",
            title: "React Components, State, Hooks & Routing",
            detail: "Master reusable UI patterns, form validation, custom hooks, and clean state management.",
            resourceHint: "Official React.dev learning path",
          },
          {
            id: "sw_p2_m2",
            title: "TypeScript Fundamentals for Safer Code",
            detail: "Type API payloads, component props, and shared interfaces to prevent runtime crashes.",
            resourceHint: "TypeScript Handbook",
          },
          {
            id: "sw_p2_m3",
            title: "Tailwind CSS & Accessible UI Craft",
            detail: "Build responsive dashboards with strong contrast, keyboard navigation, and zero layout overflow.",
            resourceHint: "Tailwind CSS official docs",
          },
          {
            id: "sw_p2_m4",
            title: "Build a Multi-Screen Frontend Capstone",
            detail: "Create an e-commerce storefront or task tracker with search, filters, and persisted state.",
            resourceHint: "Host live demo with clean GitHub repository",
          },
        ],
      },
      {
        id: "sw_p3",
        phaseNumber: 3,
        title: "Backend APIs, Databases & Authentication",
        duration: "Weeks 15 to 22",
        goal: "Engineer secure REST APIs backed by relational or document databases.",
        milestones: [
          {
            id: "sw_p3_m1",
            title: "Node.js & Express API Architecture",
            detail: "Structure routes, middleware, input validation, and clear HTTP status error responses.",
            resourceHint: "NAVTTC Full-Stack Module / Node.js guides",
          },
          {
            id: "sw_p3_m2",
            title: "Database Modeling (PostgreSQL or MongoDB)",
            detail: "Design normalized schemas, write CRUD queries, add indexes, and handle relationships cleanly.",
            resourceHint: "PostgreSQL Tutorial / MongoDB University",
          },
          {
            id: "sw_p3_m3",
            title: "User Authentication & Security Hygiene",
            detail: "Implement password hashing, JWT or session cookies, role checks, and environment secrets.",
            resourceHint: "OWASP Top 10 checklist for web apps",
          },
          {
            id: "sw_p3_m4",
            title: "Ship 1 Complete Full-Stack Production App",
            detail: "Deploy both frontend and backend with live database persistence and real user accounts.",
            resourceHint: "Include architecture diagram and screenshots in README",
          },
        ],
      },
      {
        id: "sw_p4",
        phaseNumber: 4,
        title: "Interview Readiness, Portfolio & Career Launch",
        duration: "Weeks 23 to 28",
        goal: "Convert your skills into paid internships, software house offers, or freelance clients.",
        milestones: [
          {
            id: "sw_p4_m1",
            title: "Data Structures & Practical Coding Interviews",
            detail: "Solve 60 core array, string, hash map, and tree problems to clear Pakistani tech house screening tests.",
            resourceHint: "NeetCode 75 / LeetCode Easy & Medium",
          },
          {
            id: "sw_p4_m2",
            title: "Polish GitHub, LinkedIn & 1-Page ATS Resume",
            detail: "Highlight deployed project links, measurable outcomes, and clear tech stacks instead of generic buzzwords.",
            resourceHint: "LinkedIn Pakistan Tech communities & peer review",
          },
          {
            id: "sw_p4_m3",
            title: "Targeted Applications & Mock Technical Interviews",
            detail: "Apply to graduate trainee programs (Systems Ltd, Netsol, Arbisoft, Folio3, Devsinc) and local startups.",
            resourceHint: "Keep an application tracker and review interview feedback",
          },
          {
            id: "sw_p4_m4",
            title: "Freelance Profile & Real Client Case Study",
            detail: "Set up an Upwork profile with 3 focused portfolio case studies showing problems solved and live URLs.",
            resourceHint: "DigiSkills Freelancing Track",
          },
        ],
      },
    ],
  },
  {
    id: "ai_data",
    title: "Artificial Intelligence, Data Science & Analytics",
    category: "AI & Data",
    summary:
      "Progress from Python and SQL analytics to machine learning pipelines and practical applied AI engineering for local and remote teams.",
    estimatedDuration: "6 to 10 Months",
    entrySalaryRange: "PKR 90,000 to 180,000/month (entry)",
    targetRoles: [
      "Junior Data Analyst",
      "Machine Learning Engineer (Junior)",
      "BI & Power BI Developer",
      "Applied AI Automation Engineer",
    ],
    recommendedCertifications: [
      "NAVTTC Artificial Intelligence & Machine Learning (NVQF Level 4)",
      "Google Data Analytics / IBM Data Science (Coursera)",
      "DeepLearning.AI Machine Learning Specialization",
    ],
    phases: [
      {
        id: "ai_p1",
        phaseNumber: 1,
        title: "Python, SQL & Analytical Math",
        duration: "Weeks 1 to 6",
        goal: "Manipulate real datasets confidently using Python, SQL, and applied statistics.",
        milestones: [
          {
            id: "ai_p1_m1",
            title: "Python Scripting, NumPy & Pandas",
            detail: "Clean messy CSV/Excel files, handle missing values, group data, and automate summaries.",
            resourceHint: "Kaggle Learn Python & Pandas micro-courses",
          },
          {
            id: "ai_p1_m2",
            title: "SQL for Data Extraction & Reporting",
            detail: "Write JOINs, window functions, CTEs, and aggregations across multi-table business datasets.",
            resourceHint: "SQLBolt & Mode SQL Tutorial",
          },
          {
            id: "ai_p1_m3",
            title: "Applied Statistics & Probability",
            detail: "Understand distributions, correlation vs causation, A/B testing, and confidence intervals.",
            resourceHint: "Khan Academy Statistics & StatQuest",
          },
          {
            id: "ai_p1_m4",
            title: "Project: Exploratory Data Analysis Notebook",
            detail: "Analyze a Pakistani or global dataset (e-commerce, PSL, or economic data) and present clear visual findings.",
            resourceHint: "Publish on Kaggle & GitHub",
          },
        ],
      },
      {
        id: "ai_p2",
        phaseNumber: 2,
        title: "Data Visualization & Business Intelligence",
        duration: "Weeks 7 to 12",
        goal: "Turn raw business numbers into clear executive dashboards that companies pay for immediately.",
        milestones: [
          {
            id: "ai_p2_m1",
            title: "Power BI or Tableau Interactive Dashboards",
            detail: "Build DAX measures, KPI cards, slicers, and clean data models for sales or operations reporting.",
            resourceHint: "Microsoft Learn Power BI Analyst path",
          },
          {
            id: "ai_p2_m2",
            title: "Python Visualization (Matplotlib, Seaborn, Plotly)",
            detail: "Create clear, uncluttered charts tailored to executive storytelling.",
            resourceHint: "Seaborn gallery & real business case studies",
          },
          {
            id: "ai_p2_m3",
            title: "Excel Power Query & Pivot Modeling",
            detail: "Master automated spreadsheet pipelines still heavily used by Pakistani corporate teams.",
            resourceHint: "Corporate Finance Institute / YouTube Excel labs",
          },
          {
            id: "ai_p2_m4",
            title: "Deliverable: 2 Interactive Business Dashboards",
            detail: "Record a 2-minute walkthrough video explaining insights and business recommendations.",
            resourceHint: "Share directly on LinkedIn",
          },
        ],
      },
      {
        id: "ai_p3",
        phaseNumber: 3,
        title: "Machine Learning & Applied Generative AI",
        duration: "Weeks 13 to 22",
        goal: "Train predictive models and build practical AI-powered apps using modern LLM APIs.",
        milestones: [
          {
            id: "ai_p3_m1",
            title: "Supervised & Unsupervised ML with Scikit-Learn",
            detail: "Implement regression, classification, clustering, cross-validation, and feature engineering.",
            resourceHint: "DeepLearning.AI Machine Learning Specialization",
          },
          {
            id: "ai_p3_m2",
            title: "Deep Learning Essentials (PyTorch or TensorFlow)",
            detail: "Understand neural networks, transfer learning for vision/NLP, and model evaluation metrics.",
            resourceHint: "fast.ai Practical Deep Learning",
          },
          {
            id: "ai_p3_m3",
            title: "Applied LLM Workflows & Retrieval (RAG)",
            detail: "Build document Q&A tools, structured JSON extractors, and agentic workflows with real evaluation.",
            resourceHint: "Google AI documentation & Python/TypeScript SDKs",
          },
          {
            id: "ai_p3_m4",
            title: "Capstone: End-to-End Deployed AI / ML Product",
            detail: "Wrap a trained model or RAG pipeline inside a clean web interface that real users can test.",
            resourceHint: "Deploy with FastAPI/Express + clean demo link",
          },
        ],
      },
      {
        id: "ai_p4",
        phaseNumber: 4,
        title: "Industry Positioning & Hiring Track",
        duration: "Weeks 23 to 28",
        goal: "Secure an entry-level analyst, ML intern, or AI automation role.",
        milestones: [
          {
            id: "ai_p4_m1",
            title: "Build a Focused Data Portfolio Site",
            detail: "Showcase 3 business-impact projects (1 BI dashboard, 1 ML predictor, 1 applied AI tool).",
            resourceHint: "GitHub Pages or Notion portfolio",
          },
          {
            id: "ai_p4_m2",
            title: "Practice SQL, Case Study & ML Concept Interviews",
            detail: "Prepare clear explanations of precision vs recall, overfitting, and business trade-offs.",
            resourceHint: "StrataScratch & mock case interviews",
          },
          {
            id: "ai_p4_m3",
            title: "Apply to Data & AI Teams Across Pakistan & Remote",
            detail: "Target banks, telecoms (Jazz, Telenor), fintechs (SadaPay, NayaPay), and software houses.",
            resourceHint: "Tailor resume bullets to measurable metrics",
          },
          {
            id: "ai_p4_m4",
            title: "Contribute to an Open Dataset or Community Talk",
            detail: "Publish one clear LinkedIn article or GitHub tutorial explaining your capstone learnings.",
            resourceHint: "Builds organic recruiter visibility",
          },
        ],
      },
    ],
  },
  {
    id: "ui_ux_design",
    title: "UI/UX Design & Digital Product Design",
    category: "Design & Product",
    summary:
      "A practical pathway for visual thinkers and problem solvers to design mobile apps, SaaS platforms, and conversion-focused web experiences without needing heavy coding.",
    estimatedDuration: "4 to 6 Months",
    entrySalaryRange: "PKR 70,000 to 150,000/month (entry)",
    targetRoles: [
      "Junior UI/UX Designer",
      "Product Designer (Mobile & Web)",
      "Design Systems Specialist",
      "Freelance Figma Prototype Designer",
    ],
    recommendedCertifications: [
      "Google UX Design Professional Certificate (Coursera)",
      "NAVTTC UI/UX & Graphic Design (NVQF Level 4)",
      "Interaction Design Foundation (IxDF) Foundations",
    ],
    phases: [
      {
        id: "ux_p1",
        phaseNumber: 1,
        title: "Visual Hierarchy & Design Fundamentals",
        duration: "Weeks 1 to 4",
        goal: "Develop a sharp eye for spacing, typography, color contrast, and usability.",
        milestones: [
          {
            id: "ux_p1_m1",
            title: "Typography, Grid Systems & Color Contrast",
            detail: "Study 8px spacing scales, accessible WCAG contrast ratios, and clean typographic hierarchy.",
            resourceHint: "Refactoring UI & Google Material Design guidelines",
          },
          {
            id: "ux_p1_m2",
            title: "Master Figma Core Tools & Auto Layout",
            detail: "Practice frames, constraints, auto layout, styles, and reusable components.",
            resourceHint: "Figma official YouTube tutorials",
          },
          {
            id: "ux_p1_m3",
            title: "UI Copywork Exercise (3 Top Apps)",
            detail: "Recreate screens from well-crafted apps (like fintech or booking apps) to absorb real spacing patterns.",
            resourceHint: "Mobbin screen inspiration library",
          },
          {
            id: "ux_p1_m4",
            title: "Design Your First Original 5-Screen Mobile Flow",
            detail: "Redesign a frustrating local experience (such as bus ticketing or clinic appointments).",
            resourceHint: "Share for peer critique",
          },
        ],
      },
      {
        id: "ux_p2",
        phaseNumber: 2,
        title: "UX Research, Flows & Wireframing",
        duration: "Weeks 5 to 10",
        goal: "Design based on real user needs rather than guesswork.",
        milestones: [
          {
            id: "ux_p2_m1",
            title: "User Interviews, Personas & Journey Mapping",
            detail: "Interview 5 real users to uncover pain points before opening Figma.",
            resourceHint: "Google UX Certificate Course 2",
          },
          {
            id: "ux_p2_m2",
            title: "Information Architecture & Low-Fidelity Wireframes",
            detail: "Map user flows, edge cases, empty states, and error recovery screens clearly.",
            resourceHint: "FigJam flow diagrams",
          },
          {
            id: "ux_p2_m3",
            title: "Interactive Prototyping & Usability Testing",
            detail: "Build clickable Figma prototypes and watch 5 people try completing key tasks without hints.",
            resourceHint: "Maze or live recorded test calls",
          },
          {
            id: "ux_p2_m4",
            title: "Iterate Based on Measured Friction",
            detail: "Document what failed during testing and show before-and-after improvements.",
            resourceHint: "Essential material for hiring managers",
          },
        ],
      },
      {
        id: "ux_p3",
        phaseNumber: 3,
        title: "Design Systems, Developer Handoff & Case Studies",
        duration: "Weeks 11 to 18",
        goal: "Work like a real product team designer ready for software houses and foreign clients.",
        milestones: [
          {
            id: "ux_p3_m1",
            title: "Build a Mini Component Library with Variables",
            detail: "Create buttons, inputs, modals, and responsive navigation using Figma variants and tokens.",
            resourceHint: "Figma Design Systems guide",
          },
          {
            id: "ux_p3_m2",
            title: "Learn Responsive Web & Developer Handoff",
            detail: "Understand basic CSS Flexbox/Grid constraints so engineers can build your designs accurately.",
            resourceHint: "Figma Dev Mode & HTML/CSS overview",
          },
          {
            id: "ux_p3_m3",
            title: "Write 2 Deep End-to-End UX Case Studies",
            detail: "Cover 1 mobile app and 1 web SaaS dashboard: problem, research, iterations, and final UI.",
            resourceHint: "Publish on Behance, Dribbble, and a clean portfolio site",
          },
          {
            id: "ux_p3_m4",
            title: "Add UX Microcopy & Accessibility Audit",
            detail: "Refine button labels, onboarding copy, and screen readability.",
            resourceHint: "Nielsen Norman Group usability heuristics",
          },
        ],
      },
      {
        id: "ux_p4",
        phaseNumber: 4,
        title: "Portfolio Launch, Freelancing & Job Applications",
        duration: "Weeks 19 to 24",
        goal: "Land design internships, agency roles, or international UI/UX contracts.",
        milestones: [
          {
            id: "ux_p4_m1",
            title: "Build a Clean Portfolio Website (Framer or Webflow)",
            detail: "Present 3 strong projects with clear storytelling and quick contact links.",
            resourceHint: "Framer free tier / Behance",
          },
          {
            id: "ux_p4_m2",
            title: "Practice Portfolio Walkthrough Presentations",
            detail: "Be ready to explain why you made every design decision in 5 minutes during interviews.",
            resourceHint: "Record yourself and refine clarity",
          },
          {
            id: "ux_p4_m3",
            title: "Apply to Pakistani Tech Agencies & Remote Startups",
            detail: "Reach out to product managers and design leads with concise portfolio links.",
            resourceHint: "LinkedIn & local design communities (Friends of Figma Pakistan)",
          },
          {
            id: "ux_p4_m4",
            title: "Package Clear Freelance Offers",
            detail: "Offer focused services like 'Landing Page Redesign' or 'MVP App Prototype' on Upwork/Contra.",
            resourceHint: "Price around business value, not just hours",
          },
        ],
      },
    ],
  },
  {
    id: "content_marketing",
    title: "Content Strategy, Copywriting & Digital Marketing",
    category: "Digital Media & Growth",
    summary:
      "Turn strong writing, communication, and creative storytelling into high-demand SEO, conversion copywriting, UX writing, and performance marketing careers.",
    estimatedDuration: "3 to 6 Months",
    entrySalaryRange: "PKR 60,000 to 150,000/month (local & remote)",
    targetRoles: [
      "SEO Content Strategist",
      "Conversion & SaaS Copywriter",
      "Performance & Social Media Marketer",
      "UX Writer / Brand Strategist",
    ],
    recommendedCertifications: [
      "Google Digital Marketing & E-Commerce Certificate (Coursera)",
      "HubSpot Content Marketing & Inbound Certification (Free)",
      "DigiSkills SEO & Digital Marketing Track",
    ],
    phases: [
      {
        id: "cm_p1",
        phaseNumber: 1,
        title: "Persuasive Writing & Audience Psychology",
        duration: "Weeks 1 to 4",
        goal: "Write clear, human, benefit-driven copy that holds reader attention and drives action.",
        milestones: [
          {
            id: "cm_p1_m1",
            title: "Direct-Response Copywriting Frameworks",
            detail: "Practice PAS, AIDA, strong headlines, and editing fluff out of every sentence.",
            resourceHint: "Copyblogger & real SaaS landing page breakdowns",
          },
          {
            id: "cm_p1_m2",
            title: "Audience Research & Voice-of-Customer Mining",
            detail: "Read real customer reviews, forums, and objections before drafting a single headline.",
            resourceHint: "Analyze 5 brands in a niche you enjoy",
          },
          {
            id: "cm_p1_m3",
            title: "Content Formats: Landing Pages, Emails & Long-Form Guides",
            detail: "Write 1 SaaS landing page, 1 welcome email sequence (3 emails), and 1 in-depth article.",
            resourceHint: "Google Docs + Notion portfolio",
          },
          {
            id: "cm_p1_m4",
            title: "Human Editing & Brand Tone Discipline",
            detail: "Develop an editing checklist that cuts jargon, clichés, and robotic phrasing.",
            resourceHint: "Hemingway Editor & reading aloud",
          },
        ],
      },
      {
        id: "cm_p2",
        phaseNumber: 2,
        title: "Search Engine Optimization (SEO) & Analytics",
        duration: "Weeks 5 to 10",
        goal: "Plan and publish content that ranks organically on Google and tracks real conversions.",
        milestones: [
          {
            id: "cm_p2_m1",
            title: "Keyword Research & Search Intent Mapping",
            detail: "Group informational vs commercial keywords and build content calendars that attract buyers.",
            resourceHint: "Ahrefs Academy (Free) & Google Keyword Planner",
          },
          {
            id: "cm_p2_m2",
            title: "On-Page SEO & Content Structure",
            detail: "Master title tags, H1/H2 hierarchy, internal linking, featured snippets, and clean readability.",
            resourceHint: "LearningSEO.io roadmap",
          },
          {
            id: "cm_p2_m3",
            title: "Google Search Console & GA4 Fundamentals",
            detail: "Track impressions, CTR, bounce behavior, and goal conversions to prove ROI to employers.",
            resourceHint: "Google Skillshop GA4 course",
          },
          {
            id: "cm_p2_m4",
            title: "Publish 3 Optimized Articles on a Live Blog or Medium",
            detail: "Demonstrate real ranking structure, visuals, and clear calls to action.",
            resourceHint: "WordPress / Substack / Medium",
          },
        ],
      },
      {
        id: "cm_p3",
        phaseNumber: 3,
        title: "Social Growth, Paid Ads & Specialization",
        duration: "Weeks 11 to 16",
        goal: "Add a high-value specialization (Paid Media, B2B SaaS Writing, or UX Microcopy).",
        milestones: [
          {
            id: "cm_p3_m1",
            title: "Meta Ads & Google Ads Campaign Basics",
            detail: "Learn funnel targeting, ad hooks, split testing, ROAS, and landing page alignment.",
            resourceHint: "Meta Blueprint & Google Skillshop",
          },
          {
            id: "cm_p3_m2",
            title: "Short-Form Content & LinkedIn Brand Strategy",
            detail: "Script engaging 45-second reels and educational carousel posts for businesses.",
            resourceHint: "Analyze top B2B and local e-commerce creators",
          },
          {
            id: "cm_p3_m3",
            title: "Choose One High-Income Niche Specialization",
            detail: "Pick FinTech/SaaS copywriting, E-commerce Growth, Technical Writing, or UX Content Design.",
            resourceHint: "Niche specialists earn 2x to 3x more than generalists",
          },
          {
            id: "cm_p3_m4",
            title: "Complete 1 Real Mini-Audit for a Live Brand",
            detail: "Audit an existing website's copy and SEO gaps, then propose concrete before/after rewrites.",
            resourceHint: "Powerful pitch asset for clients and hiring managers",
          },
        ],
      },
      {
        id: "cm_p4",
        phaseNumber: 4,
        title: "Portfolio, Client Outreach & Retainers",
        duration: "Weeks 17 to 22",
        goal: "Turn your writing and marketing proof into steady agency roles or international retainers.",
        milestones: [
          {
            id: "cm_p4_m1",
            title: "Assemble a Clean 5-Piece Portfolio Hub",
            detail: "Organize your strongest writing samples, SEO briefs, and audit case studies in one link.",
            resourceHint: "Notion, Clippings.me, or personal site",
          },
          {
            id: "cm_p4_m2",
            title: "Optimize LinkedIn & Upwork for Your Niche",
            detail: "Use a clear headline stating who you help and what outcome you drive.",
            resourceHint: "Include sample links right in Featured section",
          },
          {
            id: "cm_p4_m3",
            title: "Outreach & Agency Applications",
            detail: "Send personalized pitches showing one specific improvement you spotted on their site.",
            resourceHint: "Apply to SaaS teams, digital agencies, and e-commerce brands",
          },
          {
            id: "cm_p4_m4",
            title: "Build Monthly Retainer & Reporting Habits",
            detail: "Track traffic, leads, and engagement monthly so clients keep renewing your work.",
            resourceHint: "Use simple monthly Looker Studio or Sheet reports",
          },
        ],
      },
    ],
  },
  {
    id: "healthcare_allied",
    title: "Healthcare, Pre-Medical & Allied Health Sciences",
    category: "Healthcare & Life Sciences",
    summary:
      "Navigate PMDC, MDCAT, Pharm-D, DPT, BS Nursing, Medical Lab Sciences, and Health Tech pathways honestly with strong Plan A and Plan B options.",
    estimatedDuration: "6 Months Prep to 4/5 Year Degree",
    entrySalaryRange: "PKR 55,000 to 150,000/month (clinical & allied roles)",
    targetRoles: [
      "MBBS / BDS Candidate (PMDC Track)",
      "Doctor of Physical Therapy (DPT) / Pharmacist",
      "BS Nursing (High Global & Gulf Demand)",
      "Medical Lab Technologist / Clinical Data Associate",
    ],
    recommendedCertifications: [
      "PMDC MDCAT Official Syllabus Preparation",
      "PNC Recognized BS Nursing (4-Year) / Allied Health BS",
      "Clinical Research & Medical Billing / Health Informatics Certificate",
    ],
    phases: [
      {
        id: "hc_p1",
        phaseNumber: 1,
        title: "Eligibility Verification & Track Clarity",
        duration: "Weeks 1 to 4",
        goal: "Confirm FSc Pre-Medical prerequisites and map realistic Plan A and Plan B pathways.",
        milestones: [
          {
            id: "hc_p1_m1",
            title: "Verify FSc Pre-Medical Marks & Provincial Quota Rules",
            detail: "Check UHS, KMU, LUMHS, SZABMU, or BUMHS aggregate formulas for your domicile province.",
            resourceHint: "Official PMDC & provincial university portals",
          },
          {
            id: "hc_p1_m2",
            title: "Compare MBBS/BDS vs High-Demand Allied Fields",
            detail: "Evaluate BS Nursing (strong global licensing), Pharm-D, DPT, MLT, Radiography, and Biotechnology.",
            resourceHint: "HEC & PNC accredited institute directories",
          },
          {
            id: "hc_p1_m3",
            title: "Check Budget & Scholarship Options Honestly",
            detail: "Compare public sector seats vs private fees and review Ehsaas, PEEF, and AKU financial aid.",
            resourceHint: "AKU Financial Assistance / HEC Need-Based portal",
          },
          {
            id: "hc_p1_m4",
            title: "Set Your Dual-Track Admission Calendar",
            detail: "List application dates for MDCAT plus 3 backup allied health universities so no year is wasted.",
            resourceHint: "Keep all BISE and CNIC/B-Form documents ready",
          },
        ],
      },
      {
        id: "hc_p2",
        phaseNumber: 2,
        title: "Focused Entry Test Preparation (MDCAT / NUMS / AKU)",
        duration: "Months 2 to 4",
        goal: "Maximize concept retention and MCQ speed without burnout.",
        milestones: [
          {
            id: "hc_p2_m1",
            title: "Master Textbook Biology Line by Line",
            detail: "Cover Federal & Provincial FSc Biology diagrams, cycles, and high-yield physiology chapters.",
            resourceHint: "Official PMC/PMDC syllabus checklist",
          },
          {
            id: "hc_p2_m2",
            title: "Chemistry Reactions & Physics Numerical Drills",
            detail: "Keep a dedicated formula and organic reaction notebook revised every weekend.",
            resourceHint: "Past 5 years provincial MDCAT papers",
          },
          {
            id: "hc_p2_m3",
            title: "English Grammar & Logical Reasoning Practice",
            detail: "Secure easy high-scoring marks in vocabulary, sentence correction, and critical reasoning.",
            resourceHint: "Daily 25-minute timed MCQ drills",
          },
          {
            id: "hc_p2_m4",
            title: "Complete 10 Full-Length Timed Mock Tests",
            detail: "Track every wrong answer in an error log and fix recurring weak chapters before test day.",
            resourceHint: "Simulate real exam timing strictly",
          },
        ],
      },
      {
        id: "hc_p3",
        phaseNumber: 3,
        title: "Clinical Skills, Lab Exposure & Modern Health Skills",
        duration: "Year 1 to Year 3 of Study",
        goal: "Build real bedside, laboratory, or digital health competence alongside academic theory.",
        milestones: [
          {
            id: "hc_p3_m1",
            title: "Early Hospital Shadowing or Lab Observation",
            detail: "Observe real patient workflows, diagnostics, and clinical documentation early.",
            resourceHint: "Teaching hospital rotations & volunteer clinics",
          },
          {
            id: "hc_p3_m2",
            title: "Research Literacy & Case Reporting",
            detail: "Learn PubMed searching, basic biostatistics, and clinical ethics.",
            resourceHint: "WHO OpenWHO free health courses",
          },
          {
            id: "hc_p3_m3",
            title: "Add Digital Health / Medical Coding or Bioinformatics",
            detail: "Combine biology with remote healthcare skills (medical scribing, health analytics, clinical trials).",
            resourceHint: "Coursera Health Informatics / NAVTTC courses",
          },
          {
            id: "hc_p3_m4",
            title: "Maintain Clean Clinical Logbook & Academic Standing",
            detail: "Keep strong grades and supervisor references needed for house jobs or foreign licensing.",
            resourceHint: "Track practical hours systematically",
          },
        ],
      },
      {
        id: "hc_p4",
        phaseNumber: 4,
        title: "Licensing, House Job & Global Mobility",
        duration: "Final Year & Graduation",
        goal: "Complete official licensing and plan local specialization or international pathways.",
        milestones: [
          {
            id: "hc_p4_m1",
            title: "Register with Official Council (PMDC, PNC, PCP, or AHPC)",
            detail: "Verify registration requirements and complete mandatory house job or clinical internship.",
            resourceHint: "Official council portals",
          },
          {
            id: "hc_p4_m2",
            title: "Map Post-Grad or International Licensing Exam",
            detail: "Plan FCPS Part 1, PLAB, USMLE, NCLEX (for Nursing), or DHA/HAAD Gulf licensing early.",
            resourceHint: "Check verified exam eligibility criteria",
          },
          {
            id: "hc_p4_m3",
            title: "Build Clinical CV & Verified Reference Letters",
            detail: "Document rotations, procedures observed, research posters, and certifications.",
            resourceHint: "Tailor CV for hospitals or pharmaceutical firms",
          },
          {
            id: "hc_p4_m4",
            title: "Explore Pharma, Diagnostics & Telehealth Employers",
            detail: "Apply across teaching hospitals, Chughtai/Shaukat Khanum labs, pharma companies, and telehealth startups.",
            resourceHint: "Keep LinkedIn updated with verified credentials",
          },
        ],
      },
    ],
  },
  {
    id: "electrical_solar",
    title: "Electrical, Solar & Renewable Energy Engineering",
    category: "Engineering & Clean Tech",
    summary:
      "Capitalize on Pakistan's massive solar and power automation boom through PEC engineering degrees, DAE diplomas, or NAVTTC solar technician certifications.",
    estimatedDuration: "4 to 8 Months (Vocational) or 4-Year BS",
    entrySalaryRange: "PKR 65,000 to 160,000/month (plus project commissions)",
    targetRoles: [
      "Solar PV System Designer & Installer",
      "Electrical Automation & PLC Technician",
      "Junior Electrical / Power Engineer",
      "Industrial Maintenance & Energy Auditor",
    ],
    recommendedCertifications: [
      "NAVTTC Solar PV Installation & Maintenance (NVQF Level 3/4)",
      "PEC Accredited BE/BS Electrical Engineering or TEVTA 3-Year DAE",
      "PVsyst & AutoCAD Electrical System Design Certificate",
    ],
    phases: [
      {
        id: "es_p1",
        phaseNumber: 1,
        title: "Electrical Basics & Safety Standards",
        duration: "Weeks 1 to 5",
        goal: "Understand AC/DC circuits, load calculations, wiring safety, and measurement instruments.",
        milestones: [
          {
            id: "es_p1_m1",
            title: "Core Electrical Principles (Ohm's Law, AC/DC, Power Factor)",
            detail: "Calculate residential and commercial loads, breaker ratings, and wire gauges accurately.",
            resourceHint: "TEVTA / NAVTTC Electrical Fundamentals",
          },
          {
            id: "es_p1_m2",
            title: "Multimeter, Clamp Meter & Earthing Safety",
            detail: "Practice safe testing procedures, surge protection, and proper grounding standards.",
            resourceHint: "NEPRA & IEC residential safety guidelines",
          },
          {
            id: "es_p1_m3",
            title: "Single-Line Diagrams & Circuit Reading",
            detail: "Read and draw distribution board schematics and inverter protection diagrams.",
            resourceHint: "AutoCAD Electrical beginner tutorials",
          },
          {
            id: "es_p1_m4",
            title: "Select Your Qualification Track (NAVTTC, DAE, or BE)",
            detail: "Confirm admission dates for UET/NUST ECAT/NET or subsidized NAVTTC/TEVTA solar batches.",
            resourceHint: "Official PEC & NAVTTC portals",
          },
        ],
      },
      {
        id: "es_p2",
        phaseNumber: 2,
        title: "Solar PV Sizing, Inverters & Net Metering",
        duration: "Weeks 6 to 12",
        goal: "Design reliable on-grid, hybrid, and off-grid solar systems tailored to Pakistani rooftops.",
        milestones: [
          {
            id: "es_p2_m1",
            title: "On-Grid, Hybrid & Off-Grid System Sizing",
            detail: "Match PV array strings, MPPT voltage windows, lithium battery banks, and hybrid inverters.",
            resourceHint: "Inverter datasheets (Inverex, Solis, Fronius, Huawei)",
          },
          {
            id: "es_p2_m2",
            title: "Solar Simulation with PVsyst & Helioscope",
            detail: "Estimate annual kWh generation, tilt angles, shading losses, and payback periods.",
            resourceHint: "PVsyst official documentation & walkthroughs",
          },
          {
            id: "es_p2_m3",
            title: "AEDB & DISCO Net-Metering Documentation",
            detail: "Learn green meter application workflows for LESCO, K-Electric, IESCO, MEPCO, and FESCO.",
            resourceHint: "AEDB & NEPRA distributed generation rules",
          },
          {
            id: "es_p2_m4",
            title: "Design Project: Complete 10kW Hybrid Proposal",
            detail: "Prepare a full BoQ, single-line diagram, and ROI sheet for a sample home or factory.",
            resourceHint: "Include in your technical portfolio",
          },
        ],
      },
      {
        id: "es_p3",
        phaseNumber: 3,
        title: "Hands-On Installation & Industrial Automation",
        duration: "Weeks 13 to 20",
        goal: "Gain real field execution competence and industrial troubleshooting skills.",
        milestones: [
          {
            id: "es_p3_m1",
            title: "Mechanical Mounting, DC Cabling & Commissioning",
            detail: "Assist on real rooftop installations learning MC4 crimping, SPD wiring, and inverter setup.",
            resourceHint: "Apprenticeship with AEDB-certified solar EPC firms",
          },
          {
            id: "es_p3_m2",
            title: "PLC & Industrial Motor Control Basics",
            detail: "Expand employability with ladder logic, VFDs, and factory panel troubleshooting.",
            resourceHint: "TEVTA Industrial Automation lab",
          },
          {
            id: "es_p3_m3",
            title: "Fault Diagnostics & Maintenance Logging",
            detail: "Troubleshoot voltage drops, grid tripping, battery BMS errors, and thermal hotspots.",
            resourceHint: "Practice documenting site test checklists",
          },
          {
            id: "es_p3_m4",
            title: "Document 3 Completed Site or Lab Installations",
            detail: "Keep clean photos (without exposing private client data) of panels, DB wiring, and test readings.",
            resourceHint: "Visual proof accelerates hiring rapidly",
          },
        ],
      },
      {
        id: "es_p4",
        phaseNumber: 4,
        title: "Industry Employment or Independent Contracting",
        duration: "Weeks 21 to 26",
        goal: "Step into solar EPC companies, industrial plants, or Gulf technical contracts.",
        milestones: [
          {
            id: "es_p4_m1",
            title: "Earn Official Trade Testing or PEC Registration",
            detail: "Complete NAVTTC/TTB certification (or PEC registration for engineering graduates).",
            resourceHint: "Required for corporate EPC and overseas jobs",
          },
          {
            id: "es_p4_m2",
            title: "Apply to Top Pakistani Solar EPC & Industrial Firms",
            detail: "Target certified EPC companies, textile mills, and energy management firms.",
            resourceHint: "Highlight PVsyst, BoQ, and hands-on commissioning skills",
          },
          {
            id: "es_p4_m3",
            title: "Learn Remote Solar Proposal Design (US/EU/AU)",
            detail: "Offer Aurora Solar / Helioscope CAD drafting services remotely to overseas solar installers.",
            resourceHint: "High-earning remote freelance niche for electrical grads",
          },
          {
            id: "es_p4_m4",
            title: "Build Client Estimating & Safety Portfolio",
            detail: "Present clean sample proposals, wiring diagrams, and maintenance service plans.",
            resourceHint: "Share via PDF portfolio and LinkedIn",
          },
        ],
      },
    ],
  },
  {
    id: "finance_acca",
    title: "Accounting, Finance, ACCA & FinTech",
    category: "Business & Finance",
    summary:
      "Combine accounting fundamentals (I.Com, B.Com, BS A&F, ACCA/CA) with modern cloud bookkeeping (QuickBooks, Xero), financial modeling, and FinTech analytics.",
    estimatedDuration: "4 to 9 Months (Cloud Accounting) or ACCA/BS Track",
    entrySalaryRange: "PKR 65,000 to 160,000/month (audit, finance & remote bookkeeping)",
    targetRoles: [
      "Cloud Bookkeeper (QuickBooks / Xero)",
      "Junior Financial Analyst",
      "Audit & Tax Associate",
      "ACCA / CA Trainee Accountant",
    ],
    recommendedCertifications: [
      "QuickBooks Online ProAdvisor & Xero Advisor Certification (Free)",
      "ACCA Applied Knowledge & Applied Skills / ICAP CA",
      "CFI Financial Modeling & Valuation Analyst (FMVA) Foundations",
    ],
    phases: [
      {
        id: "fin_p1",
        phaseNumber: 1,
        title: "Accounting Core & Spreadsheet Mastery",
        duration: "Weeks 1 to 6",
        goal: "Build rock-solid double-entry bookkeeping, financial statement, and Excel fluency.",
        milestones: [
          {
            id: "fin_p1_m1",
            title: "Double-Entry Bookkeeping & Financial Statements",
            detail: "Prepare trial balances, income statements, balance sheets, and cash flow statements accurately.",
            resourceHint: "OpenTuition ACCA FA (F3) free lectures",
          },
          {
            id: "fin_p1_m2",
            title: "Intermediate to Advanced Excel for Finance",
            detail: "Master XLOOKUP, INDEX/MATCH, PivotTables, conditional logic, and clean financial formatting.",
            resourceHint: "CFI Free Excel Crash Course",
          },
          {
            id: "fin_p1_m3",
            title: "Pakistan Tax Basics (FBR, Income Tax & Sales Tax)",
            detail: "Understand NTN, IRIS filing concepts, withholding tax, and corporate compliance basics.",
            resourceHint: "FBR official guides & local tax workshops",
          },
          {
            id: "fin_p1_m4",
            title: "Project: Clean 12-Month Small Business Financial Workbook",
            detail: "Model revenues, expenses, cash flow forecast, and break-even analysis in Excel.",
            resourceHint: "Save as a clean portfolio showcase",
          },
        ],
      },
      {
        id: "fin_p2",
        phaseNumber: 2,
        title: "Cloud Accounting Software (QuickBooks & Xero)",
        duration: "Weeks 7 to 12",
        goal: "Earn globally recognized cloud bookkeeping credentials sought by UK, US, and UAE firms.",
        milestones: [
          {
            id: "fin_p2_m1",
            title: "QuickBooks Online ProAdvisor Certification",
            detail: "Learn chart of accounts setup, bank feeds, reconciliation, invoicing, and month-end close.",
            resourceHint: "Intuit QuickBooks Accountant (Free training & exam)",
          },
          {
            id: "fin_p2_m2",
            title: "Xero Advisor Certification",
            detail: "Practice UK/AU cloud bookkeeping workflows, VAT tracking, and automated receipt capture.",
            resourceHint: "Xero Central (Free certification)",
          },
          {
            id: "fin_p2_m3",
            title: "Bank Reconciliation & Clean-Up Practice",
            detail: "Simulate fixing messy 6-month books with duplicate entries and uncategorized expenses.",
            resourceHint: "Sample company sandboxes inside QuickBooks & Xero",
          },
          {
            id: "fin_p2_m4",
            title: "Build Sample Monthly Management Report Pack",
            detail: "Create an executive summary showing P&L trends, receivables aging, and cash runway.",
            resourceHint: "Export as clean PDF sample for clients",
          },
        ],
      },
      {
        id: "fin_p3",
        phaseNumber: 3,
        title: "Professional Qualification & Financial Analysis",
        duration: "Months 4 to 6",
        goal: "Stack formal qualification progress (ACCA/BS/CA) with analytics tools.",
        milestones: [
          {
            id: "fin_p3_m1",
            title: "Plan ACCA, ICAP CA, or BS A&F Exemptions",
            detail: "Check exact paper exemptions based on your prior degree or Intermediate results.",
            resourceHint: "ACCA Exemptions Calculator",
          },
          {
            id: "fin_p3_m2",
            title: "Financial Ratio Analysis & Budgeting",
            detail: "Analyze listed PSX company annual reports for profitability, liquidity, and valuation metrics.",
            resourceHint: "Pakistan Stock Exchange (PSX) financial reports",
          },
          {
            id: "fin_p3_m3",
            title: "Power BI for Finance Dashboards",
            detail: "Connect accounting exports into interactive visual KPI dashboards for management teams.",
            resourceHint: "Power BI Desktop (Free)",
          },
          {
            id: "fin_p3_m4",
            title: "Complete 1 Real Company Valuation or Budget Case Study",
            detail: "Summarize financial health and 3 strategic recommendations on a 2-page memo.",
            resourceHint: "Strong talking point in corporate interviews",
          },
        ],
      },
      {
        id: "fin_p4",
        phaseNumber: 4,
        title: "Audit Firms, Corporate Finance & Remote Clients",
        duration: "Months 6 to 8",
        goal: "Secure an accounting traineeship, corporate finance role, or remote bookkeeping retainer.",
        milestones: [
          {
            id: "fin_p4_m1",
            title: "Prepare Clean Finance CV & LinkedIn Profile",
            detail: "Display QuickBooks/Xero badges, Excel modeling projects, and exam passes clearly.",
            resourceHint: "Keep formatting crisp and error-free",
          },
          {
            id: "fin_p4_m2",
            title: "Apply to Audit Firms, Banks & BPO Accounting Teams",
            detail: "Target Big 4/QCR-rated firms in Pakistan plus remote outsourcing firms serving UK/US SMEs.",
            resourceHint: "Prepare IFRS basics and Excel assessment tasks",
          },
          {
            id: "fin_p4_m3",
            title: "Launch Remote Bookkeeping Service Profile",
            detail: "Offer monthly bookkeeping, cleanup, and payroll support on Upwork and LinkedIn.",
            resourceHint: "Highlight ProAdvisor & Xero Advisor badges",
          },
          {
            id: "fin_p4_m4",
            title: "Maintain Continuous IFRS & Tax Updates",
            detail: "Stay current with annual budget changes and automation tools in modern accounting.",
            resourceHint: "Follow ICAP / ACCA Pakistan briefings",
          },
        ],
      },
    ],
  },
  {
    id: "vocational_cloud",
    title: "IT Support, Networking, Cloud & Technical Trades",
    category: "Vocational & Infrastructure",
    summary:
      "Fast, hands-on pathway for Matric, Intermediate, DAE, or graduate youth to enter IT support, networking, cybersecurity operations, and cloud administration.",
    estimatedDuration: "3 to 6 Months",
    entrySalaryRange: "PKR 55,000 to 140,000/month (local, remote & Gulf)",
    targetRoles: [
      "IT Support & Systems Administrator",
      "Junior Network / NOC Engineer",
      "Cloud Operations Associate",
      "Junior Cybersecurity Analyst (SOC L1)",
    ],
    recommendedCertifications: [
      "Google IT Support Professional Certificate (Coursera)",
      "NAVTTC Cloud Computing / Cybersecurity Practitioner (NVQF Level 4)",
      "CompTIA A+ / Network+ or Cisco CCNA",
    ],
    phases: [
      {
        id: "vc_p1",
        phaseNumber: 1,
        title: "Hardware, Operating Systems & Troubleshooting",
        duration: "Weeks 1 to 5",
        goal: "Diagnose computer, OS, and workplace IT issues systematically.",
        milestones: [
          {
            id: "vc_p1_m1",
            title: "PC Hardware, Windows & Linux Command Line Basics",
            detail: "Install operating systems, manage files/permissions in Linux (Ubuntu), and diagnose boot issues.",
            resourceHint: "Google IT Support Course 1 & VirtualBox home lab",
          },
          {
            id: "vc_p1_m2",
            title: "Active Directory, User Accounts & Helpdesk Ticketing",
            detail: "Practice resetting access, managing group policies, and writing clear ticket resolutions.",
            resourceHint: "Free Windows Server evaluation VM lab",
          },
          {
            id: "vc_p1_m3",
            title: "Basic Shell Scripting (Bash / PowerShell)",
            detail: "Automate routine backups, log checks, and system updates.",
            resourceHint: "Practice 10 common admin automation scripts",
          },
          {
            id: "vc_p1_m4",
            title: "Document a Home Lab Troubleshooting Guide",
            detail: "Write step-by-step solutions for 5 common enterprise IT support tickets.",
            resourceHint: "Publish cleanly on GitHub or Notion",
          },
        ],
      },
      {
        id: "vc_p2",
        phaseNumber: 2,
        title: "Computer Networking & Security Fundamentals",
        duration: "Weeks 6 to 12",
        goal: "Configure networks, understand TCP/IP, DNS, firewalls, and secure endpoints.",
        milestones: [
          {
            id: "vc_p2_m1",
            title: "TCP/IP, Subnetting, DNS, DHCP & Routing",
            detail: "Build simulated office networks and diagnose packet flow using Packet Tracer.",
            resourceHint: "Cisco Skills for All (Free) & Professor Messer Network+",
          },
          {
            id: "vc_p2_m2",
            title: "Firewall Rules, VPNs & Wi-Fi Security",
            detail: "Configure secure office access, WPA3, VLAN segmentation, and encrypted tunnels.",
            resourceHint: "Hands-on Packet Tracer / GNS3 labs",
          },
          {
            id: "vc_p2_m3",
            title: "Cybersecurity Hygiene & Log Analysis",
            detail: "Identify phishing, malware indicators, suspicious SSH logins, and basic SIEM alerts.",
            resourceHint: "TryHackMe Pre-Security & SOC Level 1 rooms",
          },
          {
            id: "vc_p2_m4",
            title: "Lab Deliverable: Small Office Network Architecture",
            detail: "Design and document a secure 30-user office network with diagrams and IP plan.",
            resourceHint: "Great proof of skill for IT/NOC interviews",
          },
        ],
      },
      {
        id: "vc_p3",
        phaseNumber: 3,
        title: "Cloud Administration & DevOps Essentials",
        duration: "Weeks 13 to 18",
        goal: "Manage cloud servers, storage, backups, and containers in real cloud platforms.",
        milestones: [
          {
            id: "vc_p3_m1",
            title: "Cloud Core Concepts (AWS or Azure Free Tier)",
            detail: "Launch virtual machines, configure IAM least-privilege roles, security groups, and object storage.",
            resourceHint: "AWS Skill Builder / Microsoft Learn AZ-900",
          },
          {
            id: "vc_p3_m2",
            title: "Docker Containers & Basic Deployment",
            detail: "Package and run a web service inside Docker with environment variables and health checks.",
            resourceHint: "Docker official getting started lab",
          },
          {
            id: "vc_p3_m3",
            title: "Monitoring, Backups & Incident Response",
            detail: "Set up uptime alerts, automated snapshots, and clear incident recovery checklists.",
            resourceHint: "CloudWatch / open-source monitoring basics",
          },
          {
            id: "vc_p3_m4",
            title: "Project: Host a Monitored Linux Web App in the Cloud",
            detail: "Deploy with HTTPS, firewall rules, and documented architecture.",
            resourceHint: "Document setup steps cleanly on GitHub",
          },
        ],
      },
      {
        id: "vc_p4",
        phaseNumber: 4,
        title: "Certification & Career Placement",
        duration: "Weeks 19 to 24",
        goal: "Move into paid IT support, NOC, cloud associate, or Gulf technical roles.",
        milestones: [
          {
            id: "vc_p4_m1",
            title: "Complete Your Verified Trade or Cloud Certification",
            detail: "Sit for NAVTTC assessment, Google IT Support, AWS Cloud Practitioner, or CCNA.",
            resourceHint: "Include verifiable credential badge on LinkedIn",
          },
          {
            id: "vc_p4_m2",
            title: "Build a Lab-Backed Technical Resume",
            detail: "List specific tools configured (Linux, Active Directory, Cisco Packet Tracer, AWS, Docker).",
            resourceHint: "Keep resume focused on hands-on labs and outcomes",
          },
          {
            id: "vc_p4_m3",
            title: "Apply to ISPs, Managed Service Providers & Software Houses",
            detail: "Target Nayatel, PTCL, StormFiber, corporate IT departments, and international MSP support desks.",
            resourceHint: "Prepare scenario-based troubleshooting answers",
          },
          {
            id: "vc_p4_m4",
            title: "Plan Your Next 12-Month Upgrade (DevOps or SOC)",
            detail: "After 6 months in IT/NOC support, specialize deeper into Cloud DevOps or Cybersecurity.",
            resourceHint: "Steady stepping stone to high-income engineering",
          },
        ],
      },
    ],
  },
];
