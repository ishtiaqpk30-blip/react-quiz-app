import { useNavigate } from 'react-router-dom'
import { CATEGORIES, QUESTION_BANK } from '../data/questions.js'
import QuizCard from '../components/QuizCard.jsx'

export default function Categories() {
  const navigate = useNavigate()

  return (
    <div className="page-container fade-in">
      <div className="mb-4">
        <h2 className="mb-1">Choose a Category</h2>
        <p style={{ color: 'var(--text-muted)' }}>Each quiz is timed at 15 seconds per question.</p>
      </div>
      <div className="row g-3">
        {CATEGORIES.map((cat) => (
          <div className="col-6 col-md-4" key={cat.id}>
            <QuizCard
              category={cat}
              questionCount={QUESTION_BANK[cat.id]?.length || 0}
              onStart={() => navigate(`/instructions/${cat.id}`)}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
