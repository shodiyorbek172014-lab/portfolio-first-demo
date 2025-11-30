"use client"
import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState<'light'|'dark'>('light')
  useThemeInitializer(setTheme)
  useThemeSync(theme)

  return (
    <header className="site-header">
      <nav className="site-nav container">
        <Link href="/" className="brand">
          Soliyev
        </Link>

        <ul className="nav-links">
          <li>
            <Link href="/" className="nav-link">
              Bosh sahifa
            </Link>
          </li>
          <li>
            <Link href="#about" className="nav-link">
              Men haqimda
            </Link>
          </li>
          <li>
            <Link href="#projects" className="nav-link">
              Loyihalar
            </Link>
          </li>
          <li>
            <Link href="#skills" className="nav-link">
              Ko'nikmalar
            </Link>
          </li>
          <li>
            <Link href="#contact" className="nav-link">
              Aloqa
            </Link>
          </li>
        </ul>

        <div className="nav-controls">
          <Link
            href="#contact"
            className="btn-primary desktop-only"
          >
            Bog'lanish
          </Link>

          <button
            onClick={() => setOpen(!open)}
            aria-label="Ochiq menyu"
            className="menu-button mobile-only p-2 rounded-lg transition-all duration-300"
          >
            <svg className={`w-6 h-6 transition-transform duration-300 ${open ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>

          <button
            aria-label="Toggle theme"
            onClick={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
            className="toggle-theme-button p-2 rounded-lg"
          >
            {theme === 'dark' ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-yellow-400 sun-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 3.1a1 1 0 0 1 1 1V6a1 1 0 1 1-2 0V4.1a1 1 0 0 1 1-1zM4.2 6.35a1 1 0 0 1 1.4 0l1 1a1 1 0 1 1-1.4 1.42l-1-1a1 1 0 0 1 0-1.42zM3.1 13a1 1 0 0 1 1-1H6a1 1 0 1 1 0 2H4.1a1 1 0 0 1-1-1zM6.35 19.8a1 1 0 0 1 0-1.4l1-1a1 1 0 0 1 1.42 1.4l-1 1a1 1 0 0 1-1.42 0zM12 20.9a1 1 0 0 1-1-1V18a1 1 0 1 1 2 0v1.9a1 1 0 0 1-1 1zM17.65 19.8a1 1 0 0 1-1.42 0l-1-1a1 1 0 1 1 1.4-1.42l1 1a1 1 0 0 1 0 1.42zM20.9 13a1 1 0 0 1-1 1H18a1 1 0 1 1 0-2h1.9a1 1 0 0 1 1 1zM17.65 6.35a1 1 0 0 1 0 1.4l-1 1A1 1 0 0 1 15.22 6.3l1-1a1 1 0 0 1 1.43 0z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-700" viewBox="0 0 24 24" fill="currentColor">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {open && (
        <div className="mobile-menu">
          <ul className="mobile-menu-list">
            <li>
              <Link href="/" onClick={() => setOpen(false)} className="mobile-link">
                Bosh sahifa
              </Link>
            </li>
            <li>
              <Link href="#about" onClick={() => setOpen(false)} className="mobile-link">
                Men haqimda
              </Link>
            </li>
            <li>
              <Link href="#projects" onClick={() => setOpen(false)} className="mobile-link">
                Loyihalar
              </Link>
            </li>
            <li>
              <Link href="#skills" onClick={() => setOpen(false)} className="mobile-link">
                Ko'nikmalar
              </Link>
            </li>
            <li>
              <Link href="#contact" onClick={() => setOpen(false)} className="mobile-link">
                Aloqa
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
function useThemeInitializer(setTheme: (t: 'light'|'dark') => void) {
  useEffect(() => {
    try {
      const saved = localStorage.getItem('theme')
      if (saved === 'dark' || saved === 'light') {
        setTheme(saved)
        if (saved === 'dark') document.documentElement.classList.add('dark')
        else document.documentElement.classList.remove('dark')
      } else {
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
        setTheme(prefersDark ? 'dark' : 'light')
        if (prefersDark) document.documentElement.classList.add('dark')
      }
    } catch (e) {
    }
  }, [setTheme])
}
function useThemeSync(theme: 'light'|'dark') {
  useEffect(() => {
    try {
      if (theme === 'dark') document.documentElement.classList.add('dark')
      else document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', theme)
    } catch (e) {}
  }, [theme])
}