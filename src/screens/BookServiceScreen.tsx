import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ScreenHeader } from '../components/ScreenHeader'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select'
import { useBooking } from '../context/BookingContext'
import { IMAGES } from '../data/salonData'

const BOOKABLE_SERVICES = [
  {
    id: 'balayage',
    name: 'Balayage',
    displayName: 'Custom Balayage',
    category: 'COLOR',
    desc: 'Custom hand-painted sun-kissed highlights',
    image: IMAGES.balayage,
  },
  {
    id: 'hair-cut',
    name: 'Hair Cut',
    displayName: 'Hair Cut',
    category: 'HAIRCUT',
    desc: 'Tailored cut, wash & style finish',
    image: IMAGES.hairCut,
  },
  {
    id: 'extensions',
    name: 'Extensions',
    displayName: 'Extensions',
    category: 'EXTENSIONS',
    desc: 'Sew-in, I-Tip, K-Tip & Tape-in consultation',
    image: IMAGES.extensions,
  },
  {
    id: 'keratin',
    name: 'Keratin Smoothing',
    displayName: 'Keratin Smoothing',
    category: 'COLOR',
    desc: 'Formaldehyde-free frizz control & shine',
    image: IMAGES.keratin,
  },
  {
    id: 'bridal',
    name: 'Bridal & Makeup',
    displayName: 'Bridal & Makeup',
    category: 'BRIDAL',
    desc: 'Bespoke trial, wedding & event styling',
    image: IMAGES.bridal,
  },
]

const CHIPS = ['ALL', 'COLOR', 'HAIRCUT', 'EXTENSIONS', 'BRIDAL'] as const

export const BookServiceScreen: React.FC = () => {
  const navigate = useNavigate()
  const { booking, updateBooking } = useBooking()
  const [filter, setFilter] = useState<string>('ALL')

  const visibleServices =
    filter === 'ALL'
      ? BOOKABLE_SERVICES
      : BOOKABLE_SERVICES.filter((s) => s.category === filter)

  const handleSelect = (item: (typeof BOOKABLE_SERVICES)[number]) => {
    updateBooking({ serviceId: item.id, serviceName: item.displayName })
  }

  return (
    <div className="min-h-screen w-full max-w-[390px] mx-auto bg-surface flex flex-col border-x border-outline/40 relative pb-24">
      <ScreenHeader title="Book Appointment" backTo="/home" />

      <div className="px-page-margin pt-4 pb-3 border-b border-outline/60 bg-surface">
        <div className="flex items-center justify-between text-label-sm uppercase tracking-wider mb-1.5">
          <span className="text-gold-text font-semibold">STEP 1 OF 5 — SELECT SERVICE</span>
          <span className="text-on-surface-muted tabular-nums">20%</span>
        </div>
        <div className="w-full h-1 bg-outline rounded-full overflow-hidden">
          <div className="h-full bg-champagne-gold w-1/5 transition-all duration-state-change" />
        </div>
        <p className="font-body text-body-sm text-on-surface-muted mt-2.5">
          Your Beauty Experience Starts Here.
        </p>

        {/* Responsive Category Filter: shadcn Select on narrow mobile, chips on wider */}
        <div className="mt-3 flex items-center gap-2">
          <div className="w-full sm:hidden">
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger aria-label="Filter service category">
                <SelectValue placeholder="Filter category" />
              </SelectTrigger>
              <SelectContent>
                {CHIPS.map((chip) => (
                  <SelectItem key={chip} value={chip}>
                    {chip}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="hidden sm:flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar w-full">
            {CHIPS.map((chip) => {
              const active = filter === chip
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setFilter(chip)}
                  className={`shrink-0 px-3.5 py-1.5 rounded-full font-label text-label-sm uppercase tracking-wider transition-colors duration-state-change ${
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
        </div>
      </div>

      <main className="px-page-margin pt-4 flex flex-col gap-3 flex-1">
        {visibleServices.map((item) => {
          const selected = booking.serviceId === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item)}
              className={`w-full text-left p-3 rounded-DEFAULT bg-surface-card border transition-colors duration-state-change flex items-center gap-3.5 ${
                selected
                  ? 'border-champagne-gold ring-1 ring-champagne-gold/30'
                  : 'border-outline hover:border-champagne-gold/60'
              }`}
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 rounded-sm object-cover shrink-0 border border-outline/60"
              />
              <div className="flex-1 min-w-0">
                <h2 className="font-headline text-headline-sm text-on-surface">{item.name}</h2>
                <p className="font-body text-body-sm text-on-surface-muted line-clamp-2 mt-0.5">
                  {item.desc}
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

      <div className="fixed bottom-0 inset-x-0 max-w-[390px] mx-auto bg-surface-card border-t border-outline px-page-margin py-3 z-30">
        <button
          type="button"
          onClick={() => navigate('/book-stylist')}
          className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-secondary transition-colors duration-state-change"
        >
          <span>CONTINUE TO STYLIST</span>
        </button>
      </div>
    </div>
  )
}
