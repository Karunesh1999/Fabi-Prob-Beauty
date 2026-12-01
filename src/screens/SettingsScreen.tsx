import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ScreenHeader } from '../components/ScreenHeader'
import { Switch } from '../components/ui/switch'
import { useBooking } from '../context/BookingContext'

export const SettingsScreen: React.FC = () => {
  const navigate = useNavigate()
  const { appointmentReminders, setAppointmentReminders } = useBooking()

  return (
    <div className="min-h-screen w-full max-w-[390px] mx-auto bg-surface flex flex-col border-x border-outline/40 relative pb-12">
      <ScreenHeader title="Settings" backTo="/profile" />

      <main className="px-page-margin pt-5 flex flex-col gap-5">
        <section className="bg-surface-card border border-outline rounded-DEFAULT divide-y divide-outline">
          <Link
            to="/book-details"
            className="px-4 py-3.5 flex items-center justify-between hover:bg-surface-container/40 transition-colors duration-state-change"
          >
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-gold-text text-[20px]" aria-hidden="true">
                badge
              </span>
              <span className="font-body text-body-md text-on-surface">Personal Information</span>
            </div>
            <span className="material-symbols-outlined text-on-surface-muted text-[18px]" aria-hidden="true">
              chevron_right
            </span>
          </Link>

          <div className="px-4 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-gold-text text-[20px]" aria-hidden="true">
                notifications_active
              </span>
              <label htmlFor="reminders-switch" className="font-body text-body-md text-on-surface cursor-pointer">
                Appointment Reminders
              </label>
            </div>
            <Switch
              id="reminders-switch"
              checked={appointmentReminders}
              onCheckedChange={setAppointmentReminders}
              aria-label="Toggle appointment reminders"
            />
          </div>

          <button
            type="button"
            onClick={() => navigate('/profile')}
            className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-surface-container/40 transition-colors duration-state-change"
          >
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-gold-text text-[20px]" aria-hidden="true">
                lock
              </span>
              <span className="font-body text-body-md text-on-surface">Privacy Settings</span>
            </div>
            <span className="material-symbols-outlined text-on-surface-muted text-[18px]" aria-hidden="true">
              chevron_right
            </span>
          </button>
        </section>

        <section className="bg-surface-card border border-outline rounded-DEFAULT divide-y divide-outline">
          <Link
            to="/about"
            className="px-4 py-3.5 flex items-center justify-between hover:bg-surface-container/40 transition-colors duration-state-change"
          >
            <span className="font-body text-body-md text-on-surface">Terms of Service</span>
            <span className="material-symbols-outlined text-on-surface-muted text-[18px]" aria-hidden="true">
              chevron_right
            </span>
          </Link>
          <Link
            to="/about"
            className="px-4 py-3.5 flex items-center justify-between hover:bg-surface-container/40 transition-colors duration-state-change"
          >
            <span className="font-body text-body-md text-on-surface">Cancellation Policy</span>
            <span className="material-symbols-outlined text-on-surface-muted text-[18px]" aria-hidden="true">
              chevron_right
            </span>
          </Link>
          <Link
            to="/location"
            className="px-4 py-3.5 flex items-center justify-between hover:bg-surface-container/40 transition-colors duration-state-change"
          >
            <span className="font-body text-body-md text-on-surface">Contact Support</span>
            <span className="material-symbols-outlined text-on-surface-muted text-[18px]" aria-hidden="true">
              chevron_right
            </span>
          </Link>
        </section>

        <p className="text-center font-body text-body-sm text-on-surface-muted">
          Fabi Pro Beauty · App Version 1.0.0
        </p>

        <button
          type="button"
          onClick={() => navigate('/welcome')}
          className="w-full py-3.5 rounded-sm bg-surface-card border border-outline text-error font-label text-label-lg uppercase tracking-wider hover:bg-surface-container transition-colors duration-state-change"
        >
          LOG OUT
        </button>
      </main>
    </div>
  )
}
