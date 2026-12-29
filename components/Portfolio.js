import Image from "next/image";
import {
  Accessibility, ArrowRightLeft, ArrowUp, ArrowUpRight, Blocks, CodeXml,
  FileText, Gauge, Mail, Package, Plus, Server, Table2, Users, Workflow,
} from "lucide-react";
import { EMAIL_LINK, GITHUB_LINK, LINKEDIN_LINK } from "@/constants/connectLinks";
import { companies, skills } from "@/constants/portfolio";
import Header from "./Header";
import CopyMenu from "./CopyMenu";
import Portrait from "./Portrait";
import Work from "./Work";

function Socials() {
  return <div className="socials">
    <a href={GITHUB_LINK} aria-label="GitHub" target="_blank" rel="noreferrer"><span className="github" /></a>
    <a href={LINKEDIN_LINK} aria-label="LinkedIn" target="_blank" rel="noreferrer"><span className="linkedin" /></a>
  </div>;
}

function Actions() {
  return <div className="actions">
    <a className="pill primary" href="#contact">Get in touch <ArrowUpRight size={20}/></a>
    <Socials />
  </div>;
}

function Hero({ design }) {
  if (design === "editorial") return (
    <section className="wrap hero" id="about">
      <div>
        <p className="eyebrow">Full-stack engineer · Mumbai, India</p>
        <h1>Chirag <em>Gohil</em></h1>
        <p className="intro">I build trading tools at JPMorganChase. My work spans React interfaces, Python services and the teams behind them.</p>
        <Actions />
      </div>
      <Portrait />
      <dl className="metrics">
        <div><dt>3 min → 2 sec</dt><dd>Trade page load time</dd></div>
        <div><dt>500k+</dt><dd>Rows handled in React</dd></div>
        <div><dt>7</dt><dd>Developers mentored</dd></div>
      </dl>
    </section>
  );

  if (design === "terminal") return (
    <section className="wrap hero" id="about">
      <div>
        <p className="eyebrow">~/chirag-gohil</p>
        <h1>Full-stack<br/><em>engineer_</em></h1>
        <p className="intro">I’m Chirag, a software engineer at JPMorganChase. I build fast interfaces for financial data and the services that power them.</p>
        <Actions />
      </div>
      <div className="editor">
        <div><i/><i/><i/>profile.ts</div>
        <pre><code><b>const</b> chirag = {"{"}<br/>
          {"  "}location: <em>&quot;Mumbai, India&quot;</em>,<br/>
          {"  "}frontend: [<em>&quot;React&quot;</em>, <em>&quot;TypeScript&quot;</em>],<br/>
          {"  "}backend: [<em>&quot;Python&quot;</em>, <em>&quot;Django&quot;</em>],<br/>
          {"  "}building: <em>&quot;Trading tools&quot;</em>,<br/>
          {"  "}since: <b>2017</b><br/>{"}"};
        </code></pre>
      </div>
    </section>
  );

  return (
    <section className="wrap hero" id="about">
      <div className="copy">
        <p className="greeting"><span aria-hidden="true">👋</span> Hi, I’m Chirag Gohil</p>
        <h1>Full-stack<br/><em>Engineer.
          <svg aria-hidden="true" viewBox="0 0 390 23" preserveAspectRatio="none">
            <path d="M4 19Q141 -4 384 9Q212 5 74 21Q176 7 303 6" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
          </svg>
        </em></h1>
        <p className="intro">I build trading tools and real-time dashboards at <strong>JPMorganChase</strong> with React, TypeScript and Python.</p>
        <Actions />
      </div>
      <Portrait decorated />
    </section>
  );
}

const responsibilityIcons = {
  product: Package, code: CodeXml, people: Users, quality: Workflow,
  migration: ArrowRightLeft, data: Table2, documents: FileText, api: Server,
  components: Blocks, performance: Gauge, accessibility: Accessibility,
};

function RoleTools({ applications, technologies }) {
  return (
    <div className="roleTools">
      <h5>{applications.length === 1 ? "Application" : "Applications"}</h5>
      <div className="roleTags">
        {applications.map(name => <span className="appTag" key={name}>{name}</span>)}
      </div>
      <h5>Core technologies</h5>
      <div className="roleTags">
        {technologies.map(name => <span key={name}>{name}</span>)}
      </div>
    </div>
  );
}

function Role({ role }) {
  const { overview } = role;
  return (
    <div className="role">
      <div className="roleIntro">
        <h4>{role.title}</h4><p className="dates">{role.dates}</p>
        <p>{role.summary}</p>
      </div>
      <RoleTools {...overview} />
      <div className="roleBody">
        <div className="responsibilities">
          {overview.responsibilities.map(({ icon, title, text }) => {
            const Icon = responsibilityIcons[icon];
            return (
              <div key={title}>
                <h5><span><Icon size={18} aria-hidden="true" /></span>{title}</h5>
                <p>{text}</p>
              </div>
            );
          })}
        </div>
        <details>
          <summary>Detailed achievements <Plus size={16}/></summary>
          <ul>{role.details.map(item => <li key={item}>{item}</li>)}</ul>
        </details>
      </div>
    </div>
  );
}

function Experience() {
  return <section className="wrap block experience" id="experience">
    <h2>Experience<span>.</span></h2>
    {companies.map(company => company.roles.map(role => (
      <article key={role.title}>
        <div className="employer">
          <Image alt="" src={company.logo} width={48} height={48} />
          <div><h3>{company.name}</h3><p>Full-time · Mumbai, India</p></div>
        </div>
        <Role role={role} />
      </article>
    )))}
  </section>;
}

export default function Portfolio({ design = "studio" }) {
  return (
    <div className={`site ${design}`}>
      <CopyMenu />
      <Header />
      <main>
        <Hero design={design} />
        <Work />
        <Experience />
        <section className="wrap block skills" id="skills">
          <div>
            <h2>Skills<span>.</span></h2>
            <p className="tenure">9 years with React<br/>7 years with Python</p>
          </div>
          <div>
            {skills.map(([name, list]) => (
              <details key={name}>
                <summary>{name}<Plus /></summary>
                <p>{list}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <footer id="contact">
        <div className="wrap">
          <h2>Let’s connect<span>.</span></h2>
          <a className="email" href={EMAIL_LINK}><Mail />{EMAIL_LINK.slice(7)} <ArrowUpRight /></a>
          <div className="bottom">
            <Socials />
            <a href="#about">Back to top <ArrowUp size={17}/></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
