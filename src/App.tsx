import { useEffect } from 'react'
import { BrowserRouter, MemoryRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FloatingPortfolioButton from './components/FloatingPortfolioButton'
import Home from './pages/Home'
import Services from './pages/Services'
import Work from './pages/Work'
import WorkDetail from './pages/WorkDetail'
import Process from './pages/Process'
import About from './pages/About'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

interface AppProps {
  url?: string
}

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}

export default function App({ url }: AppProps) {
  const RouterComponent = url ? MemoryRouter : BrowserRouter
  const routerProps = url ? { initialEntries: [url] } : {}

  return (
    <>
      <div className="site-brand-watermark" aria-hidden="true" />
      <RouterComponent {...routerProps}>
        <ScrollToTop />
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/work" element={<Work />} />
            <Route path="/work/:slug" element={<WorkDetail />} />
            <Route path="/process" element={<Process />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <FloatingPortfolioButton />
      </RouterComponent>
    </>
  )
}
