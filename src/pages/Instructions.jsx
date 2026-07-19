import { useParams, useNavigate, Link } from 'react-router-dom'
import { FiClock, FiSlash, FiCheckSquare, FiFastForward, FiPlayCircle } from 'react-icons/fi'
import { getCategoryMeta, QUESTION_BANK } from '../data/questions.js'
import EmptyState from '../components/EmptyState.jsx'

const RULES = [
  { icon: <FiClock />, text: '15 seconds are given per question.' },
  { icon: <FiSlash />, text: 'You cannot go back to a previous question.' },
  { icon: <FiCheckSquare />, text: 'Only one option can be selected per question.' },
  { icon: <FiFastForward />, text: 'The quiz auto-advances when time runs out.' },
]

export default function Instructions() {
  const { categoryId } = useParams()
  const navigate = useNavigate()
  const category = getCategoryMeta(categoryId)
  const total = QUESTION_BANK[categoryId]?.length || 0

  if (!category) {
    return (
      <div className="page-container">
        <EmptyState
          title="Category not found"
          subtitle="That quiz category does not exist."
          action={<Link to="/categories" className="btn-quiz btn-quiz-primary">Back to Categories</Link>}
        />
      </div>
    )
  }

  return (
    <div className="page-container d-flex align-items-center justify-content-center" style={{ minHeight: '70vh' }}>
      <div className="glass-card p-4 p-md-5 fade-in" style={{ maxWidth: 560, width: '100%' }}>
        <span className="badge-diff badge-diff-medium mb-2 d-inline-block text-uppercase">{category.name} Quiz</span>
        <h2 className="mb-1">Ready to begin?</h2>
        <p style={{ color: 'var(--text-muted)' }}>
          This quiz has <strong className="mono">{total}</strong> questions. Read the rules below before you start.
        </p>

        <div className="d-flex flex-column gap-3 my-4">
          {RULES.map((r, i) => (
            <div className="d-flex align-items-center gap-3" key={i}>
              <div
                className="d-flex align-items-center justify-content-center flex-shrink-0"
                style={{ width: 38, height: 38, borderRadius: 10, background: 'rgba(47,111,228,0.1)', color: 'var(--blue-500)' }}
              >
                {r.icon}
              </div>
              <span style={{ fontWeight: 500 }}>{r.text}</span>
            </div>
          ))}
        </div>

        <button className="btn-quiz btn-quiz-primary w-100 justify-content-center" onClick={() => navigate(`/quiz/${categoryId}`)}>
          <FiPlayCircle /> Start Quiz
        </button>
      </div>
    </div>
  )
}
