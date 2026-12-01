import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ScreenHeader } from '../components/ScreenHeader'
import { MENU_ITEMS } from '../data/salonData'

const TABS = ['All', 'Haircuts', 'Color', 'Balayage', 'Extensions', 'Keratin', 'Bridal'] as const

export const PricesMenuScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('All')

  const visibleItems =
    activeTab === 'All' ? MENU_ITEMS : MENU_ITEMS.filter((item) => item.category === activeTab)

  return (
    <div className="min-h-screen w-full max-w-[390px] mx-auto bg-surface flex flex-col border-x border-outline/40 relative pb-24">
      <ScreenHeader title="Service Menu" backTo="/services" />

      <main className="px-page-margin pt-5 flex flex-col gap-5">
        <div className="p-3.5 rounded-DEFAULT bg-surface-container border border-soft-gold flex items-start gap-2.5">
          <span className="material-symbols-outlined text-gold-text text-[18px] mt-0.5" aria-hidden="true">
            info
          </span>
          <p className="font-body text-body-sm text-on-surface-muted">
            Salon pricing varies by hair length, density, and consultation. Placeholder tiers shown
            until confirmed salon rates are published.
          </p>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {TABS.map((tab) => {
            const active = activeTab === tab
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full font-label text-label-sm uppercase tracking-wider transition-colors duration-state-change ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-card border border-outline text-on-surface hover:border-champagne-gold'
                }`}
              >
                {tab}
              </button>
            )
          })}
        </div>

        <section className="bg-surface-card border border-outline rounded-DEFAULT divide-y divide-outline">
          {visibleItems.map((item) => (
            <div key={item.title} className="p-4 flex items-center justify-between gap-4">
              <div>
                <h2 className="font-headline text-headline-sm text-on-surface">{item.title}</h2>
                <p className="font-body text-body-sm text-on-surface-muted">{item.subtitle}</p>
              </div>
              <span className="font-label text-label-sm text-gold-text uppercase shrink-0 tabular-nums">
                {item.tier}
              </span>
            </div>
          ))}
        </section>
      </main>

      <div className="fixed bottom-0 inset-x-0 max-w-[390px] mx-auto bg-surface-card border-t border-outline px-page-margin py-3 z-30">
        <Link
          to="/book"
          className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-secondary transition-colors duration-state-change"
        >
          <span>Book Now</span>
        </Link>
      </div>
    </div>
  )
}
