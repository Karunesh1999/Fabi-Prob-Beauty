import React from 'react'
import { ScreenHeader } from '../components/ScreenHeader'
import { REVIEWS } from '../data/salonData'

export const ReviewsScreen: React.FC = () => {
  return (
    <div className="min-h-screen w-full max-w-[390px] mx-auto bg-surface flex flex-col border-x border-outline/40 relative pb-12">
      <ScreenHeader title="Client Love" backTo="/home" />

      <main className="px-page-margin pt-6 flex flex-col gap-6">
        <section className="bg-surface-container border border-soft-gold rounded-DEFAULT p-6 text-center flex flex-col items-center gap-2">
          <span className="font-headline text-display-lg-mobile text-on-surface tabular-nums">
            5.0
          </span>
          <div className="flex items-center gap-1 text-gold-text">
            {Array.from({ length: 5 }).map((_, i) => (
              <span
                key={i}
                className="material-symbols-outlined text-[20px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                star
              </span>
            ))}
          </div>
          <h1 className="font-headline text-headline-md text-on-surface mt-1">
            Real Experiences. Beautiful Transformations.
          </h1>
          <p className="font-label text-label-sm text-on-surface-muted uppercase tracking-widest">
            Verified Google &amp; Yelp Reviews
          </p>
        </section>

        <section className="flex flex-col gap-4">
          {REVIEWS.map((review) => (
            <article
              key={review.name}
              className="bg-surface-card border border-outline rounded-DEFAULT p-5 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-full bg-surface-container border border-soft-gold flex items-center justify-center font-headline text-headline-sm text-on-surface">
                    {review.initials}
                  </span>
                  <div>
                    <p className="font-title text-title-md text-on-surface">{review.name}</p>
                    <p className="font-label text-label-sm text-gold-text uppercase tracking-wider">
                      {review.source}
                    </p>
                  </div>
                </div>
                <div className="flex text-gold-text">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className="material-symbols-outlined text-[15px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                      aria-hidden="true"
                    >
                      star
                    </span>
                  ))}
                </div>
              </div>
              <p className="font-body text-body-md text-on-surface text-pretty">{review.quote}</p>
            </article>
          ))}
        </section>

        <a
          href="https://www.google.com/search?q=Fabi+Pro+Beauty+New+York+reviews"
          target="_blank"
          rel="noreferrer"
          className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-sm bg-surface-card border border-champagne-gold text-on-surface font-label text-label-lg uppercase tracking-wider hover:bg-surface-container transition-colors duration-state-change"
        >
          <span>Read More Reviews</span>
        </a>
      </main>
    </div>
  )
}
