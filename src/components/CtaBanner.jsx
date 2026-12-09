import { useI18n } from '../i18n/LanguageProvider.jsx'

/**
 * Banda de captación para negocios locales: la demo es la prueba y
 * WhatsApp es el siguiente paso. Solo usa datos reales (demo en vivo
 * y número de WhatsApp del sitio).
 */
export default function CtaBanner() {
  const { site, ui } = useI18n()

  return (
    <section aria-labelledby="cta-title" className="pb-4">
      <div className="shell">
        <div className="overflow-hidden rounded-3xl bg-ochre text-on-ochre">
          <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-12">
            <div>
              <p className="font-mono text-[0.62rem] font-semibold uppercase tracking-[0.22em] opacity-70">
                {ui.heroChipLive}
              </p>
              <h2
                id="cta-title"
                className="mt-3 max-w-xl text-2xl font-semibold leading-tight tracking-tight sm:text-3xl md:text-4xl"
              >
                {ui.ctaTitle}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed opacity-85 md:text-base">
                {ui.ctaText}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href={site.demoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-on-ochre px-5 py-3 text-[0.72rem] font-bold uppercase tracking-[0.12em] text-ochre transition-transform duration-200 hover:-translate-y-0.5"
              >
                {ui.ctaDemo}
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={site.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border-2 border-on-ochre/70 px-5 py-3 text-[0.72rem] font-bold uppercase tracking-[0.12em] transition-colors duration-200 hover:bg-on-ochre/10"
              >
                {ui.ctaWhatsapp}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
