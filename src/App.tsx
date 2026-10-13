import { useState } from "react";

const apartments = [
  {
    name: "La Torre",
    description:
      "A peaceful apartment with original stone details, soft natural light, and views across Orvieto’s rooftops.",
    details: ["2 guests", "Double bed", "Kitchenette"],
    image:
      "https://images.unsplash.com/photo-1744731057889-caff60d637f5?auto=format&fit=crop&w=1200&q=85",
    alt: "Bright, calm double bedroom with neutral linens and warm wood furniture",
  },
  {
    name: "Il Giardino",
    description:
      "A spacious ground-floor apartment furnished in a simple Umbrian style, with a quiet sitting area for slow mornings.",
    details: ["2 guests", "King bed", "Garden outlook"],
    image:
      "https://images.unsplash.com/photo-1595161695996-f746349f4945?auto=format&fit=crop&w=1200&q=85",
    alt: "Welcoming bedroom with crisp white linen and warm terracotta accents",
  },
  {
    name: "La Loggia",
    description:
      "Our largest apartment pairs a comfortable living space with warm, understated interiors—ideal for longer stays.",
    details: ["Up to 4 guests", "Living area", "Full kitchen"],
    image:
      "https://images.unsplash.com/photo-1715270760735-f8e6f7184121?auto=format&fit=crop&w=1200&q=85",
    alt: "Airy apartment bedroom with a neatly made bed beside a sunlit window",
  },
];

const amenities = [
  ["Breakfast included", "A seasonal Italian breakfast, served every morning."],
  ["Free Wi-Fi", "Fast, reliable connection throughout the house."],
  ["Air conditioning", "Individually controlled comfort in every apartment."],
  ["Local guidance", "Personal recommendations for dining and exploring."],
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none">
      <path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#ffffff] text-[#173b2c]">
      <a
        href="#main-content"
        className="fixed left-4 top-3 z-[60] -translate-y-24 rounded-full bg-[#173b2c] px-5 py-3 text-sm font-semibold text-white transition-transform focus:translate-y-0"
      >
        Skip to main content
      </a>

      <header className="absolute inset-x-0 top-0 z-50 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 sm:px-8 lg:px-10">
          <a
            href="#home"
            className="group flex items-center gap-3 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-[#173b2c]"
            aria-label="Casa Oliva, home"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full border border-white/50 font-serif text-xl italic">
              O
            </span>
            <span>
              <span className="block font-serif text-xl leading-none tracking-wide">Casa Oliva</span>
              <span className="mt-1 block text-[10px] uppercase tracking-[0.26em] text-white/75">Orvieto</span>
            </span>
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
            {[
              ["The house", "#about"],
              ["Apartments", "#rooms"],
              ["Your stay", "#stay"],
              ["Orvieto", "#location"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="rounded-sm text-sm font-medium text-white/90 underline-offset-8 transition hover:text-white hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {label}
              </a>
            ))}
            <a
              href="#contact"
              className="rounded-full bg-[#ffffff] px-6 py-3 text-sm font-bold text-[#173b2c] transition hover:bg-[#ffffff] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#173b2c]"
            >
              Check availability
            </a>
          </nav>

          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/50 lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="relative h-4 w-5" aria-hidden="true">
              <span className={`absolute left-0 h-px w-5 bg-current transition ${menuOpen ? "top-2 rotate-45" : "top-0.5"}`} />
              <span className={`absolute left-0 top-2 h-px w-5 bg-current transition ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-px w-5 bg-current transition ${menuOpen ? "top-2 -rotate-45" : "top-3.5"}`} />
            </span>
          </button>
        </div>

        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className={`${menuOpen ? "grid" : "hidden"} mx-5 gap-2 rounded-2xl bg-[#ffffff] p-5 text-[#173b2c] shadow-2xl lg:hidden`}
        >
          {[
            ["The house", "#about"],
            ["Apartments", "#rooms"],
            ["Your stay", "#stay"],
            ["Orvieto", "#location"],
          ].map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={closeMenu}
              className="rounded-lg px-3 py-3 font-medium hover:bg-[#ffffff] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173b2c]"
            >
              {label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={closeMenu}
            className="mt-2 rounded-full bg-[#173b2c] px-5 py-3 text-center font-bold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173b2c] focus-visible:ring-offset-2"
          >
            Check availability
          </a>
        </nav>
      </header>

      <main id="main-content">
        <section id="home" aria-labelledby="hero-heading" className="relative flex min-h-[760px] items-end bg-[#173b2c] sm:min-h-[820px]">
          <img
            src="https://images.unsplash.com/photo-1669045936382-72cff23127c5?auto=format&fit=crop&w=2000&q=88"
            alt="A sunlit cobblestone lane winding between historic stone buildings in Orvieto"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#173b2c]/55 via-[#173b2c]/20 to-[#173b2c]/85" />
          <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 sm:px-8 sm:pb-24 lg:px-10 lg:pb-28">
            <div className="max-w-3xl">
              <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.26em] text-[#ffffff]">
                <span className="h-px w-10 bg-current" aria-hidden="true" />
                Bed &amp; breakfast · Orvieto, Italy
              </p>
              <h1 id="hero-heading" className="font-serif text-5xl leading-[0.98] text-white sm:text-7xl lg:text-8xl">
                A quiet home in the <em className="font-normal text-[#ffffff]">heart</em> of Orvieto
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-white/85 sm:text-xl">
                Slow mornings, thoughtful hospitality, and the beauty of an ancient hill town just outside your door.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-[#ffffff] px-7 py-4 text-sm font-bold text-[#173b2c] transition hover:bg-[#ffffff] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#173b2c]"
                >
                  Check availability <ArrowIcon />
                </a>
                <a
                  href="#rooms"
                  className="inline-flex items-center justify-center rounded-full border border-white/60 px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#173b2c] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#173b2c]"
                >
                  Explore our apartments
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="about" aria-labelledby="about-heading" className="relative py-24 sm:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-20 lg:px-10">
            <div>
              <p className="eyebrow">Benvenuti</p>
              <h2 id="about-heading" className="section-title mt-4">The warmth of a home, the wonder of Orvieto</h2>
            </div>
            <div className="border-l border-[#173b2c] pl-7 sm:pl-10">
              <p className="font-serif text-2xl leading-relaxed text-[#173b2c] sm:text-3xl">
                Casa Oliva is a small, independent B&amp;B set within Orvieto’s historic walls—a place made for restful stays and unhurried discoveries.
              </p>
              <p className="mt-6 max-w-2xl leading-7 text-[#173b2c]">
                We have restored our old stone house with care, creating three private apartments that preserve its character while adding the simple comforts of modern travel. From fresh local breakfast to hand-picked recommendations, we are here to help you feel at home.
              </p>
            </div>
          </div>
        </section>

        <section id="rooms" aria-labelledby="rooms-heading" className="bg-[#ffffff] py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow">Rest well</p>
                <h2 id="rooms-heading" className="section-title mt-4">Our apartments</h2>
              </div>
              <p className="max-w-md leading-7 text-[#173b2c]">
                Three private apartments, each shaped by the textures and quiet beauty of our historic home.
              </p>
            </div>

            <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
              {apartments.map((apartment, index) => (
                <article key={apartment.name} className="group overflow-hidden rounded-[2rem] bg-[#ffffff] ring-1 ring-[#173b2c]/15">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={apartment.image}
                      alt={apartment.alt}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-5 top-5 rounded-full bg-[#ffffff]/95 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#173b2c]">
                      Apartment {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="p-7 sm:p-9">
                    <h3 className="font-serif text-3xl text-[#173b2c] sm:text-4xl">{apartment.name}</h3>
                    <p className="mt-4 leading-7 text-[#173b2c]">{apartment.description}</p>
                    <ul aria-label={`${apartment.name} details`} className="mt-6 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#173b2c] pt-6">
                      {apartment.details.map((detail) => (
                        <li key={detail} className="flex items-center gap-2 text-sm font-semibold text-[#173b2c]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#173b2c]" aria-hidden="true" />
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

        <section id="stay" aria-labelledby="stay-heading" className="py-24 sm:py-32">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-10">
            <div>
              <p className="eyebrow">Good to know</p>
              <h2 id="stay-heading" className="section-title mt-4">Everything for an easy stay</h2>
              <div className="mt-9 rounded-3xl bg-[#173b2c] p-7 text-white sm:p-9">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ffffff]">Arrival &amp; departure</p>
                <dl className="mt-6 grid grid-cols-2 gap-6">
                  <div>
                    <dt className="text-sm text-white/65">Check-in</dt>
                    <dd className="mt-1 font-serif text-2xl">3–8 pm</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-white/65">Check-out</dt>
                    <dd className="mt-1 font-serif text-2xl">By 11 am</dd>
                  </div>
                </dl>
                <p className="mt-6 border-t border-white/20 pt-6 text-sm leading-6 text-white/75">
                  Arriving at another time? Let us know in advance and we will do our best to welcome you.
                </p>
              </div>
            </div>

            <ul className="grid gap-px overflow-hidden rounded-3xl bg-[#173b2c] sm:grid-cols-2">
              {amenities.map(([title, description], index) => (
                <li key={title} className="bg-[#ffffff] p-7 sm:p-9">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-[#173b2c] text-sm font-bold text-white" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-8 font-serif text-2xl text-[#173b2c]">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#173b2c]">{description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="location" aria-labelledby="location-heading" className="bg-[#173b2c] py-24 text-white sm:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-10">
            <div>
              <p className="eyebrow text-[#ffffff]">At the centre of it all</p>
              <h2 id="location-heading" className="mt-4 font-serif text-4xl leading-tight sm:text-6xl">Step out into historic Orvieto</h2>
              <p className="mt-7 max-w-lg text-lg leading-8 text-white/70">
                Tucked along a peaceful lane in the historic centre, Casa Oliva is an easy walk from the Duomo, cafés, artisan workshops, and the town’s ancient underground passages.
              </p>
              <address className="mt-8 not-italic">
                <p className="font-semibold">Via del Duomo 18, 05018 Orvieto TR, Italy</p>
                <p className="mt-2 text-sm text-white/60">Around 8 minutes on foot from the funicular</p>
              </address>
              <a
                href="https://www.openstreetmap.org/search?query=Orvieto%2C%20Italy"
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/40 px-6 py-3 text-sm font-bold transition hover:bg-white hover:text-[#173b2c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ffffff]"
              >
                Get directions <ArrowIcon />
              </a>
            </div>
            <div className="overflow-hidden rounded-[2rem] bg-[#ffffff] p-2 shadow-2xl">
              <iframe
                title="Map showing central Orvieto, Italy"
                src="https://www.openstreetmap.org/export/embed.html?bbox=12.104%2C42.712%2C12.120%2C42.724&amp;layer=mapnik&amp;marker=42.7184%2C12.1107"
                className="h-[420px] w-full rounded-[1.6rem] border-0 grayscale-[20%]"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-heading" className="relative overflow-hidden bg-[#ffffff] py-24 sm:py-32">
          <div className="absolute -right-24 -top-36 h-96 w-96 rounded-full border border-[#173b2c]/15" aria-hidden="true" />
          <div className="absolute -right-5 -top-16 h-56 w-56 rounded-full border border-[#173b2c]/15" aria-hidden="true" />
          <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
            <p className="eyebrow text-[#173b2c]">Come stay with us</p>
            <h2 id="contact-heading" className="mt-5 font-serif text-5xl leading-[1.05] text-[#173b2c] sm:text-7xl">
              Ready for Orvieto?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-[#173b2c]">
              Tell us your travel dates and we will reply personally with availability and the best rate for your stay.
            </p>
            <a
              href="mailto:hello@casaoliva.it?subject=Stay%20in%20Orvieto"
              className="mt-9 inline-flex items-center justify-center gap-3 rounded-full bg-[#173b2c] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#173b2c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173b2c] focus-visible:ring-offset-4 focus-visible:ring-offset-[#ffffff]"
            >
              Contact us <ArrowIcon />
            </a>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 text-sm font-semibold sm:flex-row sm:gap-8">
              <a className="rounded-sm underline decoration-[#173b2c]/30 underline-offset-4 hover:decoration-current focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173b2c]" href="mailto:hello@casaoliva.it">
                hello@casaoliva.it
              </a>
              <span className="hidden h-1 w-1 rounded-full bg-[#173b2c] sm:block" aria-hidden="true" />
              <a className="rounded-sm underline decoration-[#173b2c]/30 underline-offset-4 hover:decoration-current focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173b2c]" href="tel:+390763123456">
                +39 0763 123 456
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#173b2c] px-5 py-12 text-white sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-9 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <a href="#home" className="font-serif text-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ffffff]">
              Casa Oliva
            </a>
            <p className="mt-2 text-sm text-white/55">A bed &amp; breakfast in Orvieto, Umbria.</p>
          </div>
          <div>
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
              <a href="#rooms" className="hover:text-[#ffffff] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ffffff]">Apartments</a>
              <a href="#stay" className="hover:text-[#ffffff] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ffffff]">Your stay</a>
              <a href="#location" className="hover:text-[#ffffff] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ffffff]">Location</a>
              <a href="#contact" className="hover:text-[#ffffff] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ffffff]">Contact</a>
            </nav>
            <p className="mt-5 text-xs text-white/40">© 2025 Casa Oliva. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
