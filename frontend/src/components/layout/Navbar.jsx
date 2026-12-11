import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ChevronDown, Menu, Moon, Sun, X } from 'lucide-react'
import useAuthStore from '../../store/authStore'
import useUIStore from '../../store/uiStore'
import logoIcon from '../../assets/logos/logo-icon.png'

const links = [
  ['Builder', '/builder'],
  ['Job match', '/optimizer'],
  ['Examples', '/resume-library'],
  ['ATS check', '/ats'],
  ['Writing review', '/roaster'],
  ['About', '/about'],
]

export default function Navbar() {
  const navigate = useNavigate()
  const { user, logout, isAuthenticated } = useAuthStore()
  const { theme, toggleTheme } = useUIStore()
  const [openMenu, setOpenMenu] = useState('')
  const closeMenu = () => setOpenMenu('')
  const isDark = theme === 'dark'
  const authed = isAuthenticated()

  function toggleMenu(menu) {
    setOpenMenu(current => current === menu ? '' : menu)
  }

  function handleLogout() {
    closeMenu()
    logout()
    navigate('/')
  }

  const navLinks = links.map(([label, path]) => (
    <NavLink key={path} to={path} onClick={closeMenu}>{label}</NavLink>
  ))

  return (
    <header className="site-header" onKeyDown={event => {
      if (event.key === 'Escape' && openMenu) {
        event.currentTarget.querySelector('[aria-expanded="true"]')?.focus()
        closeMenu()
      }
    }}>
      <div className="site-width site-header-inner">
        <Link to="/" className="wordmark" onClick={closeMenu}><img src={logoIcon} alt="" />Nyris</Link>
        <nav className="site-nav" aria-label="Main navigation">{navLinks}</nav>
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <button type="button" onClick={toggleTheme} className="icon-button"
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}>
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          {authed ? (
            <div className="relative">
              <button type="button" className="btn-secondary" onClick={() => toggleMenu('account')}
                aria-expanded={openMenu === 'account'} aria-controls={openMenu === 'account' ? 'account-nav' : undefined}>
                {user?.name?.trim().split(/\s+/)[0] || 'Account'} <ChevronDown size={14} aria-hidden="true" />
              </button>
              {openMenu === 'account' && (
                <nav id="account-nav" aria-label="Account" className="site-menu">
                  <Link to="/dashboard" onClick={closeMenu}>Dashboard</Link>
                  <Link to="/history" onClick={closeMenu}>Saved work</Link>
                  <button type="button" onClick={handleLogout}>Sign out</button>
                </nav>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="btn-ghost hidden sm:inline-flex" onClick={closeMenu}>Sign in</Link>
              <Link to="/signup" className="btn-primary" onClick={closeMenu}>Create account</Link>
            </>
          )}
          <button type="button" className="icon-button mobile-toggle" onClick={() => toggleMenu('nav')}
            aria-expanded={openMenu === 'nav'} aria-controls={openMenu === 'nav' ? 'mobile-navigation' : undefined}
            aria-label={openMenu === 'nav' ? 'Close navigation' : 'Open navigation'}>
            {openMenu === 'nav' ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {openMenu === 'nav' && (
        <nav id="mobile-navigation" className="site-mobile-nav lg:hidden" aria-label="Main navigation">
          {navLinks}
          {!authed && <Link to="/login" onClick={closeMenu}>Sign in</Link>}
        </nav>
      )}
    </header>
  )
}
