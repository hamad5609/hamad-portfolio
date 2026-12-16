import { useRef } from "react";
import Header from "../components/Header";
import Socials from "../components/Socials";
import { useIsomorphicLayoutEffect } from "../utils";
import { stagger } from "../animations";
import Footer from "../components/Footer";
import Head from "next/head";
import Cursor from "../components/Cursor";
import data from "../data/portfolio.json";
import List from "../components/TechTag/tag";
import BackToTop from "../components/BackTop/btn";

const projectMeta = {
  propitive: "AI · SaaS · Property Management",
  focus: "HRM · Dashboard · SaaS",
  1: "E-Commerce · Health & Wellness",
  3: "React · Next.js 15 · eCommerce",
  4: "Next.js · Strapi · News",
  5: "Recruitment · SaaS · Dashboards",
  2: "Next.js · Travel",
  6: "React.js · Custom Cards",
  "4bc81295-a16d-40ad-8786-f01a1929637d": "MongoDB · Express · Node.js · Next.js",
};

function ProjectCard({ project, span }) {
  const tilt = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 10;
    const y = ((e.clientY - r.top) / r.height - 0.5) * -10;
    el.style.transform = `perspective(900px) rotateX(${y}deg) rotateY(${x}deg)`;
  };
  const reset = (e) => {
    e.currentTarget.style.transform = "";
  };
  const domain = project.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <article
      className={`project-card span-${span}`}
      onMouseMove={tilt}
      onMouseLeave={reset}
      onClick={() => window.open(project.url)}
    >
      <span className="project-pin">{domain}</span>
      <div className="project-imgwrap">
        <img src={project.imageSrc} alt={`${project.title} screenshot`} />
      </div>
      <div className="project-body">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-meta">
          <span>{projectMeta[project.id] || "Full-Stack Development"}</span>
          <span className="project-view">View ↗</span>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  const workRef = useRef();
  const aboutRef = useRef();
  const textOne = useRef();
  const textTwo = useRef();
  const textThree = useRef();
  const textFour = useRef();

  const scrollTo = (ref) => window.scrollTo({ top: ref.current.offsetTop, behavior: "smooth" });

  useIsomorphicLayoutEffect(() => {
    stagger(
      [textOne.current, textTwo.current, textThree.current, textFour.current],
      { y: 40, x: -10, transform: "scale(0.95) skew(10deg)" },
      { y: 0, x: 0, transform: "scale(1)" }
    );
  }, []);

  const spans = [6, 6, 3, 3, 3, 3, 4, 4, 4];

  return (
    <div className={`relative ${data.showCursor && "cursor-none"}`}>
      {data.showCursor && <Cursor />}
      <Head>
        <title>Hamad Hameed ☕ — Senior Full-Stack Engineer | SaaS &amp; AI Products</title>
        <meta name="description" content="☕ Hamad Hameed — Senior Full-Stack Engineer with 5+ years building scalable SaaS platforms, dashboards, and AI-powered products with React, Next.js, Node.js, and NestJS. Open to senior roles & contract work." />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Hamad Hameed ☕" />
        <meta property="og:title" content="Hamad Hameed ☕ — Senior Full-Stack Engineer | SaaS & AI Products" />
        <meta property="og:description" content="5+ years building scalable SaaS platforms and AI-powered products, from scratch to deployment. Open to senior roles & contract work." />
        <meta property="og:url" content="https://hamadportfolio.vercel.app/" />
        <meta property="og:image" content="https://hamadportfolio.vercel.app/api/og-image" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Hamad Hameed — Senior Full-Stack Engineer, SaaS and AI products" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Hamad Hameed ☕ — Senior Full-Stack Engineer | SaaS & AI Products" />
        <meta name="twitter:description" content="5+ years building scalable SaaS platforms and AI-powered products, from scratch to deployment." />
        <meta name="twitter:image" content="https://hamadportfolio.vercel.app/api/og-image" />
        <link rel="canonical" href="https://hamadportfolio.vercel.app/" />
      </Head>
      <div className="gradient-circle"></div>
      <div className="gradient-circle-bottom"></div>

      <div className="container sample-container mx-auto mb-10">
        <Header
          handleWorkScroll={() => scrollTo(workRef)}
          handleAboutScroll={() => scrollTo(aboutRef)}
        />

        <section className="hero-grid">
          <div>
            <p className="availability"><span className="avail-dot"></span> Open to senior roles &amp; contract work</p>
            <h1 ref={textOne} className="hero-line">Hello <span className="wave-hand">👋</span></h1>
            <h1 ref={textTwo} className="hero-line">{data.headerTaglineTwo}</h1>
            <h1 ref={textThree} className="hero-line hero-line-sub">{data.headerTaglineThree} — {data.headerTaglineFour}.</h1>
            <Socials className="mt-6" />
          </div>
          <aside className="snapshot-card">
            <h2>Profile snapshot</h2>
            <dl>
              <div><dt>Experience</dt><dd>5+ years</dd></div>
              <div><dt>Core stack</dt><dd>Next.js · NestJS · React</dd></div>
              <div><dt>Focus</dt><dd>SaaS · AI · APIs</dd></div>
              <div><dt>Delivery</dt><dd>Scratch to deployment</dd></div>
            </dl>
          </aside>
        </section>

        <section className="highlights-strip">
          <div><strong>5+ years</strong><span>Building products</span></div>
          <div><strong>20+</strong><span>Featured products</span></div>
          <div><strong>End-to-end</strong><span>Scratch to deployment</span></div>
          <div><strong>AI-ready</strong><span>Automation &amp; integrations</span></div>
        </section>

        <section id="services" className="sample-section">
          <h1 className="section-heading sample-heading">Services.</h1>
          <div className="services-grid">
            {data.services.map((service, i) => (
              <div key={service.id} className="service-item">
                <span className="service-num">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="work" className="sample-section" ref={workRef}>
          <h1 className="section-heading sample-heading">Projects.</h1>
          <p className="section-intro">Selected products built end-to-end — Propitive and Focus featured first.</p>
          <div className="projects-grid">
            {data.projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} span={spans[i] || 4} />
            ))}
          </div>
        </section>

        <section id="experience" className="sample-section" ref={aboutRef}>
          <h1 className="section-heading sample-heading">Experience.</h1>
          <div className="experience-grid">
            <div>
              <p className="experience-copy">{data.aboutpara}</p>
              <div className="focus-tags">
                {["Multi-tenant SaaS", "AI integrations", "Payments", "Real-time features", "Performance", "AWS & CI/CD"].map((t) => (
                  <List key={t} text={t} />
                ))}
              </div>
            </div>
            <div className="timeline">
              {data.resume.experiences.map((exp) => (
                <div key={exp.id} className="timeline-item">
                  <p className="timeline-dates">{exp.dates}</p>
                  <h3>{exp.position} · {exp.type}</h3>
                  <p>{exp.bullets}</p>
                </div>
              ))}
              <div className="timeline-item">
                <p className="timeline-dates">{data.resume.education.universityDate}</p>
                <h3>{data.resume.education.universityPara} · {data.resume.education.universityName}</h3>
              </div>
            </div>
          </div>
        </section>

        <section className="sample-section">
          <h1 className="section-heading sample-heading">Why teams hire me.</h1>
          <div className="value-grid">
            {[
              ["End-to-end ownership", "From database design and APIs to frontend, deployment, and production support — one engineer, full product."],
              ["SaaS & AI focus", "Multi-tenant SaaS, payments, real-time features, and AI integrations built for real users, not demos."],
              ["Fast, secure, scalable", "Performance, authentication, caching, and clean architecture from day one, so products grow without rewrites."],
              ["Clear communication", "Small visible steps, honest trade-offs, and steady progress you can actually follow."],
            ].map(([title, body], i) => (
              <div key={title} className="value-card">
                <span className="value-num">{i + 1}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="sample-section">
          <h1 className="section-heading sample-heading">How I work.</h1>
          <div className="process-strip">
            {[
              ["Understand", "Clarify the product, users, and the outcome that matters."],
              ["Build", "Ship in small, visible steps with clean, production-grade code."],
              ["Launch", "Deploy with Docker, AWS, and CI/CD, then verify in production."],
              ["Improve", "Measure, optimize performance, and iterate with real feedback."],
            ].map(([title, body], i) => (
              <div key={title} className="process-step">
                <span>{i + 1}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="sample-section">
          <h1 className="section-heading sample-heading">Tech stack.</h1>
          <div className="stack-grid">
            {[
              ["Frontend", ["React", "Next.js", "TypeScript", "Tailwind CSS"]],
              ["Backend", ["Node.js", "NestJS", "PostgreSQL", "MongoDB", "Redis", "Prisma"]],
              ["AI & integrations", ["OpenAI API", "AI Integrations", "Stripe", "OAuth", "REST APIs"]],
              ["Delivery", ["Docker", "AWS", "CI/CD", "BullMQ"]],
            ].map(([title, items]) => (
              <div key={title} className="stack-group">
                <h3>{title}</h3>
                <div className="focus-tags">
                  {items.map((t) => <List key={t} text={t} />)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="faq" className="sample-section">
          <h1 className="section-heading sample-heading">Questions.</h1>
          <div className="faq-grid">
            {[
              ["Are you open to full-time roles and contract projects?", "Yes — senior full-stack roles and contract projects, including remote collaborations."],
              ["Can you build a product from scratch to deployment?", "Yes. Most of my featured projects were built end-to-end, from database and APIs to frontend and deployment."],
              ["Do you add AI features to existing products?", "Yes — AI integrations and automations with validation, timeouts, and clear fallbacks so they work reliably in production."],
              ["How do we start?", "Message me on LinkedIn or WhatsApp with your product idea or role, and we will agree the next step."],
            ].map(([q, a], i) => (
              <details key={q} className="faq-item" open={i === 0}>
                <summary>{q}<span className="faq-plus">+</span></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="contact-block">
          <h1 className="section-heading contact-heading">Let&apos;s work together</h1>
          <p>Open to senior full-stack roles and contract projects.</p>
          <div className="contact-actions">
            <a className="contact-cta" href="https://api.whatsapp.com/send/?phone=923326616636" target="_blank" rel="noreferrer">Schedule a call</a>
            <a className="snapshot-chip" href="https://www.linkedin.com/in/hamad-hameed-profile/" target="_blank" rel="noreferrer">Connect on LinkedIn</a>
          </div>
          <div className="flex justify-center"><Socials className="mt-6" /></div>
        </section>

        <BackToTop />
        <Footer />
      </div>
    </div>
  );
}
