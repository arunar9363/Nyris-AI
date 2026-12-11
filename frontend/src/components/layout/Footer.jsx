import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import logoIcon from '../../assets/logos/logo-icon.png'

const links = [
  ['Resume builder', '/builder'],
  ['Job match', '/optimizer'],
  ['Resume examples', '/resume-library'],
  ['ATS check', '/ats'],
  ['Writing review', '/roaster'],
  ['About', '/about'],
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-width footer-main">
        <div>
          <Link to="/" className="wordmark"><img src={logoIcon} alt="" />Nyris</Link>
          <p className="mt-3 text-sm text-[var(--text-secondary)]">A place to write and revise your resume.</p>
        </div>
        <nav aria-label="Footer">
          <ul className="footer-links">
            {links.map(([label, path]) => <li key={path}><Link to={path}>{label}</Link></li>)}
          </ul>
        </nav>
      </div>
      <div className="site-width footer-bottom">
        <span>© {new Date().getFullYear()} Nyris</span>
        <span className="inline-flex items-center gap-1.5">
          Built with <Heart size={14} className="fill-[#ea4e4e] text-[#ea4e4e]" role="img" aria-label="love" /> by{' '}
          <a className="text-link" href="https://arunps-portfolio.vercel.app/" target="_blank" rel="noreferrer">APS</a>
        </span>
      </div>
    </footer>
  )
}
