import { Link } from 'react-router-dom'

type AuthMode = 'login' | 'signup'

const titles = {
  login: 'Welcome back',
  signup: 'Create an account',
}

const subtitles = {
  login: 'Sign in to manage shipments, track cargo, and talk to operations.',
  signup: 'Get instant access to priority pickups, transparent pricing, and live ops support.',
}

const AuthPage = ({ mode }: { mode: AuthMode }) => {
  const opposite = mode === 'login' ? 'signup' : 'login'

  return (
    <div className="min-h-screen bg-haze text-ink">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col gap-10 px-4 py-12 lg:flex-row lg:items-center">
        <div className="lg:w-1/2">
          <Link to="/" className="text-sm uppercase tracking-[0.4em] text-[#4b5164] transition hover:text-ink">
            ← Back to home
          </Link>
          <h1 className="mt-6 text-4xl font-semibold">{titles[mode]}</h1>
          <p className="mt-4 text-lg text-[#4b5164]">{subtitles[mode]}</p>

          <div className="mt-10 space-y-4 text-sm text-[#4b5164]">
            <p className="font-semibold uppercase tracking-[0.4em] text-[#7b8196]">What you get</p>
            <ul className="space-y-2">
              <li>· Door-to-door scheduling with real humans on standby</li>
              <li>· A minimalist dashboard for invoices, ETAs, and customs</li>
              <li>· Instant Slack / WhatsApp alerts for each milestone</li>
            </ul>
          </div>
        </div>

        <div className="lg:w-1/2">
          <div className="rounded-[32px] border border-[#e3e7ef] bg-white p-8 shadow-[0_40px_120px_-80px_rgba(11,18,32,0.9)]">
            <form className="space-y-5">
              {mode === 'signup' && (
                <input
                  type="text"
                  placeholder="Full name"
                  className="w-full rounded-2xl border border-[#e3e7ef] px-4 py-3 text-base text-ink placeholder:text-[#a3a8ba] focus:border-ink focus:outline-none"
                />
              )}
              <input
                type="email"
                placeholder="Work email"
                className="w-full rounded-2xl border border-[#e3e7ef] px-4 py-3 text-base text-ink placeholder:text-[#a3a8ba] focus:border-ink focus:outline-none"
              />
              {mode === 'signup' && (
                <input
                  type="text"
                  placeholder="Company / brand"
                  className="w-full rounded-2xl border border-[#e3e7ef] px-4 py-3 text-base text-ink placeholder:text-[#a3a8ba] focus:border-ink focus:outline-none"
                />
              )}
              <input
                type="password"
                placeholder="Password"
                className="w-full rounded-2xl border border-[#e3e7ef] px-4 py-3 text-base text-ink placeholder:text-[#a3a8ba] focus:border-ink focus:outline-none"
              />
              {mode === 'signup' && (
                <input
                  type="password"
                  placeholder="Confirm password"
                  className="w-full rounded-2xl border border-[#e3e7ef] px-4 py-3 text-base text-ink placeholder:text-[#a3a8ba] focus:border-ink focus:outline-none"
                />
              )}

              <button className="w-full rounded-full bg-ink px-6 py-3 text-xs uppercase tracking-[0.4em] text-white transition hover:opacity-90">
                {mode === 'login' ? 'Log in' : 'Create account'}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-[#4b5164]">
              {mode === 'login' ? "Don’t have an account?" : 'Already with Airlift?'}{' '}
              <Link to={`/${opposite}`} className="font-semibold text-ink underline-offset-4 hover:underline">
                {mode === 'login' ? 'Create one' : 'Log in'}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuthPage

