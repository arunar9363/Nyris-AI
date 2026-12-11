import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ResumeResult from '../components/ResumeResult'
import { ATSResult } from './ATSPage'
import { RoastResult } from './RoasterPage'
import api, { responseMessage } from '../lib/api'

export default function SavedResumePage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const goBack = () => navigate('/history')

  useEffect(() => {
    const controller = new AbortController()
    setResult(null)
    setError('')
    api.get('/resume/' + id, { signal: controller.signal })
      .then(({ data }) => setResult(data.data))
      .catch(problem => {
        if (!controller.signal.aborted) setError(responseMessage(problem, 'Unable to open the saved result.'))
      })
    return () => controller.abort()
  }, [id])

  if (result?.optimizedHtml) return <ResumeResult result={result} onBack={goBack} backLabel="Back to saved work" />

  return (
    <div className="page-spacing mx-auto">
      <header className="page-heading">
        <h1 className="page-title">{result?.title || "Saved report"}</h1>
        <Link to="/history" className="text-link">Back to saved work</Link>
      </header>
      {!result && !error && <p role="status" style={{ color: 'var(--text-secondary)' }}>Loading saved result…</p>}
      {error && <p className="resume-error" role="alert">{error}</p>}
      {result?.type === 'ats_check' && <ATSResult result={{ ...result.report, score: result.atsScore }} />}
      {result?.type === 'roasted' && <RoastResult result={result.roastContent || {}} />}
    </div>
  )
}
