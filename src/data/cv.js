// All CV content lives here so the site can be updated without touching components.

export const profile = {
  name: 'J K Roshan Kerketta',
  short: 'Roshan Kerketta',
  title: 'AI & Automation Engineer',
  subtitle: 'BIM Manager · AEC Software Developer',
  tagline: 'I design, build and ship the Revit and Navisworks add-ins, APS cloud platforms and AI tools that give BIM teams their design time back.',
  location: 'Dubai, UAE',
  email: 'jkroshan.kerketta@gmail.com',
  linkedin: 'https://www.linkedin.com/in/j-k-roshan-kerketta-a2a4a669',
  linkedinLabel: 'linkedin.com/in/j-k-roshan-kerketta',
  github: 'https://github.com/roshanjohnOBMI',
  githubLabel: 'github.com/roshanjohnOBMI',
  site: 'https://kuldeep3618x.github.io/roshan-cv/',
  cvFile: 'Roshan_Kerketta_CV.pdf',
  portfolioFile: 'Roshan_Kerketta_Visual_Portfolio.pdf',
};

export const stats = [
  { value: '11+', label: 'Years in AEC' },
  { value: '24', label: 'Revit & Navisworks tools in 2 suites' },
  { value: '104', label: 'Versioned releases across 3 products' },
  { value: '4', label: 'Web apps live on Azure' },
  { value: '2', label: 'MCP servers connecting Claude to live models' },
];

export const summary = [
  'Architect-turned AEC software engineer with 11+ years on airports, stadiums, high-rise towers and giga-projects, including two years as a Software Developer at AECOM. Today I am a BIM Manager who designs, builds and maintains the applications and plugins project teams use every day.',
  'Two versioned add-in suites (24 tools for Revit 2024 to 2027 and Navisworks), BIM-Q Central, an Autodesk Platform Services (APS) platform deployed on Azure, overnight batch-QA engines, and MCP servers that let Claude query and analyse live Revit and Navisworks models.',
  'I develop AI-first with Claude Code and my own library of 22 skills and 11 agents for coding standards, release pipelines and Azure deployment. Grounded in ISO 19650 information management, BEP and ACC CDE governance, so the tools fit how projects are really delivered.',
];

export const focus = [
  { name: 'Revit / Navisworks Add-in Development', pct: 92 },
  { name: 'BIM & Information Management (ISO 19650)', pct: 92 },
  { name: 'Autodesk Platform Services (APS) & Azure', pct: 86 },
  { name: 'AI Agents, MCP & Claude Code', pct: 85 },
  { name: 'Power BI, Fabric & Dashboards', pct: 82 },
];

export const projects = [
  { name: 'NEOM Trojena Vault', meta: 'Concept → Detailed Design', place: 'Saudi Arabia', icon: 'mountain' },
  { name: 'Mirage Depot', meta: 'Design & BIM Coordination', place: 'NEOM', icon: 'depot' },
  { name: 'High-Rise Towers', meta: 'Design & BIM Delivery', place: 'Dubai / Bengaluru', icon: 'tower' },
  { name: 'Bin Rashid Stadium', meta: 'BIM Coordination', place: 'Dubai', icon: 'stadium' },
  { name: 'Al Maktoum Airport', meta: 'Model Coordination', place: 'Dubai', icon: 'plane' },
  { name: 'YAS-IB Housing', meta: 'Dynamo Automation', place: 'Abu Dhabi', icon: 'home' },
];

export const portfolio = [
  {
    name: 'MCP servers for Revit and Navisworks',
    stack: 'C# · MCP C# SDK · .NET 8 · Revit 2024–2027',
    text: 'Let Claude Desktop or Claude Code query, analyse and, only after a person switches on Allow Changes, edit live models: element queries, batch parameter edits with a dry run, ray-cast clear heights, travel distances and sight lines.',
  },
  {
    name: 'NavisBatch Pro and RevitBatch',
    stack: '.NET 8 Blazor Hybrid · MVVM · Task Scheduler',
    text: 'Overnight engines that open every federated model on a schedule, run the model checkers and file each report into the project\'s ACC folders, with a Studio app for jobs, schedules and run history.',
  },
  {
    name: 'Misaha: area, code and CAD',
    stack: '.NET 8 Blazor Hybrid · ACadSharp · AI assistant',
    text: 'AI App Challenge entry. Reads PDF, DXF and DWG drawings, detects rooms, flags stated vs measured areas and checks FAR, occupant load and egress against UAE, Saudi and Egyptian codes.',
  },
  {
    name: 'Claude engineering library',
    stack: 'Claude Code · 22 skills · 11 agents',
    text: 'Reusable skills and specialist agents (Revit and Navisworks add-in engineers, APS web-app builder, Azure deployer, release manager, code reviewer) that carry my coding, release and deployment standards into every new project.',
  },
  {
    name: 'ACC → Power BI Pipeline',
    stack: 'Power Query · APS GraphQL',
    text: 'Power Query Online dataflow pulling Revit model data from ACC through the APS Data Exchange GraphQL API into live dashboards.',
  },
  {
    name: 'ACC File-Log Automation',
    stack: 'Power Automate · Power Apps · APS OAuth',
    text: 'Solution using 2-legged APS OAuth to log ACC folder activity into SharePoint through a canvas app.',
  },
];

export const skillGroups = [
  { title: 'Autodesk platform', items: ['Revit', 'Navisworks Manage', 'AutoCAD', 'Civil 3D', 'Dynamo', 'Autodesk Construction Cloud (ACC)', 'Autodesk Platform Services (APS / Forge)'] },
  { title: 'AI & agents', items: ['Claude Code', 'Model Context Protocol (MCP) servers', 'Claude skills & agents', 'AI-assisted code review', 'Copilot / Gemini integration'] },
  { title: 'Development & automation', items: ['C# / .NET 4.8, 8, 10', 'Revit, Navisworks & Civil 3D API', 'WPF', 'Blazor Hybrid', 'Python', 'pyRevit', 'TypeScript', 'React', 'Node.js / Express', 'SQLite', 'WiX / MSI installers', 'Git & GitHub'] },
  { title: 'Cloud & data', items: ['Azure App Service', 'Azure Static Web Apps', 'Azure Functions', 'APS Design Automation', 'Power BI', 'Microsoft Fabric / OneLake', 'Power Automate', 'Power Apps'] },
  { title: 'Information management', items: ['ISO 19650', 'BIM Execution Plans (BEP)', 'CDE setup & governance', 'Clash coordination', 'MEP coordination', 'Authority submittals'] },
];

export const toolUsage = [
  { name: 'Revit', pct: 96 },
  { name: 'Navisworks Manage', pct: 92 },
  { name: 'Python (pyRevit, scripting)', pct: 88 },
  { name: 'C# / .NET (Revit & Navisworks API)', pct: 87 },
  { name: 'APS', pct: 85 },
  { name: 'Power BI / Automate / Apps', pct: 85 },
  { name: 'Claude Code & MCP', pct: 85 },
  { name: 'Azure & APS web apps', pct: 84 },
  { name: 'Dynamo', pct: 78 },
];

export const experience = [
  {
    role: 'BIM Manager',
    org: 'OBMI (OBM International)',
    dates: 'Apr 2026 – Present',
    place: 'Dubai, UAE',
    current: true,
    bullets: [
      'Drive BIM automation and digital delivery: identify repetitive work with project teams, then design, build, release and support the tool that removes it, from requirement to signed installer, user guide and training.',
      'Built and maintain the Revit Tools Suite (14 tools, v1.15.0) and the Navisworks Tools Suite (10 tools, v2.10.0), with semantic versioning, changelogs and one-command release scripts. Every tool has its own page and demo on this site.',
      'Built and deployed BIM-Q Central on Azure: an APS platform for model-sharing compliance, issues, model performance and TIDP/MIDP progress, with AddinHub to deploy, roll back and monitor add-ins across offices.',
      'Brought AI into the delivery workflow: MCP servers that connect Claude to live Revit and Navisworks models, and a shared library of Claude skills and agents that encodes our coding, release and deployment standards.',
      'Built overnight batch QA (NavisBatch, RevitBatch) and cloud model health checks, so model quality reports land in ACC before coordination starts.',
      'Set up and govern CDE structures, workflows and protocols in ACC to ISO 19650; lead BIM strategy, BEP and clash coordination on live projects.',
    ],
  },
  {
    role: 'Senior BIM Architect',
    org: 'LACASA Architects and Engineering Consultants',
    dates: 'Sep 2025 – Apr 2026',
    place: 'Dubai, UAE',
    bullets: [
      'Led architecture design and design development on high-rise projects, from design options to coordinated, submission-ready packages.',
      'Led the design team and coordinated MEP with architecture in the BIM model, resolving interface issues early.',
      'Set up BIM models and projects to client requirements; kept the team synchronized on complex, multidisciplinary models.',
      'Prepared and managed Dubai Municipality submittals.',
    ],
  },
  {
    role: 'Lead Architect',
    org: 'Khatib & Alami',
    dates: 'Mar 2025 – Aug 2025',
    place: 'Bengaluru, India',
    bullets: [
      'ADEK Schools, Abu Dhabi (ALDAR): 1680-capacity Boys and Girls Schools and 2040-capacity Boys School; delivered the Schematic Design package for the 1680 and 2040 Boys Schools.',
      'Led design development, design options and MEP coordination; set up models and projects to client requirements and kept the team synchronized.',
      'Prepared Tasareeh/authority submissions, the LDN package and Abu Dhabi Civil Defense submissions; carried out value engineering against client requirements (CRS).',
      'Managed workforce and resource planning, action tracking and quality audits.',
    ],
  },
  {
    role: 'Senior Architect | BIM Specialist',
    org: 'LACASA Architects and Engineering Consultants',
    dates: 'Oct 2024 – Feb 2025',
    place: 'Dubai, UAE',
    bullets: [
      'Led architecture design and design development on high-rise projects, from design options to coordinated, submission-ready packages.',
      'Led the design team through design development and MEP coordination; set up BIM models and projects to client requirements.',
      'Used Dynamo and Python to automate repetitive BIM tasks; prepared and managed Dubai Municipality submittals.',
    ],
  },
  {
    role: 'Architect and BIM Coordinator',
    org: 'Jacobs',
    dates: 'Jan 2023 – Oct 2024',
    place: 'Dubai, UAE',
    bullets: [
      'Delivered concept and schematic design, detailed design, and design and BIM coordination across disciplines on NEOM Trojena (Vault and Mirage Depot) and The Rig.',
      'Supported constructability and logistics schematics, discarded material management schematics, temporary surrounding road works and excavation works.',
      'Supported TBM launching strategy, gantry, crawler and tower crane deployment strategy, project 4D simulation and The Rig POD modularity design.',
    ],
  },
  {
    role: 'Project Engineer | Software Developer III',
    org: 'AECOM',
    dates: 'Nov 2020 – Dec 2022',
    place: 'Bengaluru, India',
    bullets: [
      'Software Developer in the AEC sector: conceived, designed, documented and tested BIM automation products and trained staff to use them.',
      'Automated workflows and delivered advanced data management and verification of BIM data using custom-built applications.',
      'Developed and deployed desktop applications in Python (tkinter) with Figma and Adobe XD for UI/UX; built a Selenium web-scraping application to extract bulk data from websites.',
      'Worked on the Forge Platform (now APS) and Power BI for data analysis. Stack: Python, JavaScript, Node.js, React, HTML, CSS, Bootstrap, VB.NET, Git, Azure.',
    ],
  },
  {
    role: 'Architect and BIM Coordinator',
    org: 'Dar Al-Handasah (Shair and Partners)',
    dates: 'Dec 2017 – Oct 2020',
    place: 'Pune, India',
    bullets: [
      'Architecture design, design coordination and workflow management on large-scale projects incl. Sheikh Mohammed Bin Rashid Stadium, Ibn Battuta Mall Expansion and Ibn Battuta Hotel.',
      'Used Dynamo and Python to automate processes and improve efficiency across project workflows (R&D in automation, Dec 2017 to Nov 2020).',
      'Created BIM models of Dubai International Airport as-built facilities to support long-term reliability assessment and asset management.',
    ],
  },
  {
    role: 'BIM Architect',
    org: 'AtkinsRéalis',
    dates: 'Aug 2017 – Dec 2017',
    place: 'Bangalore, India',
    bullets: [
      'BIM Architect on the YAS-IB housing project at Yas Island, Abu Dhabi.',
      'Applied Dynamo scripting to improve efficiency and automate BIM workflows.',
    ],
  },
  {
    role: 'Architect and BIM Coordinator',
    org: 'Dar Al-Handasah (Shair and Partners)',
    dates: 'Aug 2015 – Jul 2017',
    place: 'Pune, India',
    bullets: [
      'Architectural design and structural/MEP coordination; prepared construction drawings (concept to tender), details, schedules and presentations, plus fire and life safety (NFPA, DCD, ARFFS) and acoustic reports.',
      'BIM/model coordinator (Revit) on Sheikh Mohammed Bin Rashid Stadium and Al Maktoum International Airport: central models, large-scale Revit models and families.',
      'Clash detection of Revit models in Navisworks with MEP coordination.',
    ],
  },
  {
    role: 'Architectural Intern',
    org: 'RHAA Landscape Architecture + Planning',
    dates: 'Feb 2014 – Jul 2014',
    place: 'New Delhi, India',
    bullets: ['Prepared concept and design development plans, construction documents, BOQs and 3D visualisations.'],
  },
];

export const credentials = {
  education: [{ title: 'Bachelor of Architecture (B.Arch)', org: 'School of Planning & Architecture, New Delhi', year: '2015' }],
  certifications: [
    'Programming Foundations: Algorithms',
    'AI Tools Workshop',
    'Learning Python',
    'Using Python with Excel',
    'Python Essential Training',
  ],
  languages: [
    { name: 'English', level: 'Full professional' },
    { name: 'Hindi', level: 'Native / bilingual' },
  ],
  honors: ['NASA Industrial Design Trophy, 2011'],
};

// The visual portfolio: one image per sheet of the PDF (public/portfolio/sheet-NN.jpg).
export const sheets = [
  { n: '01', title: 'Automation that gives BIM teams their design time back', tag: 'Cover' },
  { n: '02', title: 'BIM-Q Central, the command centre of BIM', tag: 'Platform' },
  { n: '03', title: 'The Revit add-ins, in one ribbon tab', tag: 'Revit' },
  { n: '04', title: 'The real windows, inside Revit', tag: 'Revit' },
  { n: '05', title: 'Model Health Check and TIDP/MIDP, rules to results', tag: 'Cloud checks' },
  { n: '06', title: 'One Navisworks ribbon tab, ten tools', tag: 'Navisworks' },
  { n: '07', title: 'Claude, connected to the live model', tag: 'AI · MCP' },
  { n: '08', title: 'Model checks that run while the team sleeps', tag: 'Batch & desktop' },
  { n: '09', title: 'Shipped, hosted and kept moving', tag: 'Azure · GitHub' },
  { n: '10', title: 'Engineered software, not one-off scripts', tag: 'Engineering practice' },
  { n: '11', title: 'Hours back in design', tag: 'Impact' },
  { n: '12', title: 'Managers get clarity, teams get time back', tag: 'Why it matters' },
  { n: '13', title: 'Architecture-trained, BIM-led, software-built', tag: 'Profile' },
  { n: '14', title: "Let's automate the work around your design delivery", tag: 'Contact' },
];

// Release counts per month, from each product's changelog (December to the 10th).
export const releases = {
  months: ['Sep', 'Oct', 'Nov', 'Dec'],
  rows: [
    { name: 'Navisworks Tools', counts: [13, 16, 12, 2], total: 44 },
    { name: 'BIM-Q Central', counts: [0, 23, 8, 2], total: 33 },
    { name: 'Revit Tools', counts: [5, 11, 9, 2], total: 27 },
  ],
};
