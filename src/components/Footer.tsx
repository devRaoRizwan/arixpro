import { Facebook, Instagram, Linkedin, Mail, Map, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import Logo from './Logo'
import { site } from '../data/site'

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo isFooter />
            <p className="footer-copy">
              Custom software development studio
            </p>
            <div className="footer-copy footer-location">
              <MapPin size={18} aria-hidden="true" />
              <div className="footer-location-details">
                <span>DHA Phase 8, Lahore</span>
                <a
                  className="footer-map-link"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapAddress)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Map size={16} aria-hidden="true" />
                  View map
                </a>
              </div>
            </div>
            <p className="footer-copy">
              <a href={`mailto:${site.email}`}>
                <Mail size={18} aria-hidden="true" />
                <span>{site.email}</span>
              </a>
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            <p className="footer-group-title">Explore</p>
            <ul className="footer-nav-list" role="list">
              {site.nav.map((item) => {
                return (
                  <li key={item.path}>
                    <Link to={item.path}>
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <nav className="footer-social" aria-label="Social media">
            <p className="footer-group-title">Follow</p>
            <ul className="footer-social-list" role="list">
              <li>
                <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin size={16} aria-hidden="true" />
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer">
                  <Instagram size={16} aria-hidden="true" />
                  Instagram
                </a>
              </li>
              <li>
                <a href={site.socials.facebook} target="_blank" rel="noopener noreferrer">
                  <Facebook size={16} aria-hidden="true" />
                  Facebook
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="footer-bottom">
          <p className="mono">© ArixPro</p>
        </div>
      </div>
    </footer>
  )
}
