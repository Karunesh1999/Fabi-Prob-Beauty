import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { ScreenHeader } from '../components/ScreenHeader'
import { JOURNAL_ARTICLES } from '../data/salonData'

export const BlogDetailScreen: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const article = JOURNAL_ARTICLES.find((a) => a.id === id) ?? JOURNAL_ARTICLES[0]

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: article.title, url: window.location.href })
      } catch {
        // User cancelled share
      }
    }
  }

  return (
    <div className="min-h-screen w-full max-w-[390px] mx-auto bg-surface flex flex-col border-x border-outline/40 relative pb-24">
      <ScreenHeader
        title="Beauty Journal"
        backTo="/journal"
        rightAction={
          <button
            type="button"
            onClick={handleShare}
            aria-label="Share article"
            className="w-9 h-9 rounded-full border border-outline bg-surface-card flex items-center justify-center text-on-surface"
          >
            <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
              ios_share
            </span>
          </button>
        }
      />

      <main className="flex flex-col gap-5">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-52 object-cover border-b border-outline"
        />

        <article className="px-page-margin flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-sm text-gold-text uppercase tracking-widest">
              {article.category} · Editorial
            </span>
            <h1 className="font-headline text-headline-lg-mobile text-on-surface text-balance">
              {article.title}
            </h1>
            <div className="flex items-center gap-3 text-body-sm text-on-surface-muted pt-1">
              <span>By Fabi Pro Beauty Studio</span>
              <span>·</span>
              <span>[Est. 4 min read]</span>
            </div>
          </div>

          <div className="w-full border-t border-outline" />

          <p className="font-body text-body-md text-on-surface text-pretty leading-relaxed">
            Just as radiant skin depends on a balanced moisture barrier, luminous, resilient hair
            begins at the follicle. In Midtown Manhattan, daily exposure to urban pollution, dry
            indoor heating, and styling buildup can quietly dull shine and weaken strands.
          </p>

          <h2 className="font-headline text-headline-md text-on-surface pt-1">
            1. Gentle Exfoliation &amp; Circulation
          </h2>
          <p className="font-body text-body-md text-on-surface-muted text-pretty">
            A weekly soothing scalp cleanse removes product residue without stripping natural
            lipids, allowing nourishing serums and salon glosses to perform at their best.
          </p>

          <h2 className="font-headline text-headline-md text-on-surface pt-1">
            2. Hydration Before Color &amp; Smoothing
          </h2>
          <p className="font-body text-body-md text-on-surface-muted text-pretty">
            Before every balayage or keratin service, our stylists assess scalp comfort and fiber
            elasticity so your transformation feels as healthy as it looks.
          </p>

          <section className="pt-4 border-t border-outline flex flex-col gap-3">
            <h3 className="font-headline text-headline-sm text-on-surface">Related Reading</h3>
            <Link
              to="/journal/hair-repair"
              className="p-3.5 rounded-DEFAULT bg-surface-card border border-outline flex items-center justify-between gap-3 hover:border-champagne-gold transition-colors duration-state-change"
            >
              <span className="font-body text-body-md text-on-surface">
                Hair Repair and Chemically Damaged Hair
              </span>
              <span className="material-symbols-outlined text-gold-text text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </section>
        </article>
      </main>

      <div className="fixed bottom-0 inset-x-0 max-w-[390px] mx-auto bg-surface-card border-t border-outline px-page-margin py-3 z-30">
        <Link
          to="/book"
          className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-secondary transition-colors duration-state-change"
        >
          <span>Book Appointment</span>
        </Link>
      </div>
    </div>
  )
}
