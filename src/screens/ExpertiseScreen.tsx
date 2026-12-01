import React from 'react'
import { Link } from 'react-router-dom'
import { ScreenHeader } from '../components/ScreenHeader'
import { TRUSTED_BRANDS } from '../data/salonData'

const PILLARS = [
  {
    title: 'Precision Haircuts',
    description:
      'Architectural shaping tailored to bone structure, natural texture, and effortless daily styling.',
  },
  {
    title: 'Color & Balayage',
    description:
      'Custom hand-painted balayage, grey blending, dimensional highlights, and restorative color correction.',
  },
  {
    title: 'Premium Extensions',
    description:
      'Seamless volume and length using Sew-in, I-Tip, Tape-in, K-Tip, and Ice methods with exact color matching.',
  },
  {
    title: 'Smoothing Treatments',
    description:
      'Organic and formaldehyde-free keratin smoothing options that tame frizz and cut drying time.',
  },
]

export const ExpertiseScreen: React.FC = () => {
  return (
    <div className="min-h-screen w-full max-w-[390px] mx-auto bg-surface flex flex-col border-x border-outline/40 relative pb-12">
      <ScreenHeader title="Our Expertise" backTo="/home" />

      <main className="px-page-margin pt-6 flex flex-col gap-6">
        <section className="flex flex-col gap-2">
          <span className="font-label text-label-sm text-gold-text uppercase tracking-widest">
            Salon Craftsmanship
          </span>
          <h1 className="font-headline text-headline-lg-mobile text-on-surface">
            Mastery in Every Detail
          </h1>
          <p className="font-body text-body-md text-on-surface-muted text-pretty">
            Advanced techniques paired with bond-protecting formulas to preserve hair integrity while
            achieving luminous results.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          {PILLARS.map((pillar) => (
            <article
              key={pillar.title}
              className="bg-surface-card border border-outline rounded-DEFAULT p-4 flex flex-col gap-1.5"
            >
              <h2 className="font-headline text-headline-md text-on-surface">{pillar.title}</h2>
              <p className="font-body text-body-md text-on-surface-muted">{pillar.description}</p>
            </article>
          ))}
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="font-headline text-headline-md text-on-surface">Trusted Brands</h2>
          <div className="grid grid-cols-2 gap-2.5">
            {TRUSTED_BRANDS.map((brand) => (
              <div
                key={brand}
                className="py-3 px-4 rounded-sm bg-surface-container border border-outline text-center font-headline text-headline-sm text-on-surface"
              >
                {brand}
              </div>
            ))}
          </div>
        </section>

        <Link
          to="/book"
          className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-secondary transition-colors duration-state-change"
        >
          <span>Book Consultation</span>
        </Link>
      </main>
    </div>
  )
}
