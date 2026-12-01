import React from 'react'
import { Link } from 'react-router-dom'
import { ScreenHeader } from '../components/ScreenHeader'
import { IMAGES } from '../data/salonData'

const REASONS = [
  'Personalized NYC-quality artistry tailored to your texture and goals.',
  'Stylists trained in global trends and advanced color & extension techniques.',
  'Relaxing, modern Midtown Manhattan environment at 222 E 34th St.',
  'Specialized expertise in Balayage, Extensions, and Keratin Treatments.',
]

export const AboutUsScreen: React.FC = () => {
  return (
    <div className="min-h-screen w-full max-w-[390px] mx-auto bg-surface flex flex-col border-x border-outline/40 relative pb-12">
      <ScreenHeader title="Our Story" backTo="/home" />

      <main className="flex flex-col gap-6">
        <section className="px-page-margin pt-4">
          <div className="rounded-DEFAULT overflow-hidden border border-outline aspect-[4/3]">
            <img
              src={IMAGES.salonInterior}
              alt="Fabi Pro Beauty Midtown Manhattan Studio"
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        <section className="px-page-margin flex flex-col gap-3">
          <span className="font-label text-label-sm text-gold-text uppercase tracking-widest">
            About Fabi Pro Beauty
          </span>
          <h1 className="font-headline text-headline-lg-mobile text-on-surface">
            Brazilian Roots, New York Precision.
          </h1>
          <p className="font-body text-body-md text-on-surface-muted text-pretty">
            Fabi Pro Beauty blends Brazilian warmth with Midtown Manhattan sophistication. Every
            appointment begins with an unhurried consultation focused on hair health, lifestyle, and
            lasting confidence.
          </p>
        </section>

        <section className="px-page-margin">
          <div className="bg-surface-container border border-soft-gold rounded-DEFAULT p-4 flex items-center gap-3">
            <span className="material-symbols-outlined text-gold-text text-[28px]" aria-hidden="true">
              workspace_premium
            </span>
            <div>
              <p className="font-headline text-headline-sm text-on-surface">
                Evergreen Award Winner 2025
              </p>
              <p className="font-body text-body-sm text-on-surface-muted">
                Recognized for excellence in Manhattan hair artistry
              </p>
            </div>
          </div>
        </section>

        <section className="px-page-margin flex flex-col gap-3">
          <h2 className="font-headline text-headline-md text-on-surface">
            Why Choose Fabi Pro Beauty
          </h2>
          <div className="bg-surface-card border border-outline rounded-DEFAULT divide-y divide-outline">
            {REASONS.map((reason) => (
              <div key={reason} className="p-4 flex items-start gap-3">
                <span className="material-symbols-outlined text-gold-text text-[20px] mt-0.5" aria-hidden="true">
                  verified
                </span>
                <p className="font-body text-body-md text-on-surface">{reason}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="px-page-margin pt-1">
          <Link
            to="/team"
            className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-secondary transition-colors duration-state-change"
          >
            <span>Meet The Team</span>
          </Link>
        </section>
      </main>
    </div>
  )
}
