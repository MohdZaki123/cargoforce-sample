const plans = [
  {
    title: 'Standard Air',
    price: '£4 / kg',
    description: '3–4 day transit, ideal for most consumer brands needing predictable arrivals.',
    perks: ['Door-to-door pickup', 'Live tracking & alerts', 'Customs duties included'],
    highlighted: true,
  },
  {
    title: 'Priority Air',
    price: '£5.8 / kg',
    description: '48-hour express lane with guaranteed handling slots in Mumbai & Delhi.',
    perks: ['Dedicated operations manager', 'Nightly status summaries', 'Immediate clearance on arrival'],
    highlighted: false,
  },
  {
    title: 'Bulk Consolidated',
    price: '£3.5 / kg',
    description: 'Weekly consolidated departures for high-volume shippers with flexible timelines.',
    perks: ['Warehouse storage included', 'Automated invoicing', 'Carbon offset reporting'],
    highlighted: false,
  },
]

const Prices = () => {
  return (
    <section id="pricing" className="mx-auto max-w-6xl border-t border-[#e3e7ef] px-4 py-20">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.5em] text-[#4b5164]">Pricing</p>
        <h2 className="mt-4 text-3xl font-semibold text-ink">Transparent, all-inclusive tiers.</h2>
        <p className="mx-auto mt-4 max-w-2xl text-[#4b5164]">
          Every plan includes customs duties, handling, and our concierge support so the amount quoted is the amount you pay.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <article
            key={plan.title}
            className={`rounded-3xl border border-[#e3e7ef] p-8 transition ${
              plan.highlighted ? 'bg-ink text-white shadow-[0_35px_120px_-80px_rgba(11,18,32,1)]' : 'bg-white'
            }`}
          >
            <h3 className="text-xl font-semibold">{plan.title}</h3>
            <p className="mt-4 text-3xl font-semibold">{plan.price}</p>
            <p className={`mt-4 text-sm ${plan.highlighted ? 'text-[#cfd5e7]' : 'text-[#4b5164]'}`}>{plan.description}</p>
            <ul className="mt-6 space-y-3 text-sm">
              {plan.perks.map((perk) => (
                <li key={perk} className="flex items-center gap-3">
                  <span className={`h-1.5 w-8 rounded-full ${plan.highlighted ? 'bg-white/60' : 'bg-ink/20'}`} />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
            <button
              className={`mt-8 w-full rounded-full px-5 py-3 text-xs uppercase tracking-[0.4em] ${
                plan.highlighted
                  ? 'bg-white text-ink'
                  : 'border border-ink text-ink hover:bg-ink hover:text-white'
              }`}
            >
              Choose plan
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Prices
