import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  CheckCircle, ArrowUpRight,
  Star, Send, MessageSquare, MessageSquarePlus,
  Bug, Lightbulb, Heart, User2, ThumbsUp, AudioLines
} from 'lucide-react'
import arunPhoto from '../assets/images/arun.png'
import api, { responseMessage } from '../lib/api'
import drxLogo from '../assets/logos/drxlogo.png'
import studyDeskLogo from '../assets/logos/studydesk.png'

const FEEDBACK_TYPES = [
  { value: 'suggestion', label: 'Suggestion', icon: Lightbulb, color: '#f59e0b' },
  { value: 'bug_report', label: 'Bug Report', icon: Bug, color: '#ef4444' },
  { value: 'feature_request', label: 'Feature Request', icon: MessageSquarePlus, color: '#8b5cf6' },
  { value: 'appreciation', label: 'Appreciation', icon: Heart, color: '#ec4899' },
  { value: 'general', label: 'General', icon: MessageSquare, color: '#3b82f6' },
]

const TYPE_META = {
  suggestion: { color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
  bug_report: { color: '#ef4444', bg: 'rgba(239,68,68,0.1)' },
  feature_request: { color: '#8b5cf6', bg: 'rgba(139,92,246,0.12)' },
  appreciation: { color: '#ec4899', bg: 'rgba(236,72,153,0.1)' },
  general: { color: '#3b82f6', bg: 'rgba(59,130,246,0.1)' },
}

function StarRating({ value, onChange }) {
  const [hovered, setHovered] = useState(0)
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star === value ? 0 : star)}
          onMouseEnter={() => setHovered(star)}
          onMouseLeave={() => setHovered(0)}
          className="transition-transform hover:scale-110 active:scale-95"
        >
          <Star
            size={26}
            style={{
              color: star <= (hovered || value) ? '#f59e0b' : 'var(--border)',
              fill: star <= (hovered || value) ? '#f59e0b' : 'none',
              transition: 'all 0.15s',
            }}
          />
        </button>
      ))}
      {value > 0 && (
        <span className="ml-2 text-sm font-semibold" style={{ color: '#f59e0b' }}>
          {['', 'Poor', 'Fair', 'Good', 'Great', 'Excellent'][value]}
        </span>
      )}
    </div>
  )
}

function FeedbackForm({ onNewFeedback }) {
  const [form, setForm] = useState({ name: '', email: '', feedbackType: 'general', message: '', rating: 0 })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.message.trim() || form.message.trim().length < 10)
      return setError('Please write at least 10 characters.')
    setError('')
    setSubmitting(true)
    try {
      const payload = {
        name: form.name.trim() || 'User',
        email: form.email.trim(),
        feedbackType: form.feedbackType,
        message: form.message.trim(),
        rating: form.rating || null,
      }
      const { data } = await api.post('/feedback', payload)
      onNewFeedback(data.data)
      setSubmitted(true)
      setForm({ name: '', email: '', feedbackType: 'general', message: '', rating: 0 })
      setTimeout(() => setSubmitted(false), 5000)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="card p-4 sm:p-8">
      <div className="mb-4 flex items-center gap-2 sm:mb-6 sm:gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl sm:h-10 sm:w-10 sm:rounded-2xl"
          style={{ background: 'rgb(var(--accent-blue-rgb) / .12)' }}>
          <MessageSquare size={18} style={{ color: 'var(--accent-blue)' }} />
        </div>
        <div>
          <h3 className="text-base font-bold sm:text-lg" style={{ color: 'var(--text-primary)' }}>
            Share Your Feedback
          </h3>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Help us improve Nyris your feedback is published publicly
          </p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="py-6 text-center sm:py-10"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
              className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{ background: 'rgba(16,185,129,0.15)' }}
            >
              <CheckCircle size={28} style={{ color: '#10b981' }} />
            </motion.div>
            <h4 className="text-lg font-bold mb-1" style={{ color: 'var(--text-primary)' }}>Thanks for writing in.</h4>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              Your feedback has been published below.
            </p>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={handleSubmit} className="space-y-3 sm:space-y-5">
            {/* Name + Email */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-4">
              <div>
                <label className="label flex items-center gap-1">
                  <User2 size={11} /> Name
                  <span className="text-[10px] normal-case font-normal ml-1" style={{ color: 'var(--text-muted)' }}></span>
                </label>
                <input
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="input"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="label flex items-center gap-1">
                  Email
                  <span className="text-[10px] normal-case font-normal ml-1" style={{ color: 'var(--text-muted)' }}>(optional)</span>
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  className="input"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            {/* Feedback Type */}
            <div>
              <label className="label">Feedback Type</label>
              <div className="flex flex-wrap gap-2">
                {FEEDBACK_TYPES.map(({ value, label, icon: Icon, color }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, feedbackType: value }))}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border-2 transition-all duration-200"
                    style={{
                      borderColor: form.feedbackType === value ? color : 'var(--border)',
                      background: form.feedbackType === value ? `${color}15` : 'transparent',
                      color: form.feedbackType === value ? color : 'var(--text-muted)',
                    }}
                  >
                    <Icon size={12} /> {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Star Rating */}
            <div>
              <label className="label flex items-center gap-1">
                <Star size={11} /> Rating
                <span className="text-[10px] normal-case font-normal ml-1" style={{ color: 'var(--text-muted)' }}>(optional)</span>
              </label>
              <StarRating value={form.rating} onChange={(v) => setForm((f) => ({ ...f, rating: v }))} />
            </div>

            {/* Message */}
            <div>
              <label className="label">Your Feedback *</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                className="input resize-none"
                rows={5}
                placeholder="Share your thoughts, ideas, or report a problem... (min 10 characters)"
              />
              <div className="flex items-center justify-between mt-1">
                {error ? (
                  <p className="text-xs" style={{ color: '#f87171' }}>{error}</p>
                ) : <span />}
                <p className="text-xs" style={{ color: form.message.length > 900 ? '#f87171' : 'var(--text-muted)' }}>
                  {form.message.length}/1000
                </p>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary w-full justify-center py-3 rounded-xl"
            >
              {submitting ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  Submitting...
                </span>
              ) : (
                <><Send size={15} /> Submit Feedback</>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}

function PublicFeedbackList({ feedbacks }) {
  if (!feedbacks || feedbacks.length === 0) return (
    <div className="card py-6 text-center sm:py-10">
      <MessageSquare size={32} className="mx-auto mb-3" style={{ color: 'var(--text-muted)' }} />
      <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No feedback yet — be the first!</p>
    </div>
  )

  return (
    <div className="space-y-3 sm:space-y-4">
      <div className="mb-3 flex flex-wrap items-center gap-2 sm:mb-6">
        <ThumbsUp size={16} style={{ color: 'var(--accent-blue)' }} />
        <h3 className="font-bold text-lg" style={{ color: 'var(--text-primary)' }}>
          Community Feedback
        </h3>
        <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
          style={{ background: 'rgb(var(--accent-blue-rgb) / .12)', color: 'var(--accent-blue)' }}>
          {feedbacks.length} {feedbacks.length === 1 ? 'review' : 'reviews'}
        </span>
      </div>
      <div className="grid gap-2.5 sm:gap-4 md:grid-cols-2">
        {feedbacks.map((fb, i) => {
          const meta = TYPE_META[fb.feedbackType] || TYPE_META.general
          return (
            <motion.div
              key={fb._id || i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="card min-w-0 p-3 sm:p-5"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                    style={{ background: 'var(--brand-fill)' }}>
                    {(fb.name || 'U')[0].toUpperCase()}
                  </div>
                  <div>
                    <p className="break-words text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {fb.name || 'User'}
                    </p>
                    <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                      {new Date(fb.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </p>
                  </div>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase shrink-0"
                  style={{ background: meta.bg, color: meta.color }}>
                  {fb.feedbackType?.replace('_', ' ')}
                </span>
              </div>

              {fb.rating > 0 && (
                <div className="flex items-center gap-0.5 mb-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={12}
                      style={{ color: s <= fb.rating ? '#f59e0b' : 'var(--border)', fill: s <= fb.rating ? '#f59e0b' : 'none' }} />
                  ))}
                </div>
              )}

              <p className="break-words text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                "{fb.message}"
              </p>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

export default function AboutPage() {
  const [feedbacks, setFeedbacks] = useState([])
  const [feedbackLoading, setFeedbackLoading] = useState(true)
  const [feedbackError, setFeedbackError] = useState('')

  useEffect(() => {
    const fetchFeedbacks = async () => {
      try {
        const { data } = await api.get('/feedback/public')
        setFeedbacks(data.data || [])
      } catch (error) {
        setFeedbackError(responseMessage(error, 'Unable to load the public feedback.'))
      } finally {
        setFeedbackLoading(false)
      }
    }
    fetchFeedbacks()
  }, [])

  const handleNewFeedback = (fb) => {
    setFeedbackError('')
    setFeedbacks((prev) => [fb, ...prev])
  }

  return (
    <div className="page-spacing mx-auto">
      <header className="about-columns mb-6 border-b border-[var(--border)] pb-6 sm:mb-8 sm:pb-8">
        <h1 className="page-title">About Nyris</h1>
        <p className="max-w-prose self-center text-base text-[var(--text-secondary)] sm:text-lg">
          I built Nyris to give job seekers a place to work through their resumes, from choosing what goes first to finding the right words for a project or a past role.
        </p>
      </header>

      <section className="about-columns border-b border-[var(--border)] pb-7 sm:pb-10">
        <h2 className="section-heading">From first draft to application</h2>
        <div className="max-w-prose space-y-3 text-[var(--text-secondary)]">
          <p>Look at a resume from someone at a similar career stage. Then build your own, or bring an older resume and compare it with the job posting.</p>
          <p>Use the ATS check to review the extracted text. If a bullet feels vague, the writing review can help you decide where to add a concrete example or a result.</p>
          <Link to="/resume-library" className="text-link">Browse resume examples <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="about-columns py-7 sm:py-10">
        <div>
          <img src={arunPhoto} alt="Arun Pratap Singh" width={160} height={160} loading="lazy"
            className="aspect-square w-[120px] rounded-lg object-cover sm:w-52" />
          <h2 className="section-heading mt-4">Arun Pratap Singh</h2>
          <p className="mt-2 text-[var(--text-secondary)]">Software engineer and creator of Nyris</p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <a className="text-link" href="https://arunps-portfolio.vercel.app/" target="_blank" rel="noreferrer">Portfolio</a>
            <a className="text-link" href="https://github.com/arunar9363" target="_blank" rel="noreferrer">GitHub</a>
            <a className="text-link" href="https://www.linkedin.com/in/arun-pratap-singh-944491292" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
        <div>
          <h3 className="section-heading mb-4">Other projects</h3>
          <ul>
            <li>
              <a className="workspace-link" href="https://doctorcare-x.vercel.app/" target="_blank" rel="noreferrer">
                <img src={drxLogo} alt="" className="h-8 w-8 shrink-0 object-contain" />
                <span className="flex-1"><strong>DoctorXCare</strong><span className="mt-1 block text-sm text-[var(--text-secondary)]">Health information and plain-language lab report explanations.</span></span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a className="workspace-link" href="https://studydesk-eng.onrender.com/" target="_blank" rel="noreferrer">
                <img src={studyDeskLogo} alt="" className="h-8 w-8 shrink-0 object-contain" />
                <span className="flex-1"><strong>StudyDesk</strong><span className="mt-1 block text-sm text-[var(--text-secondary)]">An engineering interview prep workspace with handbooks, study roadmaps, and a daily planner.</span></span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a className="workspace-link" href="https://mac-jlzf.onrender.com/" target="_blank" rel="noreferrer">
                <AudioLines size={20} className="mx-1.5" aria-hidden="true" />
                <span className="flex-1"><strong>MAC Wellbeing Check-ins</strong><span className="mt-1 block text-sm text-[var(--text-secondary)]">A Python project for sentiment analysis across text, audio, and video.</span></span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </section>

      <section className="border-t border-[var(--border)] pt-7 sm:pt-10" aria-labelledby="feedback-title">
        <h2 id="feedback-title" className="section-heading mb-5">Feedback</h2>
        <div className="about-columns">
          <FeedbackForm onNewFeedback={handleNewFeedback} />
          {feedbackLoading ? <p role="status">Loading feedback…</p> : feedbackError ?
            <p className="resume-error" role="alert">{feedbackError}</p> :
            <PublicFeedbackList feedbacks={feedbacks} />}
        </div>
      </section>
    </div>
  )
}
