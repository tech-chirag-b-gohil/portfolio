import chase from "@/assets/jpmorganchase_logo.jpeg";
import ada from "@/assets/55ip_logo.svg";
import zi from "@/assets/zi_systech_logo.png";

export const companies = [
  {
    name: "JPMorganChase",
    logo: chase,
    roles: [
      {
        title: "Software Engineer III",
        dates: "Feb 2023 – Present",
        summary: "I lead UI development for PM Dashboard and build Python services for trading and monitoring.",
        overview: {
          applications: ["PM Dashboard", "55ip", "Trade Generation", "Watchtower", "RedisExplorer"],
          technologies: ["React.js", "TypeScript", "Python", "Django", "AG Grid", "AWS"],
          responsibilities: [
            { icon: "product", title: "Product ownership", text: "I own Scope-Based Config Manager and Watchtower. I co-owned RedisExplorer." },
            { icon: "code", title: "Technical expertise", text: "I build data grids, trading APIs and monitoring tools for batch jobs." },
            { icon: "people", title: "Leadership", text: "I mentor 7 developers, guide architecture and serve as the technical contact for 55ip and Trade Generation." },
            { icon: "quality", title: "Engineering excellence", text: "I automate tests and deployments, improve performance and build reusable Python packages." },
          ],
        },
        details: [
          "Built Watchtower and a reusable Django package for hierarchical configuration, review and audit with AI assistance from Claude.",
          "Co-owned RedisExplorer and built its monitoring interface using Django views, templates and forms.",
          "Improved data visualization performance by 50% with AG Grid grouping, aggregation, tree data, master-detail views and server-side data handling.",
          "Built REST APIs for account submission and trade orders, and moved shared business logic into reusable Python packages.",
          "Worked with backend engineers and analysts on AWS architecture, scheduled workers, database models and data flow.",
          "Created a responsive MUI design system, used code splitting and lazy loading, and reached over 80% test coverage with Jest and React Testing Library.",
          "Automated testing and deployment with Jenkins. Reviewed pull requests and guided React architecture across 55ip and Trade Generation.",
        ],
      },
      {
        title: "Software Engineer I",
        dates: "Apr 2021 – Jan 2023",
        summary: "I modernized the 55ip portal and sped up trade reviews and daily reporting.",
        overview: {
          applications: ["55ip", "Trade Generation"],
          technologies: ["React.js", "TypeScript", "Redux", "Material UI", "Python 3.10", "Django ORM", "Node.js", "Puppeteer-core"],
          responsibilities: [
            { icon: "migration", title: "AngularJS to React", text: "I led the migration of the 55ip portal to React, TypeScript and Redux in five months." },
            { icon: "data", title: "Large datasets", text: "I built React interfaces that could handle more than 500,000 rows." },
            { icon: "documents", title: "PDF generation", text: "I cut the time to generate each PDF from 10 seconds to 3." },
            { icon: "api", title: "Python REST APIs", text: "I built reporting APIs with Python and the Django ORM to automate daily tasks." },
          ],
        },
        details: [
          "Used AG Grid to reduce the Trade Generation page load time from three minutes to two seconds.",
          "Reduced daily reporting time by 80% by exposing Python commands and database queries through REST APIs.",
          "Built a Node.js tool with Puppeteer-core that generated more than 1,000 PDFs a day.",
        ],
      },
    ],
  },
  {
    name: "Ada Annex Advisory",
    logo: ada,
    roles: [{
      title: "Software Developer",
      dates: "Nov 2019 – Mar 2021",
      summary: "I worked on the web interfaces and Python backend for 55ip and Trade Generation.",
      overview: {
        applications: ["55ip", "Trade Generation"],
        technologies: ["React.js", "AngularJS", "JavaScript", "Python"],
        responsibilities: [
          { icon: "components", title: "UI components", text: "I built and maintained more than 20 components in React and AngularJS." },
          { icon: "performance", title: "Frontend performance", text: "I optimized data views to handle up to 50,000 records." },
          { icon: "code", title: "Python backend", text: "I simplified legacy Python code to make it easier to read, maintain and extend." },
        ],
      },
      details: [
        "Refined more than 10 wireframes with team feedback before implementing the designs in JavaScript, HTML and CSS.",
        "Reduced code complexity by 25% by refactoring legacy Python code.",
      ],
    }],
  },
  {
    name: "ZI Systech",
    logo: zi,
    roles: [{
      title: "Frontend Developer",
      dates: "Aug 2017 – Nov 2019",
      summary: "I built the frontend for Let’s Talk! and maintained the company’s WordPress site.",
      overview: {
        applications: ["Let’s Talk!"],
        technologies: ["JavaScript", "AngularJS", "jQuery", "HTML5", "CSS3", "WordPress"],
        responsibilities: [
          { icon: "product", title: "Independent ownership", text: "I was the sole developer responsible for the portal UI for over 18 months." },
          { icon: "code", title: "Frontend development", text: "I delivered more than 20 features using AngularJS, jQuery, JavaScript, HTML and CSS." },
          { icon: "accessibility", title: "Accessibility and compatibility", text: "I used semantic HTML and ARIA to follow WCAG guidance and tested the portal across browsers and mobile devices." },
        ],
      },
      details: [
        "Worked with designers and product managers to turn requirements into portal features.",
        "Reduced page load times by 80% and addressed browser slowdowns.",
        "Checked compatibility in Chrome, Firefox, Safari, Edge and Internet Explorer.",
      ],
    }],
  },
];
