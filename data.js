const EXPERIENCE = [
  {
    role: "IT Automation Officer",
    org: "Ministry of Transportation",
    place: "Toronto, ON",
    dates: "Sept 2025 – Present",
    points: [
      "Designed and developed a full-stack web application used by external contractors and internal engineering staff to submit and review technical specifications, replacing a paper and email process with a single online workflow.",
      "Build and maintain Power BI dashboards and recurring reports used by regional managers to monitor program performance, including the DAX, SQL, and data modelling underneath them.",
      "Administer SharePoint sites, data trackers, and Power Automate workflows across multiple departments.",
      "Lead process standardization and automation, migrating manual data entry and reporting into Python, VBA, and Power Automate solutions.",
      "Integrate data across SharePoint, Excel, SQL, and external systems, building pipelines and validation layers that keep records consistent."
    ]
  },
  {
    role: "Project Coordinator",
    org: "Hydro One",
    place: "Toronto, ON",
    dates: "May 2024 – Sept 2025",
    points: [
      "Supported Salesforce workstreams on enterprise application integration and CRM rollout projects.",
      "Coordinated multidisciplinary teams across engineering, operations, and vendors through planning and delivery.",
      "Built recurring reports, status dashboards, and trackers that informed leadership decisions.",
      "Mapped business processes against platforms to identify integration gaps for remediation planning.",
      "Presented weekly status briefings and executive summaries to senior management."
    ]
  },
  {
    role: "Junior Software Developer",
    org: "TD Bank",
    place: "Toronto, ON",
    dates: "Sept 2023 – May 2024",
    points: [
      "Developed internal banking software across the full SDLC, from requirements and design through testing and release.",
      "Built backend data management tools connecting relational and non-relational databases through REST APIs.",
      "Analyzed operational and control data, recommending controls that strengthened compliance.",
      "Ran validation and quality checks that caught defects before releases reached production."
    ]
  },
  {
    role: "Embedded Controls Intern",
    org: "General Motors Canada",
    place: "Markham, ON",
    dates: "Jan 2022 – Sept 2023",
    points: [
      "Automated regression and performance testing using Python, Perl, and MySQL, removing slow manual test runs.",
      "Built test plans and simulation models with senior engineers for vehicle control software and traced failures to root cause.",
      "Left behind reusable testing tools that engineers continued using after the internship."
    ]
  },
  {
    role: "Meals On Wheels Driver (Volunteer)",
    org: "VON",
    place: "Mississauga, ON",
    dates: "Dec 2024 – Present",
    points: [
      "Deliver meals to elderly clients on a set route, check in on their wellbeing, and flag concerns to the supervisor."
    ]
  }
];

const SKILLS = [
  { group: "AI & Machine Learning", color: "#f0c040", items: ["OpenAI API", "Prompt Engineering", "Structured Output Extraction", "LLM App Design", "AI-assisted Development", "Document & Email Processing"] },
  { group: "Programming & Development", color: "#2196F3", items: ["Python", "SQL", "JavaScript", "TypeScript", "HTML", "CSS", "VBA", "Perl", "REST APIs", "Full-stack Web", "Agile / SDLC"] },
  { group: "Data & Analytics", color: "#4CAF50", items: ["Power BI", "DAX", "Data Modelling", "pandas", "ETL Pipelines", "Power Query", "Advanced Excel", "Data Governance"] },
  { group: "Cloud & Infrastructure", color: "#7E57C2", items: ["AWS Cloud Practitioner", "AWS AI Practitioner", "SC-500 AI & Cloud Security", "Azure AI", "Cloud Security", "Cisco CCNP", "CompTIA Network+", "Cloud Integration"] },
  { group: "Databases", color: "#009688", items: ["SQL Server", "MySQL", "PostgreSQL", "Relational & NoSQL Design"] },
  { group: "Platforms & Automation", color: "#E91E63", items: ["Power Platform", "Power Automate", "SharePoint", "Salesforce", "BMC Remedy", "MS Project"] }
];

const PROJECTS = [
  {
    id: "freightflow",
    title: "FreightFlow",
    status: "Live",
    short: "AI-powered SaaS platform for freight brokers and trucking carriers.",
    longDesc: "A full freight management platform I designed and built solo — product design, backend, frontend, database architecture, and the cloud infrastructure it runs on. It uses the OpenAI API with prompt engineering and structured output extraction to turn unstructured broker emails and rate confirmations into clean, actionable load records, then an email automation and dispatch pipeline routes each rate request to a driver with minimal manual work. It also covers load boards, driver qualification and compliance, per-truck P&L, accounts payable, and a mobile driver portal for proof-of-delivery uploads. I iterate on it based on direct feedback from brokers using it in production.",
    tags: ["Next.js", "TypeScript", "React", "PostgreSQL", "Prisma", "OpenAI API", "Tailwind CSS", "Stripe"],
    liveUrl: null,
    githubUrl: null,
    accent: "#f0c040",
    icon: "truck"
  },
  {
    id: "mto-specs",
    title: "Spec Submission Portal",
    status: "Production",
    short: "Full-stack workflow app replacing a paper and email review process at MTO.",
    longDesc: "A full-stack web application used by external contractors and internal engineering staff at the Ministry of Transportation to submit and review technical specifications. It replaced a paper and email process with a single online workflow, with onboarding, training, and documentation to drive adoption after release.",
    tags: ["Full-stack Web", "SQL", "SharePoint", "Power Automate"],
    liveUrl: null,
    githubUrl: null,
    accent: "#2196F3",
    icon: "doc"
  },
  {
    id: "dashboards",
    title: "Program Performance Dashboards",
    status: "Production",
    short: "Power BI dashboards and data models used by regional managers.",
    longDesc: "Power BI dashboards and recurring business reports that regional managers use to monitor program performance and operational status. I own the DAX measures, SQL, and data model underneath, plus the Python and Power Automate pipelines and validation layers that keep data from SharePoint, Excel, SQL, and external systems consistent.",
    tags: ["Power BI", "DAX", "SQL", "Python", "Power Automate"],
    liveUrl: null,
    githubUrl: null,
    accent: "#4CAF50",
    icon: "chart"
  },
  {
    id: "gm-testing",
    title: "Automated Test Harness",
    status: "Completed",
    short: "Regression and performance test automation for vehicle control software.",
    longDesc: "At General Motors Canada I automated regression and performance testing for embedded vehicle control software using Python, Perl, and MySQL, removing the manual test runs that slowed the verification team. The reusable tools stayed in use after my internship ended.",
    tags: ["Python", "Perl", "MySQL", "Test Automation"],
    liveUrl: null,
    githubUrl: null,
    accent: "#7E57C2",
    icon: "test"
  }
];
