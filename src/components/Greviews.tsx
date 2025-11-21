const reviews = [
  {
    quote: 'We stopped juggling multiple freight forwarders. Airlift keeps everything transparent and calm.',
    name: 'Meera Shah',
    role: 'Founder, Studio Eleven',
  },
  {
    quote: 'They answer faster than our internal team. Customs used to be chaos—now it is just a notification.',
    name: 'Arun Verma',
    role: 'COO, Northbridge Retail',
  },
  {
    quote: 'The dashboard is gorgeous and practical. And the price we approve is the price we see on the invoice.',
    name: 'Leah Collins',
    role: 'Logistics Lead, Cove Cosmetics',
  },
]

const Greviews = () => {
  return (
    <section id="reviews" className="mx-auto max-w-6xl border-t border-[#e3e7ef] px-4 py-20">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.5em] text-[#4b5164]">Testimonials</p>
        <h2 className="mt-4 text-3xl font-semibold text-ink">Brands that value calm logistics.</h2>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {reviews.map((review) => (
          <blockquote key={review.name} className="rounded-3xl border border-[#e3e7ef] bg-white/90 p-8 text-left">
            <p className="text-lg leading-relaxed text-ink">“{review.quote}”</p>
            <footer className="mt-6 text-xs uppercase tracking-[0.4em] text-[#4b5164]">
              {review.name} · {review.role}
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  )
}

export default Greviews
