import { Link } from 'react-router-dom'
import { FiPlayCircle, FiAward, FiCheckCircle } from 'react-icons/fi'
import { useAuth } from '../context/AuthContext.jsx'
import { CATEGORIES } from '../data/questions.js'

export default function Welcome() {
  const { isAuthenticated } = useAuth()
  const startHref = isAuthenticated ? '/categories' : '/login'

  return (
    <div className="page-container">
      <section className="text-center py-5 fade-in" style={{ maxWidth: 720, margin: '0 auto' }}>
        <div
          className="d-inline-flex align-items-center gap-2 mono mb-3"
          style={{
            fontSize: '0.78rem',
            padding: '6px 14px',
            borderRadius: 999,
            background: 'rgba(47,111,228,0.1)',
            color: 'var(--blue-500)',
            fontWeight: 700,
            letterSpacing: '0.04em',
          }}
        >
          <FiCheckCircle /> ONLINE EXAMINATION PLATFORM
        </div>
        <h1 style={{ fontSize: '3rem', fontWeight: 800 }}>
          Test your skills. <br /> Track your progress.
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
          Quizory is a premium quiz management system covering HTML, CSS, JavaScript,
          Bootstrap and React — timed questions, instant scoring and a live leaderboard.
        </p>
        <div className="d-flex flex-wrap gap-3 justify-content-center mt-4">
          <Link to={startHref} className="btn-quiz btn-quiz-primary">
            <FiPlayCircle /> Start Quiz
          </Link>
          <Link to="/leaderboard" className="btn-quiz btn-quiz-outline">
            <FiAward /> View Leaderboard
          </Link>
        </div>
      </section>

      <section className="row g-3 mt-4">
        {CATEGORIES.map((c) => (
          <div className="col-6 col-md-4 col-lg" key={c.id}>
            <div className="glass-card p-3 text-center hoverable">
              <div
                className="mx-auto mb-2 d-flex align-items-center justify-content-center fw-bold"
                style={{ width: 44, height: 44, borderRadius: 12, background: c.color, color: '#fff' }}
              >
                {c.name[0]}
              </div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{c.name}</div>
            </div>
          </div>
        ))}
      </section>
    </div>
  )
}
