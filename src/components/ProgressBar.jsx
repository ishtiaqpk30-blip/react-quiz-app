export default function ProgressBar({ current, total }) {
  const pct = total > 0 ? Math.round((current / total) * 100) : 0
  return (
    <div>
      <div className="d-flex justify-content-between mb-1" style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
        <span>Question {current} of {total}</span>
        <span className="mono">{pct}%</span>
      </div>
      <div className="quiz-progress">
        <div className="quiz-progress-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
