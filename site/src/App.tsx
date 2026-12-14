import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import IndoMetaforge from './pages/IndoMetaforge'
import MarketEntry from './pages/MarketEntry'
import ManufacturingWebsite from './pages/ManufacturingWebsite'
import InventorySystem from './pages/InventorySystem'
import Webonacci from './pages/Webonacci'
import FoundersFind from './pages/FoundersFind'
import Simulation from './pages/Simulation'
import NotFound from './pages/NotFound'
import Divider from './pages/Divider'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const go = () => {
      const el = hash ? document.getElementById(hash.slice(1)) : null
      if (el) el.scrollIntoView({ behavior: 'instant' as ScrollBehavior })
      return !!el
    }
    if (hash) {
      go()
      const t1 = window.setTimeout(go, 300)
      const t2 = window.setTimeout(go, 900)
      const t3 = window.setTimeout(go, 1800)
      return () => { window.clearTimeout(t1); window.clearTimeout(t2); window.clearTimeout(t3) }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

function useSpotlight() {
  useEffect(() => {
    const on = (e: PointerEvent) => {
      const t = (e.target as Element | null)?.closest<HTMLElement>('.spot')
      if (!t) return
      const r = t.getBoundingClientRect()
      t.style.setProperty('--mx', `${e.clientX - r.left}px`)
      t.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    document.addEventListener('pointermove', on, { passive: true })
    return () => document.removeEventListener('pointermove', on)
  }, [])
}

export default function App() {
  useSpotlight()
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <ScrollManager />
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/indo-metaforge" element={<IndoMetaforge />} />
          <Route path="/work/indo-metaforge/strategic-market-entry" element={<MarketEntry />} />
          <Route path="/work/indo-metaforge/manufacturing-website" element={<ManufacturingWebsite />} />
          <Route path="/work/indo-metaforge/inventory-management" element={<InventorySystem />} />
          <Route path="/work/webonacci" element={<Webonacci />} />
          <Route path="/work/founders-find" element={<FoundersFind />} />
          <Route path="/work/founders-find/:slug" element={<Simulation />} />
          <Route path="/work/divider" element={<Divider />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
