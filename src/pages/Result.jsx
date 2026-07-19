import { useEffect, useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { FiRefreshCw, FiHome, FiAward } from 'react-icons/fi'
import ResultCard from '../components/ResultCard.jsx'
import Confetti from '../components/Confetti.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { STORAGE_KEYS, getItem } from '../utils/storage.js'
import { playComplete } from '../utils/sound.js'

export default function Result() {
  const location = useLocation()
  const navigate = useNavigate()
  const [result] = useState(() => location.state?.result || getItem(STORAGE_KEYS.LAST_RESULT, null))
  const [showConfetti, setShowConfetti] = useState(false)

  useEffect(() => {
    if (result && result.percentage >= 80) {
      setShowConfetti(true)
      playComplete()
      const t = setTimeout(() => setShowConfetti(false), 3200)
      return () => clearTimeout(t)
    }
  }, [result])

  if (!result) {
    return (
      <div className="page-container">
        <EmptyState
          title="No result to show"
          subtitle="Take a quiz first to see your results here."
          action={<Link to="/categories" className="btn-quiz btn-quiz-primary">Browse Quizzes</Link>}
        />
      </div>
    )
  }

  return (
    <div className="page-container" style={{ maxWidth: 720 }}>
      {showConfetti && <Confetti />}
      <ResultCard result={result} />
      <div className="d-flex flex-wrap gap-3 justify-content-center mt-4">
        <button className="btn-quiz btn-quiz-primary" onClick={() => navigate(`/instructions/${result.category}`)}>
          <FiRefreshCw /> Retry Quiz
        </button>
        <button className="btn-quiz btn-quiz-outline" onClick={() => navigate('/dashboard')}>
          <FiHome /> Back to Dashboard
        </button>
        <button className="btn-quiz btn-quiz-outline" onClick={() => navigate('/leaderboard')}>
          <FiAward /> Leaderboard
        </button>
      </div>
    </div>
  )
}
