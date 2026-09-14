import Link from '@/components/Link'
import KonamiEasterEgg from '@/components/KonamiEasterEgg'
import LogoMarquee from '@/components/LogoMarquee'
import Reveal from '@/components/Reveal'
import Stats from '@/components/Stats'
import appConfig from '@/data/appConfig'
import siteMetadata from '@/data/siteMetadata'
import projectsData from '@/data/projectsData'
import { genPageMetadata } from 'app/seo'
import { Authors, allAuthors } from 'contentlayer/generated'
import { coreContent } from 'pliny/utils/contentlayer'

const brandLogos = [
  { name: 'Todo Moda', src: '/static/logos/todomoda.png', invert: true },
  { name: 'Isadora', src: '/static/logos/isadora.png', invert: true },
  { name: 'FYA', src: '/static/logos/fya.png', invert: true },
  { name: 'Sole', src: '/static/logos/sole.png', wide: true, invert: true },
  { name: 'Porsche Colombia', src: '/static/logos/porsche.png', invert: true },
  { name: 'Converse Chile', src: '/static/logos/converse.png', invert: true },
  { name: 'North Face', src: '/static/logos/north-face.png', invert: true },
  { name: 'RadioShack', src: '/static/logos/radioshack.png', wide: true, invert: true },
  { name: 'Gobernación de Nariño', src: '/static/logos/gobernacion-de-narino.png', invert: true },
  { name: 'Compuconta', src: '/static/logos/compuconta.svg', invert: true },
  { name: 'ClinicalApp', src: '/static/logos/clinical-app.png', wide: true, invert: true },
  { name: 'Gollo', src: '/static/logos/gollo.png', invert: true },
]

const featuredProjects = [
  {
    title: 'Enola — Digital Investigator',
    tag: '2026 · AI / Agentic',
    image: '/static/images/enola-dashboard.webp',
    href: 'https://enola.ronin.com.co',
    description:
      'AI-powered investigation assistant on a Python RAG pipeline — LangChain orchestration with ChromaDB and a conversational, streaming interface.',
    tech: ['Python', 'RAG', 'LangChain', 'ChromaDB'],
  },
  {
    title: 'RadioShack (Unicomer)',
    tag: '2024 · E-commerce / Retail',
    image: '/static/images/proj-radioshack.webp',
    href: 'https://www.radioshackla.com',
    description:
      'Total redesign of the e-commerce platform for Central and South America — unified multi-country backend and marketplace integrations.',
    tech: ['Adobe Commerce', 'Elasticsearch'],
  },
  {
    title: 'GanaPAE',
    tag: '2017 · Civic Tech · INDIGO Prize',
    image: '/static/images/proj-ganapae.webp',
    href: 'https://ganapae.narino.gov.co/public/',
    description:
      'Open-government transparency platform awarded the national INDIGO 2017 and Ingenio 2018 prizes for social innovation.',
    tech: ['PHP', 'Open Data'],
  },
]

export const metadata = genPageMetadata({
  title: 'AI Full-Stack Developer · RAG & Agentic Systems',
  description:
    'Dani Alvarez — AI Full-Stack Developer with 14+ years engineering production software, now building production-grade AI: RAG pipelines, agentic systems, and full-stack apps. Available for remote freelance work.',
})

export default function HomeLandingPage() {
  const author = allAuthors.find((p) => p.slug === 'default') as Authors
  const {
    name,
    avatar,
    occupation,
    email,
    github,
    linkedin,
    telegram,
    aboutSummary,
    contactTitle,
    contactSummary,
  } = coreContent(author)

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name,
    jobTitle: occupation,
    url: siteMetadata.siteUrl,
    sameAs: [github, linkedin, telegram, siteMetadata.bluesky].filter(Boolean),
    image: avatar ? `${siteMetadata.siteUrl}${avatar}` : undefined,
  }

  return (
    <>
      <KonamiEasterEgg />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <div className="brand-section-bg text-brand-cream-100 relative right-1/2 left-1/2 -mx-[50vw] w-screen overflow-hidden">
        <div className="relative mx-auto max-w-6xl px-6 sm:px-8 xl:px-10">
          <section className="relative isolate py-24 md:py-36">
            <div className="text-center">
              <Reveal>
                <p className="text-brand-lime-400 mb-6 text-xs font-semibold tracking-[0.35em] uppercase">
                  AI Full-Stack Developer
                </p>
              </Reveal>
              <Reveal>
                <h1 className="mx-auto max-w-4xl text-5xl leading-[1.02] font-bold tracking-tight text-balance sm:text-6xl md:text-7xl lg:text-8xl">
                  I build <span className="text-brand-lime-400">AI that ships</span>.
                </h1>
              </Reveal>
              <Reveal threshold={0.1}>
                <p className="text-brand-cream-200 mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-balance md:text-xl">
                  RAG pipelines, agentic systems, and production-grade full-stack — backed by 14+
                  years shipping software across retail, SaaS, and civic tech.
                </p>
              </Reveal>
              <Reveal threshold={0.1}>
                <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <Link
                    href="/projects"
                    className="bg-brand-lime-400 text-brand-void hover:bg-brand-lime-300 rounded-full px-8 py-4 text-base font-semibold transition duration-200 ease-out"
                  >
                    See my work
                  </Link>
                  <Link
                    href="/about"
                    className="border-brand-cream-200/40 text-brand-cream-100 hover:border-brand-cream-200/80 rounded-full border px-8 py-4 text-base font-semibold transition duration-200 ease-out"
                  >
                    About me
                  </Link>
                </div>
              </Reveal>
              <Reveal threshold={0.1}>
                <p className="text-brand-cream-200 mt-10 inline-flex items-center gap-2 text-sm">
                  <span
                    className="bg-brand-lime-400 h-2 w-2 animate-pulse rounded-full"
                    aria-hidden="true"
                  />
                  <span role="status">Available for remote projects</span>
                </p>
              </Reveal>
            </div>
          </section>

          <hr className="border-brand-line border-0 border-t" />

          <section className="py-20 md:py-28">
            <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[280px_1fr] md:gap-14 lg:grid-cols-[320px_1fr]">
              {avatar && (
                <Reveal>
                  <div className="relative mx-auto aspect-square w-48 overflow-hidden rounded-full ring-1 ring-white/15 sm:w-56 md:mx-0 md:w-full md:max-w-[320px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`${process.env.BASE_PATH || ''}${avatar}`}
                      alt={`${name} — ${occupation}`}
                      className="h-full w-full object-cover"
                    />
                    <div
                      className="ring-brand-lime-400/70 absolute inset-0 rounded-full ring-2 ring-inset"
                      aria-hidden="true"
                    />
                  </div>
                </Reveal>
              )}
              <div className="text-center md:text-left">
                <Reveal>
                  <p className="text-brand-lime-400 text-xs font-semibold tracking-[0.35em] uppercase">
                    About
                  </p>
                </Reveal>
                <Reveal>
                  <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl">
                    {name}
                  </h2>
                </Reveal>
                <Reveal>
                  <p className="text-brand-lime-400 mt-2 text-sm font-semibold tracking-wide md:text-base">
                    {occupation}
                  </p>
                </Reveal>
                <Reveal>
                  <p className="text-brand-cream-200 mt-5 text-base leading-relaxed md:text-lg">
                    {aboutSummary}
                  </p>
                </Reveal>
                <Reveal>
                  <div className="mt-8 grid gap-4 text-left sm:grid-cols-3 md:gap-5">
                    {[
                      ['AI-Native Development', 'RAG, agents, generative UI'],
                      ['Production-Grade Full-Stack', 'APIs, microservices, headless'],
                      ['AI Workflow Automation', 'LangChain, n8n, local models via Ollama'],
                    ].map(([title, body]) => (
                      <div key={title} className="surface-card rounded-2xl p-5">
                        <h3 className="flex items-start gap-2 text-sm font-semibold text-white">
                          <span className="bg-brand-lime-400 mt-[0.55rem] h-px w-3 shrink-0" />
                          {title}
                        </h3>
                        <p className="text-brand-cream-200 mt-2 text-sm leading-relaxed">{body}</p>
                      </div>
                    ))}
                  </div>
                </Reveal>
                {appConfig.features.about && (
                  <Reveal>
                    <div className="mt-8">
                      <Link
                        href="/about"
                        className="text-brand-lime-400 text-sm font-semibold underline-offset-4 transition duration-200 ease-out hover:underline md:text-base"
                      >
                        Read the full About page →
                      </Link>
                    </div>
                  </Reveal>
                )}
              </div>
            </div>
          </section>

          <hr className="border-brand-line border-0 border-t" />

          <section className="py-20 md:py-28">
            <Reveal>
              <div className="mx-auto mb-14 max-w-2xl text-center">
                <h2 className="text-4xl font-bold tracking-tight text-balance md:text-5xl">
                  Featured work
                </h2>
                <p className="text-brand-cream-200 mt-4 text-lg">
                  A few things I've shipped recently — selected from {projectsData.length}+
                  delivered projects.
                </p>
              </div>
            </Reveal>
            <div className="grid gap-8 md:grid-cols-3">
              {featuredProjects.map((project) => (
                <Reveal key={project.title}>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group surface-card lift-hover flex h-full flex-col overflow-hidden rounded-2xl"
                  >
                    <div className="relative aspect-video h-44 overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`${process.env.BASE_PATH || ''}${project.image}`}
                        alt={project.title}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-brand-lime-400 text-xs font-semibold tracking-[0.2em] uppercase">
                        {project.tag}
                      </p>
                      <h3 className="mt-2 text-xl font-bold tracking-tight">{project.title}</h3>
                      <p className="text-brand-cream-200 mt-2 flex-1 text-sm leading-relaxed">
                        {project.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="text-brand-cream-200 ring-brand-line rounded-full bg-white/5 px-3 py-1 text-xs font-medium ring-1 ring-inset"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          </section>

          <hr className="border-brand-line border-0 border-t" />

          <Stats
            items={[
              { value: 14, suffix: '+', label: 'Years of experience' },
              { value: 11, suffix: '+', label: 'Projects delivered' },
              { value: 7, label: 'Countries deployed' },
              { value: 3, label: 'Awards & recognition' },
            ]}
          />

          <hr className="border-brand-line border-0 border-t" />

          <section className="py-16 md:py-20">
            <Reveal>
              <p className="text-brand-lime-400 mb-10 text-center text-xs font-semibold tracking-[0.35em] uppercase">
                Brands I've shipped with
              </p>
            </Reveal>
            <LogoMarquee logos={brandLogos} />
          </section>

          <hr className="border-brand-line border-0 border-t" />

          {appConfig.features.contact && (
            <section className="py-20 md:py-28">
              <Reveal>
                <h2 className="text-center text-4xl font-bold tracking-tight text-balance md:text-5xl">
                  {contactTitle}
                </h2>
              </Reveal>
              <Reveal>
                <p className="text-brand-cream-200 mx-auto mt-5 max-w-2xl text-center text-lg leading-relaxed">
                  {contactSummary}
                </p>
              </Reveal>
              <Reveal>
                <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <Link
                    href={`mailto:${email}`}
                    className="bg-brand-lime-400 text-brand-void hover:bg-brand-lime-300 rounded-full px-8 py-4 text-base font-semibold transition duration-200 ease-out"
                  >
                    Contact by email
                  </Link>
                  {linkedin && (
                    <Link
                      href={linkedin}
                      className="border-brand-cream-200/40 text-brand-cream-100 hover:border-brand-cream-200/80 rounded-full border px-8 py-4 text-base font-semibold transition duration-200 ease-out"
                    >
                      View LinkedIn
                    </Link>
                  )}
                  {telegram && (
                    <Link
                      href={telegram}
                      className="border-brand-cream-200/40 text-brand-cream-100 hover:border-brand-cream-200/80 rounded-full border px-8 py-4 text-base font-semibold transition duration-200 ease-out"
                    >
                      Message Telegram
                    </Link>
                  )}
                </div>
              </Reveal>
            </section>
          )}
        </div>
      </div>
    </>
  )
}
