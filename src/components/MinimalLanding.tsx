import heroImage from '../assets/icon1.png'

const stats = [
  { label: 'Shipments Delivered', value: '18K+' },
  { label: 'Average Delivery Time', value: '72h' },
  { label: 'Customer Retention', value: '94%' },
]

const services = [
  {
    title: 'Same-day Pickup',
    description: 'Door-to-door collection anywhere in the UK with proactive status updates every hour.',
  },
  {
    title: 'Priority Customs',
    description: 'Dedicated clearance desks in India to avoid delays, paperwork, and unexpected fees.',
  },
  {
    title: 'Carbon-light Routes',
    description: 'Optimized air corridors cut emissions while keeping the fastest achievable timelines.',
  },
]

const testimonials = [
  {
    quote: 'Flawless from pickup to delivery. Transparent, calm, and obsessively detailed.',
    name: 'Meera S.',
    company: 'Studio Eleven',
  },
  {
    quote: 'Minimal touchpoints, maximal clarity. Feels like a concierge logistics team.',
    name: 'Arun V.',
    company: 'Northbridge Retail',
  },
]

const MinimalLanding = () => {
  return (
    <div className="min-h-screen bg-haze text-ink">
      <nav className="sticky top-0 z-50 border-b border-[#dfe1eb] bg-haze/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
          <span className="text-xl font-semibold tracking-tight">Airlift.</span>
          <div className="hidden gap-8 text-sm uppercase tracking-[0.25em] text-[#4b5164] md:flex">
            <a href="#services">Services</a>
            <a href="#why">Why Us</a>
            <a href="#testimonials">Voices</a>
          </div>
          <button className="rounded-full border border-ink px-4 py-2 text-xs uppercase tracking-[0.4em]">
            Book pickup
          </button>
        </div>
      </nav>

      <header className="mx-auto grid max-w-6xl gap-14 px-4 pb-24 pt-16 md:grid-cols-2 md:pt-24">
        <div>
          <p className="text-xs uppercase tracking-[0.6em] text-[#4b5164]">UK → India Air Cargo</p>
          <h1 className="mt-6 text-5xl font-semibold leading-tight md:text-6xl">
            Minimal effort.
            <br /> Maximal clarity.
          </h1>
          <p className="mt-6 max-w-lg text-lg text-[#4b5164]">
            Door-to-door air freight with transparent pricing, 24/7 visibility, and white-glove customs handling so you
            never chase updates again.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <button className="rounded-full bg-ink px-6 py-3 text-xs uppercase tracking-[0.4em] text-white">
              Start shipment
            </button>
            <button className="rounded-full border border-ink px-6 py-3 text-xs uppercase tracking-[0.4em] text-ink">
              View routes
            </button>
          </div>
        </div>
        <div className="rounded-3xl border border-[#e1e3ee] bg-white p-10 shadow-[0_30px_80px_-45px_rgba(11,18,32,0.8)]">
          <img src={heroImage} alt="Cargo icon" className="w-full object-contain opacity-90" />
          <div className="mt-8 grid grid-cols-3 gap-4 text-center text-xs uppercase tracking-[0.35em] text-[#4b5164]">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-semibold tracking-tight text-ink">{stat.value}</p>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      <section id="services" className="mx-auto max-w-6xl border-t border-[#e1e3ee] px-4 py-20">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.5em] text-[#4b5164]">Services</p>
            <h2 className="mt-4 text-3xl font-semibold">Everything essential, nothing excessive.</h2>
          </div>
          <button className="rounded-full border border-ink px-6 py-3 text-xs uppercase tracking-[0.4em]">
            Download playbook
          </button>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className="rounded-3xl border border-[#e1e3ee] bg-white p-8">
              <h3 className="text-xl font-medium">{service.title}</h3>
              <p className="mt-4 text-[#4b5164]">{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="why" className="mx-auto max-w-6xl border-t border-[#e1e3ee] px-4 py-20">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.5em] text-[#4b5164]">Why choose us</p>
            <h2 className="mt-4 text-3xl font-semibold">
              £4/kg. No hidden tables. Customs handled. Every detail in one dashboard.
            </h2>
            <p className="mt-6 text-lg text-[#4b5164]">
              We combine a modern interface with concierge-level operations so you always know where the shipment is,
              what’s next, and how much it costs.
            </p>
          </div>
          <div className="rounded-3xl bg-ink p-8 text-white">
            <p className="text-xs uppercase tracking-[0.5em] text-[#a8b0c6]">Same focus</p>
            <p className="mt-4 text-2xl leading-relaxed">
              Single pricing tier, limitless support. We only ship UK to India so every process is optimized for that
              corridor.
            </p>
            <button className="mt-8 rounded-full border border-white px-6 py-2 text-[11px] uppercase tracking-[0.5em]">
              Meet operations
            </button>
          </div>
        </div>
      </section>

      <section id="testimonials" className="mx-auto max-w-6xl border-t border-[#e1e3ee] px-4 py-20">
        <p className="text-xs uppercase tracking-[0.5em] text-[#4b5164]">Testimonials</p>
        <h2 className="mt-4 text-3xl font-semibold">Voices from brands that value calm logistics.</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {testimonials.map((t) => (
            <blockquote key={t.quote} className="rounded-3xl border border-[#e1e3ee] bg-white p-8">
              <p className="text-lg leading-relaxed">“{t.quote}”</p>
              <footer className="mt-6 text-xs uppercase tracking-[0.4em] text-[#4b5164]">
                {t.name} · {t.company}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <footer className="mx-auto max-w-6xl border-t border-[#e1e3ee] px-4 py-16">
        <div className="flex flex-col items-center gap-6 text-xs uppercase tracking-[0.4em] text-[#4b5164] md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} Airlift</p>
          <div className="flex gap-6">
            <a href="#services">Routes</a>
            <a href="#why">Pricing</a>
            <a href="#testimonials">Support</a>
          </div>
          <button className="rounded-full bg-ink px-6 py-3 text-white">Book pickup</button>
        </div>
      </footer>
    </div>
  )
}

export default MinimalLanding

