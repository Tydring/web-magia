/**
 * Main landing page for "Conexiones" (magic and mentalism show by Rafael Gorrochotegui).
 *
 * Page architecture (7 bands):
 *   1. `#hero`        Full-viewport poster eye-crop backdrop, display title, primary CTA.
 *   2. `#manifiesto`  Two-line theatrical hook.
 *   3. `#experiencia` Three-pillar editorial list threaded by the red SVG line (`data-hilo-node`).
 *   4. `#show`        Official 3:4 show poster + client-written synopsis.
 *   5. `#reel`        Self-hosted 9:16 H.264/AAC promo video with lazy metadata preload.
 *   6. `#cierre`      Event logistics table (date, doors/show time, venue, duration, age) + CTA.
 *   7. `footer`       Instagram, email, production credits, and copyright.
 *
 * Animation hooks (handled exclusively by `components/Fx.tsx`):
 *   - `[data-line-inner]` Masked upward reveal for hero typography on initial load.
 *   - `[data-reveal]`     Section container that staggers its `[data-rc]` children on scroll.
 *   - `[data-zoom]`       Subtle 1.05 -> 1.0 image settle on scroll into view.
 *   - `[data-hilo-node]`  Anchor points that guide the red SVG thread through `#experiencia`.
 *
 * Updating event data: edit `lib/show.ts` (dates, venue, ticket link, price, credits).
 * Updating artwork: replace `public/img/poster-conexiones-960x1280.jpg` and recrop
 * `public/img/hero-conexiones-ojos-1000x800.jpg` with the eye midpoint at 50% X / 30% Y.
 */
import Image from "next/image";
import Fx from "@/components/Fx";
import {
  EXPERIENCE_PILLARS,
  PRODUCTION_CREDITS,
  SHOW_CONFIG,
  SHOW_DETAILS,
  withBasePath,
} from "@/lib/show";
import poster from "@/public/img/poster-conexiones-960x1280.jpg";
import heroEyes from "@/public/img/hero-conexiones-ojos-1000x800.jpg";
import videoPoster from "@/public/img/conexiones-promo-poster.jpg";

export default function Page() {
  const promoVideoSrc = withBasePath(SHOW_CONFIG.promoVideoPath);

  return (
    <div className="relative">
      {/* Client-side motion controller (GSAP ScrollTrigger + SVG thread geometry) */}
      <Fx />

      {/*
        Decorative red thread ("el hilo") spanning the full document height.
        At runtime `Fx.tsx` sets the SVG viewBox to 1:1 document pixels, computes
        long bezier curves around page content, and applies a dash pattern so the
        thread cuts cleanly behind any element it crosses. Without JS, the fallback
        path below runs safely down the right margin.
      */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5]">
        <svg
          id="hilo-svg"
          className="h-full w-full"
          viewBox="0 0 100 1000"
          preserveAspectRatio="none"
          fill="none"
        >
          {/* Clip rectangle grows with scroll progress so the thread draws as you read. */}
          <defs>
            <clipPath id="hilo-clip">
              <rect id="hilo-clip-rect" x="0" y="0" width="100" height="1000" />
            </clipPath>
          </defs>
          <g clipPath="url(#hilo-clip)">
            {/* Soft outer red glow */}
            <path
              className="hilo-main hilo-path"
              d="M 50 172 C 72 214, 98 260, 98 320 L 98 860 C 98 916, 72 930, 50 940"
              stroke="#f2543f"
              strokeOpacity="0.16"
              strokeWidth="6"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={{ filter: "blur(4px)" }}
            />
            {/* Crisp 1px core thread */}
            <path
              className="hilo-main hilo-path"
              d="M 50 172 C 72 214, 98 260, 98 320 L 98 860 C 98 916, 72 930, 50 940"
              stroke="#f2543f"
              strokeOpacity="0.72"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        </svg>
      </div>

      <main>
        {/* 1. HERO */}
        <section
          id="hero"
          className="relative z-10 flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 text-center"
        >
          <div className="absolute inset-0 z-0" aria-hidden="true">
            {/*
              Eyes-only crop from `assets/flyers-conexiones/halloween-3x4.jpg`
              (1000x800 box starting at x=165, y=516) with the eye midpoint placed
              at 50% X / 30% Y. Scaling from `origin-[50%_30%]` keeps the gaze
              locked in place across breakpoints while nose and mouth fall into
              the bottom vignette. On landscape viewports, `scale-[1.75]` plus
              the lateral vignette keeps the original poster text outside the frame.
            */}
            <Image
              src={heroEyes}
              alt=""
              fill
              priority
              sizes="100vw"
              className="origin-[50%_30%] -translate-y-[8%] scale-[1.2] object-cover opacity-50 sm:scale-[1.6] md:landscape:translate-y-0 md:landscape:scale-[1.75] md:landscape:opacity-30"
            />
            {/*
              Optional looping hero teaser video slot:
              Drop a muted MP4 at `public/video/conexiones-teaser.mp4` and swap
              the `<Image>` above with:
              <video autoPlay muted loop playsInline poster={poster.src}
                className="h-full w-full object-cover opacity-30">
                <source src={withBasePath("/video/conexiones-teaser.mp4")} type="video/mp4" />
              </video>
            */}
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.5)_0%,rgba(0,0,0,0.12)_32%,rgba(0,0,0,0.7)_62%,#000_85%)]" />
            {/* Lateral spotlight vignette for wide screens */}
            <div className="absolute inset-0 hidden bg-[linear-gradient(to_right,#000_10%,transparent_38%,transparent_62%,#000_90%)] md:landscape:block" />
          </div>

          <div className="relative z-10 flex flex-col items-center [text-shadow:0_1px_14px_rgba(0,0,0,0.85)]">
            <div className="overflow-hidden">
              <p
                data-line-inner
                className="inline-block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent"
              >
                {SHOW_CONFIG.eyebrow}
              </p>
            </div>
            <div className="mt-6 overflow-hidden">
              {/*
                Uses Anton condensed display type to mirror the official flyer title.
                If an official transparent PNG lockup becomes available, replace this
                heading with an `<Image>` and keep the text in an `sr-only` span.
              */}
              <h1
                data-line-inner
                className="font-display text-[16vw] font-normal uppercase leading-[0.95] tracking-[0.01em] text-ivory md:text-[10rem]"
              >
                {SHOW_CONFIG.title}
              </h1>
            </div>

            {/* Hero thread beat: draws left-to-right beneath the title on load */}
            <svg
              aria-hidden="true"
              className="mt-4 h-5 w-64 md:w-80"
              viewBox="0 0 320 20"
              fill="none"
            >
              <path
                id="hilo-hero-path"
                className="hilo-path"
                d="M 6 12 C 90 4, 150 18, 214 10 S 296 8, 314 13"
                stroke="#f2543f"
                strokeWidth="1.25"
                strokeLinecap="round"
                style={{ filter: "drop-shadow(0 0 4px rgba(242, 84, 63, 0.55))" }}
              />
            </svg>

            <div className="mt-6 overflow-hidden">
              <p data-line-inner className="text-lg font-light italic text-ivory/90 md:text-xl">
                {SHOW_CONFIG.subtitle}
              </p>
            </div>
            <div className="mt-3 overflow-hidden">
              <p
                data-line-inner
                className="text-[10px] font-medium uppercase tracking-[0.18em] text-accent md:text-[12px] md:tracking-[0.22em]"
              >
                {SHOW_CONFIG.heroDateLine}
              </p>
            </div>
            <div className="mt-10 overflow-hidden">
              <div data-line-inner className="flex flex-col items-center gap-3">
                <a
                  href={SHOW_CONFIG.ticketsUrl}
                  className="cta-principal rounded-full bg-accent-deep px-9 py-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-ivory hover:bg-[#d63031]"
                >
                  {SHOW_CONFIG.ctaLabel}
                </a>
                <span className="text-[11px] tracking-[0.15em] text-ivory/60">
                  {SHOW_CONFIG.priceShort}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. MANIFIESTO */}
        <section
          id="manifiesto"
          data-reveal
          className="relative z-10 mx-auto flex min-h-[60svh] max-w-3xl items-center px-6 py-28 md:py-40"
        >
          <h2
            data-rc
            className="font-display text-5xl font-normal uppercase leading-[1.05] text-ivory md:text-7xl"
          >
            Hay hilos que no se ven.
            <br />
            <span className="text-accent-bright">Esta noche, sí.</span>
          </h2>
        </section>

        {/*
          3. LA EXPERIENCIA
          Each row reserves an empty grid track (`3rem` on mobile, `5rem` middle column
          on desktop) containing a `[data-hilo-node]` knot so the vertical thread passes
          straight through all three points without overlapping text.
        */}
        <section id="experiencia" data-reveal className="relative px-6 py-24 md:py-32">
          <div className="relative z-10 mx-auto max-w-4xl">
            <p
              data-rc
              className="inline-block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent"
            >
              La experiencia
            </p>

            <div className="mt-14 space-y-12 md:mt-20 md:space-y-16">
              {EXPERIENCE_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  data-rc
                  className="grid grid-cols-[3rem_1fr] items-baseline gap-y-2 md:grid-cols-[17rem_5rem_1fr]"
                >
                  <span
                    data-hilo-node
                    aria-hidden="true"
                    className="col-start-1 row-start-1 row-span-2 flex items-center justify-center self-center md:col-start-2 md:row-span-1"
                  >
                    <span className="hilo-punto block h-2 w-2 rounded-full bg-accent-bright" />
                  </span>
                  <h3 className="col-start-2 row-start-1 font-display text-5xl font-normal uppercase leading-none text-ivory md:col-start-1 md:text-6xl">
                    {pillar.title}
                  </h3>
                  <p className="col-start-2 row-start-2 text-base leading-[1.6] text-ivory/70 md:col-start-3 md:row-start-1 md:text-xl">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. EL SHOW: Official 3:4 flyer + client synopsis */}
        <section id="show" data-reveal className="relative px-6 py-28 md:py-36">
          <div className="mx-auto grid max-w-4xl items-center gap-12 md:grid-cols-[5fr_6fr] md:gap-16">
            <div data-rc className="relative z-0">
              <div data-zoom className="glow-panel relative aspect-[3/4] overflow-hidden">
                <Image
                  src={poster}
                  alt={SHOW_CONFIG.posterAlt}
                  fill
                  sizes="(min-width: 768px) 40vw, 90vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="relative z-10">
              <p
                data-rc
                className="inline-block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent"
              >
                El show
              </p>
              <div className="mt-6 space-y-5 text-base leading-[1.8] text-ivory/75 md:text-lg">
                <p data-rc>
                  Hay hilos invisibles que nos unen y decisiones que nos marcan.{" "}
                  <strong className="font-semibold text-ivory">&ldquo;Conexiones&rdquo;</strong> no
                  es solo un show de magia; es un viaje interactivo al centro de lo que nos hace
                  humanos.
                </p>
                <p data-rc>
                  De la mano del galardonado mentalista{" "}
                  <strong className="font-semibold text-ivory">Rafael Gorrochotegui</strong>,
                  descubrirás que tus ojos son realmente la ventana del alma y que el azar no
                  existe.
                </p>
                <p data-rc>
                  Desde el misterio del tarot hasta la precisión matemática del Cubo Rubik, esta
                  experiencia de Producciones Dionisíacas te invita a romper tus propias jaulas
                  mentales.
                </p>
                <p data-rc>
                  Ven a vivir una inmersión total donde lo imposible se vuelve real frente a tus
                  ojos.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. EL VIDEO: Self-hosted 9:16 H.264/AAC promo video */}
        <section id="reel" data-reveal className="relative z-10 px-6 py-28 md:py-36">
          <div className="mx-auto max-w-2xl text-center">
            <p
              data-rc
              className="inline-block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent"
            >
              Míralo en movimiento
            </p>
            <div data-rc className="mt-10">
              <div className="glow-panel relative mx-auto aspect-[9/16] w-full max-w-[380px] overflow-hidden bg-black">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster={videoPoster.src}
                  aria-label={SHOW_CONFIG.promoVideoAriaLabel}
                  className="h-full w-full object-cover"
                >
                  <source src={promoVideoSrc} type="video/mp4" />
                  Tu navegador no soporta la reproducción de video.
                </video>
              </div>
            </div>
          </div>
        </section>

        {/* 6. CIERRE: Show logistics and final ticket CTA */}
        <section
          id="cierre"
          data-reveal
          className="relative z-10 px-6 py-28 text-center md:py-40"
        >
          <div className="mx-auto max-w-2xl">
            <h2
              data-rc
              className="font-display text-4xl font-normal uppercase leading-[1.1] text-ivory md:text-6xl"
            >
              ¿Estás listo para conectar?
            </h2>

            <dl
              data-rc
              className="mx-auto mt-12 max-w-md space-y-4 text-[13px] uppercase tracking-[0.18em]"
            >
              {SHOW_DETAILS.map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-6 border-b border-accent-dim/40 pb-3"
                >
                  <dt className="text-accent">{row.label}</dt>
                  <dd className="text-right text-ivory/85">{row.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-14 flex flex-col items-center gap-4">
              <a
                href={SHOW_CONFIG.ticketsUrl}
                className="cta-principal inline-block rounded-full bg-accent-deep px-9 py-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-ivory hover:bg-[#d63031]"
              >
                {SHOW_CONFIG.ctaLabel}
              </a>
              <p className="text-[11px] tracking-[0.15em] text-ivory/60">
                {SHOW_CONFIG.priceTerms}
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* 7. FOOTER: Contact links and flyer production credits */}
      <footer className="relative z-10 border-t border-accent-dim/25 px-6 py-14 text-center">
        <nav aria-label="Contacto" className="flex items-center justify-center gap-8">
          <a
            href={SHOW_CONFIG.contact.instagramUrl}
            rel="noopener"
            className="text-[11px] font-semibold uppercase tracking-[0.25em] text-accent hover:text-accent-bright"
          >
            Instagram
          </a>
          <a
            href={`mailto:${SHOW_CONFIG.contact.email}`}
            className="text-[11px] font-semibold uppercase tracking-[0.25em] text-accent hover:text-accent-bright"
          >
            Escríbenos
          </a>
        </nav>
        <p className="mt-8 text-[11px] leading-[1.9] tracking-[0.08em] text-ivory/45">
          {PRODUCTION_CREDITS[0]}
          <br />
          {PRODUCTION_CREDITS[1]}
          <br />
          {PRODUCTION_CREDITS[2]}
        </p>
        <p className="mt-6 text-[11px] tracking-[0.12em] text-ivory/35">
          {SHOW_CONFIG.copyright}
        </p>
      </footer>
    </div>
  );
}
