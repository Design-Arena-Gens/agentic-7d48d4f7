export default function Home() {
  const experiences = [
    {
      role: "Principal Frontend Engineer",
      company: "Vercel Studio",
      period: "2024 — Present",
      location: "Remote • San Francisco, CA",
      summary:
        "Leading the web experience platform powering 2800+ enterprise marketing sites, focusing on Next.js performance and design system cohesion.",
      highlights: [
        "Drove adoption of server actions + React 19 patterns, cutting TTFB by 38% across flagship sites.",
        "Shipped AI-assisted page builder that lifted content team velocity by 4.2× while preserving accessibility targets.",
        "Mentored 6 engineers across EU/US time zones, formalizing a growth framework adopted org-wide.",
      ],
    },
    {
      role: "Staff Software Engineer",
      company: "AtlasPay",
      period: "2021 — 2024",
      location: "Hybrid • New York, NY",
      summary:
        "Owned the customer dashboard and developer portal for a fintech unicorn processing $12B ARR.",
      highlights: [
        "Directed micro-frontend to monorepo migration with Turborepo, eliminating 19-minute builds and cutting deployment lead time to 4 minutes.",
        "Implemented progressive web app offline mode, resulting in 27% uplift in retention for emerging markets.",
        "Launched real-time incident comms center with Edge Functions, reducing SLA breaches by 63%.",
      ],
    },
    {
      role: "Senior Frontend Engineer",
      company: "Glow Labs",
      period: "2018 — 2021",
      location: "Austin, TX",
      summary:
        "Built immersive product marketing experiences and analytics dashboards for growth-stage SaaS teams.",
      highlights: [
        "Introduced design tokens pipeline feeding Storybook + Figma, slashing visual regressions by 70%.",
        "Co-authored company accessibility standards that passed WCAG 2.2 AA compliance audit.",
        "Championed type-safe GraphQL and Cypress testing stack; defect rate dropped by 41%.",
      ],
    },
  ];

  const projects = [
    {
      name: "Hyperfolio",
      year: "2025",
      description:
        "Portfolio automation toolkit that scores UI performance and suggests refactors using LLMs + Lighthouse lab runs.",
      stack: ["Next.js 15", "Edge Runtime", "OpenAI Assistants"],
      link: "https://github.com/alexrivera/hyperfolio",
    },
    {
      name: "Pulseboard",
      year: "2024",
      description:
        "Composable analytics starter with React Server Components and multi-tenant auth powered by Supabase.",
      stack: ["Next.js", "Supabase", "Tailwind"],
      link: "https://pulseboard.dev",
    },
    {
      name: "Signal Kit",
      year: "2023",
      description:
        "Accessible component library with dark-mode aware data viz primitives and tokens-first theming.",
      stack: ["Storybook", "Radix UI", "TypeScript"],
      link: "https://signal-kit.design",
    },
  ];

  const skills = {
    languages: ["TypeScript", "JavaScript", "Rust", "Python"],
    frameworks: ["Next.js", "React", "Node.js", "tRPC", "Remix"],
    tooling: [
      "Turborepo",
      "Nx",
      "Storybook",
      "Playwright",
      "Vitest",
      "Cypress",
    ],
    cloud: ["Vercel", "AWS", "Cloudflare", "Supabase", "PlanetScale"],
  };

  const certifications = [
    {
      name: "Google UX Design Professional Certificate",
      year: "2024",
    },
    {
      name: "AWS Certified Solutions Architect – Associate",
      year: "2023",
    },
    {
      name: "Adobe Certified Professional: Web Design",
      year: "2022",
    },
  ];

  const education = [
    {
      school: "University of Texas at Austin",
      degree: "B.S. Computer Science, Human-Computer Interaction Minor",
      year: "2014 — 2018",
    },
  ];

  const stats = [
    { label: "Team Leadership", value: "6 direct mentees" },
    { label: "Sites Shipped", value: "120+ production launches" },
    { label: "Perf Wins", value: "p95 < 1.2s across fleet" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 bg-[radial-gradient(circle_at_top,_#1e293b_0%,_rgba(15,23,42,0)_55%)] pb-24 text-slate-100">
      <header className="mx-auto flex max-w-5xl flex-col gap-6 px-6 pb-12 pt-16 sm:flex-row sm:items-end sm:justify-between sm:px-12">
        <div className="max-w-2xl space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">
            2026 Curriculum Vitae
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Alex Rivera
          </h1>
          <p className="text-lg text-slate-300 sm:text-xl">
            Senior full-stack web developer architecting resilient, design-led
            experiences with Next.js, real-time data, and edge-first delivery.
            Obsessed with inclusive UX, design systems, and measurable business
            outcomes.
          </p>
          <div className="flex flex-wrap gap-2 text-sm text-slate-300">
            <span className="rounded-full bg-slate-900/60 px-3 py-1">
              San Francisco, CA
            </span>
            <span className="rounded-full bg-slate-900/60 px-3 py-1">
              alex@rivera.dev
            </span>
            <span className="rounded-full bg-slate-900/60 px-3 py-1">
              linkedin.com/in/alexrivera
            </span>
            <span className="rounded-full bg-slate-900/60 px-3 py-1">
              github.com/alexrivera
            </span>
          </div>
        </div>
        <div className="flex w-full flex-col gap-4 sm:w-64">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/70 px-6 py-5 shadow-2xl shadow-sky-900/30">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Availability
            </p>
            <p className="mt-2 text-sm text-slate-200">
              Open to principal-level web platform roles (remote-first or
              hybrid SF/SEA). Start date June 2026.
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-5xl gap-10 px-6 sm:px-12 lg:grid-cols-[2fr,1fr]">
        <section className="space-y-10">
          <article className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8 shadow-[0_40px_120px_-50px_rgba(56,189,248,0.5)]">
            <h2 className="text-xl font-semibold text-white">Experience</h2>
            <div className="mt-8 space-y-10">
              {experiences.map((experience) => (
                <div key={`${experience.company}-${experience.period}`}>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        {experience.role}
                      </h3>
                      <p className="text-sm text-slate-300">
                        {experience.company} • {experience.location}
                      </p>
                    </div>
                    <span className="text-xs font-medium uppercase tracking-[0.18em] text-sky-300">
                      {experience.period}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {experience.summary}
                  </p>
                  <ul className="mt-4 space-y-3 text-sm text-slate-200">
                    {experience.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 rounded-2xl border border-slate-800/60 bg-slate-950/40 p-4"
                      >
                        <span className="mt-1 h-2 w-2 rounded-full bg-sky-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </article>

          <article className="space-y-6 rounded-3xl border border-slate-800 bg-slate-900/70 p-8">
            <h2 className="text-xl font-semibold text-white">Selected Projects</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((project) => (
                <a
                  key={project.name}
                  className="flex flex-col gap-4 rounded-3xl border border-slate-800/60 bg-slate-950/40 p-6 transition hover:border-sky-500/70 hover:bg-slate-900/80"
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-400">
                    <span>{project.year}</span>
                    <span className="text-sky-300">Case Study</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    {project.name}
                  </h3>
                  <p className="text-sm text-slate-300">{project.description}</p>
                  <div className="flex flex-wrap gap-2 text-xs font-medium text-slate-300">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-slate-700/70 px-2.5 py-1"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </a>
              ))}
            </div>
          </article>
        </section>

        <aside className="space-y-8">
          <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6">
            <h2 className="text-lg font-semibold text-white">Core Skills</h2>
            <div className="mt-5 space-y-4 text-sm text-slate-300">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  Languages
                </p>
                <p className="mt-1 text-sm text-slate-200">
                  {skills.languages.join(" • ")}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  Frameworks
                </p>
                <p className="mt-1 text-sm text-slate-200">
                  {skills.frameworks.join(" • ")}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  Tooling
                </p>
                <p className="mt-1 text-sm text-slate-200">
                  {skills.tooling.join(" • ")}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  Cloud & Infra
                </p>
                <p className="mt-1 text-sm text-slate-200">
                  {skills.cloud.join(" • ")}
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6">
            <h2 className="text-lg font-semibold text-white">Highlights</h2>
            <div className="mt-5 space-y-4">
              {stats.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-slate-800/80 bg-slate-950/40 p-4"
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    {item.label}
                  </p>
                  <p className="mt-2 text-base font-medium text-sky-200">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6">
            <h2 className="text-lg font-semibold text-white">Education</h2>
            <div className="mt-5 space-y-4 text-sm text-slate-200">
              {education.map((item) => (
                <div key={item.school}>
                  <p className="font-medium text-white">{item.school}</p>
                  <p>{item.degree}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    {item.year}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6">
            <h2 className="text-lg font-semibold text-white">Certifications</h2>
            <ul className="mt-5 space-y-3 text-sm text-slate-200">
              {certifications.map((item) => (
                <li
                  key={item.name}
                  className="flex items-center justify-between rounded-2xl border border-slate-800/60 bg-slate-950/40 px-4 py-3"
                >
                  <span>{item.name}</span>
                  <span className="text-xs uppercase tracking-[0.2em] text-sky-300">
                    {item.year}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900/80 via-slate-900/60 to-sky-900/50 p-6">
            <h2 className="text-lg font-semibold text-white">Ways to Collaborate</h2>
            <p className="mt-4 text-sm text-slate-200">
              Available for product platform leadership, design system strategy,
              and high-impact launch squads. I partner best with teams shipping
              customer-facing experiences at scale.
            </p>
            <div className="mt-5 space-y-2 text-sm text-slate-300">
              <p>📧 alex@rivera.dev</p>
              <p>🌐 rivera.dev</p>
              <p>📱 +1 (415) 555-0193</p>
            </div>
          </section>
        </aside>
      </main>

      <footer className="mx-auto mt-16 max-w-5xl px-6 text-xs text-slate-500 sm:px-12">
        <p>Updated: January 2026 • References available upon request</p>
      </footer>
    </div>
  );
}
