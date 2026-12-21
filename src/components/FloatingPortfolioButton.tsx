import { Briefcase } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

export default function FloatingPortfolioButton() {
  const { pathname } = useLocation()

  if (pathname === '/work' || pathname.startsWith('/work/')) {
    return null
  }

  return (
    <Link
      to="/work"
      className="floating-portfolio-btn"
      aria-label="View portfolio"
    >
      <Briefcase size={20} strokeWidth={2} aria-hidden="true" />
      <span>View portfolio</span>
    </Link>
  )
}
