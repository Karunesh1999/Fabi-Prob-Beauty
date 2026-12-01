import React from 'react'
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

const MONTHS = [
  { value: '10', label: 'November 2026', short: 'Nov' },
  { value: '11', label: 'December 2026', short: 'Dec' },
  { value: '12', label: 'January 2027', short: 'Jan' },
]

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

const CALENDAR_DAYS = [
  { day: 29, muted: true },
  { day: 30, muted: true },
  { day: 1, muted: false },
  { day: 2, muted: false },
  { day: 3, muted: false },
  { day: 4, muted: false },
  { day: 5, muted: false },
  { day: 6, muted: false },
  { day: 7, muted: false },
  { day: 8, muted: false },
  { day: 9, muted: false },
  { day: 10, muted: false },
  { day: 11, muted: false },
  { day: 12, muted: false },
]

const TIME_GROUPS = [
  {
    label: 'MORNING',
    slots: [
      { time: '9:30 AM', available: true },
      { time: '10:30 AM', available: true },
      { time: '11:30 AM', available: false },
    ],
  },
  {
    label: 'AFTERNOON',
    slots: [
      { time: '1:00 PM', available: true },
      { time: '2:30 PM', available: true },
      { time: '4:00 PM', available: true },
    ],
  },
  {
    label: 'EVENING',
    slots: [
      { time: '5:30 PM', available: true },
      { time: '6:15 PM', available: false },
    ],
  },
]

export const BookDateTimeScreen: React.FC = () => {
  const navigate = useNavigate()
  const { booking, updateBooking } = useBooking()

  const currentMonth = MONTHS.find((m) => Number(m.value) === booking.monthIndex) ?? MONTHS[1]

  const handleMonthChange = (val: string) => {
    const m = MONTHS.find((item) => item.value === val) ?? MONTHS[1]
    const year = m.label.split(' ')[1]
    updateBooking({
      monthIndex: Number(val),
      dateLabel: `${m.short} ${booking.dateDay}, ${year}`,
    })
  }

  const handleDaySelect = (day: number) => {
    const year = currentMonth.label.split(' ')[1]
    updateBooking({
      dateDay: day,
      dateLabel: `${currentMonth.short} ${day}, ${year}`,
    })
  }

  return (
    <div className="min-h-screen w-full max-w-[390px] mx-auto bg-surface flex flex-col border-x border-outline/40 relative pb-24">
      <ScreenHeader title="Select Date & Time" backTo="/book-stylist" />

      <div className="px-page-margin pt-4 pb-3 border-b border-outline/60 bg-surface">
        <div className="flex items-center justify-between text-label-sm uppercase tracking-wider mb-1.5">
          <span className="text-gold-text font-semibold">STEP 3 OF 5 — DATE &amp; TIME</span>
          <span className="text-on-surface-muted tabular-nums">60%</span>
        </div>
        <div className="w-full h-1 bg-outline rounded-full overflow-hidden">
          <div className="h-full bg-champagne-gold w-3/5 transition-all duration-state-change" />
        </div>
      </div>

      <main className="px-page-margin pt-5 flex flex-col gap-5">
        {/* Calendar Card */}
        <section className="bg-surface-card border border-outline rounded-DEFAULT p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              aria-label="Previous month"
              onClick={() => {
                const idx = MONTHS.findIndex((m) => m.value === currentMonth.value)
                if (idx > 0) handleMonthChange(MONTHS[idx - 1].value)
              }}
              className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                chevron_left
              </span>
            </button>

            <div className="w-44">
              <Select value={currentMonth.value} onValueChange={handleMonthChange}>
                <SelectTrigger className="h-9 border-0 bg-transparent justify-center font-headline text-headline-sm text-on-surface focus:ring-0">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {MONTHS.map((m) => (
                    <SelectItem key={m.value} value={m.value}>
                      {m.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <button
              type="button"
              aria-label="Next month"
              onClick={() => {
                const idx = MONTHS.findIndex((m) => m.value === currentMonth.value)
                if (idx < MONTHS.length - 1) handleMonthChange(MONTHS[idx + 1].value)
              }}
              className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </div>

          <div className="grid grid-cols-7 text-center text-label-sm text-on-surface-muted font-medium">
            {WEEKDAYS.map((d) => (
              <span key={d} className="py-1">
                {d}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-y-1.5 text-center">
            {CALENDAR_DAYS.map((item) => {
              const selected = !item.muted && booking.dateDay === item.day
              return (
                <button
                  key={`${item.muted ? 'm' : 'c'}-${item.day}`}
                  type="button"
                  disabled={item.muted}
                  onClick={() => handleDaySelect(item.day)}
                  className={`mx-auto w-9 h-8 rounded-full flex items-center justify-center text-body-sm tabular-nums transition-colors duration-state-change ${
                    item.muted
                      ? 'text-muted-text/50 cursor-default'
                      : selected
                      ? 'bg-primary text-on-primary font-semibold'
                      : 'text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {item.day}
                </button>
              )
            })}
          </div>

          <p className="text-center font-body text-body-sm text-on-surface-muted pt-1 border-t border-outline/60">
            Studio Hours: Every Day, 9:00 AM – 7:00 PM
          </p>
        </section>

        {/* Time Slot Groups */}
        <section className="flex flex-col gap-4">
          {TIME_GROUPS.map((group) => (
            <div key={group.label} className="flex flex-col gap-2">
              <h2 className="font-label text-label-sm text-on-surface-muted uppercase tracking-wider">
                {group.label}
              </h2>
              <div className="grid grid-cols-3 gap-2.5">
                {group.slots.map((slot) => {
                  const selected = booking.timeSlot === slot.time
                  return (
                    <button
                      key={slot.time}
                      type="button"
                      disabled={!slot.available}
                      onClick={() => updateBooking({ timeSlot: slot.time })}
                      className={`py-2.5 px-2 rounded-sm border text-body-sm font-medium tabular-nums transition-colors duration-state-change ${
                        !slot.available
                          ? 'bg-surface-container/70 border-outline text-muted-text line-through cursor-not-allowed'
                          : selected
                          ? 'bg-primary border-primary text-on-primary'
                          : 'bg-surface-card border-outline text-on-surface hover:border-champagne-gold'
                      }`}
                    >
                      {slot.time}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </section>
      </main>

      <div className="fixed bottom-0 inset-x-0 max-w-[390px] mx-auto bg-surface-card border-t border-outline px-page-margin py-3 z-30 flex items-center gap-3">
        <button
          type="button"
          onClick={() => navigate('/book-stylist')}
          className="px-5 py-3.5 rounded-sm border border-outline bg-surface-card text-on-surface font-label text-label-lg uppercase tracking-wider hover:border-champagne-gold transition-colors duration-state-change"
        >
          BACK
        </button>
        <button
          type="button"
          onClick={() => navigate('/book-details')}
          className="flex-1 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-secondary transition-colors duration-state-change"
        >
          CONTINUE
        </button>
      </div>
    </div>
  )
}
