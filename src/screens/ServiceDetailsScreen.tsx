import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { ScreenHeader } from '../components/ScreenHeader'
import { IMAGES, SERVICES } from '../data/salonData'

export const ServiceDetailsScreen: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const service = SERVICES.find((s) => s.id === id) ?? SERVICES.find((s) => s.id === 'balayage')!
  const isBalayage = service.id === 'balayage'

  const related = SERVICES.filter((s) => s.id !== service.id).slice(0, 2)

  return (
    <div className="min-h-screen w-full max-w-[390px] mx-auto bg-surface flex flex-col border-x border-outline/40 relative pb-24">
      <ScreenHeader
        title="Service Details"
        backTo="/services"
        rightAction={
          <Link
            to="/prices"
            aria-label="Pricing menu"
            className="w-9 h-9 rounded-full border border-outline bg-surface-card flex items-center justify-center text-gold-text"
          >
            <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
              receipt_long
            </span>
          </Link>
        }
      />

      <main className="flex flex-col gap-6 pb-6">
        <section className="px-page-margin pt-4">
          <div className="rounded-DEFAULT overflow-hidden border border-outline aspect-[4/3]">
            <img src={service.image} alt={service.name} className="w-full h-full object-cover" />
          </div>
        </section>

        <section className="px-page-margin flex flex-col gap-2">
          <span className="font-label text-label-sm text-gold-text uppercase tracking-widest">
            {isBalayage ? 'Color & Dimension' : service.category}
          </span>
          <h1 className="font-headline text-headline-lg-mobile text-on-surface">
            {isBalayage ? 'Custom Balayage' : service.name}
          </h1>
          <p className="font-body text-body-md text-on-surface-muted text-pretty">
            {isBalayage
              ? 'Hand-painted highlights tailored to your natural hair movement, skin undertone, and maintenance rhythm. Designed to grow out seamlessly with luminous dimension.'
              : service.fullDesc}
          </p>
          <p className="font-body text-body-sm text-gold-text pt-1">
            Pricing &amp; duration confirmed during personalized consultation.
          </p>
        </section>

        <section className="px-page-margin flex flex-col gap-3">
          <h2 className="font-headline text-headline-md text-on-surface">Key Benefits</h2>
          <div className="bg-surface-card border border-outline rounded-DEFAULT p-4 flex flex-col gap-2.5">
            {(isBalayage
              ? [
                  'Soft, natural grow-out without harsh root lines',
                  'Bond-building protection with Olaplex & K18',
                  'No-bleach balayage option available for virgin hair',
                ]
              : service.highlights
            ).map((benefit) => (
              <div key={benefit} className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-gold-text text-[18px] mt-0.5" aria-hidden="true">
                  check_circle
                </span>
                <span className="font-body text-body-md text-on-surface">{benefit}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="px-page-margin flex flex-col gap-3">
          <h2 className="font-headline text-headline-md text-on-surface">Techniques &amp; Options</h2>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-3 rounded-DEFAULT bg-surface-container border border-outline">
              <p className="font-title text-title-md text-on-surface">Balayage</p>
              <p className="font-body text-body-sm text-on-surface-muted mt-0.5">Sun-kissed hand-painting</p>
            </div>
            <div className="p-3 rounded-DEFAULT bg-surface-container border border-outline">
              <p className="font-title text-title-md text-on-surface">Highlights</p>
              <p className="font-body text-body-sm text-on-surface-muted mt-0.5">Full, partial &amp; babylights</p>
            </div>
            <div className="p-3 rounded-DEFAULT bg-surface-container border border-outline">
              <p className="font-title text-title-md text-on-surface">Grey Blending</p>
              <p className="font-body text-body-sm text-on-surface-muted mt-0.5">Soft natural coverage</p>
            </div>
            <div className="p-3 rounded-DEFAULT bg-surface-container border border-outline">
              <p className="font-title text-title-md text-on-surface">Color Correction</p>
              <p className="font-body text-body-sm text-on-surface-muted mt-0.5">Restorative tone balance</p>
            </div>
          </div>
          <div className="p-3.5 rounded-DEFAULT bg-surface-card border border-outline">
            <p className="font-label text-label-sm text-gold-text uppercase tracking-wider">
              Extension Methods Also Available
            </p>
            <p className="font-body text-body-sm text-on-surface-muted mt-1">
              Sew-in · I-Tip · K-Tip · Tape-in · Ice Methods
            </p>
          </div>
        </section>

        <section className="px-page-margin flex flex-col gap-3">
          <h2 className="font-headline text-headline-md text-on-surface">Result Preview</h2>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="relative rounded-sm overflow-hidden border border-outline aspect-[3/4]">
              <img src={IMAGES.beforeBalayage} alt="Before" className="w-full h-full object-cover" />
              <span className="absolute top-2 left-2 px-2 py-0.5 rounded-sm bg-primary/85 text-on-primary font-label text-label-sm uppercase">
                Before
              </span>
            </div>
            <div className="relative rounded-sm overflow-hidden border border-outline aspect-[3/4]">
              <img src={IMAGES.afterBalayage} alt="After" className="w-full h-full object-cover" />
              <span className="absolute top-2 left-2 px-2 py-0.5 rounded-sm bg-primary text-on-primary font-label text-label-sm uppercase">
                After
              </span>
            </div>
          </div>
        </section>

        <section className="px-page-margin flex flex-col gap-3">
          <h2 className="font-headline text-headline-md text-on-surface">Related Services</h2>
          <div className="grid grid-cols-2 gap-2.5">
            {related.map((rel) => (
              <Link
                key={rel.id}
                to={`/services/${rel.id}`}
                className="p-3 rounded-DEFAULT bg-surface-card border border-outline flex items-center justify-between hover:border-champagne-gold transition-colors duration-state-change"
              >
                <span className="font-headline text-headline-sm text-on-surface">{rel.name}</span>
                <span className="material-symbols-outlined text-gold-text text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <div className="fixed bottom-0 inset-x-0 max-w-[390px] mx-auto bg-surface-card border-t border-outline px-page-margin py-3 z-30">
        <Link
          to="/book"
          className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-secondary transition-colors duration-state-change"
        >
          <span>Book This Service</span>
        </Link>
      </div>
    </div>
  )
}
