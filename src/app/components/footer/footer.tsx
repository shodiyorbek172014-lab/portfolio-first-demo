"use client"

import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3 className="footer-title">Portfolio</h3>
            <p className="footer-text">
              Shodiyorbek Soliyev — Frontend dasturchisi
            </p>
          </div>

          <div>
            <h4 className="footer-heading">Navigatsiya</h4>
            <ul className="footer-list">
              <li>
                <Link href="/" className="footer-link">
                  Bosh sahifa
                </Link>
              </li>
              <li>
                <Link href="#about" className="footer-link">
                  Men haqimda
                </Link>
              </li>
              <li>
                <Link href="#projects" className="footer-link">
                  Loyihalar
                </Link>
              </li>
              <li>
                <Link href="#skills" className="footer-link">
                  Ko'nikmalar
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Aloqa</h4>
            <ul className="footer-list">
              <li>
                <a href="mailto:shodiyorbek172014@gmail.com" className="footer-link">
                  Email
                </a>
              </li>
              <li>
                <a href="https://t.me/Soliyev_coder" target="_blank" rel="noreferrer" className="footer-link">
                  Telegram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-inner">
            <p className="footer-copy">
              © {currentYear} Shodiyorbek Soliyev. Barcha huquqlar himoyalangan.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}