const benefits = [
  {
    title: 'Same-day pickup',
    description: 'Door-to-door collection anywhere in the UK with proactive status updates every hour.',
  },
  {
    title: 'Priority customs',
    description: 'Dedicated clearance desks in India to avoid delays, paperwork, and unexpected fees.',
  },
  {
    title: 'Transparent tracking',
    description: 'One minimalist dashboard with ETA forecasts, invoices, and live chat support.',
  },
  {
    title: 'Carbon-light routing',
    description: 'Optimized air corridors cut emissions while keeping the fastest achievable travel time.',
  },
]

const Benefits = () => {
  return (
    <section id="services" className="mx-auto max-w-6xl border-t border-[#e3e7ef] px-4 py-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.5em] text-[#4b5164]">Services</p>
          <h2 className="mt-4 text-3xl font-semibold text-ink">Everything essential. Nothing excessive.</h2>
        </div>
        <p className="max-w-xl text-base text-[#4b5164]">
          We obsess over the UK → India lane so you get a seamless pickup, predictable pricing, and zero-surprise
          handoffs.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {benefits.map((benefit) => (
          <article key={benefit.title} className="rounded-3xl border border-[#e3e7ef] bg-white/90 p-8 shadow-[0_20px_70px_-60px_rgba(11,18,32,1)]">
            <h3 className="text-xl font-semibold text-ink">{benefit.title}</h3>
            <p className="mt-3 text-[#4b5164]">{benefit.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Benefits
