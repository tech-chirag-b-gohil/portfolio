import chase from "@/assets/jpmorganchase_logo.jpeg";
import ada from "@/assets/55ip_logo.svg";
import zi from "@/assets/zi_systech_logo.png";

export const projects = [
  {
    id: "watchtower",
    name: "Watchtower",
    category: "Pipeline monitoring",
    stack: ["React", "Django REST Framework", "AG Grid", "Redux Saga"],
    summary: "A live view of batch jobs and the dependencies between them.",
    story: "I built a custom SVG diagram to show how jobs depend on one another. Operators can follow a pipeline from the diagram into a detailed data grid, while Redux Saga polls for updates.",
    result: "I built the Django service behind the dashboard with 14+ API endpoints, OAuth2/OIDC authentication and pandas aggregation.",
  },
  {
    id: "scope-config",
    name: "Scope-Based Config Manager",
    category: "Reusable Django package",
    stack: ["Python", "Django"],
    summary: "When a setting has different values across scopes, which one applies?",
    story: "I built a reusable Django package that resolves settings by following a hierarchy of scopes. A more specific scope can override a shared default.",
    result: "I also built an interface so teams can review and audit configuration values across scopes.",
  },
  {
    id: "redis",
    name: "RedisExplorer",
    category: "Infrastructure monitoring",
    stack: ["Python", "Django", "Django Templates"],
    summary: "A single dashboard for monitoring multiple Redis instances.",
    story: "I built a server-rendered interface in Django so engineers could check multiple Redis instances in one place.",
    result: "I used Django views, templates and forms to handle the monitoring workflow, with Claude assisting development.",
  },
  {
    id: "console",
    name: "PM Dashboard",
    category: "Portfolio management",
    stack: ["Figma", "React", "TypeScript", "Redux Toolkit", "MUI"],
    summary: "A consistent interface for portfolio management workflows.",
    story: "I led UI development from Figma through implementation, working with product owners and designers to plan each feature.",
    result: "I built responsive components with MUI, connected them to REST APIs and used Redux Toolkit to manage application state.",
  },
  {
    id: "trade",
    name: "Trade Generation",
    category: "Financial data platform",
    stack: ["AG Grid", "React", "TypeScript", "Python"],
    summary: "A faster way to review large sets of trade orders.",
    story: "The trade generation page took three minutes to load. I rebuilt the data view with AG Grid so the team could work with large datasets without the long wait.",
    result: "Page load time fell from three minutes to two seconds. I also built Python APIs for account submission and trade order generation.",
  },
];

export const companies = [
  {
    name: "JPMorganChase",
    logo: chase,
    roles: [
      {
        title: "Software Engineer III",
        dates: "Feb 2023 – Present",
        summary: "I lead UI development for PM Dashboard and build Python services for trading and monitoring.",
        details: [
          "Built Watchtower, RedisExplorer and a reusable Django package for hierarchical configuration, review and audit with AI assistance from Claude.",
          "Improved data visualization performance by 50% with AG Grid grouping, aggregation, tree data, master-detail views and server-side data handling.",
          "Built REST APIs for account submission and trade orders, and moved shared business logic into reusable Python packages.",
          "Worked with backend engineers and analysts on AWS architecture, scheduled workers, database models and data flow.",
          "Created a responsive MUI design system, used code splitting and lazy loading, and reached over 80% test coverage with Jest and React Testing Library.",
          "Automated testing and deployment with Jenkins. Reviewed pull requests, guided React architecture and mentored 5+ UI developers across 55ip and Trade Generation.",
        ],
      },
      {
        title: "Software Engineer I",
        dates: "Apr 2021 – Jan 2023",
        summary: "I led the 55ip portal migration from AngularJS to React, TypeScript and Redux in five months.",
        details: [
          "Built React interfaces that handled 500,000+ rows. Cut the Trade Generation page load time from three minutes to two seconds using AG Grid.",
          "Reduced daily reporting time by 80% through REST APIs built with Python and the Django ORM.",
          "Built a Node.js and Puppeteer tool that produced 1,000+ PDFs daily and cut generation time from ten seconds to three.",
        ],
      },
    ],
  },
  {
    name: "Ada Annex Advisory Service Pvt Ltd",
    logo: ada,
    roles: [{
      title: "Software Developer",
      dates: "Nov 2019 – Mar 2021",
      summary: "I designed and built data interfaces for datasets of up to 50,000 records.",
      details: [
        "Iterated on 10+ wireframes and developed over 20 components with React, AngularJS, JavaScript, HTML and CSS.",
        "Refactored legacy Python code, reducing code complexity by 25%.",
      ],
    }],
  },
  {
    name: "ZI Systech Pvt Ltd",
    logo: zi,
    roles: [{
      title: "UI Developer",
      dates: "Aug 2017 – Nov 2019",
      summary: "I owned the portal UI as the sole UI developer for over 18 months.",
      details: [
        "Delivered 20+ features using HTML, CSS, JavaScript, jQuery and AngularJS, and maintained the WordPress marketing site.",
        "Cut page load times by 80% and tested across five browsers and mobile devices.",
        "Applied WCAG guidance with semantic HTML and ARIA.",
      ],
    }],
  },
];

export const skills = [
  ["Frontend", "React, TypeScript, JavaScript, Next.js, AngularJS, jQuery, HTML5, WordPress, Redux Toolkit, Redux Saga, Redux Thunk, Context API"],
  ["Data visualization", "AG Grid, AG Charts, Recharts, SVG, pandas, NumPy"],
  ["Backend & databases", "Python, Django, Django REST Framework, FastAPI, PostgreSQL, Redis, REST, GraphQL, NestJS, PHP"],
  ["Design & accessibility", "Figma, InVision, Zeplin, WCAG, ARIA, semantic HTML, CSS Grid, Flexbox, SCSS, LESS, MUI, Tailwind, shadcn/ui, Emotion, styled-components, Bootstrap, Ant Design"],
  ["Testing & delivery", "Jest, React Testing Library, Playwright, Puppeteer, Jenkins, GitHub Actions, Git, AWS, Docker"],
  ["Team leadership", "Mentoring, code reviews, architecture, agile planning, cross-team collaboration, Jira, Confluence, Bitbucket"],
];
