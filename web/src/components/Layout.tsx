import { Link, NavLink } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-semibold tracking-wide ${
    isActive ? "text-coral" : "text-ink/70 hover:text-ink"
  }`

export function Layout({ children }: { children: React.ReactNode }) {
  const { user, logOut, loading } = useAuth()

  return (
    <div className="mx-auto flex min-h-screen max-w-3xl flex-col px-5 py-8">
      <header className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-6">
        <Link to="/" className="font-display text-2xl font-bold text-ink">
          CruzHacks Onboarding
        </Link>
        <nav className="flex flex-wrap items-center gap-5">
          <NavLink to="/" end className={linkClass}>
            Ideas
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>
          {!loading && user ? (
            <>
              <span className="text-sm text-ink/60">{user.email}</span>
              <button
                type="button"
                onClick={() => void logOut()}
                className="rounded-md bg-ink px-3 py-1.5 text-sm font-semibold text-foam"
              >
                Log out
              </button>
            </>
          ) : (
            <NavLink to="/login" className={linkClass}>
              Log in
            </NavLink>
          )}
        </nav>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="mt-12 border-t border-ink/10 pt-4 text-sm text-ink/50">
        Practice stack for future CruzHacks maintainers — not production.
      </footer>
    </div>
  )
}
