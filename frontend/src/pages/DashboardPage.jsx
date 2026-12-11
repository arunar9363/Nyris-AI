import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, FileText, Star } from 'lucide-react'
import useAuthStore from '../store/authStore'
import useResumeStore from '../store/resumeStore'
import { SkeletonCard } from '../components/ui'

const tools = [
  ['Build a resume', 'Start with a blank draft or upload an older resume.', '/builder'],
  ['Tailor to a job', 'Compare your resume with a job posting.', '/optimizer'],
  ['Run an ATS check', 'Check how the document reads when its text is extracted.', '/ats'],
  ['Review your writing', 'Find bullets that could use more detail.', '/roaster'],
]

const types = { optimized: 'Tailored resume', built: 'Resume', ats_check: 'ATS check', roasted: 'Writing review' }

export default function DashboardPage() {
  const { user } = useAuthStore()
  const { history, historyLoading, historyError, fetchHistory, toggleFavorite } = useResumeStore()
  const [actionError, setActionError] = useState('')
  const [updating, setUpdating] = useState(false)

  useEffect(() => { fetchHistory() }, [fetchHistory])

  const firstName = user?.name?.trim().split(/\s+/)[0]
  const recent = history.slice(0, 5)
  const scored = history.filter(item => typeof item.atsScore === 'number')
  const average = scored.length ? Math.round(scored.reduce((sum, item) => sum + item.atsScore, 0) / scored.length) : null
  const stats = [
    ['Saved items', history.length],
    ['Favorites', history.filter(item => item.isFavorite).length],
    ['Average readiness', average === null ? '—' : average + '/100'],
    ['Last 30 days', history.filter(item => new Date(item.createdAt) > new Date(Date.now() - 30 * 86400000)).length],
  ]

  async function favorite(id) {
    setUpdating(true)
    setActionError('')
    try {
      const result = await toggleFavorite(id)
      if (!result.success) setActionError(result.message)
    } finally {
      setUpdating(false)
    }
  }

  return (
    <div className="page-spacing mx-auto">
      <header className="page-heading">
        <h1 className="page-title break-words">{firstName ? 'Welcome back, ' + firstName : 'Your workspace'}</h1>
        <Link to="/history" className="text-link">All saved work <ArrowRight size={15} aria-hidden="true" /></Link>
      </header>

      {!historyLoading && !historyError && (
        <dl className="mb-7 grid grid-cols-2 gap-x-4 gap-y-3 border-b border-[var(--border)] pb-5 sm:mb-10 sm:grid-cols-4">
          {stats.map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm text-[var(--text-muted)]">{label}</dt>
              <dd className="mt-1 text-xl font-semibold tabular-nums sm:text-2xl">{value}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-12">
        <section aria-labelledby="recent-work">
          <h2 className="section-heading mb-4" id="recent-work">Recent work</h2>
          {actionError && <p className="resume-error mb-3" role="alert">{actionError}</p>}
          {historyError ? (
            <div className="card p-5">
              <p className="resume-error" role="alert">{historyError}</p>
              <button type="button" className="btn-secondary mt-3" onClick={fetchHistory}>Try again</button>
            </div>
          ) : historyLoading ? (
            <div className="space-y-3" role="status" aria-label="Loading recent work">
              {[1, 2, 3].map(item => <SkeletonCard key={item} lines={2} />)}
            </div>
          ) : recent.length ? (
            <ul className="row-list">
              {recent.map(item => (
                <li key={item._id} className="flex items-center gap-3 p-3 sm:p-4">
                  <FileText size={18} className="shrink-0 text-brand" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <Link to={'/history/' + item._id} className="block truncate font-semibold hover:underline">{item.title}</Link>
                    <p className="mt-1 text-sm text-[var(--text-muted)]">
                      {types[item.type]} · {new Date(item.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      {typeof item.atsScore === 'number' && (' · Readiness ' + item.atsScore + '/100')}
                    </p>
                  </div>
                  <button type="button" className="icon-button shrink-0 text-brand" disabled={updating}
                    aria-label={item.isFavorite ? 'Remove from favorites' : 'Add to favorites'} aria-pressed={item.isFavorite}
                    onClick={() => favorite(item._id)}>
                    <Star size={17} fill={item.isFavorite ? 'currentColor' : 'none'} />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="card p-5 sm:p-7">
              <p className="mb-1 font-semibold">Nothing saved yet</p>
              <p className="mb-4 text-[var(--text-secondary)]">Your resumes and reports will show up here as you work.</p>
              <Link to="/builder" className="text-link">Start a resume <ArrowRight size={15} aria-hidden="true" /></Link>
            </div>
          )}
        </section>

        <section aria-labelledby="resume-tools">
          <h2 className="section-heading mb-4" id="resume-tools">Start something</h2>
          <ul>
            {tools.map(([name, detail, path]) => (
              <li key={path}>
                <Link to={path} className="workspace-link">
                  <span>
                    <strong>{name}</strong>
                    <span className="mt-1 block text-sm text-[var(--text-secondary)]">{detail}</span>
                  </span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
