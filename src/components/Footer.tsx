import { Link } from 'react-router-dom'
import Logo from './Logo'
import { site } from '../data/site'
import InlineIcon from './InlineIcon'

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo isFooter />
            <p className="footer-copy">
              Backend-first software studio,{' '}
              <InlineIcon category="ui" name="map-pin" size={18} className="inline-icon--location" />{' '}
              Lahore, Pakistan.
            </p>
            <p className="footer-copy">
              <a href={`mailto:${site.email}`}>
                <InlineIcon category="ui" name="mail" size={18} /> {site.email}
              </a>
            </p>
          </div>

          {/* Bottom navigation */}
          <nav className="footer-nav" aria-label="Footer navigation">
            <ul className="footer-nav-list" role="list">
              {site.nav.map((item) => (
                <li key={item.path}>
                  <Link to={item.path}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="footer-bottom">
          <p className="mono">© 2026 ArixPro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
