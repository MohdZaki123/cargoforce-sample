import { Link } from 'react-router-dom'

const links = [
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Testimonials', href: '#reviews' },
]

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 border-b border-[#e3e7ef] bg-haze/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
        <Link to="/" className="text-2xl font-semibold tracking-tight text-ink">
          CargoForce
        </Link>
        <div className="hidden items-center gap-8 text-sm uppercase tracking-[0.35em] text-[#4b5164] xl:flex">
          {links.map((link) => (
            <a key={link.label} href={link.href} className="transition-colors hover:text-ink">
              {link.label}
            </a>
          ))}
        </div>
        <div className="hidden items-center gap-3 text-xs uppercase tracking-[0.4em] lg:flex">
          <Link to="/login" className="text-[#4b5164] transition hover:text-ink">
            Log in
          </Link>
          <Link
            to="/signup"
            className="rounded-full border border-ink px-6 py-2 text-ink transition hover:bg-ink hover:text-white"
          >
            Get started
          </Link>
        </div>
        <Link
          to="/signup"
          className="rounded-full border border-ink px-4 py-2 text-xs uppercase tracking-[0.4em] text-ink transition hover:bg-ink hover:text-white lg:hidden"
        >
          Join
        </Link>
      </div>
    </nav>
  )
}

export default Navbar
