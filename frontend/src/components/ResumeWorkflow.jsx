import { ArrowLeft, ArrowRight, Check, Loader2 } from 'lucide-react'
import { Link } from 'react-router-dom'

export function WorkflowSteps({ steps, step, onStepChange, busy }) {
  return (
    <nav className="mb-3 sm:mb-5" aria-label="Workflow steps">
      <ol className="workflow-steps">
        {steps.map((label, index) => {
          const active = index === step
          const complete = index < step
          return (
            <li key={label}>
              <button type="button" className="workflow-step text-sm"
                aria-label={'Step ' + (index + 1) + '. ' + label}
                disabled={!complete || busy} aria-current={active ? 'step' : undefined}
                onClick={() => onStepChange(index)}>
                <span className="step-number" aria-hidden="true">{complete ? <Check size={13} /> : index + 1}</span>
                <span className={active ? undefined : 'hidden sm:inline'}>{label}</span>
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export function WorkflowHeader({ title, description }) {
  return (
    <header className="page-heading">
      <div>
        <h1 className="page-title">{title}</h1>
        <p className="mt-2 max-w-xl text-base text-[var(--text-secondary)]">{description}</p>
      </div>
      <Link className="text-link" to="/resume-library">See resume examples <ArrowRight size={15} aria-hidden="true" /></Link>
    </header>
  )
}

export function WorkflowActions({ onBack, busy, label = 'Continue', busyLabel = 'Working…' }) {
  return (
    <div className="mt-4 flex flex-wrap justify-between gap-2 sm:mt-6 sm:gap-3">
      {onBack ? <button type="button" className="btn-secondary" disabled={busy} onClick={onBack}><ArrowLeft size={15} /> Back</button> : <span />}
      <button type="submit" className="btn-primary" disabled={busy}>
        {busy ? <><Loader2 size={16} className="animate-spin" /> {busyLabel}</> : <>{label} <ArrowRight size={15} /></>}
      </button>
    </div>
  )
}
