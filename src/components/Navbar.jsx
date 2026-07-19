import { Link, NavLink, useNavigate } from 'react-router-dom'
import { FiSun, FiMoon, FiLogOut } from 'react-icons/fi'
import { useAuth } from '../context/AuthContext.jsx'
import { useQuiz } from '../context/QuizContext.jsx'
import { initials } from '../utils/helpers'

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth()
  const { theme, toggleTheme } = useQuiz()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <nav className="quiz-navbar">
      <div className="page-container d-flex align-items-center justify-content-between py-3" style={{ paddingBottom: 12, paddingTop: 12 }}>
        <Link to={isAuthenticated ? '/dashboard' : '/'} className="brand-mark">
          <span className="dot" />
          Quizory
        </Link>

        {isAuthenticated && (
          <div className="d-none d-md-flex align-items-center gap-1">
            <NavLink to="/dashboard" className={({ isActive }) => `nav-link-quiz${isActive ? ' active' : ''}`}>Dashboard</NavLink>
            <NavLink to="/categories" className={({ isActive }) => `nav-link-quiz${isActive ? ' active' : ''}`}>Quizzes</NavLink>
            <NavLink to="/leaderboard" className={({ isActive }) => `nav-link-quiz${isActive ? ' active' : ''}`}>Leaderboard</NavLink>
            <NavLink to="/profile" className={({ isActive }) => `nav-link-quiz${isActive ? ' active' : ''}`}>Profile</NavLink>
          </div>
        )}

        <div className="d-flex align-items-center gap-2">
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle dark mode" title="Toggle dark mode">
            {theme === 'light' ? <FiMoon /> : <FiSun />}
          </button>
          {isAuthenticated && (
            <>
              <div
                className="d-none d-sm-flex align-items-center justify-content-center mono fw-bold"
                style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--blue-500)', color: '#fff', fontSize: '0.85rem' }}
                title={user?.name}
              >
                {initials(user?.name)}
              </div>
              <button className="btn-quiz btn-quiz-outline" onClick={handleLogout} style={{ padding: '10px 16px' }}>
                <FiLogOut /> <span className="d-none d-sm-inline">Logout</span>
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
