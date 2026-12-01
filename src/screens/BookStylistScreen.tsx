import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ScreenHeader } from '../components/ScreenHeader'
import { useBooking } from '../context/BookingContext'
import { IMAGES } from '../data/salonData'

const STYLISTS = [
  {
    id: 'fabi',
    name: 'Fabi',
    role: 'FEATURED MASTER STYLIST',
    subtitle: 'Balayage, Extensions & Keratin',
    image: IMAGES.fabiPortrait,
    icon: null,
  },
  {
    id: 'any',
    name: 'Any Available Stylist',
    role: null,
    subtitle: 'First available specialist for your service',
    image: null,
    icon: 'groups',
  },
  {
    id: 'senior-colorist',
    name: '[Senior Colorist]',
    role: null,
    subtitle: 'Verified salon team placeholder',
    image: null,
    icon: 'person',
  },
]

export const BookStylistScreen: React.FC = () => {
  const navigate = useNavigate()
  const { booking, updateBooking } = useBooking()

  return (
    <div className="min-h-screen w-full max-w-[390px] mx-auto bg-surface flex flex-col border-x border-outline/40 relative pb-24">
      <ScreenHeader title="Choose Your Stylist" backTo="/book" />

      <div className="px-page-margin pt-4 pb-3 border-b border-outline/60 bg-surface">
        <div className="flex items-center justify-between text-label-sm uppercase tracking-wider mb-1.5">
          <span className="text-gold-text font-semibold">STEP 2 OF 5 — CHOOSE YOUR STYLIST</span>
          <span className="text-on-surface-muted tabular-nums">40%</span>
        </div>
        <div className="w-full h-1 bg-outline rounded-full overflow-hidden">
          <div className="h-full bg-champagne-gold w-2/5 transition-all duration-state-change" />
        </div>
      </div>

      <main className="px-page-margin pt-5 flex flex-col gap-3.5 flex-1">
        {STYLISTS.map((stylist) => {
          const selected = booking.stylistId === stylist.id
          return (
            <button
              key={stylist.id}
              type="button"
              onClick={() => updateBooking({ stylistId: stylist.id, stylistName: stylist.name })}
              className={`w-full text-left p-4 rounded-DEFAULT bg-surface-card border transition-colors duration-state-change flex items-center gap-3.5 ${
                selected
                  ? 'border-champagne-gold ring-1 ring-champagne-gold/30'
                  : 'border-outline hover:border-champagne-gold/60'
              }`}
            >
              {stylist.image ? (
                <img
                  src={stylist.image}
                  alt={stylist.name}
                  className="w-14 h-14 rounded-full object-cover shrink-0 border border-champagne-gold"
                />
              ) : (
                <div className="w-14 h-14 rounded-full bg-surface-container border border-outline flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-gold-text text-[22px]" aria-hidden="true">
                    {stylist.icon}
                  </span>
                </div>
              )}
              <div className="flex-1 min-w-0">
                {stylist.role && (
                  <p className="font-label text-label-sm text-gold-text uppercase tracking-wider">
                    {stylist.role}
                  </p>
                )}
                <h2 className="font-headline text-headline-sm text-on-surface">{stylist.name}</h2>
                <p className="font-body text-body-sm text-on-surface-muted mt-0.5">
                  {stylist.subtitle}
                </p>
              </div>
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border transition-colors duration-state-change ${
                  selected
                    ? 'bg-gold-text border-gold-text text-on-primary'
                    : 'border-outline bg-surface-card'
                }`}
              >
                {selected && (
                  <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                    check
                  </span>
                )}
              </span>
            </button>
          )
        })}
      </main>

      <div className="fixed bottom-0 inset-x-0 max-w-[390px] mx-auto bg-surface-card border-t border-outline px-page-margin py-3 z-30 flex items-center gap-3">
        <button
          type="button"
          onClick={() => navigate('/book')}
          className="px-5 py-3.5 rounded-sm border border-outline bg-surface-card text-on-surface font-label text-label-lg uppercase tracking-wider hover:border-champagne-gold transition-colors duration-state-change"
        >
          BACK
        </button>
        <button
          type="button"
          onClick={() => navigate('/book-datetime')}
          className="flex-1 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-secondary transition-colors duration-state-change"
        >
          CONTINUE
        </button>
      </div>
    </div>
  )
}
