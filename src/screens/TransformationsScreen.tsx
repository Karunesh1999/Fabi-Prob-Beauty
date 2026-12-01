import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { BottomNav } from '../components/BottomNav'
import { IMAGES } from '../data/salonData'

const CHIPS = ['Balayage', 'Hair Color', 'Extensions', 'Haircuts', 'Highlights', 'Styling'] as const

export const TransformationsScreen: React.FC = () => {
  const [activeChip, setActiveChip] = useState<string>('Balayage')
  const [splitPercent, setSplitPercent] = useState<number>(50)

  return (
    <div className="min-h-screen w-full max-w-[390px] mx-auto bg-surface flex flex-col border-x border-outline/40 relative pb-24">
      <header className="px-page-margin pt-6 pb-4 bg-surface border-b border-outline/60">
        <div className="flex items-center gap-3">
          <Link
            to="/home"
            aria-label="Back to home"
            className="w-9 h-9 rounded-full border border-outline bg-surface-card flex items-center justify-center text-on-surface"
          >
            <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
              arrow_back
            </span>
          </Link>
          <div>
            <h1 className="font-headline text-headline-lg-mobile text-on-surface">
              Real Transformations
            </h1>
            <p className="font-body text-body-sm text-on-surface-muted">
              Beautiful Results. Expert Artistry.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pt-4 pb-1 no-scrollbar">
          {CHIPS.map((chip) => {
            const active = activeChip === chip
            return (
              <button
                key={chip}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveChip(chip)}
                className={`shrink-0 px-4 py-1.5 rounded-full font-label text-label-sm uppercase tracking-wider transition-colors duration-state-change ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-card border border-outline text-on-surface hover:border-champagne-gold'
                }`}
              >
                {chip}
              </button>
            )
          })}
        </div>
      </header>

      <main className="px-page-margin pt-5 flex flex-col gap-6">
        {/* Interactive Split Comparison Card */}
        <article className="bg-surface-card border border-outline rounded-DEFAULT p-3.5 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-label text-label-sm text-gold-text uppercase tracking-wider">
                Dimensional {activeChip}
              </span>
              <h2 className="font-headline text-headline-sm text-on-surface">Caramel &amp; Honey Melt</h2>
            </div>
            <span className="font-body text-body-sm text-on-surface-muted">Slide to compare</span>
          </div>
          <div className="relative rounded-sm overflow-hidden border border-outline aspect-[3/4] select-none">
            <img
              src={IMAGES.afterBalayage}
              alt="After dimensional caramel balayage"
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
            >
              <img
                src={IMAGES.beforeBalayage}
                alt="Before balayage"
                className="w-full h-full object-cover"
              />
            </div>
            <div
              className="absolute inset-y-0 w-0.5 bg-champagne-gold pointer-events-none"
              style={{ left: `${splitPercent}%` }}
            />
            <div
              className="absolute inset-y-0 -translate-x-1/2 flex items-center pointer-events-none"
              style={{ left: `${splitPercent}%` }}
            >
              <div className="w-8 h-8 rounded-full bg-surface-card border border-champagne-gold flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined text-gold-text text-[18px]" aria-hidden="true">
                  compare_arrows
                </span>
              </div>
            </div>
            <input
              type="range"
              min={5}
              max={95}
              value={splitPercent}
              onChange={(e) => setSplitPercent(Number(e.target.value))}
              aria-label="Before and after comparison slider"
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
            />
            <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-sm bg-primary/85 text-on-primary font-label text-label-sm uppercase tracking-wider pointer-events-none">
              Before
            </span>
            <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-sm bg-primary text-on-primary font-label text-label-sm uppercase tracking-wider pointer-events-none">
              After
            </span>
          </div>
        </article>

        {/* Side-by-Side Comparison Card */}
        <article className="bg-surface-card border border-outline rounded-DEFAULT p-3.5 flex flex-col gap-3">
          <div>
            <span className="font-label text-label-sm text-gold-text uppercase tracking-wider">
              Keratin &amp; Gloss
            </span>
            <h2 className="font-headline text-headline-sm text-on-surface">
              Frizz Control &amp; Mirror Shine
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="relative rounded-sm overflow-hidden border border-outline aspect-[3/4]">
              <img
                src={IMAGES.beforeBalayage}
                alt="Before keratin treatment"
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-sm bg-primary/85 text-on-primary font-label text-label-sm uppercase">
                Before
              </span>
            </div>
            <div className="relative rounded-sm overflow-hidden border border-outline aspect-[3/4]">
              <img
                src={IMAGES.keratin}
                alt="After keratin treatment"
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-sm bg-primary text-on-primary font-label text-label-sm uppercase">
                After
              </span>
            </div>
          </div>
        </article>

        {/* Horizontal Transformation Carousel */}
        <section className="flex flex-col gap-3">
          <h2 className="font-headline text-headline-md text-on-surface">More Results</h2>
          <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
            <div className="shrink-0 w-44 bg-surface-card border border-outline rounded-DEFAULT overflow-hidden">
              <img src={IMAGES.extensions} alt="Volume extensions" className="w-full h-36 object-cover" />
              <div className="p-3">
                <p className="font-headline text-headline-sm text-on-surface">Sew-In Volume</p>
                <p className="font-body text-body-sm text-on-surface-muted">Extensions</p>
              </div>
            </div>
            <div className="shrink-0 w-44 bg-surface-card border border-outline rounded-DEFAULT overflow-hidden">
              <img src={IMAGES.highlights} alt="Creamy babylights" className="w-full h-36 object-cover" />
              <div className="p-3">
                <p className="font-headline text-headline-sm text-on-surface">Creamy Babylights</p>
                <p className="font-body text-body-sm text-on-surface-muted">Highlights</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  )
}
