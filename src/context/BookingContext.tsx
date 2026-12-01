import React, { createContext, useContext, useState } from 'react'

export interface BookingState {
  serviceId: string
  serviceName: string
  stylistId: string
  stylistName: string
  dateLabel: string
  dateDay: number
  monthIndex: number
  timeSlot: string
  fullName: string
  email: string
  phone: string
  preferences: string
  notes: string
  inspirationFileName: string
  agreedToPolicy: boolean
}

export interface AppointmentItem {
  id: string
  status: 'REQUESTED' | 'COMPLETED'
  serviceName: string
  stylistName: string
  dateTimeLabel: string
  location: string
}

interface BookingContextValue {
  booking: BookingState
  updateBooking: (patch: Partial<BookingState>) => void
  appointments: AppointmentItem[]
  confirmBooking: () => void
  appointmentReminders: boolean
  setAppointmentReminders: (val: boolean) => void
}

const DEFAULT_BOOKING: BookingState = {
  serviceId: 'balayage',
  serviceName: 'Custom Balayage',
  stylistId: 'fabi',
  stylistName: 'Fabi',
  dateLabel: 'Dec 8, 2026',
  dateDay: 8,
  monthIndex: 11,
  timeSlot: '10:30 AM',
  fullName: 'Camila Mendes',
  email: 'camila.mendes@nycmail.com',
  phone: '+1 (212) 555-0148',
  preferences: '',
  notes: '',
  inspirationFileName: '',
  agreedToPolicy: true,
}

const INITIAL_APPOINTMENTS: AppointmentItem[] = [
  {
    id: 'apt-1',
    status: 'REQUESTED',
    serviceName: 'Custom Balayage',
    stylistName: 'Fabi',
    dateTimeLabel: 'Dec 8, 2026 · 10:30 AM',
    location: '222 E 34th St #19, NYC',
  },
]

const BookingContext = createContext<BookingContextValue | null>(null)

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [booking, setBooking] = useState<BookingState>(DEFAULT_BOOKING)
  const [appointments, setAppointments] = useState<AppointmentItem[]>(INITIAL_APPOINTMENTS)
  const [appointmentReminders, setAppointmentReminders] = useState<boolean>(true)

  const updateBooking = (patch: Partial<BookingState>) => {
    setBooking((prev) => ({ ...prev, ...patch }))
  }

  const confirmBooking = () => {
    const newApt: AppointmentItem = {
      id: `apt-${Date.now()}`,
      status: 'REQUESTED',
      serviceName: booking.serviceName,
      stylistName: booking.stylistName,
      dateTimeLabel: `${booking.dateLabel} · ${booking.timeSlot}`,
      location: '222 E 34th St #19, NYC',
    }
    setAppointments((prev) => [newApt, ...prev])
  }

  return (
    <BookingContext.Provider
      value={{
        booking,
        updateBooking,
        appointments,
        confirmBooking,
        appointmentReminders,
        setAppointmentReminders,
      }}
    >
      {children}
    </BookingContext.Provider>
  )
}

export function useBooking() {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error('useBooking must be used within BookingProvider')
  return ctx
}
