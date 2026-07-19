import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useQuiz } from '../context/QuizContext.jsx'
import { initials } from '../utils/helpers.js'
import ScoreCard from '../components/ScoreCard.jsx'
import EmptyState from '../components/EmptyState.jsx'

export default function Profile() {
  const { user } = useAuth()
  const { leaderboard } = useQuiz()

  const attempts = useMemo(
    () =>
      leaderboard
        .filter((e) => e.email === user?.email)
        .sort((a, b) => new Date(b.date) - new Date(a.date)),
    [leaderboard, user]
  )

  const bestScore = attempts.length ? Math.max(...attempts.map((a) => a.percentage)) : 0
  const avgScore = attempts.length
    ? Math.round(attempts.reduce((sum, a) => sum + a.percentage, 0) / attempts.length)
    : 0

  return (
    <div className="page-container fade-in" style={{ maxWidth: 820 }}>
      <div className="glass-card p-4 d-flex align-items-center gap-3 mb-4 flex-wrap">
        <div
          className="d-flex align-items-center justify-content-center fw-bold mono"
          style={{ width: 68, height: 68, borderRadius: '50%', background: 'var(--blue-500)', color: '#fff', fontSize: '1.4rem' }}
        >
          {initials(user?.name)}
        </div>
        <div>
          <h4 className="mb-0">{user?.name}</h4>
          <p className="mb-0" style={{ color: 'var(--text-muted)' }}>{user?.email}</p>
        </div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-6 col-md-3"><ScoreCard label="Total Attempts" value={attempts.length} /></div>
        <div className="col-6 col-md-3"><ScoreCard label="Best Score" value={`${bestScore}%`} accent="var(--success)" /></div>
        <div className="col-6 col-md-3"><ScoreCard label="Average Score" value={`${avgScore}%`} /></div>
        <div className="col-6 col-md-3"><ScoreCard label="Highest %" value={`${bestScore}%`} accent="var(--gold)" /></div>
      </div>

      <h5 className="mb-3">Recent Quiz History</h5>
      {attempts.length === 0 ? (
        <EmptyState
          title="No attempts yet"
          subtitle="Your quiz history will appear here once you complete one."
          action={<Link to="/categories" className="btn-quiz btn-quiz-primary">Take a Quiz</Link>}
        />
      ) : (
        <div className="d-flex flex-column gap-2">
          {attempts.map((a) => (
            <div key={a.id} className="glass-card p-3 d-flex justify-content-between align-items-center flex-wrap gap-2">
              <div>
                <div style={{ fontWeight: 600 }}>{a.category}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{new Date(a.date).toLocaleString()}</div>
              </div>
              <div className="mono fw-bold" style={{ color: a.percentage >= 50 ? 'var(--success)' : 'var(--danger)' }}>
                {a.score}/{a.total} · {a.percentage}%
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
