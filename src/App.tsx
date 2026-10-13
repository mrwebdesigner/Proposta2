import { useState } from "react";

const appartamenti = [
  {
    nome: "La Torre",
    sottotitolo: "Intimo e luminoso",
    descrizione:
      "Un rifugio raccolto sopra i tetti di Orvieto, con dettagli in pietra, angolo cottura e una luce morbida durante tutto il giorno.",
    dettagli: ["2 ospiti", "Letto matrimoniale", "Angolo cottura"],
    immagine:
      "https://images.unsplash.com/photo-1744731057889-caff60d637f5?auto=format&fit=crop&w=1200&q=85",
    alt: "Camera luminosa dell’appartamento La Torre con tessuti chiari e arredi in legno",
  },
  {
    nome: "Il Giardino",
    sottotitolo: "Quieto e accogliente",
    descrizione:
      "Al piano terra, con una camera spaziosa, un comodo salotto privato e un piacevole affaccio sul verde.",
    dettagli: ["2 ospiti", "Letto king size", "Vista giardino"],
    immagine:
      "https://images.unsplash.com/photo-1595161695996-f746349f4945?auto=format&fit=crop&w=1200&q=85",
    alt: "Camera accogliente dell’appartamento Il Giardino con biancheria bianca",
  },
  {
    nome: "La Loggia",
    sottotitolo: "Spazioso e indipendente",
    descrizione:
      "Il nostro appartamento più grande, pensato per soggiorni più lunghi e per chi desidera condividere il viaggio in famiglia.",
    dettagli: ["Fino a 4 ospiti", "Zona giorno", "Cucina completa"],
    immagine:
      "https://images.unsplash.com/photo-1715270760735-f8e6f7184121?auto=format&fit=crop&w=1200&q=85",
    alt: "Camera ariosa dell’appartamento La Loggia accanto a una finestra luminosa",
  },
];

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
  );
}

function Segno({ tipo }: { tipo: "colazione" | "wifi" | "clima" | "consigli" }) {
  const percorsi = {
    colazione: <path d="M5 9h11v4a6 6 0 0 1-6 6H9a4 4 0 0 1-4-4V9Zm11 2h1a2 2 0 0 1 0 4h-2M8 5v1m4-1v1" />,
    wifi: <path d="M4 10a12 12 0 0 1 16 0M7 14a7.5 7.5 0 0 1 10 0m-7 3a3 3 0 0 1 4 0m-2 3h.01" />,
    clima: <path d="M12 3v18M5.5 6.5l13 11m0-11-13 11M3 12h18" />,
    consigli: <path d="M12 21s7-5.2 7-12a7 7 0 1 0-14 0c0 6.8 7 12 7 12Zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />,
  };

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      {percorsi[tipo]}
    </svg>
  );
}

export default function App() {
  const [menuAperto, setMenuAperto] = useState(false);

  return (
    <div className="min-h-screen bg-white text-[#173b2c]">
      <a
        href="#contenuto"
        className="fixed left-4 top-4 z-[70] -translate-y-24 bg-white px-5 py-3 text-sm font-bold shadow-xl transition-transform focus:translate-y-0"
      >
        Vai al contenuto principale
      </a>

      <div className="bg-[#173b2c] px-5 py-2.5 text-center text-[11px] font-bold uppercase tracking-[0.2em] text-white">
        Nel centro storico di Orvieto · Umbria, Italia
      </div>

      <header className="relative z-50 border-b border-[#173b2c]/15 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
          <a
            href="#inizio"
            aria-label="Casa Oliva, torna all’inizio"
            className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173b2c]"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full border border-[#173b2c] font-serif text-xl italic" aria-hidden="true">O</span>
            <span>
              <span className="block font-serif text-2xl leading-none">Casa Oliva</span>
              <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.28em]">Bed &amp; Breakfast</span>
            </span>
          </a>

          <nav aria-label="Navigazione principale" className="hidden items-center gap-8 lg:flex">
            {[
              ["La casa", "#casa"],
              ["Appartamenti", "#appartamenti"],
              ["Il soggiorno", "#soggiorno"],
              ["Dove siamo", "#dove-siamo"],
            ].map(([testo, collegamento]) => (
              <a
                key={collegamento}
                href={collegamento}
                className="text-sm font-semibold underline-offset-8 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173b2c]"
              >
                {testo}
              </a>
            ))}
            <a
              href="#contatti"
              className="inline-flex items-center gap-3 bg-[#173b2c] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#173b2c]/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173b2c] focus-visible:ring-offset-3"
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
              <span className={`absolute left-0 top-1 h-px w-5 bg-current transition ${menuAperto ? "translate-y-1.5 rotate-45" : ""}`} />
              <span className={`absolute bottom-1 left-0 h-px w-5 bg-current transition ${menuAperto ? "-translate-y-1.5 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>

        <nav
          id="menu-mobile"
          aria-label="Navigazione mobile"
          className={`${menuAperto ? "grid" : "hidden"} absolute inset-x-0 top-full border-y border-[#173b2c]/15 bg-white px-5 py-4 shadow-xl lg:hidden`}
        >
          {[
            ["La casa", "#casa"],
            ["Appartamenti", "#appartamenti"],
            ["Il soggiorno", "#soggiorno"],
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

      <main id="contenuto">
        <section id="inizio" aria-labelledby="titolo-principale" className="relative">
          <div className="relative min-h-[680px] sm:min-h-[760px]">
            <img
              src="https://images.unsplash.com/photo-1711203290757-fc071f4e797e?auto=format&fit=crop&w=2000&q=88"
              alt="Veduta panoramica del centro storico di Orvieto e del Duomo"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[#173b2c]/35" />
            <div className="relative mx-auto flex min-h-[680px] max-w-7xl items-end px-5 pb-10 sm:min-h-[760px] sm:px-8 sm:pb-14 lg:px-10">
              <div className="w-full max-w-3xl bg-white p-7 sm:p-12 lg:p-14">
                <p className="eyebrow">Benvenuti a Casa Oliva</p>
                <h1 id="titolo-principale" className="mt-5 font-serif text-5xl leading-[1.02] tracking-tight sm:text-7xl">
                  Abitare Orvieto, anche solo per qualche giorno.
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-[#173b2c]/70">
                  Tre appartamenti indipendenti, una casa antica e tutto il tempo per scoprire la città con calma.
                </p>
                <a
                  href="#appartamenti"
                  className="mt-8 inline-flex items-center gap-4 border-b border-[#173b2c] pb-2 text-sm font-bold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173b2c]"
                >
                  Scopri gli appartamenti <Freccia />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="casa" aria-labelledby="titolo-casa" className="py-24 sm:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-24 lg:px-10">
            <div>
              <p className="eyebrow">La nostra casa</p>
              <h2 id="titolo-casa" className="mt-5 font-serif text-5xl leading-tight tracking-tight sm:text-6xl">
                Ospitalità semplice, nel cuore della città.
              </h2>
            </div>
            <div className="lg:pt-12">
              <p className="font-serif text-2xl leading-relaxed sm:text-3xl">
                Casa Oliva nasce dal desiderio di condividere il ritmo, i sapori e la bellezza quotidiana di Orvieto.
              </p>
              <p className="mt-7 max-w-xl leading-8 text-[#173b2c]/65">
                Abbiamo restaurato questa casa con rispetto, lasciando vivere la pietra e i dettagli originali. Ogni appartamento offre privacy e autonomia, insieme all’accoglienza personale di un piccolo B&amp;B.
              </p>
              <dl className="mt-10 grid grid-cols-3 border-y border-[#173b2c]/20 py-7 text-center">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#173b2c]/55">Appartamenti</dt>
                  <dd className="mt-2 font-serif text-4xl">3</dd>
                </div>
                <div className="border-x border-[#173b2c]/20">
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#173b2c]/55">Dal Duomo</dt>
                  <dd className="mt-2 font-serif text-4xl">4 min</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#173b2c]/55">Accoglienza</dt>
                  <dd className="mt-2 font-serif text-4xl">100%</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section id="appartamenti" aria-labelledby="titolo-appartamenti" className="border-y border-[#173b2c]/15 py-24 sm:py-32">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
            <div className="mx-auto max-w-7xl text-center">
              <p className="eyebrow">Scegli il tuo spazio</p>
              <h2 id="titolo-appartamenti" className="mt-5 font-serif text-5xl tracking-tight sm:text-7xl">
                I nostri appartamenti
              </h2>
              <p className="mx-auto mt-6 max-w-xl leading-7 text-[#173b2c]/65">
                Tre ambienti diversi per dimensione e carattere, tutti pensati per farvi sentire subito a casa.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {appartamenti.map((appartamento, indice) => (
                <article key={appartamento.nome} className="group border border-[#173b2c]/20 bg-white">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={appartamento.immagine}
                      alt={appartamento.alt}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-0 top-0 bg-[#173b2c] px-4 py-3 text-xs font-bold text-white">
                      0{indice + 1}
                    </span>
                  </div>
                  <div className="p-7 sm:p-8">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#173b2c]/50">
                      {appartamento.sottotitolo}
                    </p>
                    <h3 className="mt-3 font-serif text-4xl">{appartamento.nome}</h3>
                    <p className="mt-5 leading-7 text-[#173b2c]/65">{appartamento.descrizione}</p>
                    <ul aria-label={`Caratteristiche di ${appartamento.nome}`} className="mt-7 space-y-3 border-t border-[#173b2c]/15 pt-6">
                      {appartamento.dettagli.map((dettaglio) => (
                        <li key={dettaglio} className="flex items-center gap-3 text-sm font-semibold">
                          <span className="h-1.5 w-1.5 bg-[#173b2c]" aria-hidden="true" />
                          {dettaglio}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="soggiorno" aria-labelledby="titolo-soggiorno" className="bg-[#173b2c] py-24 text-white sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/55">Il soggiorno</p>
                <h2 id="titolo-soggiorno" className="mt-5 font-serif text-5xl leading-tight tracking-tight sm:text-6xl">
                  Tutto ciò che serve, senza eccessi.
                </h2>
                <p className="mt-7 leading-8 text-white/65">
                  Piccole attenzioni e servizi essenziali per vivere Orvieto in piena libertà.
                </p>
              </div>

              <div className="grid gap-px bg-white/20 sm:grid-cols-2">
                {[
                  ["colazione" as const, "Colazione inclusa", "Prodotti locali, dolci freschi e caffè italiano ogni mattina."],
                  ["wifi" as const, "Wi-Fi gratuito", "Connessione veloce e affidabile in tutti gli appartamenti."],
                  ["clima" as const, "Climatizzazione", "Temperatura regolabile in autonomia in ogni ambiente."],
                  ["consigli" as const, "Consigli locali", "Indirizzi scelti per mangiare, visitare e vivere la città."],
                ].map(([tipo, titolo, testo]) => (
                  <article key={titolo} className="bg-[#173b2c] p-7 sm:p-9">
                    <Segno tipo={tipo} />
                    <h3 className="mt-10 font-serif text-2xl">{titolo}</h3>
                    <p className="mt-3 text-sm leading-6 text-white/60">{testo}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-14 grid gap-8 border-t border-white/20 pt-9 sm:grid-cols-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-white/45">Check-in</p>
                <p className="mt-2 font-serif text-3xl">15:00–20:00</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-white/45">Check-out</p>
                <p className="mt-2 font-serif text-3xl">Entro le 11:00</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-white/45">Arrivi speciali</p>
                <p className="mt-2 leading-7 text-white/70">Contattateci e troveremo insieme la soluzione migliore.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="dove-siamo" aria-labelledby="titolo-luogo" className="py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid overflow-hidden border border-[#173b2c]/20 lg:grid-cols-2">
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
                  <h2 id="titolo-luogo" className="mt-5 font-serif text-5xl leading-tight tracking-tight sm:text-6xl">
                    Orvieto è appena fuori dalla porta.
                  </h2>
                  <p className="mt-7 text-lg leading-8 text-[#173b2c]/65">
                    Casa Oliva si trova in una via tranquilla del centro storico. Il Duomo, i ristoranti e le botteghe artigiane sono tutti raggiungibili a piedi.
                  </p>
                  <address className="mt-8 border-l-2 border-[#173b2c] pl-5 not-italic">
                    <p className="font-bold">Via del Duomo 18</p>
                    <p className="mt-1 text-sm text-[#173b2c]/55">05018 Orvieto TR, Italia</p>
                  </address>
                  <a
                    href="https://www.openstreetmap.org/search?query=Orvieto%2C%20Italy"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-9 inline-flex items-center gap-4 bg-[#173b2c] px-6 py-4 text-sm font-bold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173b2c] focus-visible:ring-offset-3"
                  >
                    Apri la mappa <Freccia />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contatti" aria-labelledby="titolo-contatti" className="border-t border-[#173b2c]/15 py-24 sm:py-32">
          <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
            <p className="eyebrow">Vi aspettiamo</p>
            <h2 id="titolo-contatti" className="mt-5 font-serif text-5xl leading-tight tracking-tight sm:text-7xl">
              Pronti a scoprire Orvieto?
            </h2>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-[#173b2c]/65">
              Scriveteci indicando le date e l’appartamento che preferite. Vi risponderemo personalmente con disponibilità e tariffa migliore.
            </p>
            <a
              href="mailto:hello@casaoliva.it?subject=Richiesta%20disponibilità"
              className="mt-10 inline-flex items-center gap-4 bg-[#173b2c] px-8 py-5 text-sm font-bold text-white transition hover:bg-[#173b2c]/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173b2c] focus-visible:ring-offset-4"
            >
              Verifica disponibilità <Freccia />
            </a>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 text-sm font-semibold sm:flex-row sm:gap-8">
              <a href="mailto:hello@casaoliva.it" className="underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173b2c]">
                hello@casaoliva.it
              </a>
              <span className="hidden h-1 w-1 bg-[#173b2c] sm:block" aria-hidden="true" />
              <a href="tel:+390763123456" className="underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173b2c]">
                +39 0763 123 456
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#173b2c] px-5 py-12 text-white sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-[1fr_auto_auto] lg:items-end lg:gap-16">
          <div>
            <p className="font-serif text-3xl">Casa Oliva</p>
            <p className="mt-2 text-sm text-white/50">Tre appartamenti nel cuore di Orvieto.</p>
          </div>
          <nav aria-label="Navigazione a piè di pagina" className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm">
            <a href="#casa" className="text-white/65 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white">La casa</a>
            <a href="#appartamenti" className="text-white/65 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white">Appartamenti</a>
            <a href="#soggiorno" className="text-white/65 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white">Il soggiorno</a>
            <a href="#contatti" className="text-white/65 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white">Contatti</a>
          </nav>
          <p className="text-xs text-white/35">© 2025 Casa Oliva</p>
        </div>
      </footer>
    </div>
  );
}
