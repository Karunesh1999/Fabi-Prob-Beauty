import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export const SplashScreen: React.FC = () => {
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/welcome', { replace: true })
    }, 1800)
    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <main
      onClick={() => navigate('/welcome')}
      className="min-h-screen w-full max-w-[390px] mx-auto bg-surface relative flex flex-col justify-between px-page-margin py-12 border-x border-outline/40 cursor-pointer"
    >
      <div className="w-12 border-t border-champagne-gold mx-auto mt-6" />

      <section className="flex flex-col items-center text-center gap-5 my-auto">
        <div className="w-16 h-16 rounded-full border border-champagne-gold/60 flex items-center justify-center bg-surface-card">
          <span className="font-headline text-headline-md text-gold-text tracking-widest">FP</span>
        </div>
        <div className="flex flex-col gap-2">
          <h1 className="font-headline text-display-lg-mobile text-on-surface tracking-tight uppercase">
            Fabi Pro Beauty
          </h1>
          <p className="font-body text-body-sm text-gold-text uppercase tracking-widest">
            Manhattan&apos;s Destination for Luxury
          </p>
        </div>
        <div className="w-24 border-t border-soft-gold mt-2" />
      </section>

      <footer className="flex flex-col items-center gap-2 pb-4">
        <p className="font-body text-body-sm text-on-surface-muted tracking-wide">
          Brazilian Roots, New York Precision
        </p>
        <p className="font-label text-label-sm text-on-surface-muted uppercase tracking-widest">
          Midtown Manhattan
        </p>
      </footer>
    </main>
  )
}
