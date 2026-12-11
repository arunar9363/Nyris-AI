import { Link } from 'react-router-dom'
import { ArrowDown, ArrowRight, ArrowUpRight, FileText } from 'lucide-react'
import SampleResume from '../components/SampleResume'
import { getResumeProfile, resumeProfiles } from '../data/resumeGuide'

const tools = [
  { name: 'Resume builder', detail: 'Start with a blank page or bring an older resume.', path: '/builder' },
  { name: 'Job match', detail: 'Tailor your resume to a posting you want to apply for.', path: '/optimizer' },
  { name: 'ATS check', detail: 'See what a hiring system can read from your resume.', path: '/ats' },
  { name: 'Writing review', detail: 'Find vague bullets and see where to add specifics.', path: '/roaster' },
]

export default function HomePage() {
  const featured = getResumeProfile('graduate')

  return (
    <>
      <section className="home-hero">
        <div className="site-width home-hero-grid">
          <div className="home-intro">
            <p className="home-kicker"><span /> The resume workshop</p>
            <h1>A resume that<br className="hidden sm:block" /> sounds like <em>you.</em></h1>
            <p className="home-description">
              Put your experience into words you’d use yourself. Start with an example, write a first draft, or fine-tune the resume you already have.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-8">
              <Link to="/builder" className="btn-primary">Build my resume <ArrowRight size={16} aria-hidden="true" /></Link>
              <a href="#resume-examples" className="text-link">Browse examples <ArrowDown size={15} aria-hidden="true" /></a>
            </div>
          </div>
          <figure className="home-example min-w-0">
            <div className="home-example-mat">
              <div className="home-example-document">
                <SampleResume profile={featured} layout="minimal" />
              </div>
            </div>
            <figcaption className="home-example-caption">
              <FileText size={17} className="shrink-0" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="font-semibold">A first resume</p>
                <p className="text-sm text-[var(--text-secondary)]">Junior software engineer</p>
              </div>
              <Link to="/resume-library?profile=graduate" className="text-link">View example <ArrowUpRight size={15} aria-hidden="true" /></Link>
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="resume-examples" className="home-section site-width">
        <div>
          <h2 className="section-heading">Find a starting point</h2>
          <p className="mt-2 max-w-xs text-[var(--text-secondary)]">See how people at different career stages organize their experience.</p>
        </div>
        <ul className="home-example-list">
          {resumeProfiles.map(profile => (
            <li key={profile.id}>
              <Link to={'/resume-library?profile=' + profile.id}>
                {profile.name}<ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="home-tools">
        <div className="home-section site-width">
          <h2 className="section-heading">Work on your resume</h2>
          <ul className="home-tool-list">
            {tools.map(({ name, detail, path }) => (
              <li key={path}>
                <Link to={path}>
                  <span>
                    <strong>{name}</strong>
                    <span className="mt-1 block text-sm text-[var(--text-secondary)]">{detail}</span>
                  </span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
