import React from 'react'
import { Link } from 'react-router-dom'
import { ScreenHeader } from '../components/ScreenHeader'
import { IMAGES } from '../data/salonData'

export const TeamStylistsScreen: React.FC = () => {
  return (
    <div className="min-h-screen w-full max-w-[390px] mx-auto bg-surface flex flex-col border-x border-outline/40 relative pb-12">
      <ScreenHeader title="Our Stylists" backTo="/about" />

      <main className="px-page-margin pt-5 flex flex-col gap-5">
        <article className="bg-surface-card border border-champagne-gold rounded-DEFAULT overflow-hidden">
          <div className="p-5 flex flex-col items-center text-center gap-3">
            <img
              src={IMAGES.fabiPortrait}
              alt="Fabi — Founder & Master Stylist"
              className="w-28 h-28 rounded-full object-cover border-2 border-champagne-gold"
            />
            <div>
              <span className="font-label text-label-sm text-gold-text uppercase tracking-widest">
                Founder &amp; Master Stylist
              </span>
              <h2 className="font-headline text-headline-md text-on-surface mt-0.5">Fabi</h2>
              <p className="font-body text-body-sm text-on-surface-muted mt-1">
                Specialization: Balayage, Hair Extensions, Keratin Treatments &amp; Precision Cuts
              </p>
            </div>
            <Link
              to="/book-stylist"
              className="w-full mt-1 inline-flex items-center justify-center px-5 py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-secondary transition-colors duration-state-change"
            >
              <span>Book With Fabi</span>
            </Link>
          </div>
        </article>

        <article className="bg-surface-card border border-outline rounded-DEFAULT p-5 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-surface-container border border-outline flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-gold-text text-[26px]" aria-hidden="true">
              person
            </span>
          </div>
          <div className="flex-1 flex flex-col gap-1">
            <h3 className="font-headline text-headline-sm text-on-surface">
              [Senior Colorist — Salon Team]
            </h3>
            <p className="font-body text-body-sm text-on-surface-muted">
              Verified salon team profile placeholder · Color &amp; Highlights
            </p>
            <Link
              to="/book-stylist"
              className="self-start mt-1 font-label text-label-sm text-gold-text uppercase tracking-wider border-b border-champagne-gold pb-0.5"
            >
              Book With Stylist
            </Link>
          </div>
        </article>

        <article className="bg-surface-card border border-outline rounded-DEFAULT p-5 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-surface-container border border-outline flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-gold-text text-[26px]" aria-hidden="true">
              person
            </span>
          </div>
          <div className="flex-1 flex flex-col gap-1">
            <h3 className="font-headline text-headline-sm text-on-surface">
              [Styling &amp; Beauty Specialist]
            </h3>
            <p className="font-body text-body-sm text-on-surface-muted">
              Verified salon team profile placeholder · Bridal &amp; Makeup
            </p>
            <Link
              to="/book-stylist"
              className="self-start mt-1 font-label text-label-sm text-gold-text uppercase tracking-wider border-b border-champagne-gold pb-0.5"
            >
              Book With Stylist
            </Link>
          </div>
        </article>
      </main>
    </div>
  )
}
