import Image from "next/image";
import Fx from "@/components/Fx";
import poster from "@/public/img/poster-conexiones-960x1280.jpg";
import heroEyes from "@/public/img/hero-conexiones-ojos-1000x800.jpg";
import videoPoster from "@/public/img/conexiones-promo-poster.jpg";

/*
  La compra empieza en la seleccion de asientos (la ruta /select/Gold dejo de
  funcionar). Funcion nueva: viernes 4 de diciembre, 7:00 PM.
*/
const TICKETS_URL = "https://bp.ticketplate.com/checkout/conexiones-202612041900?type=seats";

export default function Page() {
  return (
    <div className="relative">
      <Fx />

      {/*
        El hilo: una linea roja, como las lineas del show. Decorativa.
        Reglas, medidas en components/Fx.tsx: cuelga en curvas largas y no hace
        esquinas; y cuando su camino cruza un elemento no lo esquiva ni lo tapa,
        se corta y reaparece al otro lado, como si pasara por detras.
      */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5]">
        {/*
          viewBox 1:1 con la pagina: components/Fx.tsx lo ajusta al medir, de
          modo que una unidad del trazado es un pixel. La ruta de aqui es el
          respaldo sin JS: baja recta por el margen derecho, seguro en
          cualquier ancho.
        */}
        <svg
          id="hilo-svg"
          className="h-full w-full"
          viewBox="0 0 100 1000"
          preserveAspectRatio="none"
          fill="none"
        >
          {/*
            El recorte dibuja el hilo hasta donde va leyendo el visitante:
            Fx.tsx le ajusta el alto con el scroll. Sin JS se queda entero.
          */}
          <defs>
            <clipPath id="hilo-clip">
              <rect id="hilo-clip-rect" x="0" y="0" width="100" height="1000" />
            </clipPath>
          </defs>
          <g clipPath="url(#hilo-clip)">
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
        <section id="hero" className="relative z-10 flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 text-center">
          <div className="absolute inset-0 z-0" aria-hidden="true">
            {/*
              Solo la mirada: recorte de flyer-conexiones/halloween-3x4.jpg
              (1000x800 desde x165 y516) con el punto medio de los ojos en 50% / 30%.
              El zoom escala desde ese punto, asi que los ojos no se mueven al
              ajustarlo; nariz y boca caen bajo el titulo y el degradado.
              El texto del flyer queda en el 23.5% izquierdo del recorte: entre sm y md
              (sin el degradado lateral) el zoom 1.6 lo deja fuera de cuadro.
              El zoom 1.75 y el degradado lateral son solo para pantallas horizontales:
              en una tablet vertical empujarian los ojos hacia los bordes oscuros.
              Si cambia el flyer, medir los ojos y recortar de nuevo.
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
              Slot opcional de video: sustituir la imagen por un video mudo en loop
              con la misma imagen como poster.
              <video autoPlay muted loop playsInline poster="/img/poster-conexiones-960x1280.jpg"
                className="h-full w-full object-cover opacity-30">
                <source src="/video/conexiones-teaser.mp4" type="video/mp4" />
              </video>
            */}
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.5)_0%,rgba(0,0,0,0.12)_32%,rgba(0,0,0,0.7)_62%,#000_85%)]" />
            {/* Foco central solo en pantallas anchas: funde los bordes del flyer */}
            <div className="absolute inset-0 hidden bg-[linear-gradient(to_right,#000_10%,transparent_38%,transparent_62%,#000_90%)] md:landscape:block" />
          </div>

          {/* DRAFT COPY: Rafael reviews before launch */}
          <div className="relative z-10 flex flex-col items-center [text-shadow:0_1px_14px_rgba(0,0,0,0.85)]">
            <div className="overflow-hidden">
              <p
                data-line-inner
                className="inline-block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent"
              >
                Magia y mentalismo en vivo
              </p>
            </div>
            <div className="mt-6 overflow-hidden">
              {/*
                Tipografia del titulo oficial (condensada, pesada, en caja alta).
                Si llega el PNG oficial del lockup, sustituir este h1 por la imagen
                con el texto en un span visualmente oculto.
              */}
              <h1
                data-line-inner
                className="font-display text-[16vw] font-normal uppercase leading-[0.95] tracking-[0.01em] text-ivory md:text-[10rem]"
              >
                Conexiones
              </h1>
            </div>

            {/* El hilo nace bajo el titulo */}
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
                Un espectáculo de Rafael Gorrochotegui
              </p>
            </div>
            <div className="mt-3 overflow-hidden">
              <p
                data-line-inner
                className="text-[10px] font-medium uppercase tracking-[0.18em] text-accent md:text-[12px] md:tracking-[0.22em]"
              >
                Viernes 4 de diciembre · Teatro Ocho, Las Mercedes, Caracas
              </p>
            </div>
            <div className="mt-10 overflow-hidden">
              <div data-line-inner className="flex flex-col items-center gap-3">
                <a
                  href={TICKETS_URL}
                  className="cta-principal rounded-full bg-accent-deep px-9 py-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-ivory hover:bg-[#d63031]"
                >
                  Comprar entradas
                </a>
                <span className="text-[11px] tracking-[0.15em] text-ivory/60">
                  Desde Ref. 15 + fee
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. MANIFIESTO. El hilo pasa por el margen en movil, por detras en desktop. */}
        <section
          id="manifiesto"
          data-reveal
          className="relative z-10 mx-auto flex min-h-[60svh] max-w-3xl items-center px-6 py-28 md:py-40"
        >
          {/* DRAFT COPY: Rafael reviews before launch */}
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
          3. LA EXPERIENCIA. Aqui el hilo es la estructura: baja por un canal
          reservado entre la palabra y la frase, y hace un nudo en cada una de
          las tres. Los [data-hilo-node] son los puntos por donde pasa; el
          canal es una columna vacia de la retícula, asi que el hilo entra sin
          tapar nada. Sin filetes: la linea es la que une.
        */}
        <section id="experiencia" data-reveal className="relative px-6 py-24 md:py-32">
          <div className="relative z-10 mx-auto max-w-4xl">
            <p
              data-rc
              className="inline-block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent"
            >
              La experiencia
            </p>

            {/* DRAFT COPY: Rafael reviews before launch */}
            <div className="mt-14 space-y-12 md:mt-20 md:space-y-16">
              <div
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
                  Asombro
                </h3>
                <p className="col-start-2 row-start-2 text-base leading-[1.6] text-ivory/70 md:col-start-3 md:row-start-1 md:text-xl">
                  Lo imposible, frente a ti.
                </p>
              </div>
              <div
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
                  Emoción
                </h3>
                <p className="col-start-2 row-start-2 text-base leading-[1.6] text-ivory/70 md:col-start-3 md:row-start-1 md:text-xl">
                  Momentos que se sienten personales.
                </p>
              </div>
              <div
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
                  Conexión
                </h3>
                <p className="col-start-2 row-start-2 text-base leading-[1.6] text-ivory/70 md:col-start-3 md:row-start-1 md:text-xl">
                  Sales distinto a como entraste.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. EL SHOW. Flyer oficial y sinopsis del cliente. */}
        <section id="show" data-reveal className="relative px-6 py-28 md:py-36">
          <div className="mx-auto grid max-w-4xl items-center gap-12 md:grid-cols-[5fr_6fr] md:gap-16">
            <div data-rc className="relative z-0">
              <div data-zoom className="glow-panel relative aspect-[3/4] overflow-hidden">
                <Image
                  src={poster}
                  alt="Flyer oficial de Conexiones, nueva fecha: Rafael Gorrochotegui con la mano extendida hacia el frente, viernes 4 de diciembre, 7:00 PM, Teatro Ocho"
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
              {/* Copy del cliente, tomado de rafaelgmagia.com/conexiones */}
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

        {/* 5. EL VIDEO. Promo oficial en MP4 (H.264/AAC), carga bajo demanda. */}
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
                  aria-label="Video promocional de Conexiones, nueva fecha viernes 4 de diciembre en Teatro Ocho"
                  className="h-full w-full object-cover"
                >
                  <source src="/conexiones/video/conexiones-promo.mp4" type="video/mp4" />
                  Tu navegador no soporta la reproducción de video.
                </video>
              </div>
            </div>
          </div>
        </section>

        {/* VOCES: omitida. No existen testimonios ni citas de prensa en el proyecto. */}

        {/* 6. CIERRE */}
        <section
          id="cierre"
          data-reveal
          className="relative z-10 px-6 py-28 text-center md:py-40"
        >
          <div className="mx-auto max-w-2xl">
            {/* DRAFT COPY: Rafael reviews before launch */}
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
              <div className="flex items-baseline justify-between gap-6 border-b border-accent-dim/40 pb-3">
                <dt className="text-accent">Fecha</dt>
                <dd className="text-right text-ivory/85">Viernes 4 de diciembre de 2026</dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 border-b border-accent-dim/40 pb-3">
                <dt className="text-accent">Hora</dt>
                <dd className="text-right text-ivory/85">Puertas 6:00 PM · Show 7:00 PM</dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 border-b border-accent-dim/40 pb-3">
                <dt className="text-accent">Lugar</dt>
                <dd className="text-right text-ivory/85">Teatro Ocho, Las Mercedes</dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 border-b border-accent-dim/40 pb-3">
                <dt className="text-accent">Duración</dt>
                <dd className="text-right text-ivory/85">Una hora, aproximadamente</dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 border-b border-accent-dim/40 pb-3">
                <dt className="text-accent">Edad</dt>
                <dd className="text-right text-ivory/85">Mayores de 12 años</dd>
              </div>
            </dl>

            <div className="mt-14 flex flex-col items-center gap-4">
              <a
                href={TICKETS_URL}
                className="cta-principal inline-block rounded-full bg-accent-deep px-9 py-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-ivory hover:bg-[#d63031]"
              >
                Comprar entradas
              </a>
              <p className="text-[11px] tracking-[0.15em] text-ivory/60">
                Desde Ref. 15 + fee · Ventas finales, sin reembolso
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* 7. FOOTER */}
      <footer className="relative z-10 border-t border-accent-dim/25 px-6 py-14 text-center">
        <nav aria-label="Contacto" className="flex items-center justify-center gap-8">
          <a
            href="https://instagram.com/rafaelgmagia"
            rel="noopener"
            className="text-[11px] font-semibold uppercase tracking-[0.25em] text-accent hover:text-accent-bright"
          >
            Instagram
          </a>
          <a
            href="mailto:rafaelgmagia@gmail.com"
            className="text-[11px] font-semibold uppercase tracking-[0.25em] text-accent hover:text-accent-bright"
          >
            Escríbenos
          </a>
        </nav>
        <p className="mt-8 text-[11px] leading-[1.9] tracking-[0.08em] text-ivory/45">
          Una producción de Producciones Dionisíacas
          <br />
          Producción general: Dennys Alexander Ledezma · Asistencia de escena: Christian Corrie
          <br />
          Asistencia general: Rudén Rodríguez · Fotografía, arte e iluminación: Shonny Romero
        </p>
        <p className="mt-6 text-[11px] tracking-[0.12em] text-ivory/35">
          © 2026 Rafael Gorrochotegui · Caracas, Venezuela
        </p>
      </footer>
    </div>
  );
}
