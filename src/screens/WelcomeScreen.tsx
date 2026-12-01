import React from 'react'
import { Link } from 'react-router-dom'
import { IMAGES } from '../data/salonData'

export const WelcomeScreen: React.FC = () => {
  return (
    <main className="h-screen min-h-screen w-full max-w-[390px] mx-auto relative overflow-hidden bg-primary border-x border-outline/40">
      <img
        src={IMAGES.fabiPortrait}
        alt="Fabi Pro Beauty — Manhattan Luxury Salon"
        className="w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent pointer-events-none" />

      <div className="absolute inset-x-0 bottom-8 px-page-margin z-10">
        <Link
          to="/home"
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-surface-card/95 text-on-surface border border-champagne-gold font-label text-label-lg uppercase tracking-wider shadow-md hover:bg-surface-card transition-colors duration-state-change"
        >
          <span>Next</span>
          <span className="material-symbols-outlined text-[18px] text-gold-text" aria-hidden="true">
            arrow_forward
          </span>
        </Link>
      </div>
    </main>
  )
}
