import { Link } from 'react-router-dom'

interface LogoProps {
  animated?: boolean
  isFooter?: boolean
}

export default function Logo({ isFooter = false }: LogoProps) {
  return (
    <Link to="/" className="logo" aria-label="ArixPro Software Studio home">
      <img
        src="/brand/arixpro-sign.png"
        alt={isFooter ? '' : 'ArixPro'}
        aria-hidden={isFooter ? true : undefined}
        className="logo-sign-img"
      />
      <span className="logo-wordmark">
        Arix<span className="pro">Pro</span> <span className="logo-studio">Software Studio</span>
      </span>
    </Link>
  )
}
