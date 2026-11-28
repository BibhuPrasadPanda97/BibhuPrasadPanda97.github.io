export interface Job {
  company: string;
  role: string;
  period: string;
  points: string[];
}
export interface Project {
  title: string;
  summary: string;
  stack: string[];
}

// Optional contact links: leave empty to hide.
export const links = {
  github: "https://github.com/BibhuPrasadPanda97",
  linkedin: "https://www.linkedin.com/in/bibhuprasadpanda97/",
  email: "bibhuprasad619.bpl@gmail.com",
};

export const profile = {
  name: "Bibhu Prasad Panda",
  title: "SharePoint & Power Platform Developer",
  tagline:
    "7+ years building enterprise solutions on Microsoft 365: SharePoint, SPFx, Power Apps, Power Automate and Dataverse.",
  about:
    "I design and ship Microsoft 365 solutions end to end: from migrating hundreds of legacy SharePoint sites to building SPFx front ends, Dataverse-backed Power Apps and automated approval and validation flows. I like turning messy manual processes into reliable, auditable workflows.",
};

export const stats = [
  { value: "7+", label: "Years of experience" },
  { value: "500", label: "Site collections migrated" },
  { value: "200", label: "Power Automate flows built" },
  { value: "2", label: "Power Platform certifications" },
];

export const skills: Record<string, string[]> = {
  "Microsoft 365": ["SharePoint Online", "SharePoint 2013/2019", "SPFx", "Microsoft 365 Groups"],
  "Power Platform": ["Power Apps", "Power Automate", "Dataverse", "Nintex Workflows"],
  "Migration & Admin": ["ShareGate", "PowerShell"],
  "Languages": ["TypeScript", "JavaScript", "jQuery", "C#", "Python", "SQL", "REST APIs"],
};

export const experience: Job[] = [
  {
    company: "Virtusa",
    role: "SharePoint & Power Platform Developer",
    period: "Nov 2024 - Present",
    points: [
      "Build production SPFx solutions and Power Apps on Dataverse for enterprise clients.",
      "Design Power Automate flows that validate data against JSON rules and SAP APIs.",
      "Deliver UI apps with backend flows, approvals and tracking.",
    ],
  },
  {
    company: "LTIMindtree",
    role: "Senior Software Engineer",
    period: "Feb 2023 - Nov 2024",
    points: [
      "Developed and maintained SharePoint 2019 Server solutions.",
      "Built SPFx web parts and Nintex workflows for business processes.",
    ],
  },
  {
    company: "Accenture",
    role: "Analytics and Modeling Analyst",
    period: "Nov 2022 - Feb 2023",
    points: ["Worked on analytics and modeling deliverables."],
  },
  {
    company: "Tata Consultancy Services",
    role: "System Engineer",
    period: "2019 - Nov 2022",
    points: [
      "Migrated about 500 SharePoint 2010 on-prem site collections to SharePoint Online using ShareGate, with PowerShell for site pages.",
      "Built about 200 Power Automate flows with the team, including approvals.",
      "Created 3 Power Apps dashboards and a C# console app to load Excel data into SharePoint lists.",
    ],
  },
];

export const projects: Project[] = [
  {
    title: "Excel Upload & Validation App",
    summary:
      "SPFx front end where users upload Excel files into a SharePoint document library. Power Automate reads the file and validates every row against JSON rules and SAP APIs.",
    stack: ["SPFx", "SharePoint", "Power Automate", "SAP APIs"],
  },
  {
    title: "Performance & Progress Tracking App",
    summary:
      "Power Apps and Dataverse app where employees rate themselves on accomplishments, with approval workflows and backend flows.",
    stack: ["Power Apps", "Dataverse", "Power Automate"],
  },
  {
    title: "Onboarding & Offboarding Automation",
    summary:
      "Automates user onboarding and offboarding across SharePoint, Microsoft 365 groups and meeting calendars.",
    stack: ["SharePoint", "Microsoft 365", "Power Automate"],
  },
  {
    title: "SharePoint 2010 to Online Migration",
    summary:
      "Migration of about 500 on-prem site collections to SharePoint Online with ShareGate, plus scripted site page configuration.",
    stack: ["ShareGate", "PowerShell", "SharePoint Online"],
  },
];

export const education = [
  { title: "PG Diploma in Data Science", place: "IIIT Bangalore", period: "2021 - 2022" },
  { title: "B.Tech, Electronics and Communications Engineering", place: "KL University", period: "2015 - 2019" },
];

export const certifications = [
  "Microsoft Power Platform Fundamentals",
  "Microsoft Power Platform Developer Associate",
];
