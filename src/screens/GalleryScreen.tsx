import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { BottomNav } from '../components/BottomNav'
import { IMAGES } from '../data/salonData'

const FILTER_CHIPS = ['All', 'Balayage', 'Extensions', 'Bridal', 'Makeup', 'Salon'] as const

const GALLERY_ITEMS = [
  { image: IMAGES.work1, alt: 'Fabi applying balayage color', label: 'Balayage', category: 'Balayage', height: 'h-56' },
  { image: IMAGES.work2, alt: 'Hair Extensions', label: 'Extensions', category: 'Extensions', height: 'h-44' },
  { image: IMAGES.work3, alt: 'Bridal Updo', label: 'Bridal', category: 'Bridal', height: 'h-40' },
  { image: IMAGES.work4, alt: 'Honey Blonde Color', label: 'Color', category: 'Balayage', height: 'h-56' },
  { image: IMAGES.salonInterior, alt: 'Manhattan Salon Interior', label: 'Studio', category: 'Salon', height: 'h-44' },
  { image: IMAGES.work5, alt: 'Event Makeup & Styling', label: 'Makeup', category: 'Makeup', height: 'h-40' },
]

export const GalleryScreen: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('All')

  const visibleItems =
    activeFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter)

  const leftCol = visibleItems.filter((_, idx) => idx % 2 === 0)
  const rightCol = visibleItems.filter((_, idx) => idx % 2 === 1)

  return (
    <div className="min-h-screen w-full max-w-[390px] mx-auto bg-surface flex flex-col border-x border-outline/40 relative pb-24">
      <header className="px-page-margin pt-6 pb-4 bg-surface border-b border-outline/60">
        <div className="flex items-center justify-between">
          <h1 className="font-headline text-headline-lg-mobile text-on-surface">Selected Works</h1>
          <Link
            to="/transformations"
            className="font-label text-label-sm text-gold-text uppercase tracking-wider border-b border-champagne-gold pb-0.5"
          >
            Before &amp; After
          </Link>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pt-4 pb-1 no-scrollbar">
          {FILTER_CHIPS.map((chip) => {
            const active = activeFilter === chip
            return (
              <button
                key={chip}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveFilter(chip)}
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

      <main className="px-page-margin pt-5 flex flex-col gap-5">
        <div className="grid grid-cols-2 gap-3 items-start">
          <div className="flex flex-col gap-3">
            {leftCol.map((item) => (
              <div
                key={item.alt}
                className="relative rounded-DEFAULT overflow-hidden border border-outline bg-surface-card"
              >
                <img src={item.image} alt={item.alt} className={`w-full ${item.height} object-cover`} />
                <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-sm bg-primary/80 text-on-primary font-label text-label-sm uppercase">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            {rightCol.map((item) => (
              <div
                key={item.alt}
                className="relative rounded-DEFAULT overflow-hidden border border-outline bg-surface-card"
              >
                <img src={item.image} alt={item.alt} className={`w-full ${item.height} object-cover`} />
                <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-sm bg-primary/80 text-on-primary font-label text-label-sm uppercase">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <a
          href="https://instagram.com/fabiprobeauty"
          target="_blank"
          rel="noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-sm bg-surface-card border border-champagne-gold text-on-surface font-label text-label-lg uppercase tracking-wider hover:bg-surface-container transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-gold-text text-[18px]" aria-hidden="true">
            photo_camera
          </span>
          <span>Follow @fabiprobeauty</span>
        </a>
      </main>

      <BottomNav />
    </div>
  )
}
