import { useI18n } from '../i18n/LanguageProvider.jsx'

function ArrowDown() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 2.5v11M3.5 9 8 13.5 12.5 9" />
    </svg>
  )
}

export default function Hero() {
  const { site, ui } = useI18n()

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative overflow-hidden border-b border-line"
    >
      {/* Halo ocre muy contenido detrás del retrato. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 hidden h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(201,162,75,0.16),transparent_65%)] blur-2xl lg:block"
      />
      {/* Rejilla tenue que da profundidad a la portada. */}
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />

      <div className="shell grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div className="relative">
          <p className="label animate-hero-rise">{ui.heroLabel}</p>

          <h1
            id="hero-title"
            className="animate-hero-rise mt-5 text-[clamp(2.9rem,9vw,5.6rem)] font-light leading-[0.9] tracking-[-0.045em] text-fg"
            style={{ animationDelay: '80ms' }}
          >
            Ousman
            <br />
            <span className="font-semibold">Krubally</span>
          </h1>

          <p
            className="animate-hero-rise mt-5 text-base text-fg/90 md:text-lg"
            style={{ animationDelay: '160ms' }}
          >
            {ui.heroRoleBefore} <span className="font-medium text-ochre">{ui.heroRoleHighlight}</span>
          </p>

          <p
            className="animate-hero-rise mt-4 max-w-xl text-lg font-medium leading-snug text-fg md:text-xl"
            style={{ animationDelay: '220ms' }}
          >
            {ui.heroPromise}
          </p>

          <p
            className="animate-hero-rise mt-4 max-w-xl text-sm leading-relaxed text-muted md:text-base"
            style={{ animationDelay: '280ms' }}
          >
            {ui.heroIntro}
          </p>

          <div
            className="animate-hero-rise mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            style={{ animationDelay: '340ms' }}
          >
            <a
              href={site.demoHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary w-full sm:w-auto"
            >
              {ui.heroDemo}
              <span aria-hidden="true">↗</span>
            </a>
            <a href="#proyectos" className="btn btn-outline w-full sm:w-auto">
              {ui.seeProjects}
              <ArrowDown />
            </a>
          </div>

          <p
            className="animate-hero-rise mt-4 text-sm text-muted"
            style={{ animationDelay: '400ms' }}
          >
            {ui.heroWhatsapp}{' '}
            <a
              href={site.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-whatsapp underline decoration-whatsapp/40 underline-offset-4 transition-colors hover:text-ochre"
            >
              {site.whatsapp.display}
            </a>
          </p>

          <ul
            className="animate-hero-rise mt-6 flex flex-wrap gap-2"
            style={{ animationDelay: '460ms' }}
          >
            {[ui.heroChipLive, ui.heroChipNoCommitment, ui.heroChipMobile].map((chip) => (
              <li
                key={chip}
                className="rounded-full border border-line bg-fg/[0.03] px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-soft"
              >
                {chip}
              </li>
            ))}
          </ul>

          <p className="mt-7 flex items-center gap-2.5 text-[0.7rem] uppercase tracking-[0.16em] text-muted">
            <span
              aria-hidden="true"
              className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(52,211,153,0.12)]"
            />
            {site.availability}
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[22rem] lg:mx-0 lg:ml-auto lg:max-w-[24rem]">
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-[2rem] bg-[radial-gradient(circle_at_50%_35%,rgba(201,162,75,0.18),transparent_70%)] blur-xl"
          />

          <figure className="animate-hero-rise relative overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-[0_32px_64px_-32px_rgba(201,162,75,0.4)]" style={{ animationDelay: '200ms' }}>
            <img
              src="img/ousman-avatar.webp"
              alt={ui.portraitAlt}
              width="256"
              height="256"
              fetchPriority="high"
              decoding="async"
              className="aspect-[4/5] w-full object-cover object-top grayscale contrast-125 brightness-95"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.82),transparent_58%)]"
            />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4">
              <div>
                <p className="font-mono text-[0.55rem] uppercase tracking-[0.22em] text-white/55">
                  {ui.portrait}
                </p>
                <p className="mt-1 text-sm font-medium text-white">{site.name}</p>
              </div>
              <span className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-white/55 [writing-mode:vertical-rl]">
                {ui.portfolioRoman}
              </span>
            </figcaption>
          </figure>

          {/* Tarjeta flotante: lleva directo a la demo, la pieza de venta. */}
          <a
            href={site.demoHref}
            target="_blank"
            rel="noopener noreferrer"
            className="animate-hero-rise absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl border border-ochre/50 bg-bg/95 px-4 py-3 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.8)] backdrop-blur transition-transform duration-300 hover:-translate-y-0.5 sm:left-6"
            style={{ animationDelay: '520ms' }}
          >
            <span aria-hidden="true" className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-ochre text-lg text-on-ochre">
              ✂
            </span>
            <span>
              <span className="block text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-ochre">
                {ui.heroChipLive}
              </span>
              <span className="block text-sm font-semibold text-fg">
                {ui.heroDemo} ↗
              </span>
            </span>
          </a>

          <span
            aria-hidden="true"
            className="absolute -left-2 top-6 hidden h-24 w-px bg-gradient-to-b from-transparent via-ochre/60 to-transparent lg:block"
          />
        </div>
      </div>
    </section>
  )
}
