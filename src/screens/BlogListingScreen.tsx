import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { JOURNAL_ARTICLES } from '../data/salonData'

const CHIPS = ['All', 'Hair Health', 'Color', 'Styling'] as const

export const BlogListingScreen: React.FC = () => {
  const [search, setSearch] = useState('')
  const [activeChip, setActiveChip] = useState<string>('All')

  const filtered = JOURNAL_ARTICLES.filter((article) => {
    const matchesCat = activeChip === 'All' || article.category === activeChip
    const q = search.trim().toLowerCase()
    const matchesSearch =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.excerpt.toLowerCase().includes(q)
    return matchesCat && matchesSearch
  })

  const featured = filtered.find((a) => a.featured)
  const rest = filtered.filter((a) => !a.featured)

  return (
    <div className="min-h-screen w-full max-w-[390px] mx-auto bg-surface flex flex-col border-x border-outline/40 relative pb-12">
      <header className="px-page-margin pt-5 pb-4 bg-surface border-b border-outline/60">
        <div className="flex items-center gap-3">
          <Link
            to="/home"
            aria-label="Back"
            className="w-9 h-9 rounded-full border border-outline bg-surface-card flex items-center justify-center text-on-surface"
          >
            <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
              arrow_back
            </span>
          </Link>
          <div>
            <h1 className="font-headline text-headline-lg-mobile text-on-surface">Beauty Journal</h1>
            <p className="font-body text-body-sm text-on-surface-muted">
              Expert Hair Tips &amp; Trends.
            </p>
          </div>
        </div>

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
            placeholder="Search articles..."
            className="w-full pl-11 pr-4 py-2.5 rounded-sm bg-surface-card border border-outline text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-champagne-gold focus:ring-1 focus:ring-champagne-gold focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pt-3 pb-1 no-scrollbar">
          {CHIPS.map((chip) => {
            const active = activeChip === chip
            return (
              <button
                key={chip}
                type="button"
                onClick={() => setActiveChip(chip)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full font-label text-label-sm uppercase tracking-wider transition-colors duration-state-change ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-card border border-outline text-on-surface hover:border-champagne-gold'
                }`}
              >
                {chip}
              </button>
            )
          })}
        </div>
      </header>

      <main className="px-page-margin pt-5 flex flex-col gap-5">
        {featured && (
          <article className="bg-surface-card border border-champagne-gold rounded-DEFAULT overflow-hidden">
            <img src={featured.image} alt={featured.title} className="w-full h-44 object-cover" />
            <div className="p-4 flex flex-col gap-2">
              <div className="flex items-center justify-between text-label-sm text-gold-text uppercase tracking-wider">
                <span>Featured · {featured.category}</span>
                <span>{featured.date}</span>
              </div>
              <h2 className="font-headline text-headline-md text-on-surface">{featured.title}</h2>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                {featured.excerpt}
              </p>
              <Link
                to={`/journal/${featured.id}`}
                className="self-start mt-1 font-label text-label-lg text-on-surface uppercase tracking-wider border-b border-champagne-gold pb-0.5"
              >
                Read More
              </Link>
            </div>
          </article>
        )}

        {rest.map((article) => (
          <article
            key={article.id}
            className="bg-surface-card border border-outline rounded-DEFAULT overflow-hidden flex flex-col"
          >
            <img src={article.image} alt={article.title} className="w-full h-36 object-cover" />
            <div className="p-4 flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-gold-text uppercase tracking-wider">
                {article.date}
              </span>
              <h3 className="font-headline text-headline-sm text-on-surface">{article.title}</h3>
              <p className="font-body text-body-sm text-on-surface-muted">{article.excerpt}</p>
              <Link
                to={`/journal/${article.id}`}
                className="self-start mt-1 font-label text-label-sm text-gold-text uppercase tracking-wider"
              >
                Read More →
              </Link>
            </div>
          </article>
        ))}

        {filtered.length === 0 && (
          <div className="bg-surface-card border border-outline rounded-DEFAULT p-6 text-center">
            <p className="font-headline text-headline-sm text-on-surface">No articles found</p>
          </div>
        )}
      </main>
    </div>
  )
}
