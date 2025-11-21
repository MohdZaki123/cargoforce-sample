const milestones = [
  { stage: 'Collection', detail: 'Same-day pickup window confirmed instantly after booking.' },
  { stage: 'Line-haul', detail: 'Prime slots on Heathrow departures with redundant routing.' },
  { stage: 'Customs', detail: 'Pre-filed declarations + duty payments handled by our ops.' },
  { stage: 'Final mile', detail: 'In-city delivery partners with proof-of-delivery uploads.' },
]

const Table = () => {
  return (
    <section className="mx-auto max-w-6xl border-t border-[#e3e7ef] px-4 py-20">
      <div className="rounded-3xl border border-[#e3e7ef] bg-white/90 p-8">
        <div className="flex flex-col gap-4 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.5em] text-[#4b5164]">Playbook</p>
            <h2 className="mt-3 text-3xl font-semibold text-ink">Every shipment follows the same calm steps.</h2>
          </div>
          <p className="max-w-md text-sm text-[#4b5164]">
            Milestones stay consistent no matter your volume, and are paired with live notifications for your team.
          </p>
        </div>

        <div className="grid gap-4">
          {milestones.map((milestone, index) => (
            <div
              key={milestone.stage}
              className="grid items-center gap-4 rounded-2xl border border-[#eceff6] px-6 py-5 md:grid-cols-[120px_1fr]"
            >
              <div className="text-xs font-semibold uppercase tracking-[0.5em] text-[#4b5164]">{String(index + 1).padStart(2, '0')}</div>
              <div>
                <p className="text-lg font-medium text-ink">{milestone.stage}</p>
                <p className="text-sm text-[#4b5164]">{milestone.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Table
