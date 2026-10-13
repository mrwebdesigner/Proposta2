import { useState } from "react";

const apartments = [
  {
    number: "01",
    name: "La Torre",
    type: "Rooftop apartment",
    description:
      "An intimate hideaway above Orvieto’s lanes, with original stone details and soft light throughout the day.",
    details: ["2 guests", "Double bed", "Kitchenette"],
    image:
      "https://images.unsplash.com/photo-1744731057889-caff60d637f5?auto=format&fit=crop&w=1400&q=85",
    alt: "Bright apartment bedroom with neutral linens and warm wood furnishings",
  },
  {
    number: "02",
    name: "Il Giardino",
    type: "Garden apartment",
    description:
      "A calm ground-floor space with a generous bedroom, private sitting area, and a leafy outlook.",
    details: ["2 guests", "King bed", "Garden outlook"],
    image:
      "https://images.unsplash.com/photo-1595161695996-f746349f4945?auto=format&fit=crop&w=1400&q=85",
    alt: "Quiet bedroom with crisp white linen and natural wood details",
  },
  {
    number: "03",
    name: "La Loggia",
    type: "Family apartment",
    description:
      "Our largest apartment, designed for longer stays with room to gather, cook, and settle into local life.",
    details: ["Up to 4 guests", "Living room", "Full kitchen"],
    image:
      "https://images.unsplash.com/photo-1715270760735-f8e6f7184121?auto=format&fit=crop&w=1400&q=85",
    alt: "Airy apartment bedroom with a neatly made bed beside a sunlit window",
  },
];

const stayDetails = [
  {
    title: "A local breakfast",
    text: "A simple Italian breakfast with seasonal produce, fresh pastries, and good coffee.",
  },
  {
    title: "Everything you need",
    text: "Fast Wi-Fi, air conditioning, quality linens, and a well-equipped private kitchen.",
  },
  {
    title: "A personal welcome",
    text: "Local recommendations and thoughtful guidance from people who know Orvieto well.",
  },
];

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`h-5 w-5 ${down ? "rotate-90" : ""}`}
      fill="none"
    >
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

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-[#173b2c]">
      <a
        href="#main"
        className="fixed left-4 top-4 z-[70] -translate-y-24 bg-white px-5 py-3 text-sm font-bold text-[#173b2c] shadow-lg transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      <header className="absolute inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-6 sm:px-8 lg:px-12">
          <a
            href="#home"
            className="font-serif text-2xl tracking-tight text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Casa Oliva home"
          >
            Casa Oliva
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
            {[
              ["Apartments", "#apartments"],
              ["The experience", "#experience"],
              ["Location", "#location"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="text-sm font-semibold text-white/80 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {label}
              </a>
            ))}
            <a
              href="#contact"
              className="ml-3 inline-flex items-center gap-3 border border-white bg-white px-6 py-3 text-sm font-bold text-[#173b2c] transition hover:bg-transparent hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#173b2c]"
            >
              Enquire <Arrow />
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="grid h-11 w-11 place-items-center border border-white/60 text-white lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
            <span className="grid gap-1.5" aria-hidden="true">
              <span className={`h-px w-5 bg-current transition ${menuOpen ? "translate-y-[3.5px] rotate-45" : ""}`} />
              <span className={`h-px w-5 bg-current transition ${menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>

        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className={`${menuOpen ? "flex" : "hidden"} mx-5 flex-col border border-[#173b2c]/10 bg-white p-5 shadow-2xl lg:hidden`}
        >
          {[
            ["Apartments", "#apartments"],
            ["The experience", "#experience"],
            ["Location", "#location"],
            ["Check availability", "#contact"],
          ].map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-[#173b2c]/10 px-2 py-4 font-semibold last:border-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173b2c]"
            >
              {label}
            </a>
          ))}
        </nav>
      </header>

      <main id="main">
        <section id="home" aria-labelledby="hero-title" className="grid min-h-[800px] bg-[#173b2c] lg:grid-cols-[1.03fr_0.97fr]">
          <div className="relative order-2 flex items-end px-5 pb-16 pt-20 text-white sm:px-8 sm:pb-20 lg:order-1 lg:px-12 lg:pb-24 lg:pt-40 xl:px-20">
            <div className="mx-auto w-full max-w-2xl">
              <p className="mb-7 text-xs font-bold uppercase tracking-[0.28em] text-white/60">
                Bed &amp; breakfast · Orvieto
              </p>
              <h1 id="hero-title" className="font-serif text-5xl leading-[0.95] tracking-tight sm:text-7xl xl:text-[6.5rem]">
                Your own place in <span className="italic">Orvieto.</span>
              </h1>
              <p className="mt-8 max-w-xl text-lg leading-8 text-white/70 sm:text-xl">
                Three private apartments in a restored home, made for quiet mornings and days spent discovering the city.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#apartments"
                  className="inline-flex items-center justify-center gap-4 bg-white px-7 py-4 text-sm font-bold text-[#173b2c] transition hover:bg-white/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-[#173b2c]"
                >
                  View apartments <Arrow down />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center border border-white/40 px-7 py-4 text-sm font-bold text-white transition hover:border-white hover:bg-white hover:text-[#173b2c] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Check availability
                </a>
              </div>
            </div>
          </div>

          <div className="relative order-1 min-h-[500px] lg:order-2 lg:min-h-full">
            <img
              src="https://images.unsplash.com/photo-1669045936382-72cff23127c5?auto=format&fit=crop&w=1800&q=88"
              alt="Sunlit cobblestone street between historic buildings in central Orvieto"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[#173b2c]/10" />
            <p className="absolute bottom-6 right-6 bg-white px-4 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#173b2c]">
              Historic centre
            </p>
          </div>
        </section>

        <section aria-labelledby="welcome-title" className="border-b border-[#173b2c]/15 py-24 sm:py-32">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.6fr_1.4fr] lg:px-12">
            <p className="eyebrow pt-2">A slower way to stay</p>
            <div>
              <h2 id="welcome-title" className="max-w-4xl font-serif text-4xl leading-tight tracking-tight sm:text-6xl">
                Historic character, independent living, and a genuinely local welcome.
              </h2>
              <div className="mt-10 grid gap-7 text-base leading-8 text-[#173b2c]/70 sm:grid-cols-2">
                <p>
                  Casa Oliva is a small B&amp;B within Orvieto’s old walls. Each apartment offers the privacy and ease of your own home.
                </p>
                <p>
                  Step outside to find the Duomo, cafés, artisan workshops, and centuries of history just a few minutes away.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="apartments" aria-labelledby="apartments-title" className="py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow">Stay your way</p>
                <h2 id="apartments-title" className="mt-4 font-serif text-5xl tracking-tight sm:text-7xl">
                  Three apartments
                </h2>
              </div>
              <p className="max-w-sm leading-7 text-[#173b2c]/65">
                Distinct in character, equal in comfort. Choose the space that feels right for you.
              </p>
            </div>

            <div className="mt-16 space-y-20 sm:mt-20 sm:space-y-28">
              {apartments.map((apartment, index) => (
                <article
                  key={apartment.name}
                  className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
                >
                  <div className={`relative aspect-[4/3] overflow-hidden ${index % 2 ? "lg:order-2" : ""}`}>
                    <img
                      src={apartment.image}
                      alt={apartment.alt}
                      className="h-full w-full object-cover transition duration-700 hover:scale-[1.025]"
                    />
                    <span className="absolute left-0 top-0 bg-[#173b2c] px-5 py-4 text-sm font-bold text-white">
                      {apartment.number}
                    </span>
                  </div>
                  <div className={index % 2 ? "lg:order-1 lg:pl-12" : "lg:pr-12"}>
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#173b2c]/55">
                      {apartment.type}
                    </p>
                    <h3 className="mt-3 font-serif text-5xl tracking-tight sm:text-6xl">{apartment.name}</h3>
                    <p className="mt-6 max-w-lg text-lg leading-8 text-[#173b2c]/70">
                      {apartment.description}
                    </p>
                    <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-y border-[#173b2c]/15 py-5" aria-label={`${apartment.name} details`}>
                      {apartment.details.map((detail) => (
                        <li key={detail} className="flex items-center gap-2 text-sm font-semibold">
                          <span className="h-1.5 w-1.5 bg-[#173b2c]" aria-hidden="true" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" aria-labelledby="experience-title" className="bg-[#173b2c] py-24 text-white sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-white/55">Good to know</p>
                <h2 id="experience-title" className="mt-5 font-serif text-5xl leading-tight tracking-tight sm:text-6xl">
                  Simple comforts, thoughtfully included.
                </h2>
              </div>
              <div>
                <dl className="grid grid-cols-2 border-y border-white/20 py-7">
                  <div className="border-r border-white/20 pr-6">
                    <dt className="text-xs font-bold uppercase tracking-[0.18em] text-white/50">Check-in</dt>
                    <dd className="mt-3 font-serif text-3xl">3–8 pm</dd>
                  </div>
                  <div className="pl-6">
                    <dt className="text-xs font-bold uppercase tracking-[0.18em] text-white/50">Check-out</dt>
                    <dd className="mt-3 font-serif text-3xl">By 11 am</dd>
                  </div>
                </dl>
                <ul className="mt-4 divide-y divide-white/20">
                  {stayDetails.map((detail, index) => (
                    <li key={detail.title} className="grid gap-3 py-7 sm:grid-cols-[2rem_0.7fr_1.3fr] sm:gap-6">
                      <span className="text-xs font-bold text-white/45" aria-hidden="true">
                        0{index + 1}
                      </span>
                      <h3 className="font-serif text-2xl">{detail.title}</h3>
                      <p className="leading-7 text-white/65">{detail.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="location" aria-labelledby="location-title" className="grid lg:grid-cols-2">
          <div className="min-h-[460px] bg-[#173b2c]/5 p-3 sm:min-h-[600px] sm:p-6">
            <iframe
              title="Map showing Casa Oliva in central Orvieto"
              src="https://www.openstreetmap.org/export/embed.html?bbox=12.104%2C42.712%2C12.120%2C42.724&amp;layer=mapnik&amp;marker=42.7184%2C12.1107"
              className="h-full min-h-[436px] w-full border-0 grayscale sm:min-h-[552px]"
              loading="lazy"
            />
          </div>
          <div className="flex items-center px-5 py-20 sm:px-12 sm:py-24 lg:px-20">
            <div className="max-w-xl">
              <p className="eyebrow">In the heart of town</p>
              <h2 id="location-title" className="mt-5 font-serif text-5xl leading-tight tracking-tight sm:text-6xl">
                Orvieto begins at the front door.
              </h2>
              <p className="mt-7 text-lg leading-8 text-[#173b2c]/70">
                Find us along a peaceful lane in the historic centre, an easy walk from the Duomo and around eight minutes from the funicular.
              </p>
              <address className="mt-8 border-l-2 border-[#173b2c] pl-5 not-italic">
                <p className="font-bold">Via del Duomo 18</p>
                <p className="mt-1 text-sm text-[#173b2c]/60">05018 Orvieto TR, Italy</p>
              </address>
              <a
                href="https://www.openstreetmap.org/search?query=Orvieto%2C%20Italy"
                target="_blank"
                rel="noreferrer"
                className="mt-9 inline-flex items-center gap-3 border-b border-[#173b2c] pb-2 text-sm font-bold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173b2c]"
              >
                Open directions <Arrow />
              </a>
            </div>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="border-t border-[#173b2c]/15 px-5 py-24 sm:px-8 sm:py-32">
          <div className="mx-auto max-w-5xl text-center">
            <p className="eyebrow">Plan your stay</p>
            <h2 id="contact-title" className="mt-5 font-serif text-5xl leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
              Come and make yourself at home.
            </h2>
            <p className="mx-auto mt-7 max-w-xl text-lg leading-8 text-[#173b2c]/65">
              Send us your dates and preferred apartment. We will reply personally with availability and our best rate.
            </p>
            <a
              href="mailto:hello@casaoliva.it?subject=Apartment%20availability"
              className="mt-10 inline-flex items-center gap-4 bg-[#173b2c] px-8 py-5 text-sm font-bold text-white transition hover:bg-[#173b2c]/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173b2c] focus-visible:ring-offset-4"
            >
              Check availability <Arrow />
            </a>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 text-sm font-semibold sm:flex-row sm:gap-8">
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

      <footer className="bg-[#173b2c] px-5 py-10 text-white sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-serif text-2xl">Casa Oliva</p>
            <p className="mt-1 text-xs text-white/50">Three apartments in historic Orvieto</p>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-6 text-sm font-semibold">
            <a href="#apartments" className="text-white/70 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white">Apartments</a>
            <a href="#experience" className="text-white/70 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white">Your stay</a>
            <a href="#location" className="text-white/70 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white">Location</a>
            <a href="#contact" className="text-white/70 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white">Contact</a>
          </nav>
          <p className="text-xs text-white/40">© 2025 Casa Oliva</p>
        </div>
      </footer>
    </div>
  );
}
