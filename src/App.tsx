import React from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import DesktopDeviceFrame from './components/DesktopDeviceFrame'
import { BookingProvider } from './context/BookingContext'
import { SplashScreen } from './screens/SplashScreen'
import { WelcomeScreen } from './screens/WelcomeScreen'
import { HomeScreen } from './screens/HomeScreen'
import { ServicesScreen } from './screens/ServicesScreen'
import { ServiceDetailsScreen } from './screens/ServiceDetailsScreen'
import { PricesMenuScreen } from './screens/PricesMenuScreen'
import { TransformationsScreen } from './screens/TransformationsScreen'
import { GalleryScreen } from './screens/GalleryScreen'
import { ExpertiseScreen } from './screens/ExpertiseScreen'
import { AboutUsScreen } from './screens/AboutUsScreen'
import { TeamStylistsScreen } from './screens/TeamStylistsScreen'
import { ReviewsScreen } from './screens/ReviewsScreen'
import { BlogListingScreen } from './screens/BlogListingScreen'
import { BlogDetailScreen } from './screens/BlogDetailScreen'
import { LocationContactScreen } from './screens/LocationContactScreen'
import { BookServiceScreen } from './screens/BookServiceScreen'
import { BookStylistScreen } from './screens/BookStylistScreen'
import { BookDateTimeScreen } from './screens/BookDateTimeScreen'
import { BookDetailsScreen } from './screens/BookDetailsScreen'
import { BookReviewScreen } from './screens/BookReviewScreen'
import { AppointmentsScreen } from './screens/AppointmentsScreen'
import { ProfileScreen } from './screens/ProfileScreen'
import { SettingsScreen } from './screens/SettingsScreen'

export const App: React.FC = () => {
  return (
    <DesktopDeviceFrame>
      <BookingProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<SplashScreen />} />
            <Route path="/welcome" element={<WelcomeScreen />} />
            <Route path="/home" element={<HomeScreen />} />
            <Route path="/services" element={<ServicesScreen />} />
            <Route path="/services/:id" element={<ServiceDetailsScreen />} />
            <Route path="/prices" element={<PricesMenuScreen />} />
            <Route path="/transformations" element={<TransformationsScreen />} />
            <Route path="/gallery" element={<GalleryScreen />} />
            <Route path="/expertise" element={<ExpertiseScreen />} />
            <Route path="/about" element={<AboutUsScreen />} />
            <Route path="/team" element={<TeamStylistsScreen />} />
            <Route path="/reviews" element={<ReviewsScreen />} />
            <Route path="/journal" element={<BlogListingScreen />} />
            <Route path="/journal/:id" element={<BlogDetailScreen />} />
            <Route path="/location" element={<LocationContactScreen />} />
            <Route path="/book" element={<BookServiceScreen />} />
            <Route path="/book-stylist" element={<BookStylistScreen />} />
            <Route path="/book-datetime" element={<BookDateTimeScreen />} />
            <Route path="/book-details" element={<BookDetailsScreen />} />
            <Route path="/book-review" element={<BookReviewScreen />} />
            <Route path="/appointments" element={<AppointmentsScreen />} />
            <Route path="/profile" element={<ProfileScreen />} />
            <Route path="/settings" element={<SettingsScreen />} />
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>
        </BrowserRouter>
      </BookingProvider>
    </DesktopDeviceFrame>
  )
}

export default App
