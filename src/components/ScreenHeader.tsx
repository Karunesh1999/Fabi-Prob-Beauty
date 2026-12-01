import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

interface ScreenHeaderProps {
  title: string
  backTo?: string
  rightAction?: React.ReactNode
}

export const ScreenHeader: React.FC<ScreenHeaderProps> = ({ title, backTo, rightAction }) => {
  const navigate = useNavigate()

  return (
    <header className="px-page-margin pt-5 pb-4 flex items-center justify-between bg-surface border-b border-outline/60 sticky top-0 z-20">
      {backTo ? (
        <Link
          to={backTo}
          aria-label="Back"
          className="w-9 h-9 rounded-full border border-outline bg-surface-card flex items-center justify-center text-on-surface hover:border-champagne-gold transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
            arrow_back
          </span>
        </Link>
      ) : (
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Back"
          className="w-9 h-9 rounded-full border border-outline bg-surface-card flex items-center justify-center text-on-surface hover:border-champagne-gold transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
            arrow_back
          </span>
        </button>
      )}
      <span className="font-headline text-headline-sm text-on-surface">{title}</span>
      <div className="w-9 flex justify-end">{rightAction}</div>
    </header>
  )
}
