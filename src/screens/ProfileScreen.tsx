import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BottomNav } from '../components/BottomNav'
import { useBooking } from '../context/BookingContext'

const GROUP_1 = [
  { icon: 'calendar_month', label: 'My Appointments', to: '/appointments' },
  { icon: 'history', label: 'Booking History', to: '/appointments' },
  { icon: 'favorite_border', label: 'Favorite Services', to: '/services' },
  { icon: 'bookmark_border', label: 'Saved Gallery Images', to: '/gallery' },
]

const GROUP_2 = [
  { icon: 'notifications_none', label: 'Notifications', to: '/settings' },
  { icon: 'storefront', label: 'Contact Salon', to: '/location' },
  { icon: 'verified_user', label: 'Privacy, Terms & Cancellation', to: '/settings' },
]

export const ProfileScreen: React.FC = () => {
  const navigate = useNavigate()
  const { booking } = useBooking()

  const initials = booking.fullName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="min-h-screen w-full max-w-[390px] mx-auto bg-surface flex flex-col border-x border-outline/40 relative pb-24">
      <header className="px-page-margin pt-6 pb-4 flex items-center justify-between bg-surface border-b border-outline/60">
        <h1 className="font-headline text-headline-lg-mobile text-on-surface">Profile</h1>
        <Link
          to="/settings"
          aria-label="Settings"
          className="w-9 h-9 rounded-full border border-outline bg-surface-card flex items-center justify-center text-on-surface hover:border-champagne-gold transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
            settings
          </span>
        </Link>
      </header>

      <main className="px-page-margin pt-5 flex flex-col gap-5">
        <section className="bg-surface-card border border-outline rounded-DEFAULT p-4 flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-full bg-surface-container border border-soft-gold flex items-center justify-center shrink-0">
            <span className="font-headline text-headline-md text-gold-text">{initials}</span>
          </div>
          <div className="min-w-0">
            <h2 className="font-headline text-headline-md text-on-surface truncate">
              {booking.fullName}
            </h2>
            <p className="font-body text-body-sm text-on-surface-muted truncate">{booking.email}</p>
            <p className="font-body text-body-sm text-on-surface-muted">{booking.phone}</p>
          </div>
        </section>

        <section className="bg-surface-card border border-outline rounded-DEFAULT divide-y divide-outline">
          {GROUP_1.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="px-4 py-3.5 flex items-center justify-between hover:bg-surface-container/40 transition-colors duration-state-change"
            >
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-gold-text text-[20px]" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="font-body text-body-md text-on-surface">{item.label}</span>
              </div>
              <span className="material-symbols-outlined text-on-surface-muted text-[18px]" aria-hidden="true">
                chevron_right
              </span>
            </Link>
          ))}
        </section>

        <section className="bg-surface-card border border-outline rounded-DEFAULT divide-y divide-outline">
          {GROUP_2.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="px-4 py-3.5 flex items-center justify-between hover:bg-surface-container/40 transition-colors duration-state-change"
            >
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-gold-text text-[20px]" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="font-body text-body-md text-on-surface">{item.label}</span>
              </div>
              <span className="material-symbols-outlined text-on-surface-muted text-[18px]" aria-hidden="true">
                chevron_right
              </span>
            </Link>
          ))}
        </section>

        <button
          type="button"
          onClick={() => navigate('/welcome')}
          className="w-full py-3.5 rounded-sm bg-surface-card border border-outline text-error font-label text-label-lg uppercase tracking-wider hover:bg-surface-container transition-colors duration-state-change"
        >
          LOG OUT
        </button>
      </main>

      <BottomNav />
    </div>
  )
}
