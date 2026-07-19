import { Link } from 'react-router-dom'
import { FiPlayCircle, FiAward, FiUser } from 'react-icons/fi'
import { useAuth } from '../context/AuthContext.jsx'
import { useQuiz } from '../context/QuizContext.jsx'
import { CATEGORIES, QUESTION_BANK } from '../data/questions.js'
import ScoreCard from '../components/ScoreCard.jsx'

export default function Dashboard() {
  const { user } = useAuth()
  const { leaderboard } = useQuiz()

  const myAttempts = leaderboard.filter((e) => e.email === user?.email)
  const totalQuestions = Object.values(QUESTION_BANK).reduce((sum, list) => sum + list.length, 0)
  const highestScore = myAttempts.length ? Math.max(...myAttempts.map((e) => e.percentage)) : 0
  const lastAttempt = myAttempts.length
    ? [...myAttempts].sort((a, b) => new Date(b.date) - new Date(a.date))[0]
    : null

  return (
    <div className="page-container fade-in">
      <div className="mb-4">
        <h2 className="mb-1">Welcome back, {user?.name?.split(' ')[0]} 👋</h2>
        <p style={{ color: 'var(--text-muted)' }}>Here is a snapshot of your quiz activity.</p>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-6 col-md-3"><ScoreCard label="Total Quizzes" value={CATEGORIES.length} /></div>
        <div className="col-6 col-md-3"><ScoreCard label="Total Questions" value={totalQuestions} /></div>
        <div className="col-6 col-md-3"><ScoreCard label="Highest Score" value={`${highestScore}%`} accent="var(--success)" /></div>
        <div className="col-6 col-md-3">
          <ScoreCard label="Last Attempt" value={lastAttempt ? `${lastAttempt.percentage}%` : '—'} />
        </div>
      </div>

      <div className="row g-3">
        <div className="col-md-4">
          <Link to="/categories" className="glass-card hoverable d-block p-4 text-center text-decoration-none">
            <FiPlayCircle size={28} style={{ color: 'var(--blue-500)' }} />
            <h5 className="mt-2 mb-0">Start Quiz</h5>
          </Link>
        </div>
        <div className="col-md-4">
          <Link to="/leaderboard" className="glass-card hoverable d-block p-4 text-center text-decoration-none">
            <FiAward size={28} style={{ color: 'var(--gold)' }} />
            <h5 className="mt-2 mb-0">Leaderboard</h5>
          </Link>
        </div>
        <div className="col-md-4">
          <Link to="/profile" className="glass-card hoverable d-block p-4 text-center text-decoration-none">
            <FiUser size={28} style={{ color: 'var(--navy-700)' }} />
            <h5 className="mt-2 mb-0">Profile</h5>
          </Link>
        </div>
      </div>
    </div>
  )
}
