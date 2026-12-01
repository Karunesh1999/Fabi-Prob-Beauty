import React, { useRef } from 'react'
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

const PREFERENCE_PRESETS = [
  'Warm caramel tone, sensitive scalp',
  'Cool ash blonde, bond protection',
  'Natural brunette gloss, low maintenance',
  'Fragrance-free products preferred',
]

export const BookDetailsScreen: React.FC = () => {
  const navigate = useNavigate()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { booking, updateBooking } = useBooking()

  const canContinue =
    booking.fullName.trim().length > 0 &&
    booking.email.trim().length > 0 &&
    booking.phone.trim().length > 0 &&
    booking.agreedToPolicy

  return (
    <div className="min-h-screen w-full max-w-[390px] mx-auto bg-surface flex flex-col border-x border-outline/40 relative pb-24">
      <ScreenHeader title="Your Details" backTo="/book-datetime" />

      <div className="px-page-margin pt-4 pb-3 border-b border-outline/60 bg-surface">
        <div className="flex items-center justify-between text-label-sm uppercase tracking-wider mb-1.5">
          <span className="text-gold-text font-semibold">STEP 4 OF 5 — YOUR DETAILS</span>
          <span className="text-on-surface-muted tabular-nums">80%</span>
        </div>
        <div className="w-full h-1 bg-outline rounded-full overflow-hidden">
          <div className="h-full bg-champagne-gold w-4/5 transition-all duration-state-change" />
        </div>
      </div>

      <main className="px-page-margin pt-5 flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="fullName"
            className="font-label text-label-sm text-on-surface uppercase tracking-wider"
          >
            FULL NAME <span className="text-gold-text">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            value={booking.fullName}
            onChange={(e) => updateBooking({ fullName: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-sm bg-surface-card border border-outline text-body-md text-on-surface focus:border-champagne-gold focus:ring-1 focus:ring-champagne-gold focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="email"
            className="font-label text-label-sm text-on-surface uppercase tracking-wider"
          >
            EMAIL ADDRESS <span className="text-gold-text">*</span>
          </label>
          <input
            id="email"
            type="email"
            value={booking.email}
            onChange={(e) => updateBooking({ email: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-sm bg-surface-card border border-outline text-body-md text-on-surface focus:border-champagne-gold focus:ring-1 focus:ring-champagne-gold focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="phone"
            className="font-label text-label-sm text-on-surface uppercase tracking-wider"
          >
            PHONE NUMBER <span className="text-gold-text">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            value={booking.phone}
            onChange={(e) => updateBooking({ phone: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-sm bg-surface-card border border-outline text-body-md text-on-surface focus:border-champagne-gold focus:ring-1 focus:ring-champagne-gold focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="font-label text-label-sm text-on-surface uppercase tracking-wider">
            HAIR &amp; BEAUTY PREFERENCES <span className="text-on-surface-muted">(OPTIONAL)</span>
          </label>
          <Select
            value={booking.preferences}
            onValueChange={(val) => updateBooking({ preferences: val })}
          >
            <SelectTrigger aria-label="Select hair and beauty preferences">
              <SelectValue placeholder="e.g., Warm caramel tone, sensitive scalp" />
            </SelectTrigger>
            <SelectContent>
              {PREFERENCE_PRESETS.map((preset) => (
                <SelectItem key={preset} value={preset}>
                  {preset}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="notes"
            className="font-label text-label-sm text-on-surface uppercase tracking-wider"
          >
            ADDITIONAL NOTES
          </label>
          <textarea
            id="notes"
            rows={3}
            value={booking.notes}
            onChange={(e) => updateBooking({ notes: e.target.value })}
            placeholder="Share recent color history or styling goals..."
            className="w-full px-3.5 py-2.5 rounded-sm bg-surface-card border border-outline text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-champagne-gold focus:ring-1 focus:ring-champagne-gold focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="font-label text-label-sm text-on-surface uppercase tracking-wider">
            INSPIRATION PHOTO <span className="text-on-surface-muted">(OPTIONAL)</span>
          </span>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) updateBooking({ inspirationFileName: file.name })
            }}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full py-3.5 px-4 rounded-sm border border-dashed border-champagne-gold bg-surface-card flex items-center justify-center gap-2 text-body-sm text-on-surface-muted hover:bg-surface-container transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-gold-text text-[18px]" aria-hidden="true">
              add_photo_alternate
            </span>
            <span>
              {booking.inspirationFileName
                ? booking.inspirationFileName
                : 'Upload reference photo'}
            </span>
          </button>
        </div>

        <label className="flex items-start gap-2.5 pt-1 cursor-pointer">
          <input
            type="checkbox"
            checked={booking.agreedToPolicy}
            onChange={(e) => updateBooking({ agreedToPolicy: e.target.checked })}
            className="mt-0.5 rounded-sm border-outline text-primary focus:ring-champagne-gold"
          />
          <span className="font-body text-body-sm text-on-surface-muted">
            I agree to the Fabi Pro Beauty{' '}
            <span className="underline text-on-surface">Privacy Policy</span> and appointment{' '}
            <span className="underline text-on-surface">Cancellation Policy</span>.
          </span>
        </label>
      </main>

      <div className="fixed bottom-0 inset-x-0 max-w-[390px] mx-auto bg-surface-card border-t border-outline px-page-margin py-3 z-30 flex items-center gap-3">
        <button
          type="button"
          onClick={() => navigate('/book-datetime')}
          className="px-5 py-3.5 rounded-sm border border-outline bg-surface-card text-on-surface font-label text-label-lg uppercase tracking-wider hover:border-champagne-gold transition-colors duration-state-change"
        >
          BACK
        </button>
        <button
          type="button"
          disabled={!canContinue}
          onClick={() => navigate('/book-review')}
          className="flex-1 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-secondary disabled:opacity-50 transition-colors duration-state-change"
        >
          CONTINUE
        </button>
      </div>
    </div>
  )
}
