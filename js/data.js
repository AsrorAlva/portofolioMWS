// Central content store. Replace pending values only with verified information.

export const profileData = {
  github: "https://github.com/MWS-MAD-Labs",
  email: "",
  image: "assets/images/profile/profile.png"
};

// REPLACE WITH YOUR ACTUAL PROJECT SCREENSHOTS AND VERIFIED EVIDENCE URLS.
export const projects = [
  {
    id: "central-database-user",
    number: "01",
    name: "Central Database User",
    overview: "A responsive user-facing interface for the school's central database platform.",
    problem: "The platform required a clear, reliable interface that could support users across screen sizes through release.",
    role: "Frontend Developer",
    contribution: "Built the frontend from the initial layout through release, including UI/UX decisions and responsive behavior, while coordinating with the wider project team.",
    implementation: "Structured reusable interface patterns, responsive layouts, and release-ready frontend states.",
    outcome: "Delivered the production frontend used to access the central database user platform.",
    image: "assets/images/projects/central-database-user.png",
    launch: "https://db.millenniaws.sch.id/",
    github: "https://github.com/MWS-MAD-Labs/mws-central-database-user.git"
  },
  {
    id: "mws-hub",
    number: "02",
    name: "MWS HUB",
    overview: "A centralized bridge for integrated school systems and role-based account access.",
    problem: "System access and GPT code retrieval were distributed across separate workflows, including Google Apps Script.",
    role: "Project Initiator & Frontend Developer",
    contribution: "Initiated the platform, developed its frontend with backend support from a colleague, and helped centralize GPT code retrieval and role-based access flows.",
    implementation: "Created the interface architecture and connected centralized access workflows to backend services.",
    outcome: "Established a single access point that organizes system availability according to position and role.",
    image: "assets/images/projects/mws-hub.png",
    launch: "https://app.millenniaws.sch.id/",
    github: "https://github.com/MWS-MAD-Labs/mws-hub.git"
  },
  {
    id: "mws-website",
    number: "03",
    name: "MWS Website",
    overview: "A ground-up redesign of the Millennia World School public website.",
    problem: "The website needed a modernized experience, clearer system flow, and a more immersive way to present the school environment.",
    role: "Web Developer & UI Planner",
    contribution: "Planned the system flow, redesigned the website from scratch, and developed the 360-degree viewing feature as part of the team delivery.",
    implementation: "Built responsive page structures and integrated an interactive 360-degree presentation experience.",
    outcome: "Produced a modern beta website with clearer navigation and a richer visual overview of the school.",
    image: "assets/images/projects/mws-website.png",
    launch: "https://beta.millenniaws.sch.id/",
    github: "https://github.com/MWS-MAD-Labs/mws-website.git"
  },
  {
    id: "mws-idp",
    number: "04",
    name: "MWS IDP",
    overview: "A unified platform for Individual Development Plan submission and analytics.",
    problem: "Form submission and analytics were split between Google Forms and a separate Apps Script dashboard.",
    role: "Fullstack Contributor & Visual Identity Contributor",
    contribution: "Helped rebuild the workflow with modern web technology, unify submission and analytics, and develop the application's visual identity and logo.",
    implementation: "Combined form and dashboard workflows within one web platform and supported its interface and integration work.",
    outcome: "Consolidated previously separate tools into a more maintainable and coherent experience.",
    image: "assets/images/projects/mws-idp.png",
    launch: "https://app.millenniaws.sch.id/idp/",
    github: "https://github.com/MWS-MAD-Labs/mws-idp.git"
  },
  {
    id: "sade",
    number: "05",
    name: "Sade",
    overview: "The visual rebranding implementation that transitioned the Exima product into Sade.",
    problem: "The application required a consistent transition to its new brand identity without disrupting the existing product experience.",
    role: "Frontend & Brand Implementation Contributor",
    contribution: "Implemented the Exima-to-Sade rebrand across the interface, including visual identity updates and the current color palette.",
    implementation: "Updated application styling, identity elements, and interface colors to consistently represent the Sade brand.",
    outcome: "Delivered a cohesive visual transition reflected in the current application interface.",
    image: "assets/images/projects/sade.png",
    launch: "https://sade.millenniaws.sch.id/dashboard",
    github: "https://github.com/MWS-MAD-Labs/Sade.git"
  }
];

// Single source of truth for Work D.2/D.3 and Side Work.
export const workData = {
  // REPLACE WITH VERIFIED CROSS-UNIT PROJECT DATA when available.
  crossUnit: [],
  // REPLACE WITH VERIFIED ADDITIONAL RESPONSIBILITY DATA when available.
  others: []
};

export const professionalDevelopment = [
  {
    id: "devfest-2026",
    title: "GDG DevFest Bogor 2026",
    meta: "Graha Pakuan Siliwangi Unpak, Bogor",
    activities: ["Developers Stage — Main Stage", "Builders Stage — Studio", "Cloud learning sessions", "Cloud hands-on labs"],
    learning: "Expanded practical awareness of cloud tooling, developer workflows, and approaches shared by the local technology community.",
    application: "Relevant concepts are reviewed for use in deployment practices, system integration, and maintainable internal applications.",
    evidence: ""
  },
  {
    id: "workspace-training",
    title: "Google Workspace for Education Training",
    meta: "Date and organizer pending confirmation",
    activities: ["Training details pending", "Learning material pending"],
    learning: "Learning outcomes will be added after the verified training notes are available.",
    application: "Practical application notes are pending documentation.",
    certificate: "",
    assignmentLetter: ""
  }
];

export const appreciation = [];
