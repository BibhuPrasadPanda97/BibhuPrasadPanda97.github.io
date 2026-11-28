export interface Job {
  company: string;
  role: string;
  period: string;
  start: { y: number; m: number; d?: number };
  end?: { y: number; m: number };
  summary: string[];
  details: string[];
  tech: string[];
}
export interface Project { title: string; description: string; stack: string[] }
export interface SkillGroup { name: string; color: string; items: string[] }

export const links = {
  github: "https://github.com/BibhuPrasadPanda97",
  linkedin: "https://www.linkedin.com/in/bibhuprasadpanda97/",
  email: "bibhuprasad619.bpl@gmail.com",
};

export const profile = {
  name: "Bibhu Prasad Panda",
  heroTitle: "SharePoint and Power Platform Developer",
  about:
    "I design and ship Microsoft 365 solutions end to end: from SharePoint migrations and SPFx front ends to Dataverse-backed Power Apps, automated approvals and validation flows, and workspace provisioning across Microsoft 365.",
};

export const skills: SkillGroup[] = [
  { name: "Microsoft 365", color: "#0F6CBD", items: ["SharePoint Online", "SharePoint 2019", "SPFx", "Microsoft 365 Groups", "Microsoft Entra ID"] },
  { name: "Power Platform", color: "#742774", items: ["Power Apps", "Power Automate", "Dataverse", "Nintex Workflows"] },
  { name: "Migration and automation", color: "#038387", items: ["ShareGate", "PowerShell", "SharePoint migration", "Process automation"] },
  { name: "Development", color: "#CA5010", items: ["React", "JavaScript", "jQuery", "HTML and CSS", "REST APIs", "C#", "Python", "SQL"] },
];

export const experience: Job[] = [
  {
    company: "Virtusa",
    role: "Senior Software Engineer",
    period: "Nov 2024 - Present",
    start: { y: 2024, m: 11, d: 4 },
    summary: [
      "Designed and built four enterprise apps from scratch on SPFx, Power Apps, Dataverse and Power Automate.",
      "Automated onboarding, offboarding and workspace provisioning across Microsoft 365.",
    ],
    details: [
      "Mass upload and validation: SPFx front end plus Power Automate flows that check every Excel row against JSON rules and SAP APIs.",
      "Readiness and performance tracking: Power Apps on Dataverse with self-ratings, approvals and backend flows.",
      "Supplier Management Information System, built as an SPFx project.",
      "User onboarding and offboarding automated across SharePoint, Microsoft 365 groups and meeting calendars.",
      "Phase two agentic app: one click creates a SharePoint site, Microsoft 365 group, meeting calendars and OneNote.",
      "Used the HTTP with Microsoft Entra ID (preauthorized) action in Power Automate to create shared mailbox calendars without an app registration.",
    ],
    tech: ["SPFx", "Power Apps", "Dataverse", "Power Automate", "SAP APIs", "Microsoft Entra ID"],
  },
  {
    company: "LTIMindtree",
    role: "Senior Software Engineer",
    period: "Feb 2023 - Nov 2024",
    start: { y: 2023, m: 2 },
    end: { y: 2024, m: 11 },
    summary: [
      "Delivered SPFx solutions and SharePoint 2019 customizations for enterprise clients.",
      "Automated approvals and data loads with Nintex, Power Apps and C#.",
    ],
    details: [
      "Custom SharePoint list form for Open Order Booking, using HTML and JavaScript.",
      "Approval-pending dashboard in JavaScript and jQuery, with data export.",
      "C# console application that automates loading Excel data into SharePoint lists.",
      "Power Apps item-creation app driven by user permissions in SharePoint Online.",
      "Nintex flows for process automation.",
    ],
    tech: ["SPFx", "SharePoint 2019", "Nintex", "Power Apps", "C#", "jQuery"],
  },
  {
    company: "Accenture",
    role: "Analytics and Modeling Analyst",
    period: "Nov 2022 - Feb 2023",
    start: { y: 2022, m: 11 },
    end: { y: 2023, m: 2 },
    summary: [
      "Configured SharePoint lists together with business stakeholders.",
      "Built custom form apps and automated their approvals.",
    ],
    details: [
      "Configured SharePoint lists with various stakeholders.",
      "Created custom form applications on SharePoint using JavaScript and jQuery.",
      "Automated the approval flow with Power Automate.",
    ],
    tech: ["SharePoint", "JavaScript", "jQuery", "Power Automate"],
  },
  {
    company: "Tata Consultancy Services",
    role: "System Engineer",
    period: "Jun 2019 - Nov 2022",
    start: { y: 2019, m: 6 },
    end: { y: 2022, m: 11 },
    summary: [
      "Migrated about 500 SharePoint 2010 site collections to SharePoint Online.",
      "Built about 200 Power Automate flows and 3 Power Apps dashboards.",
    ],
    details: [
      "Content-only, structural, files and lists, and Microsoft 365 group migrations using ShareGate.",
      "PowerShell script that automates migrating site pages from on-premises to SharePoint Online.",
      "Customer satisfaction index of 100% after the migration was completed.",
      "Replicated SharePoint Designer 2010 workflows as Power Automate flows.",
      "Power Apps forms integrated into SharePoint lists, plus 3 dashboards for monthly report visualization embedded in SharePoint pages.",
      "Custom list and approval forms using JavaScript and REST API.",
      "Retrieved 30,000+ active users from the SharePoint Admin Center; a Python script comparing them with the live application cut validation time by about 30%.",
    ],
    tech: ["ShareGate", "PowerShell", "Power Automate", "Power Apps", "Python", "REST API"],
  },
];

export const projects: Project[] = [
  { title: "Mass Upload and Validation", description: "SPFx front end lands Excel files in a SharePoint library. Power Automate validates every row against JSON rules and SAP APIs.", stack: ["SPFx", "Power Automate", "SAP APIs"] },
  { title: "Readiness and Performance Tracker", description: "Power Apps and Dataverse app where users rate their own accomplishments, with approvals and backend flows.", stack: ["Power Apps", "Dataverse", "Power Automate"] },
  { title: "User Onboarding and Offboarding", description: "Automates onboarding and offboarding across SharePoint, Microsoft 365 groups, meeting calendars and meetings.", stack: ["Power Apps", "Power Automate", "SharePoint"] },
  { title: "Agentic Workspace Provisioning", description: "Phase two: one click creates a SharePoint site, Microsoft 365 group, meeting calendars and OneNote for a team.", stack: ["Power Automate", "Microsoft Entra ID", "OneNote"] },
  { title: "Supplier Management Information System", description: "Supplier management system delivered as an SPFx project on SharePoint.", stack: ["SPFx", "SharePoint"] },
];

export const education = [
  { title: "PG Diploma in Data Science", detail: "IIIT Bangalore, Feb 2021 - Mar 2022. Python, regression, tree models, time series forecasting, CNNs and RNNs." },
  { title: "B.Tech, Electronics and Communications Engineering", detail: "KL University, Vijayawada, Jul 2015 - May 2019" },
];

export const certifications = [
  "Microsoft Certified: Power Platform Fundamentals",
  "Microsoft Certified: Power Platform Developer Associate",
];
