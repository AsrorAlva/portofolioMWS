// Central content store. Replace pending values only with verified information.

export const profileData = {
  github: "https://github.com/MWS-MAD-Labs",
  email: "asror@millennia21.id",
  image: "assets/images/profile/profile.png",
};

export const projects = [
  {
    id: "central-database-user",
    number: "01",
    period: "Jul – Oct 2026",
    name: "Central Database User",
    overview:
      "A responsive user-facing interface for the school's central database platform.",
    problem:
      "The platform required a clear, reliable interface that could support users across screen sizes through release.",
    role: "Frontend Developer",
    contribution:
      "Built the frontend from the initial layout through release, including UI/UX decisions and responsive behavior, while coordinating with the wider project team.",
    implementation:
      "Structured reusable interface patterns, responsive layouts, and release-ready frontend states.",
    outcome:
      "Delivered the production frontend used to access the central database user platform.",
    // Evidence screenshots (16:9 looks best). Missing files are hidden automatically.
    images: [
      {
        src: "assets/images/projects/central-database-user-01.jpg",
        caption: "Admin dashboard — employee, student, and class overview",
      },
    ],
    launch: "https://db.millenniaws.sch.id/",
    github: "https://github.com/MWS-MAD-Labs/mws-central-database-user.git",
  },
  {
    id: "mws-hub",
    number: "02",
    period: "Sep – Oct 2026",
    name: "MWS HUB",
    overview:
      "A centralized bridge for integrated school systems and role-based account access.",
    problem:
      "System access and GPT code retrieval were distributed across separate workflows, including Google Apps Script.",
    role: "Project Initiator & Frontend Developer",
    contribution:
      "Initiated the platform, developed its frontend with backend support from a colleague, and helped centralize GPT code retrieval and role-based access flows.",
    implementation:
      "Created the interface architecture and connected centralized access workflows to backend services.",
    outcome:
      "Established a single access point that organizes system availability according to position and role.",
    // Evidence screenshots (16:9 looks best). Missing files are hidden automatically.
    images: [
      {
        src: "assets/images/projects/mws-hub-01.jpg",
        caption: "Sign-in page and mobile app launcher — app.millenniaws.sch.id",
      },
    ],
    launch: "https://app.millenniaws.sch.id/",
    github: "https://github.com/MWS-MAD-Labs/mws-hub.git",
  },
  {
    id: "mws-website",
    number: "03",
    period: "Sep 2026 – present",
    name: "MWS Website",
    overview:
      "A ground-up redesign of the Millennia World School public website.",
    problem:
      "The website needed a modernized experience, clearer system flow, and a more immersive way to present the school environment.",
    role: "Web Developer & UI Planner",
    contribution:
      "Planned the system flow, redesigned the website from scratch, and developed the 360-degree viewing feature as part of the team delivery.",
    implementation:
      "Built responsive page structures and integrated an interactive 360-degree presentation experience.",
    outcome:
      "Produced a modern beta website with clearer navigation and a richer visual overview of the school.",
    // Evidence screenshots (16:9 looks best). Missing files are hidden automatically.
    images: [
      {
        src: "assets/images/projects/mws-website-01.jpg",
        caption: "Homepage hero — beta.millenniaws.sch.id",
      },
    ],
    launch: "https://beta.millenniaws.sch.id/",
    github: "https://github.com/MWS-MAD-Labs/mws-website.git",
  },
  {
    id: "mws-idp",
    number: "04",
    period: "Nov – Dec 2026",
    name: "MWS IDP",
    overview:
      "A unified platform for Individual Development Plan submission and analytics.",
    problem:
      "Form submission and analytics were split between Google Forms and a separate Apps Script dashboard.",
    role: "Fullstack Contributor & Visual Identity Contributor",
    contribution:
      "Helped rebuild the workflow with modern web technology, unify submission and analytics, and develop the application's visual identity and logo.",
    implementation:
      "Combined form and dashboard workflows within one web platform and supported its interface and integration work.",
    outcome:
      "Consolidated previously separate tools into a more maintainable and coherent experience.",
    // Evidence screenshots (16:9 looks best). Missing files are hidden automatically.
    images: [
      {
        src: "assets/images/projects/mws-idp-01.jpg",
        caption: "IDP self-learning report dashboard and mobile submission form",
      },
    ],
    launch: "https://app.millenniaws.sch.id/idp/",
    github: "https://github.com/MWS-MAD-Labs/mws-idp.git",
  },
  {
    id: "sade",
    number: "05",
    period: "Oct 2026",
    name: "Sade",
    overview:
      "The visual rebranding implementation that transitioned the Exima product into Sade.",
    problem:
      "The application required a consistent transition to its new brand identity without disrupting the existing product experience.",
    role: "Frontend & Brand Implementation Contributor",
    contribution:
      "Implemented the Exima-to-Sade rebrand across the interface, including visual identity updates and the current color palette.",
    implementation:
      "Updated application styling, identity elements, and interface colors to consistently represent the Sade brand.",
    outcome:
      "Delivered a cohesive visual transition reflected in the current application interface.",
    // Evidence screenshots (16:9 looks best). Missing files are hidden automatically.
    images: [
      {
        src: "assets/images/projects/sade-01.jpg",
        caption: "Sade dashboard after the rebrand",
      },
    ],
    launch: "https://sade.millenniaws.sch.id/dashboard",
    github: "https://github.com/MWS-MAD-Labs/Sade.git",
  },
];

// Work page data — also used by the Side Work page.
// Optional fields: period/date, image (screenshot or photo path), evidence (document path).
export const workData = {
  // D.2 Cross-unit projects
  crossUnit: [
    {
      name: "Central Database User",
      period: "Jul – Oct 2026",
      units: "MAD Labs · HR · Secretariat",
      background: "A central database for school user data — employees, students, and classes.",
      role: "Frontend Developer",
      contribution:
        "Built the frontend from the initial layout through release, including UI/UX decisions and responsive behavior. I initiated the interface direction so the people who use it daily can work comfortably, coordinating directly with my head unit.",
      outcome: "A production platform built for HR and the Secretariat's needs, bringing school user data into one place.",
      image: "assets/images/projects/central-database-user-01.jpg",
    },
    {
      name: "MWS IDP",
      period: "Nov – Dec 2026",
      units: "MAD Labs · HR · Heads of Unit",
      background:
        "The Individual Development Plan for all employees was previously run by HR through Google Forms and a separate Apps Script dashboard.",
      role: "Fullstack Contributor & Visual Identity Contributor",
      contribution:
        "Helped rebuild the IDP workflow with modern web technology, unifying submission and analytics, and developed the application's visual identity and logo, coordinating directly with my head of unit.",
      outcome:
        "One web platform where employees submit their IDP, and HR and heads of unit monitor the IDP progress of their own unit's staff.",
      image: "assets/images/projects/mws-idp-01.jpg",
    },
  ],
  // D.3 Additional responsibilities / PIC roles (documentation can be added via image/evidence)
  others: [
    { name: "Open House 2026", role: "PIC — Photo Booth", date: "2026-09-26", image: "assets/images/activities/others-open-house-01.jpg" },
    { name: "Millennia Culture Week (MCW) 2026", role: "Supporting Team", date: "2026-10-30", image: "assets/images/activities/others-mcw-01.jpg" },
    { name: "Handball Match", role: "Referee", date: "2026-12-04", image: "assets/images/activities/others-handball-01.jpg" },
    { name: "Family Day 2026", role: "Logistics", date: "2026-12-05", image: "assets/images/activities/others-family-day-01.jpg" },
    { name: "Coffee Morning", role: "PIC — Games", date: "2026-12-21" },
  ],
};

export const professionalDevelopment = [
  {
    id: "devfest-2026",
    title: "GDG DevFest Bogor 2026",
    meta: "Graha Pakuan Siliwangi, Universitas Pakuan — Kota Bogor",
    activities: [
      "Developers Stage keynotes by Google Developer Experts",
      "Builders Stage hands-on workshops, focused on Firebase AI Logic",
    ],
    learning:
      "Key takeaway: Firebase AI Logic — adding Gemini-powered AI features directly to apps through Firebase while keeping AI calls protected from untrusted client devices.",
    application:
      "Used as a reference for bringing AI features into MAD Labs' internal systems — Firebase AI Logic shows how to add Gemini-powered features to our web apps while keeping AI calls protected from untrusted client devices.",
    certificate: "assets/documents/devfest-bogor-2026-certificate.pdf",
  },
];

export const appreciation = [];
