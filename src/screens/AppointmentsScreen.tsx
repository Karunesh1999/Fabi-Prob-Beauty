import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { BottomNav } from '../components/BottomNav'
import { ScreenHeader } from '../components/ScreenHeader'
import { useBooking } from '../context/BookingContext'

export const AppointmentsScreen: React.FC = () => {
  const { appointments } = useBooking()
  const [tab, setTab] = useState<'UPCOMING' | 'PAST'>('UPCOMING')

  const filtered = appointments.filter((apt) =>
    tab === 'UPCOMING' ? apt.status === 'REQUESTED' : apt.status === 'COMPLETED',
  )

  return (
    <div className="min-h-screen w-full max-w-[390px] mx-auto bg-surface flex flex-col border-x border-outline/40 relative pb-24">
      <ScreenHeader title="My Appointments" backTo="/profile" />

      <div className="grid grid-cols-2 border-b border-outline bg-surface">
        {(['UPCOMING', 'PAST'] as const).map((t) => {
          const active = tab === t
          return (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`py-3 font-label text-label-sm uppercase tracking-wider border-b-2 transition-colors duration-state-change ${
                active
                  ? 'border-primary text-on-surface font-semibold'
                  : 'border-transparent text-on-surface-muted hover:text-on-surface'
              }`}
            >
              {t}
            </button>
          )
        })}
      </div>

      <main className="px-page-margin pt-5 flex flex-col gap-5">
        {filtered.map((apt) => (
          <article
            key={apt.id}
            className="bg-surface-card border border-champagne-gold/70 rounded-DEFAULT p-4 flex flex-col gap-3"
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full bg-surface-container border border-soft-gold font-label text-label-sm text-gold-text uppercase tracking-wider">
                {apt.status}
              </span>
              <span className="font-body text-body-sm text-on-surface-muted tabular-nums">
                {apt.dateTimeLabel}
              </span>
            </div>

            <div>
              <h2 className="font-headline text-headline-md text-on-surface">{apt.serviceName}</h2>
              <p className="font-body text-body-sm text-on-surface-muted mt-0.5">
                With {apt.stylistName} · {apt.location}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-outline">
              <Link
                to="/book-review"
                className="py-2.5 text-center rounded-sm bg-primary text-on-primary font-label text-label-sm uppercase tracking-wider hover:bg-secondary transition-colors duration-state-change"
              >
                VIEW DETAILS
              </Link>
              <Link
                to="/book-datetime"
                className="py-2.5 text-center rounded-sm border border-outline bg-surface-card text-on-surface font-label text-label-sm uppercase tracking-wider hover:border-champagne-gold transition-colors duration-state-change"
              >
                RESCHEDULE
              </Link>
            </div>
          </article>
        ))}

        {/* Empty / Book New CTA Card */}
        <section className="bg-surface-container border border-outline rounded-DEFAULT p-6 text-center flex flex-col items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-surface-card border border-soft-gold flex items-center justify-center">
            <span className="material-symbols-outlined text-gold-text text-[22px]" aria-hidden="true">
              event_available
            </span>
          </div>
          <p className="font-body text-body-md text-on-surface-muted">
            {tab === 'PAST' && filtered.length === 0
              ? "You don't have any past appointments."
              : "You don't have any upcoming appointments."}
          </p>
          <Link
            to="/book"
            className="w-full py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-secondary transition-colors duration-state-change"
          >
            BOOK YOUR FIRST APPOINTMENT
          </Link>
        </section>
      </main>

      <BottomNav />
    </div>
  )
}
