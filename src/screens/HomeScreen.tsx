import React from 'react'
import { Link } from 'react-router-dom'
import { BottomNav } from '../components/BottomNav'
import { IMAGES, REVIEWS, SERVICES, STUDIO_INFO } from '../data/salonData'

export const HomeScreen: React.FC = () => {
  return (
    <div className="min-h-screen w-full max-w-[390px] mx-auto bg-surface flex flex-col border-x border-outline/40 relative pb-24">
      <header className="px-page-margin pt-5 pb-4 flex items-center justify-between bg-surface border-b border-outline/60 sticky top-0 z-20">
        <div className="flex flex-col">
          <span className="font-headline text-headline-sm text-on-surface tracking-wider uppercase">
            Fabi Pro Beauty
          </span>
          <div className="flex items-center gap-1 text-on-surface-muted">
            <span className="material-symbols-outlined text-[13px] text-gold-text" aria-hidden="true">
              location_on
            </span>
            <span className="font-body text-body-sm">Manhattan, New York</span>
          </div>
        </div>
        <Link
          to="/journal"
          aria-label="Beauty Journal"
          className="w-9 h-9 rounded-full border border-outline bg-surface-card flex items-center justify-center text-on-surface hover:border-champagne-gold transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
            notifications
          </span>
        </Link>
      </header>

      <main className="flex flex-col gap-8">
        {/* Hero Section */}
        <section className="px-page-margin pt-4">
          <div className="relative rounded-DEFAULT overflow-hidden border border-outline aspect-[3/4]">
            <img
              src={IMAGES.homeHero}
              alt="Luxury brunette balayage hair transformation"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 flex flex-col gap-3">
              <div className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-surface-card/95 border border-soft-gold">
                <span
                  className="material-symbols-outlined text-gold-text text-[14px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  star
                </span>
                <span className="font-label text-label-sm text-on-surface uppercase tracking-wider">
                  5.0 Star Rating
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h1 className="font-headline text-headline-lg-mobile text-on-primary text-balance">
                  Expert Hair &amp; Beauty
                </h1>
                <p className="font-body text-body-md text-on-primary/85">
                  Your Destination for Luxury Hair Artistry.
                </p>
              </div>
              <Link
                to="/book"
                className="w-full inline-flex items-center justify-center px-5 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-secondary transition-colors duration-state-change"
              >
                <span>BOOK APPOINTMENT</span>
              </Link>
            </div>
          </div>
        </section>

        {/* A. Curated Services */}
        <section className="px-page-margin flex flex-col gap-4">
          <div className="flex items-baseline justify-between">
            <h2 className="font-headline text-headline-md text-on-surface">Curated Services</h2>
            <Link to="/services" className="font-label text-label-sm text-gold-text uppercase tracking-wider">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {SERVICES.map((service) => (
              <Link
                key={service.id}
                to={`/services/${service.id}`}
                className="bg-surface-card border border-outline rounded-DEFAULT overflow-hidden flex flex-col hover:border-champagne-gold transition-colors duration-state-change"
              >
                <img src={service.image} alt={service.name} className="w-full h-28 object-cover" />
                <div className="p-3 flex flex-col gap-1 flex-1 justify-between">
                  <div>
                    <h3 className="font-headline text-headline-sm text-on-surface">{service.name}</h3>
                    <p className="font-body text-body-sm text-on-surface-muted line-clamp-2">
                      {service.shortDesc}
                    </p>
                  </div>
                  <span className="font-label text-label-sm text-gold-text uppercase tracking-wider pt-1">
                    View Details →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* B. Real Transformations */}
        <section className="px-page-margin py-6 bg-surface-container border-y border-outline/70 flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-gold-text uppercase tracking-widest">
              Before &amp; After
            </span>
            <h2 className="font-headline text-headline-md text-on-surface">Real Transformations</h2>
          </div>
          <div className="grid grid-cols-2 gap-2.5 bg-surface-card p-2.5 rounded-DEFAULT border border-outline">
            <div className="relative rounded-sm overflow-hidden aspect-[3/4]">
              <img
                src={IMAGES.beforeBalayage}
                alt="Before balayage transformation"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-2 left-2 px-2 py-0.5 rounded-sm bg-primary/85 text-on-primary font-label text-label-sm uppercase tracking-wider">
                Before
              </span>
            </div>
            <div className="relative rounded-sm overflow-hidden aspect-[3/4]">
              <img
                src={IMAGES.afterBalayage}
                alt="After caramel balayage transformation"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-2 left-2 px-2 py-0.5 rounded-sm bg-primary text-on-primary font-label text-label-sm uppercase tracking-wider">
                After
              </span>
            </div>
          </div>
          <Link
            to="/transformations"
            className="w-full inline-flex items-center justify-center px-5 py-3 rounded-sm bg-surface-card border border-champagne-gold text-on-surface font-label text-label-lg uppercase tracking-wider hover:bg-surface transition-colors duration-state-change"
          >
            <span>Explore Gallery</span>
          </Link>
        </section>

        {/* C. Our Expertise */}
        <section className="px-page-margin flex flex-col gap-3">
          <div className="flex items-baseline justify-between">
            <h2 className="font-headline text-headline-md text-on-surface">Our Expertise</h2>
            <Link to="/expertise" className="font-label text-label-sm text-gold-text uppercase tracking-wider">
              Read More
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-3.5 rounded-DEFAULT bg-surface-card border border-outline flex flex-col gap-1">
              <span className="material-symbols-outlined text-gold-text text-[20px]" aria-hidden="true">
                content_cut
              </span>
              <span className="font-headline text-headline-sm text-on-surface">Precision Haircuts</span>
            </div>
            <div className="p-3.5 rounded-DEFAULT bg-surface-card border border-outline flex flex-col gap-1">
              <span className="material-symbols-outlined text-gold-text text-[20px]" aria-hidden="true">
                palette
              </span>
              <span className="font-headline text-headline-sm text-on-surface">Color &amp; Balayage</span>
            </div>
            <div className="p-3.5 rounded-DEFAULT bg-surface-card border border-outline flex flex-col gap-1">
              <span className="material-symbols-outlined text-gold-text text-[20px]" aria-hidden="true">
                auto_awesome
              </span>
              <span className="font-headline text-headline-sm text-on-surface">Premium Extensions</span>
            </div>
            <div className="p-3.5 rounded-DEFAULT bg-surface-card border border-outline flex flex-col gap-1">
              <span className="material-symbols-outlined text-gold-text text-[20px]" aria-hidden="true">
                spa
              </span>
              <span className="font-headline text-headline-sm text-on-surface">Smoothing Care</span>
            </div>
          </div>
        </section>

        {/* D. About Fabi Pro Beauty */}
        <section className="px-page-margin">
          <article className="bg-surface-card border border-outline rounded-DEFAULT overflow-hidden">
            <img
              src={IMAGES.salonInterior}
              alt="Fabi Pro Beauty Manhattan salon interior"
              className="w-full h-44 object-cover"
            />
            <div className="p-5 flex flex-col gap-3">
              <span className="font-label text-label-sm text-gold-text uppercase tracking-widest">
                About Fabi Pro Beauty
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">
                Brazilian Roots, New York Precision.
              </h2>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Blending Brazilian warmth with NYC sophistication, our Midtown studio focuses on
                personalized consultations, hair health, and effortless confidence.
              </p>
              <Link
                to="/about"
                className="self-start font-label text-label-lg text-on-surface uppercase tracking-wider border-b border-champagne-gold pb-0.5"
              >
                Discover Our Story
              </Link>
            </div>
          </article>
        </section>

        {/* E. Client Love */}
        <section className="px-page-margin flex flex-col gap-3">
          <div className="flex items-baseline justify-between">
            <h2 className="font-headline text-headline-md text-on-surface">Client Love</h2>
            <Link to="/reviews" className="font-label text-label-sm text-gold-text uppercase tracking-wider">
              All Reviews
            </Link>
          </div>
          <article className="bg-surface-card border border-outline rounded-DEFAULT p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-0.5 text-gold-text">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined text-[16px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    star
                  </span>
                ))}
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-muted font-label text-label-sm">
                Google · Yelp
              </span>
            </div>
            <p className="font-body text-body-md text-on-surface text-pretty">{REVIEWS[0].quote}</p>
            <span className="font-label text-label-sm text-on-surface-muted uppercase tracking-wider">
              {REVIEWS[0].name} — Google
            </span>
          </article>
        </section>

        {/* F. Visit Our Studio */}
        <section className="px-page-margin pb-4">
          <article className="bg-surface-container border border-outline rounded-DEFAULT p-5 flex flex-col gap-3">
            <h2 className="font-headline text-headline-md text-on-surface">Visit Our Studio</h2>
            <div className="flex flex-col gap-2 text-body-md text-on-surface-muted">
              <div className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-gold-text text-[18px] mt-0.5" aria-hidden="true">
                  location_on
                </span>
                <span>
                  {STUDIO_INFO.addressLine1}, {STUDIO_INFO.addressLine2.replace(', USA', '')}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-gold-text text-[18px]" aria-hidden="true">
                  call
                </span>
                <span>{STUDIO_INFO.phoneDisplay}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-gold-text text-[18px]" aria-hidden="true">
                  schedule
                </span>
                <span>{STUDIO_INFO.hours}</span>
              </div>
            </div>
            <Link
              to="/location"
              className="mt-1 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-secondary transition-colors duration-state-change"
            >
              <span>Get Directions</span>
            </Link>
          </article>
        </section>
      </main>

      <BottomNav />
    </div>
  )
}
