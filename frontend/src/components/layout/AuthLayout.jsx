import { ArrowUpRight, Moon, Sun } from 'lucide-react'
import { Link } from 'react-router-dom'
import logoIcon from '../../assets/logos/logo-icon.png'
import useUIStore from '../../store/uiStore'

export default function AuthLayout({ title, subtitle, children }) {
  const { theme, toggleTheme } = useUIStore()
  const isDark = theme === 'dark'

  return (
    <div className="auth-page">
      <header className="auth-bar">
        <div className="site-width site-header-inner">
          <Link to="/" className="wordmark"><img src={logoIcon} alt="" />Nyris</Link>
          <button className="icon-button" type="button" onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}>
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </header>
      <main className="site-width auth-grid">
        <section>
          <header className="mb-5 sm:mb-7">
            <h1 className="page-title">{title}</h1>
            <p className="mt-2 text-[var(--text-secondary)]">{subtitle}</p>
          </header>
          {children}
        </section>
        <aside className="auth-note">
          <h2 className="section-heading">Need a starting point?</h2>
          <p className="my-4 text-[var(--text-secondary)]">Browse sample resumes by career stage, from your first internship to a career change.</p>
          <Link to="/resume-library" className="text-link">See resume examples <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </aside>
      </main>
    </div>
  )
}
