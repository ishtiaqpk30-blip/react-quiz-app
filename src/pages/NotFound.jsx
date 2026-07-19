import { Link } from 'react-router-dom'
import { FiHome } from 'react-icons/fi'

export default function NotFound() {
  return (
    <div className="page-container d-flex align-items-center justify-content-center" style={{ minHeight: '65vh' }}>
      <div className="text-center fade-in">
        <div className="mono" style={{ fontSize: '5rem', fontWeight: 800, color: 'var(--blue-500)', lineHeight: 1 }}>404</div>
        <h3 className="mt-2 mb-2">Question not found</h3>
        <p style={{ color: 'var(--text-muted)' }}>The page you are looking for doesn't exist or was moved.</p>
        <Link to="/" className="btn-quiz btn-quiz-primary mt-2">
          <FiHome /> Back to Home
        </Link>
      </div>
    </div>
  )
}
