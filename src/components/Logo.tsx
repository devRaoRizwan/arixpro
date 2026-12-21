import { Link, NavLink } from 'react-router-dom'

interface LogoProps {
  animated?: boolean
  isFooter?: boolean
}

export default function Logo({ isFooter = false }: LogoProps) {
  const content = (
    <>
      <img
        src="/brand/arixpro-sign.png"
        alt={isFooter ? '' : 'ArixPro'}
        aria-hidden={isFooter ? true : undefined}
        className="logo-sign-img"
      />
      <span className="logo-wordmark">
        Arix<span className="pro">Pro</span>
      </span>
    </>
  )

  if (isFooter) {
    return (
      <Link to="/" className="logo" aria-label="ArixPro home">
        {content}
      </Link>
    )
  }

  return (
    <NavLink
      to="/"
      end
      className={({ isActive }) => (isActive ? 'logo is-active' : 'logo')}
      aria-label="ArixPro home"
    >
      {content}
    </NavLink>
  )
}
