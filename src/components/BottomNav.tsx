import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export const BottomNav: React.FC = () => {
  const { pathname } = useLocation()

  const isHome = pathname === '/home'
  const isServices = pathname === '/services' || pathname.startsWith('/services/')
  const isGallery = pathname === '/gallery' || pathname === '/transformations'
  const isBook = pathname.startsWith('/book')
  const isProfile = pathname === '/profile'

  return (
    <nav
      aria-label="Primary Navigation"
      className="fixed bottom-0 inset-x-0 max-w-[390px] mx-auto bg-surface-card border-t border-outline px-2 py-2.5 z-30"
    >
      <ul className="grid grid-cols-5 items-center">
        <li>
          <Link
            to="/home"
            aria-current={isHome ? 'page' : undefined}
            className={`flex flex-col items-center gap-1 ${
              isHome ? 'text-gold-text' : 'text-on-surface-muted hover:text-on-surface'
            }`}
          >
            <span
              className="material-symbols-outlined text-[22px]"
              style={isHome ? { fontVariationSettings: "'FILL' 1" } : undefined}
              aria-hidden="true"
            >
              home
            </span>
            <span className="font-label text-label-sm">Home</span>
          </Link>
        </li>
        <li>
          <Link
            to="/services"
            aria-current={isServices ? 'page' : undefined}
            className={`flex flex-col items-center gap-1 ${
              isServices ? 'text-gold-text' : 'text-on-surface-muted hover:text-on-surface'
            }`}
          >
            <span
              className="material-symbols-outlined text-[22px]"
              style={isServices ? { fontVariationSettings: "'FILL' 1" } : undefined}
              aria-hidden="true"
            >
              spa
            </span>
            <span className="font-label text-label-sm">Services</span>
          </Link>
        </li>
        <li>
          <Link
            to="/gallery"
            aria-current={isGallery ? 'page' : undefined}
            className={`flex flex-col items-center gap-1 ${
              isGallery ? 'text-gold-text' : 'text-on-surface-muted hover:text-on-surface'
            }`}
          >
            <span
              className="material-symbols-outlined text-[22px]"
              style={isGallery ? { fontVariationSettings: "'FILL' 1" } : undefined}
              aria-hidden="true"
            >
              photo_library
            </span>
            <span className="font-label text-label-sm">Gallery</span>
          </Link>
        </li>
        <li>
          <Link
            to="/book"
            aria-current={isBook ? 'page' : undefined}
            className="flex flex-col items-center gap-1"
          >
            <span
              className={`w-10 h-7 rounded-full border flex items-center justify-center text-on-surface ${
                isBook
                  ? 'bg-champagne-gold/35 border-champagne-gold'
                  : 'bg-champagne-gold/20 border-champagne-gold'
              }`}
            >
              <span className="material-symbols-outlined text-[19px] text-gold-text" aria-hidden="true">
                calendar_month
              </span>
            </span>
            <span className="font-label text-label-sm text-on-surface">Book</span>
          </Link>
        </li>
        <li>
          <Link
            to="/profile"
            aria-current={isProfile ? 'page' : undefined}
            className={`flex flex-col items-center gap-1 ${
              isProfile ? 'text-gold-text' : 'text-on-surface-muted hover:text-on-surface'
            }`}
          >
            <span
              className="material-symbols-outlined text-[22px]"
              style={isProfile ? { fontVariationSettings: "'FILL' 1" } : undefined}
              aria-hidden="true"
            >
              person
            </span>
            <span className="font-label text-label-sm">Profile</span>
          </Link>
        </li>
      </ul>
    </nav>
  )
}
