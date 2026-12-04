import { BriefcaseBusiness, Facebook, FileCode2, Instagram, Linkedin, ListChecks, Mail, MapPin, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import Logo from './Logo'
import { site } from '../data/site'
import InlineIcon from './InlineIcon'

const footerNavIcons = {
  '/services': FileCode2,
  '/work': BriefcaseBusiness,
  '/process': ListChecks,
  '/about': UserRound,
  '/contact': Mail,
} as const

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
                <span>{site.address}</span>
                <a
                  className="footer-map-link"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapAddress)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="google-maps-mark" viewBox="0 0 32 32" aria-hidden="true">
                    <rect x="1" y="1" width="30" height="30" rx="7" fill="#34A853" />
                    <path d="M1 25.5 24.8 1H31v8L9 31H1z" fill="#FBBC04" />
                    <path d="M9 31 31 8.4V31z" fill="#4285F4" />
                    <text x="3" y="23" fill="#fff" fontFamily="Arial, sans-serif" fontSize="19" fontWeight="700">G</text>
                    <path d="M23.4 5.2c-3.8 0-6.4 2.7-6.4 6.3 0 4.6 6.4 12.1 6.4 12.1s6.4-7.5 6.4-12.1c0-3.6-2.6-6.3-6.4-6.3" fill="#EA4335" />
                    <circle cx="23.4" cy="11.5" r="2.1" fill="#7A1717" />
                  </svg>{' '}
                  Show on map
                </a>
              </div>
            </div>
            <p className="footer-copy">
              <a href={`mailto:${site.email}`}>
                <InlineIcon category="ui" name="mail" size={18} />
                <span>{site.email}</span>
              </a>
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            <p className="footer-group-title">Explore</p>
            <ul className="footer-nav-list" role="list">
              {site.nav.map((item) => {
                const Icon = footerNavIcons[item.path]

                return (
                  <li key={item.path}>
                    <Link to={item.path}>
                      <Icon size={16} aria-hidden="true" />
                      <span>{item.label}</span>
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
          <p className="mono">© ArixPro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
