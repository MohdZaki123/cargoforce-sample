const GetQ = () => {
  return (
    <section className="mx-auto max-w-5xl border-t border-[#e3e7ef] px-4 py-20">
      <div className="rounded-[32px] border border-[#e3e7ef] bg-ink px-8 py-12 text-white">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.6em] text-white/70">Get a quote</p>
            <h2 className="mt-4 text-3xl font-semibold leading-snug">
              Tell us the pickup point, payload, and deadline—we’ll reply with a confirmed plan in 30 minutes.
            </h2>
          </div>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your brand / company"
              className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/60 focus:border-white focus:outline-none"
            />
            <div className="grid gap-4 md:grid-cols-2">
              <input
                type="text"
                placeholder="Pickup city"
                className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/60 focus:border-white focus:outline-none"
              />
              <input
                type="text"
                placeholder="Destination city"
                className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/60 focus:border-white focus:outline-none"
              />
            </div>
            <input
              type="text"
              placeholder="Total weight (kg)"
              className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/60 focus:border-white focus:outline-none"
            />
            <button className="w-full rounded-full bg-white px-5 py-3 text-xs uppercase tracking-[0.4em] text-ink transition hover:bg-white/80">
              Request plan
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default GetQ
