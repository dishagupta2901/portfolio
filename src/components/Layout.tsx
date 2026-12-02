import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Nav from './Nav'
import BackToTop from './BackToTop'

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="footer small muted">
        <p>© {new Date().getFullYear()} Disha Gupta · Built with React, TypeScript & Vite</p>
      </footer>
      <BackToTop />
    </>
  )
}
