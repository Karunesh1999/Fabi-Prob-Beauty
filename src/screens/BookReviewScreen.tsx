import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ScreenHeader } from '../components/ScreenHeader'
import { useBooking } from '../context/BookingContext'
import { STUDIO_INFO } from '../data/salonData'

export const BookReviewScreen: React.FC = () => {
  const navigate = useNavigate()
  const { booking, confirmBooking } = useBooking()

  const handleConfirm = () => {
    confirmBooking()
    navigate('/appointments')
  }

  const handleAddToCalendar = () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'BEGIN:VEVENT',
      `SUMMARY:${booking.serviceName} at Fabi Pro Beauty`,
      `DESCRIPTION:Stylist: ${booking.stylistName}`,
      `LOCATION:${STUDIO_INFO.addressLine1}, ${STUDIO_INFO.addressLine2}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\n')
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'fabi-pro-beauty-appointment.ics'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen w-full max-w-[390px] mx-auto bg-surface flex flex-col border-x border-outline/40 relative pb-12">
      <ScreenHeader title="Review & Confirm" backTo="/book-details" />

      <div className="px-page-margin pt-4 pb-3 border-b border-outline/60 bg-surface">
        <div className="flex items-center justify-between text-label-sm uppercase tracking-wider mb-1.5">
          <span className="text-gold-text font-semibold">STEP 5 OF 5 — REVIEW YOUR APPOINTMENT</span>
          <span className="text-on-surface-muted tabular-nums">100%</span>
        </div>
        <div className="w-full h-1 bg-outline rounded-full overflow-hidden">
          <div className="h-full bg-champagne-gold w-full transition-all duration-state-change" />
        </div>
      </div>

      <main className="px-page-margin pt-5 flex flex-col gap-4">
        <section className="bg-surface-card border border-champagne-gold rounded-DEFAULT p-5 text-center flex flex-col items-center gap-2">
          <div className="w-11 h-11 rounded-full bg-surface-container border border-soft-gold flex items-center justify-center">
            <span className="material-symbols-outlined text-gold-text text-[22px]" aria-hidden="true">
              check_circle
            </span>
          </div>
          <h1 className="font-headline text-headline-md text-on-surface">
            Request Ready to Confirm
          </h1>
          <p className="font-body text-body-sm text-on-surface-muted max-w-xs">
            Final appointment confirmation is completed through Fabi Pro Beauty&apos;s authorized
            booking provider.
          </p>
        </section>

        <section className="bg-surface-card border border-outline rounded-DEFAULT divide-y divide-outline">
          <div className="p-4 flex items-center justify-between gap-4">
            <span className="font-label text-label-sm text-on-surface-muted uppercase tracking-wider">
              SERVICE
            </span>
            <span className="font-headline text-headline-sm text-on-surface text-right">
              {booking.serviceName}
            </span>
          </div>
          <div className="p-4 flex items-center justify-between gap-4">
            <span className="font-label text-label-sm text-on-surface-muted uppercase tracking-wider">
              STYLIST
            </span>
            <span className="font-title text-body-md font-semibold text-on-surface text-right">
              {booking.stylistName}
            </span>
          </div>
          <div className="p-4 flex items-center justify-between gap-4">
            <span className="font-label text-label-sm text-on-surface-muted uppercase tracking-wider">
              DATE &amp; TIME
            </span>
            <span className="font-body text-body-md text-on-surface text-right tabular-nums">
              {booking.dateLabel} · {booking.timeSlot}
            </span>
          </div>
          <div className="p-4 flex items-start justify-between gap-4">
            <span className="font-label text-label-sm text-on-surface-muted uppercase tracking-wider">
              GUEST
            </span>
            <div className="text-right">
              <p className="font-title text-body-md font-semibold text-on-surface">
                {booking.fullName}
              </p>
              <p className="font-body text-body-sm text-on-surface-muted">{booking.email}</p>
              <p className="font-body text-body-sm text-on-surface-muted">{booking.phone}</p>
            </div>
          </div>
          <div className="p-4 flex items-center justify-between gap-4">
            <span className="font-label text-label-sm text-on-surface-muted uppercase tracking-wider">
              STUDIO
            </span>
            <span className="font-body text-body-sm text-on-surface text-right">
              222 E 34th St #19, New York, NY 10016
            </span>
          </div>
        </section>

        <div className="flex flex-col gap-3 pt-1">
          <button
            type="button"
            onClick={handleConfirm}
            className="w-full py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-secondary transition-colors duration-state-change"
          >
            CONFIRM BOOKING
          </button>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleAddToCalendar}
              className="py-3 px-3 rounded-sm bg-surface-card border border-outline text-on-surface font-label text-label-sm uppercase tracking-wider flex items-center justify-center gap-1.5 hover:border-champagne-gold transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-gold-text text-[17px]" aria-hidden="true">
                event
              </span>
              <span>ADD TO CALENDAR</span>
            </button>
            <Link
              to="/location"
              className="py-3 px-3 rounded-sm bg-surface-card border border-outline text-on-surface font-label text-label-sm uppercase tracking-wider flex items-center justify-center gap-1.5 hover:border-champagne-gold transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-gold-text text-[17px]" aria-hidden="true">
                directions
              </span>
              <span>GET DIRECTIONS</span>
            </Link>
          </div>

          <Link
            to="/home"
            className="text-center font-label text-label-sm text-on-surface-muted uppercase tracking-widest py-2 hover:text-on-surface"
          >
            RETURN HOME
          </Link>
        </div>
      </main>
    </div>
  )
}
