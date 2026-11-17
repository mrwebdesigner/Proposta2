import { useEffect, useState } from "react"
import appartamentoTorre from "@/imports/WhatsApp_Image_2026-10-10_at_20.28.12.jpeg"
import appartamentoGiardino from "@/imports/WhatsApp_Image_2026-10-10_at_20.29.44.jpeg"
import appartamentoLoggia from "@/imports/WhatsApp_Image_2026-10-10_at_20.30.17.jpeg"

const luoghi = [
  {
    nome: "Civita di Bagnoregio",
    distanza: "30 min da Orvieto",
    descrizione: "La città che muore, sospesa tra cielo e calanchi.",
    immagine:
      "https://images.unsplash.com/photo-1604848605263-11d067c30385?auto=format&fit=crop&w=1200&q=86",
    alt: "Civita di Bagnoregio arroccata sul colle",
  },
  {
    nome: "Lago di Bolsena",
    distanza: "35 min da Orvieto",
    descrizione: "Acque tranquille, piccoli borghi e tramonti da ricordare.",
    immagine:
      "https://images.unsplash.com/photo-1643670503343-dd6575c98958?auto=format&fit=crop&w=1200&q=86",
    alt: "Pontile di legno sulle acque del Lago di Bolsena",
  },
  {
    nome: "Borghi della Tuscia",
    distanza: "A partire da 40 min",
    descrizione: "Strade di pietra, botteghe e paesaggi scolpiti nel tufo.",
    immagine:
      "https://images.unsplash.com/photo-1764172356547-612fe286681a?auto=format&fit=crop&w=1200&q=86",
    alt: "Una strada in pietra in un antico borgo italiano",
  },
]

const appartamenti = [
  {
    nome: "Appartamento 1",
    sottotitolo: "Intimo e luminoso",
    descrizione:
      "Un rifugio raccolto ad Orvieto, con dettagli in pietra, angolo cottura e una luce morbida durante tutto il giorno.",
    immagine: appartamentoTorre,
    alt: "Camera luminosa dell’appartamento La Torre con tessuti chiari e arredi in legno",
  },
  {
    nome: "Appartamento 2",
    sottotitolo: "Quieto e accogliente",
    descrizione:
      "Un rifugio raccolto ad Orvieto, con dettagli in pietra, angolo cottura e una luce morbida durante tutto il giorno.",
    immagine: appartamentoGiardino,
    alt: "Camera accogliente dell’appartamento Il Giardino con biancheria bianca",
  },
  {
    nome: "Appartamento 3",
    sottotitolo: "Spazioso e indipendente",
    descrizione:
      "Un rifugio raccolto ad Orvieto, con dettagli in pietra, angolo cottura e una luce morbida durante tutto il giorno.",
    immagine: appartamentoLoggia,
    alt: "Camera ariosa dell’appartamento La Loggia accanto a una finestra luminosa",
  },
]

function Freccia() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
      <path
        d="M5 12h14m-5-5 5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Segno({
  tipo,
}: {
  tipo: "colazione" | "wifi" | "clima" | "consigli"
}) {
  const percorsi = {
    colazione: (
      <path d="M5 9h11v4a6 6 0 0 1-6 6H9a4 4 0 0 1-4-4V9Zm11 2h1a2 2 0 0 1 0 4h-2M8 5v1m4-1v1" />
    ),
    wifi: (
      <path d="M4 10a12 12 0 0 1 16 0M7 14a7.5 7.5 0 0 1 10 0m-7 3a3 3 0 0 1 4 0m-2 3h.01" />
    ),
    clima: <path d="M12 3v18M5.5 6.5l13 11m0-11-13 11M3 12h18" />,
    consigli: (
      <path d="M12 21s7-5.2 7-12a7 7 0 1 0-14 0c0 6.8 7 12 7 12Zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
    ),
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {percorsi[tipo]}
    </svg>
  )
}

function PaginaAppartamento() {
  const servizi = [
    "2 ospiti",
    "Camera matrimoniale",
    "Angolo cottura",
    "Bagno privato",
    "Wi-Fi gratuito",
    "Climatizzazione",
  ]

  return (
    <main id="contenuto" className="bg-[#f2ecd9]">
      <section className="px-5 pb-10 pt-16 sm:px-8 sm:pb-16 sm:pt-24 lg:px-10">
        <div className="mx-auto max-w-[1440px]">
          <a
            href="#appartamenti"
            className="group inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em]"
          >
            <span className="transition-transform group-hover:-translate-x-1">
              ←
            </span>
            Tutti gli appartamenti
          </a>
          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_0.72fr] lg:items-end">
            <div>
              <p className="eyebrow">In Vigna Veritas · 01</p>
              <h1 className="mt-6 max-w-4xl text-[clamp(3.7rem,8vw,8.5rem)] font-semibold leading-[0.88] tracking-[-0.07em]">
                Appartamento 1
              </h1>
            </div>
            <p className="max-w-xl text-lg leading-8 text-[#173b2c]/70 lg:pb-3">
              Un rifugio intimo nel centro storico, dove la luce incontra la
              pietra di Orvieto e ogni dettaglio invita a rallentare.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-label="Galleria fotografica dell’Appartamento 1"
        className="px-5 sm:px-8 lg:px-10"
      >
        <div className="mx-auto grid max-w-[1440px] gap-3 md:grid-cols-[1.55fr_0.75fr]">
          <div className="gallery-image relative min-h-[480px] overflow-hidden rounded-[2rem] md:min-h-[720px]">
            <img
              src={appartamentoTorre}
              alt="Vista completa della camera luminosa dell’Appartamento 1"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="absolute bottom-5 left-5 rounded-full bg-[#f2ecd9]/90 px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] backdrop-blur-md">
              Camera principale
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-1">
            <div className="gallery-image relative min-h-[300px] overflow-hidden rounded-[2rem]">
              <img
                src={appartamentoTorre}
                alt="Dettaglio degli arredi e dei materiali dell’Appartamento 1"
                className="absolute inset-0 h-full w-full scale-[1.45] object-cover object-left"
              />
            </div>
            <div className="gallery-image relative min-h-[300px] overflow-hidden rounded-[2rem]">
              <img
                src={appartamentoTorre}
                alt="Dettaglio della zona notte dell’Appartamento 1"
                className="absolute inset-0 h-full w-full scale-[1.35] object-cover object-right"
              />
              <span className="absolute right-5 top-5 grid h-14 w-14 place-items-center rounded-full bg-[#aebca5] text-sm font-bold">
                03
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1fr_0.9fr] lg:gap-24">
          <div data-reveal>
            <p className="eyebrow">Il vostro spazio a Orvieto</p>
            <h2 className="mt-6 text-4xl font-semibold leading-[1.03] tracking-[-0.045em] sm:text-6xl">
              Tutto il calore di casa, nel cuore della città.
            </h2>
            <div className="mt-8 space-y-6 text-base leading-8 text-[#173b2c]/70">
              <p>
                Pensato per chi ama viaggiare con libertà, l’Appartamento 1
                combina il carattere autentico di un palazzo storico con il
                comfort di uno spazio contemporaneo e indipendente.
              </p>
              <p>
                Al mattino preparate il caffè con calma, poi uscite e lasciatevi
                guidare dalle vie del centro: il Duomo, le botteghe e i
                ristoranti più amati sono tutti a pochi minuti a piedi.
              </p>
            </div>
          </div>
          <div data-reveal data-reveal-delay="1">
            <div className="rounded-[2rem] bg-[#aebca5] p-8 sm:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em]">
                Comfort inclusi
              </p>
              <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-6">
                {servizi.map((servizio, indice) => (
                  <li
                    key={servizio}
                    className="border-t border-[#173b2c]/20 pt-4 text-sm font-semibold"
                  >
                    <span className="mr-3 text-[#173b2c]/40">
                      0{indice + 1}
                    </span>
                    {servizio}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-3 rounded-[2rem] bg-[#173b2c] p-8 text-white sm:p-10">
              <p className="text-sm leading-6 text-white/65">
                Soggiorna nel centro storico e prenota direttamente alla tariffa
                migliore.
              </p>
              <a
                href="mailto:info@invignaveritas.it?subject=Disponibilità%20Appartamento%201"
                className="button-light mt-7 inline-flex items-center gap-4 rounded-full bg-[#d8c391] px-7 py-4 text-sm font-bold text-[#173b2c]"
              >
                Richiedi disponibilità <Freccia />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default function App() {
  const [menuAperto, setMenuAperto] = useState(false)
  const [pagina, setPagina] = useState(
    window.location.hash === "#appartamento-1" ? "appartamento-1" : "home",
  )

  useEffect(() => {
    const aggiornaPagina = () => {
      setPagina(
        window.location.hash === "#appartamento-1" ? "appartamento-1" : "home",
      )
      setMenuAperto(false)
    }

    window.addEventListener("hashchange", aggiornaPagina)
    return () => window.removeEventListener("hashchange", aggiornaPagina)
  }, [])

  useEffect(() => {
    if (pagina === "appartamento-1") {
      window.scrollTo({ top: 0, behavior: "instant" })
      return
    }

    const destinazione = window.location.hash
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.querySelector(destinazione || "#inizio")?.scrollIntoView()
      })
    })
  }, [pagina])

  useEffect(() => {
    const elementi = document.querySelectorAll<HTMLElement>("[data-reveal]")
    const osservatore = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-visible", "true")
            osservatore.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: "0px 0px -7% 0px" },
    )

    elementi.forEach((elemento) => osservatore.observe(elemento))
    return () => osservatore.disconnect()
  }, [pagina])

  return (
    <div className="min-h-screen overflow-clip bg-[#f2ecd9] text-[#173b2c]">
      <a
        href="#contenuto"
        className="fixed left-4 top-4 z-[70] -translate-y-24 bg-[#f7f3e8] px-5 py-3 text-sm font-bold shadow-xl transition-transform focus:translate-y-0"
      >
        Vai al contenuto principale
      </a>

      <div className="relative z-[60] flex items-center justify-center gap-4 bg-[#173b2c] px-5 py-2.5 text-center text-[10px] font-bold uppercase tracking-[0.24em] text-white">
        <span className="hidden h-px w-8 bg-[#f7f3e8]/35 sm:block" />
        Nel centro storico di Orvieto · Umbria, Italia
        <span className="hidden h-px w-8 bg-[#f7f3e8]/35 sm:block" />
      </div>

      <header className="sticky top-0 z-50 border-b border-[#173b2c]/10 bg-[#f2ecd9]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
          <a
            href="#inizio"
            aria-label="In Vigna Veritas, torna all’inizio"
            className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173b2c]"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#aebca5] text-xs font-bold">
              IV
            </span>
            <span>
              <span className="block text-lg font-bold leading-none tracking-[-0.04em] sm:text-xl">
                In Vigna Veritas
              </span>
              <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.28em]">
                Bed &amp; Breakfast
              </span>
            </span>
          </a>

          <nav
            aria-label="Navigazione principale"
            className="hidden items-center gap-6 lg:flex"
          >
            {[
              ["La casa", "#casa"],
              ["Il soggiorno", "#soggiorno"],
              ["Eventi e dintorni", "#eventi-dintorni"],
              ["Dove siamo", "#dove-siamo"],
            ]
              .slice(0, 1)
              .map(([testo, collegamento]) => (
                <a
                  key={collegamento}
                  href={collegamento}
                  className="nav-link text-[13px] font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173b2c]"
                >
                  {testo}
                </a>
              ))}
            <div className="group relative py-3">
              <a
                href="#appartamenti"
                className="nav-link text-[13px] font-semibold"
              >
                Appartamenti
              </a>
              <div className="invisible absolute left-1/2 top-full w-52 -translate-x-1/2 translate-y-2 rounded-2xl bg-[#173b2c] p-2 opacity-0 shadow-2xl transition duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <a
                  href="#appartamento-1"
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#f7f3e8]/10"
                >
                  Appartamento 1 <span>01</span>
                </a>
              </div>
            </div>
            {[
              ["Il soggiorno", "#soggiorno"],
              ["Eventi e dintorni", "#eventi-dintorni"],
              ["Dove siamo", "#dove-siamo"],
            ].map(([testo, collegamento]) => (
              <a
                key={collegamento}
                href={collegamento}
                className="nav-link text-[13px] font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173b2c]"
              >
                {testo}
              </a>
            ))}
            <a
              href="#contatti"
              className="button-primary inline-flex items-center gap-3 rounded-full bg-[#173b2c] px-6 py-3 text-sm font-bold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173b2c] focus-visible:ring-offset-3"
            >
              Verifica disponibilità <Freccia />
            </a>
          </nav>

          <button
            type="button"
            aria-label={menuAperto ? "Chiudi il menu" : "Apri il menu"}
            aria-expanded={menuAperto}
            aria-controls="menu-mobile"
            onClick={() => setMenuAperto((aperto) => !aperto)}
            className="grid h-11 w-11 place-items-center border border-[#173b2c] lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173b2c] focus-visible:ring-offset-2"
          >
            <span className="relative block h-4 w-5" aria-hidden="true">
              <span
                className={`absolute left-0 top-1 h-px w-5 bg-current transition ${
                  menuAperto ? "translate-y-1.5 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-1 left-0 h-px w-5 bg-current transition ${
                  menuAperto ? "-translate-y-1.5 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>

        <nav
          id="menu-mobile"
          aria-label="Navigazione mobile"
          className={`${
            menuAperto
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-3 opacity-0"
          } absolute inset-x-0 top-full grid border-y border-[#173b2c]/15 bg-[#f2ecd9] px-5 py-4 shadow-xl transition duration-300 lg:hidden`}
        >
          {[
            ["La casa", "#casa"],
            ["Appartamenti", "#appartamenti"],
            ["— Appartamento 1", "#appartamento-1"],
            ["Il soggiorno", "#soggiorno"],
            ["Eventi e dintorni", "#eventi-dintorni"],
            ["Dove siamo", "#dove-siamo"],
            ["Verifica disponibilità", "#contatti"],
          ].map(([testo, collegamento]) => (
            <a
              key={collegamento}
              href={collegamento}
              onClick={() => setMenuAperto(false)}
              className="border-b border-[#173b2c]/10 px-2 py-4 font-semibold last:border-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173b2c]"
            >
              {testo}
            </a>
          ))}
        </nav>
      </header>

      {pagina === "appartamento-1" ? (
        <PaginaAppartamento />
      ) : (
        <main id="contenuto">
          <section
            id="inizio"
            aria-labelledby="titolo-principale"
            className="relative bg-[#173b2c]"
          >
            <div className="relative min-h-[740px] sm:min-h-[820px]">
              <img
                src="https://images.unsplash.com/photo-1711203290757-fc071f4e797e?auto=format&fit=crop&w=2000&q=88"
                alt="Veduta panoramica del centro storico di Orvieto e del Duomo"
                className="hero-image absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#102a20]/85 via-[#173b2c]/45 to-[#173b2c]/15" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102a20]/65 via-transparent to-transparent" />
              <div className="relative mx-auto flex min-h-[740px] max-w-[1440px] items-center px-5 py-20 sm:min-h-[820px] sm:px-8 lg:px-10">
                <div className="max-w-4xl text-white">
                  <p className="hero-kicker text-xs font-bold uppercase tracking-[0.3em] text-white/70">
                    Benvenuti a In Vigna Veritas
                  </p>
                  <h1
                    id="titolo-principale"
                    className="hero-title mt-7 max-w-4xl text-[clamp(3.5rem,8vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.07em]"
                  >
                    Il lusso di sentirsi{" "}
                    <span className="italic text-[#d8c391]">a casa</span>, a
                    Orvieto.
                  </h1>
                  <p className="hero-copy mt-8 max-w-xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
                    Tre appartamenti indipendenti, un palazzo antico e tutto il
                    tempo per scoprire la città.
                  </p>
                  <div className="hero-copy mt-10 flex flex-wrap items-center gap-6">
                    <a
                      href="#appartamenti"
                      className="button-light inline-flex items-center gap-4 rounded-full bg-[#f7f3e8] px-7 py-4 text-sm font-bold text-[#173b2c] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-[#173b2c]"
                    >
                      Scopri gli appartamenti <Freccia />
                    </a>
                    <a
                      href="#casa"
                      className="text-sm font-semibold text-white underline decoration-white/40 underline-offset-8 hover:decoration-white"
                    >
                      La nostra storia
                    </a>
                  </div>
                </div>
                <div className="hero-badge absolute bottom-8 right-5 hidden h-36 w-36 place-items-center rounded-full border border-white/35 text-center text-[10px] font-bold uppercase leading-5 tracking-[0.2em] text-white backdrop-blur-sm sm:grid sm:right-8 lg:bottom-12 lg:right-10">
                  <span>
                    Vicolo Lattanzi 10
                    <br />
                    Orvieto
                  </span>
                </div>
              </div>
            </div>
          </section>

          <section
            id="casa"
            aria-labelledby="titolo-casa"
            className="py-24 sm:py-32"
          >
            <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-24 lg:px-10">
              <div data-reveal>
                <p className="eyebrow">La nostra casa</p>
                <h2
                  id="titolo-casa"
                  className="mt-5 font-serif text-5xl leading-tight tracking-tight sm:text-6xl"
                >
                  Ospitalità semplice, nel cuore della città.
                </h2>
              </div>
              <div data-reveal data-reveal-delay="1" className="lg:pt-12">
                <p className="font-serif text-2xl leading-relaxed sm:text-3xl">
                  In Vigna Veritas nasce dal desiderio di condividere il ritmo,
                  i sapori e la bellezza quotidiana di Orvieto.
                </p>
                <p className="mt-7 max-w-xl leading-8 text-[#173b2c]/65">
                  Abbiamo restaurato questa casa con rispetto, lasciando vivere
                  i dettagli originali. Ogni appartamento offre privacy e
                  autonomia, insieme all’accoglienza personale di un piccolo
                  B&amp;B.
                </p>
                <dl className="mt-10 grid grid-cols-3 border-y border-[#173b2c]/20 py-7 text-center">
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-[#173b2c]/55">
                      Appartamenti
                    </dt>
                    <dd className="mt-2 font-serif text-4xl">3</dd>
                  </div>
                  <div className="border-x border-[#173b2c]/20">
                    <dt className="text-xs font-bold uppercase tracking-wider text-[#173b2c]/55">
                      Dal Duomo
                    </dt>
                    <dd className="mt-2 font-serif text-4xl">4 min</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-[#173b2c]/55">
                      Accoglienza
                    </dt>
                    <dd className="mt-2 font-serif text-4xl">100%</dd>
                  </div>
                </dl>
              </div>
            </div>
          </section>

          <section
            id="appartamenti"
            aria-labelledby="titolo-appartamenti"
            className="border-y border-[#173b2c]/15 py-24 sm:py-32"
          >
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
              <div data-reveal className="mx-auto max-w-7xl text-center">
                <p className="eyebrow">Scegli il tuo spazio</p>
                <h2
                  id="titolo-appartamenti"
                  className="mt-5 font-serif text-5xl tracking-tight sm:text-7xl"
                >
                  I nostri appartamenti
                </h2>
                <p className="mx-auto mt-6 max-w-xl leading-7 text-[#173b2c]/65">
                  Tre ambienti diversi per dimensione e carattere, tutti pensati
                  per farvi sentire subito a casa.
                </p>
              </div>

              <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {appartamenti.map((appartamento, indice) => (
                  <a
                    key={appartamento.nome}
                    href={indice === 0 ? "#appartamento-1" : "#contatti"}
                    data-reveal
                    data-reveal-delay={indice}
                    className="apartment-card group overflow-hidden rounded-[2px] border border-[#173b2c]/15 bg-[#f7f3e8]"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={appartamento.immagine}
                        alt={appartamento.alt}
                        className="h-full w-full object-cover transition duration-1000 ease-out group-hover:scale-[1.06]"
                      />
                      <span className="absolute left-0 top-0 bg-[#173b2c] px-4 py-3 text-xs font-bold text-white">
                        0{indice + 1}
                      </span>
                    </div>
                    <div className="p-7 sm:p-8">
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#173b2c]/50">
                        {appartamento.sottotitolo}
                      </p>
                      <div className="mt-3 flex items-center justify-between gap-4">
                        <h3 className="font-serif text-4xl">
                          {appartamento.nome}
                        </h3>
                        <span className="card-arrow grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#173b2c]/20">
                          <Freccia />
                        </span>
                      </div>
                      <p className="mt-5 leading-7 text-[#173b2c]/65">
                        {appartamento.descrizione}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>

          <section
            id="soggiorno"
            aria-labelledby="titolo-soggiorno"
            className="bg-[#173b2c] py-24 text-white sm:py-32"
          >
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
              <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
                <div data-reveal>
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/55">
                    Il soggiorno
                  </p>
                  <h2
                    id="titolo-soggiorno"
                    className="mt-5 font-serif text-5xl leading-tight tracking-tight sm:text-6xl"
                  >
                    Tutto ciò che serve, senza eccessi.
                  </h2>
                  <p className="mt-7 leading-8 text-white/65">
                    Piccole attenzioni e servizi essenziali per vivere Orvieto
                    in piena libertà.
                  </p>
                </div>

                <div
                  data-reveal
                  data-reveal-delay="1"
                  className="grid gap-px bg-[#f7f3e8]/20 sm:grid-cols-2"
                >
                  {[
                    [
                      "colazione" as const,
                      "Macchinetta del caffè",
                      "Puoi prepararti la colazione come a casa tua.",
                    ],
                    [
                      "wifi" as const,
                      "Wi-Fi gratuito",
                      "Connessione veloce e affidabile in tutti gli appartamenti.",
                    ],
                    [
                      "clima" as const,
                      "Climatizzazione",
                      "Temperatura regolabile in autonomia in ogni ambiente.",
                    ],
                    [
                      "consigli" as const,
                      "Consigli locali",
                      "Indirizzi scelti per mangiare, visitare e vivere la città.",
                    ],
                  ].map(([tipo, titolo, testo]) => (
                    <article
                      key={titolo}
                      className="service-card bg-[#173b2c] p-7 transition-colors duration-500 hover:bg-[#214d3b] sm:p-9"
                    >
                      <Segno tipo={tipo} />
                      <h3 className="mt-10 font-serif text-2xl">{titolo}</h3>
                      <p className="mt-3 text-sm leading-6 text-white/60">
                        {testo}
                      </p>
                    </article>
                  ))}
                </div>
              </div>

              <div className="mt-14 grid gap-8 border-t border-white/20 pt-9 sm:grid-cols-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-white/45">
                    Check-in
                  </p>
                  <p className="mt-2 font-serif text-3xl">15:00–20:00</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-white/45">
                    Check-out
                  </p>
                  <p className="mt-2 font-serif text-3xl">Entro le 11:00</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-white/45">
                    Arrivi speciali
                  </p>
                  <p className="mt-2 leading-7 text-white/70">
                    Contattateci e troveremo insieme la soluzione migliore.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section
            id="eventi-dintorni"
            aria-labelledby="titolo-eventi-dintorni"
            className="border-b border-[#173b2c]/15 bg-[#aebca5] py-24 sm:py-32"
          >
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
              <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-20">
                <div data-reveal>
                  <p className="eyebrow">Da vivere e scoprire</p>
                  <h2
                    id="titolo-eventi-dintorni"
                    className="mt-5 font-serif text-5xl leading-tight tracking-tight sm:text-7xl"
                  >
                    Eventi e dintorni di Orvieto
                  </h2>
                </div>
                <p
                  data-reveal
                  data-reveal-delay="1"
                  className="max-w-2xl text-lg leading-8 text-[#173b2c]/65"
                >
                  Tra tradizioni, musica e paesaggi umbri, ogni stagione offre
                  un motivo nuovo per fermarsi qualche giorno in più.
                </p>
              </div>

              <div
                data-reveal
                className="mt-14 grid overflow-hidden border border-[#173b2c]/20 bg-[#f7f3e8] lg:grid-cols-[1.05fr_0.95fr]"
              >
                <div className="relative min-h-[440px] lg:min-h-full">
                  <img
                    src="https://images.unsplash.com/photo-1755772690469-24eac4628bea?auto=format&fit=crop&w=1600&q=86"
                    alt="Persone lungo il Corso di Orvieto tra palazzi e attività del centro storico"
                    className="event-image absolute inset-0 h-full w-full object-cover transition duration-[1400ms] ease-out hover:scale-[1.04]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#173b2c]/80 to-transparent px-7 pb-7 pt-20 text-white sm:px-10 sm:pb-10">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                      Il nostro consiglio
                    </p>
                    <p className="mt-3 max-w-md font-serif text-3xl leading-tight">
                      Partite senza fretta: i luoghi più belli sono spesso
                      dietro l’angolo.
                    </p>
                  </div>
                </div>

                <div className="grid divide-y divide-[#173b2c]/15">
                  <article className="p-7 sm:p-10">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#173b2c]/50">
                      In città
                    </p>
                    <h3 className="mt-3 font-serif text-3xl">
                      Eventi da non perdere
                    </h3>
                    <ul className="mt-7 divide-y divide-[#173b2c]/15">
                      {[
                        [
                          "Umbria Jazz Winter",
                          "Musica dal vivo nei palazzi e nelle piazze del centro storico.",
                        ],
                        [
                          "Corpus Domini",
                          "La storica processione che attraversa le vie di Orvieto.",
                        ],
                        [
                          "Orvieto in Fiore",
                          "Installazioni floreali, cortei e atmosfere di primavera.",
                        ],
                      ].map(([titolo, testo]) => (
                        <li
                          key={titolo}
                          className="grid gap-2 py-5 first:pt-0 last:pb-0 sm:grid-cols-[0.8fr_1.2fr] sm:gap-6"
                        >
                          <span className="font-bold">{titolo}</span>
                          <span className="text-sm leading-6 text-[#173b2c]/60">
                            {testo}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </article>

                  <article className="flex items-center bg-[#d8c391] p-7 sm:p-10">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#173b2c]/50">
                        Un territorio da vivere
                      </p>
                      <p className="mt-4 text-2xl font-semibold leading-tight tracking-[-0.03em]">
                        Orvieto è solo l’inizio del viaggio.
                      </p>
                    </div>
                  </article>
                </div>
              </div>

              <div className="mt-20 sm:mt-28">
                <div
                  data-reveal
                  className="flex flex-col justify-between gap-7 sm:flex-row sm:items-end"
                >
                  <div>
                    <p className="eyebrow">Fuori porta</p>
                    <h3 className="mt-5 text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">
                      Dintorni da esplorare
                    </h3>
                  </div>
                  <p className="max-w-sm leading-7 text-[#173b2c]/65">
                    Tre itinerari tra natura, acqua e borghi di tufo, tutti
                    raggiungibili in meno di un’ora.
                  </p>
                </div>
                <div className="mt-12 grid gap-5 lg:grid-cols-3">
                  {luoghi.map((luogo, indice) => (
                    <article
                      key={luogo.nome}
                      data-reveal
                      data-reveal-delay={indice}
                      className="place-card group relative min-h-[480px] overflow-hidden rounded-[2rem] bg-[#173b2c]"
                    >
                      <img
                        src={luogo.immagine}
                        alt={luogo.alt}
                        className="absolute inset-0 h-full w-full object-cover transition duration-[1200ms] ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#102a20] via-[#173b2c]/15 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-9">
                        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/65">
                          {luogo.distanza}
                        </p>
                        <h4 className="mt-3 text-3xl font-semibold tracking-[-0.04em]">
                          {luogo.nome}
                        </h4>
                        <p className="mt-3 max-w-xs text-sm leading-6 text-white/70">
                          {luogo.descrizione}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section
            id="dove-siamo"
            aria-labelledby="titolo-luogo"
            className="py-24 sm:py-32"
          >
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
              <div
                data-reveal
                className="grid overflow-hidden border border-[#173b2c]/20 bg-[#f7f3e8] lg:grid-cols-2"
              >
                <div className="relative min-h-[520px]">
                  <img
                    src="https://images.unsplash.com/photo-1690824183076-4cedd2986e20?auto=format&fit=crop&w=1400&q=88"
                    alt="Orvieto arroccata sulla rupe e circondata dal paesaggio umbro"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center p-8 sm:p-12 lg:p-16">
                  <div>
                    <p className="eyebrow">Dove siamo</p>
                    <h2
                      id="titolo-luogo"
                      className="mt-5 font-serif text-5xl leading-tight tracking-tight sm:text-6xl"
                    >
                      Orvieto è appena fuori dalla porta.
                    </h2>
                    <p className="mt-7 text-lg leading-8 text-[#173b2c]/65">
                      In Vigna Veritas si trova in una via tranquilla del centro
                      storico. Il Duomo, i ristoranti e le botteghe artigiane
                      sono tutti raggiungibili a piedi.
                    </p>
                    <address className="mt-8 border-l-2 border-[#173b2c] pl-5 not-italic">
                      <p className="font-bold">Vicolo Lattanzi 10</p>
                      <p className="mt-1 text-sm text-[#173b2c]/55">
                        05018 Orvieto TR, Italia
                      </p>
                    </address>
                    <a
                      href="https://www.openstreetmap.org/search?query=Orvieto%2C%20Italy"
                      target="_blank"
                      rel="noreferrer"
                      className="button-primary mt-9 inline-flex items-center gap-4 rounded-full bg-[#173b2c] px-6 py-4 text-sm font-bold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173b2c] focus-visible:ring-offset-3"
                    >
                      Apri la mappa <Freccia />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section
            id="contatti"
            aria-labelledby="titolo-contatti"
            className="border-t border-[#173b2c]/15 py-24 sm:py-32"
          >
            <div
              data-reveal
              className="mx-auto max-w-5xl px-5 text-center sm:px-8"
            >
              <p className="eyebrow">Vi aspettiamo</p>
              <h2
                id="titolo-contatti"
                className="mt-5 font-serif text-5xl leading-tight tracking-tight sm:text-7xl"
              >
                Pronti a scoprire Orvieto?
              </h2>
              <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-[#173b2c]/65">
                Scriveteci indicando le date e l’appartamento che preferite. Vi
                risponderemo personalmente con disponibilità e tariffa migliore.
              </p>
              <a
                href="mailto:info@invignaveritas.it?subject=Richiesta%20disponibilità"
                className="button-primary mt-10 inline-flex items-center gap-4 rounded-full bg-[#173b2c] px-8 py-5 text-sm font-bold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173b2c] focus-visible:ring-offset-4"
              >
                Verifica disponibilità <Freccia />
              </a>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 text-sm font-semibold sm:flex-row sm:gap-8">
                <a
                  href="mailto:info@invignaveritas.it"
                  className="underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173b2c]"
                >
                  info@invignaveritas.it
                </a>
              </div>
            </div>
          </section>
        </main>
      )}

      <footer className="bg-[#173b2c] px-5 py-12 text-white sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-[1fr_auto_auto] lg:items-end lg:gap-16">
          <div>
            <p className="font-serif text-3xl">In Vigna Veritas</p>
            <p className="mt-2 text-sm text-white/50">
              Tre appartamenti nel cuore di Orvieto.
            </p>
          </div>
          <nav
            aria-label="Navigazione a piè di pagina"
            className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm"
          >
            <a
              href="#casa"
              className="text-white/65 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              La casa
            </a>
            <a
              href="#appartamenti"
              className="text-white/65 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Appartamenti
            </a>
            <a
              href="#soggiorno"
              className="text-white/65 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Il soggiorno
            </a>
            <a
              href="#contatti"
              className="text-white/65 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Contatti
            </a>
          </nav>
          <p className="text-xs text-white/35">© 2026 In Vigna Veritas</p>
        </div>
      </footer>
    </div>
  )
}
