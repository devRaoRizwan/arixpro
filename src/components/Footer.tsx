import { ArrowUpRight, Facebook, Instagram, Linkedin, Mail, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import Logo from './Logo'
import { site } from '../data/site'

const footerServices = [
  { label: 'Websites', path: '/services#websites' },
  { label: 'Web platforms', path: '/services#platforms' },
  { label: 'Mobile apps', path: '/services#mobile' },
  { label: 'Backends & APIs', path: '/services#backend' },
  { label: 'AI assistants', path: '/services#chatbots' },
] as const

const footerSocials = [
  { label: 'LinkedIn', href: site.socials.linkedin, icon: Linkedin },
  { label: 'Instagram', href: site.socials.instagram, icon: Instagram },
  { label: 'Facebook', href: site.socials.facebook, icon: Facebook },
] as const

export default function Footer() {
  const mapsQueryUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapAddress)}`
  const mapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(site.mapAddress)}&t=&z=15&ie=UTF8&iwloc=&output=embed`

  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo isFooter />
            <p className="footer-copy">
              Custom software studio.
              <span className="footer-copy-desktop-line">Build, automate and grow with AI.</span>
            </p>
            <a href={`mailto:${site.email}`} className="footer-email-link">
              <Mail size={18} aria-hidden="true" />
              <span>{site.email}</span>
            </a>
            <ul className="footer-brand-social-list" role="list" aria-label="Social media">
              {footerSocials.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                    <Icon size={23} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            <p className="footer-group-title">EXPLORE</p>
            <ul className="footer-nav-list" role="list">
              {site.nav.map((item) => (
                <li key={item.path}>
                  <Link to={item.path}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-services" aria-label="Services">
            <p className="footer-group-title">SERVICES</p>
            <ul className="footer-nav-list" role="list">
              {footerServices.map((item) => (
                <li key={item.path}>
                  <Link to={item.path}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-location-col">
            <p className="footer-group-title">
              <MapPin className="footer-group-icon" size={23} aria-hidden="true" />
              <span>LOCATION</span>
            </p>
            <div className="footer-map-card">
              <iframe
                title="ArixPro location map"
                src={mapsEmbedUrl}
                className="footer-map-iframe"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="footer-map-body">
                <a
                  className="footer-map-link"
                  href={mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Maps</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            <span className="footer-copyright-mobile">&copy; 2026 ArixPro</span>
            <span className="footer-copyright-desktop">&copy; 2026 ArixPro. All rights reserved.</span>
          </p>
          <ul className="footer-social-list" role="list" aria-label="Social media">
            {footerSocials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                  <Icon size={20} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
