const Footer = () => {
  return (
    <footer className="border-t border-[#e3e7ef] bg-white/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-10 text-xs uppercase tracking-[0.4em] text-[#4b5164] md:flex-row md:justify-between">
        <p>© {new Date().getFullYear()} Airlift Logistics</p>
        <div className="flex gap-6">
          <a href="#services">Services</a>
          <a href="#pricing">Pricing</a>
          <a href="#reviews">Stories</a>
        </div>
        <button className="rounded-full border border-ink px-6 py-2 text-ink transition hover:bg-ink hover:text-white">
          Book pickup
        </button>
      </div>
    </footer>
  )
}

export default Footer
