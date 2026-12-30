import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { CATEGORIES, FACILITY_SPACES } from '../data/facilities';
import type { FacilitySpace } from '../data/facilities';
import MascotCompanion from './MascotCompanion';

const FacilitiesExplorer: React.FC = () => {
  const [query, setQuery] = useState('');
  const [activeCat, setActiveCat] = useState<'All' | FacilitySpace['cat']>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FACILITY_SPACES.filter((f) => {
      const matchCat = activeCat === 'All' || f.cat === activeCat;
      const matchQ =
        !q ||
        f.name.toLowerCase().includes(q) ||
        f.purpose.toLowerCase().includes(q) ||
        f.desc.toLowerCase().includes(q) ||
        f.tags.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchQ;
    });
  }, [query, activeCat]);

  const resetFilters = () => {
    setQuery('');
    setActiveCat('All');
  };

  return (
    <>
      {/* Search + Category Filter Controls */}
      <div className="bg-cream/65 border border-bordercream rounded-2xl p-4 sm:p-5 mb-7 sm:mb-8">
        <div className="relative">
          <Search
            size={17}
            strokeWidth={1.75}
            className="text-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <label htmlFor="home-facility-search" className="sr-only">
            Search facilities
          </label>
          <input
            id="home-facility-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search facilities — e.g. robotics, swimming, library…"
            className="w-full h-11 pl-11 pr-10 rounded-full border border-bordercream bg-white text-base sm:text-sm text-charcoal placeholder:text-muted/75 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/25 transition-colors duration-150"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-muted hover:text-navy hover:bg-cream transition-colors duration-150"
            >
              <X size={15} strokeWidth={1.75} />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 mt-3.5">
          <div role="tablist" aria-label="Filter facilities by category" className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const isSelected = activeCat === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCat(cat)}
                  className={`px-3.5 py-1.5 rounded-full border text-xs sm:text-[13px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                    isSelected
                      ? 'bg-navy text-white border-navy'
                      : 'bg-white text-muted border-bordercream hover:border-navy/30 hover:text-navy'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <p className="text-xs font-medium text-muted tabular-nums shrink-0">
            {filtered.length} {filtered.length === 1 ? 'facility' : 'facilities'}
          </p>
        </div>
      </div>

      {/* Facilities Cards Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filtered.map((fac) => (
            <article
              key={fac.name}
              className="bg-white border border-bordercream rounded-xl p-5 sm:p-6 flex flex-col justify-between transition-[border-color,box-shadow,transform] duration-200 ease-smooth hover:-translate-y-0.5 hover:border-gold hover:shadow-[0_10px_24px_rgb(var(--navy-rgb)/0.07)] motion-reduce:transition-none motion-reduce:transform-none"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-gold">
                    {fac.cat}
                  </span>
                  <span className="text-[11px] font-medium text-muted tabular-nums">
                    {fac.age}
                  </span>
                </div>
                <h3 className="font-serif-display text-xl font-medium text-navy leading-snug mb-2">
                  {fac.name}
                </h3>
                <p className="font-serif-display italic text-[14.5px] text-charcoal/90 leading-snug mb-4">
                  &ldquo;{fac.purpose}&rdquo;
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-bordercream/70 w-full">
                {fac.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-cream text-muted border border-bordercream/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="text-center py-10 px-4 bg-cream/50 border border-dashed border-bordercream rounded-2xl flex flex-col items-center gap-3">
          <MascotCompanion id="observing" size="md" animate="pop" />
          <p className="text-muted text-sm">No facilities match your search.</p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center justify-center h-9 px-4 rounded-full bg-navy text-white text-xs font-medium hover:bg-navy/90 transition-colors duration-150"
          >
            Reset filters
          </button>
        </div>
      )}
    </>
  );
};

export default FacilitiesExplorer;
