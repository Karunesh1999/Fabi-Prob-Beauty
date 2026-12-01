import React from 'react'
import { ScreenHeader } from '../components/ScreenHeader'
import { IMAGES, STUDIO_INFO } from '../data/salonData'

export const LocationContactScreen: React.FC = () => {
  const mapsUrl =
    'https://www.google.com/maps/search/?api=1&query=222+E+34th+St+%2319+New+York+NY+10016'

  return (
    <div className="min-h-screen w-full max-w-[390px] mx-auto bg-surface flex flex-col border-x border-outline/40 relative pb-12">
      <ScreenHeader title="Visit Our Studio" backTo="/home" />

      <main className="px-page-margin pt-5 flex flex-col gap-5">
        <div className="rounded-DEFAULT overflow-hidden border border-outline aspect-[4/3]">
          <img
            src={IMAGES.salonInterior}
            alt="Fabi Pro Beauty Studio Interior"
            className="w-full h-full object-cover"
          />
        </div>

        <article className="bg-surface-card border border-outline rounded-DEFAULT p-5 flex flex-col gap-4">
          <div>
            <span className="font-label text-label-sm text-gold-text uppercase tracking-widest">
              {STUDIO_INFO.neighborhood}
            </span>
            <h2 className="font-headline text-headline-md text-on-surface mt-0.5">
              {STUDIO_INFO.name}
            </h2>
          </div>

          <div className="flex flex-col gap-3 text-body-md text-on-surface">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-gold-text text-[20px] mt-0.5" aria-hidden="true">
                location_on
              </span>
              <div>
                <p className="font-medium">{STUDIO_INFO.addressLine1}</p>
                <p className="text-on-surface-muted text-body-sm">{STUDIO_INFO.addressLine2}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-gold-text text-[20px]" aria-hidden="true">
                call
              </span>
              <span>{STUDIO_INFO.phoneDisplay}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-gold-text text-[20px]" aria-hidden="true">
                schedule
              </span>
              <span>{STUDIO_INFO.hours}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-gold-text text-[20px]" aria-hidden="true">
                mail
              </span>
              <span>{STUDIO_INFO.email}</span>
            </div>
          </div>
        </article>

        <a
          href={mapsUrl}
          target="_blank"
          rel="noreferrer"
          className="rounded-DEFAULT overflow-hidden border border-outline bg-surface-container relative block hover:border-champagne-gold transition-colors duration-state-change"
        >
          <img
            src={IMAGES.studioMap}
            alt="Midtown Manhattan map near E 34th St"
            className="w-full h-40 object-cover"
          />
          <div className="px-3.5 py-2.5 bg-surface-card border-t border-outline flex items-center justify-between">
            <span className="font-body text-body-sm text-on-surface-muted">
              Murray Hill · Near 34th St
            </span>
            <span className="font-label text-label-sm text-gold-text uppercase tracking-wider">
              Open Maps →
            </span>
          </div>
        </a>

        <div className="flex flex-col gap-3">
          <a
            href={mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-secondary transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              directions
            </span>
            <span>Get Directions</span>
          </a>
          <div className="grid grid-cols-2 gap-3">
            <a
              href={STUDIO_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-sm bg-surface-card border border-champagne-gold text-on-surface font-label text-label-lg uppercase tracking-wider hover:bg-surface-container transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[17px] text-gold-text" aria-hidden="true">
                call
              </span>
              <span>Call Now</span>
            </a>
            <a
              href={`mailto:${STUDIO_INFO.email}`}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-sm bg-surface-card border border-outline text-on-surface font-label text-label-lg uppercase tracking-wider hover:border-champagne-gold transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[17px] text-gold-text" aria-hidden="true">
                chat_bubble_outline
              </span>
              <span>Contact Us</span>
            </a>
          </div>
        </div>
      </main>
    </div>
  )
}
