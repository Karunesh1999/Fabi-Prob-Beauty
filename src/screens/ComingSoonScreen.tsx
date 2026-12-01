import React from 'react'
import { Link } from 'react-router-dom'
import { BottomNav } from '../components/BottomNav'
import { ScreenHeader } from '../components/ScreenHeader'

interface ComingSoonScreenProps {
  title: string
  subtitle: string
}

export const ComingSoonScreen: React.FC<ComingSoonScreenProps> = ({ title, subtitle }) => {
  return (
    <div className="min-h-screen w-full max-w-[390px] mx-auto bg-surface flex flex-col border-x border-outline/40 relative pb-24">
      <ScreenHeader title={title} backTo="/home" />
      <main className="flex-1 px-page-margin flex flex-col items-center justify-center text-center gap-4 py-12">
        <div className="w-14 h-14 rounded-full bg-surface-container border border-soft-gold flex items-center justify-center">
          <span className="material-symbols-outlined text-gold-text text-[26px]" aria-hidden="true">
            calendar_month
          </span>
        </div>
        <h1 className="font-headline text-headline-md text-on-surface">{title}</h1>
        <p className="font-body text-body-md text-on-surface-muted max-w-xs">{subtitle}</p>
        <div className="flex flex-col gap-2.5 w-full max-w-xs pt-2">
          <Link
            to="/location"
            className="w-full inline-flex items-center justify-center px-5 py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider"
          >
            Contact Studio
          </Link>
          <Link
            to="/services"
            className="w-full inline-flex items-center justify-center px-5 py-3 rounded-sm bg-surface-card border border-champagne-gold text-on-surface font-label text-label-lg uppercase tracking-wider"
          >
            Browse Services
          </Link>
        </div>
      </main>
      <BottomNav />
    </div>
  )
}
