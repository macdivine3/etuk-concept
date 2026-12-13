import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import Home from './pages/Home'

const Stays = lazy(() => import('./pages/Stays'))
const Stay = lazy(() => import('./pages/Stay'))
const Book = lazy(() => import('./pages/Book'))
const Host = lazy(() => import('./pages/Host'))

function ScrollTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 50)
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollTop />
        <Suspense fallback={<div className="min-h-[100svh] bg-night" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/stays" element={<Stays />} />
            <Route path="/stay/:id" element={<Stay />} />
            <Route path="/book/:id" element={<Book />} />
            <Route path="/host" element={<Host />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </MotionConfig>
  )
}
