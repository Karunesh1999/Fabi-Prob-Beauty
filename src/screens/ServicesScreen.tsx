import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { BottomNav } from '../components/BottomNav'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select'
import { SERVICES } from '../data/salonData'

const CATEGORIES = ['All Services', 'Hair Services', 'Color', 'Beauty', 'Bridal'] as const

export const ServicesScreen: React.FC = () => {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState<string>('All Services')

  const filtered = SERVICES.filter((service) => {
    const matchesCategory =
      activeCategory === 'All Services' || service.category === activeCategory
    const q = search.trim().toLowerCase()
    const matchesSearch =
      !q ||
      service.name.toLowerCase().includes(q) ||
      service.fullDesc.toLowerCase().includes(q) ||
      service.highlights.some((h) => h.toLowerCase().includes(q))
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen w-full max-w-[390px] mx-auto bg-surface flex flex-col border-x border-outline/40 relative pb-24">
      <header className="px-page-margin pt-6 pb-4 bg-surface border-b border-outline/60">
        <div className="flex items-center justify-between">
          <h1 className="font-headline text-headline-lg-mobile text-on-surface">Our Services</h1>
          <Link
            to="/prices"
            className="font-label text-label-sm text-gold-text uppercase tracking-wider border-b border-champagne-gold pb-0.5"
          >
            Service Menu
          </Link>
        </div>
        <p className="font-body text-body-md text-on-surface-muted mt-1">
          Personalized artistry tailored to your unique style and needs.
        </p>

        <div className="relative flex items-center mt-4">
          <span
            className="material-symbols-outlined text-on-surface-muted text-[20px] absolute left-3.5 pointer-events-none"
            aria-hidden="true"
          >
            search
          </span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search haircuts, balayage, keratin..."
            className="w-full pl-11 pr-4 py-2.5 rounded-sm bg-surface-card border border-outline text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-champagne-gold focus:ring-1 focus:ring-champagne-gold focus:outline-none"
          />
        </div>

        <div className="pt-3 sm:hidden">
          <Select value={activeCategory} onValueChange={setActiveCategory}>
            <SelectTrigger aria-label="Filter service category">
              <SelectValue placeholder="All Services" />
            </SelectTrigger>
            <SelectContent>
              {CATEGORIES.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="hidden sm:flex items-center gap-2 overflow-x-auto pt-3 pb-1 no-scrollbar">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 px-4 py-1.5 rounded-full font-label text-label-sm uppercase tracking-wider transition-colors duration-state-change ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-card border border-outline text-on-surface hover:border-champagne-gold'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>
      </header>

      <main className="px-page-margin pt-5 flex flex-col gap-5">
        {filtered.length === 0 ? (
          <div className="bg-surface-card border border-outline rounded-DEFAULT p-6 text-center">
            <p className="font-headline text-headline-sm text-on-surface">No matching services</p>
            <p className="font-body text-body-sm text-on-surface-muted mt-1">
              Try clearing your search or selecting All Services.
            </p>
          </div>
        ) : (
          filtered.map((service) => (
            <article
              key={service.id}
              className="bg-surface-card border border-outline rounded-DEFAULT overflow-hidden"
            >
              <img
                src={service.image}
                alt={`${service.name} service`}
                className="w-full h-44 object-cover"
              />
              <div className="p-4 flex flex-col gap-3">
                <div>
                  <h2 className="font-headline text-headline-md text-on-surface">{service.name}</h2>
                  <p className="font-body text-body-md text-on-surface-muted mt-1">
                    {service.fullDesc}
                  </p>
                </div>
                <ul className="flex flex-wrap gap-x-4 gap-y-1 text-body-sm text-on-surface-muted">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-champagne-gold" />
                      {item}
                    </li>
                  ))}
                </ul>
                <footer className="flex items-center gap-3 pt-2 border-t border-outline">
                  <Link
                    to={`/services/${service.id}`}
                    className="flex-1 py-2.5 text-center rounded-sm border border-outline text-on-surface font-label text-label-lg uppercase tracking-wider hover:border-champagne-gold transition-colors duration-state-change"
                  >
                    View Details
                  </Link>
                  <Link
                    to="/book"
                    className="flex-1 py-2.5 text-center rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-secondary transition-colors duration-state-change"
                  >
                    Book Now
                  </Link>
                </footer>
              </div>
            </article>
          ))
        )}
      </main>

      <BottomNav />
    </div>
  )
}
