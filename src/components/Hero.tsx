import { Link } from 'react-router-dom'
import heroImage from '../assets/icon1.png'

const stats = [
  { label: 'Avg. transit', value: '72h' },
  { label: 'Shipments', value: '18K+' },
  { label: 'Satisfaction', value: '4.9/5' },
]

const Hero = () => {
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-4 pb-24 pt-16 lg:grid-cols-2 lg:pt-20" id="hero">
      <div>
        <p className="text-xs uppercase tracking-[0.6em] text-[#4b5164]">UK → India Air Cargo</p>
        <h1 className="mt-6 text-5xl font-semibold leading-tight text-ink md:text-6xl">
          Logistics that stays out of your way.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-[#4b5164]">
          Fully-managed, door-to-door air freight with a transparent £4/kg rate, live tracking, and concierge customs
          handling. Built for modern consumer brands shipping between the UK and India.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            to="/signup"
            className="rounded-full bg-ink px-7 py-3 text-xs uppercase tracking-[0.4em] text-white transition hover:opacity-90"
          >
            Start shipment
          </Link>
          <Link
            to="/login"
            className="rounded-full border border-ink px-7 py-3 text-xs uppercase tracking-[0.4em] text-ink transition hover:bg-ink hover:text-white"
          >
            Talk to ops
          </Link>
        </div>
      </div>

      <div className="rounded-[32px] border border-[#e0e4ef] bg-white/90 p-8 shadow-[0_35px_90px_-55px_rgba(11,18,32,0.9)]">
        <div className="rounded-3xl border border-[#eceff6] bg-haze p-6">
          <img src={heroImage} alt="Cargo illustration" className="mx-auto h-48 w-48 object-contain opacity-90" />
        </div>
        <div className="mt-8 grid grid-cols-3 gap-4 text-center text-xs uppercase tracking-[0.35em] text-[#4b5164]">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl font-semibold tracking-tight text-ink">{stat.value}</p>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
