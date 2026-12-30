import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, ChevronUp, Search, X } from 'lucide-react';
import { CATEGORIES, FACILITY_SPACES } from '../data/facilities';
import type { FacilitySpace } from '../data/facilities';
import MascotCompanion from './MascotCompanion';

const INITIAL_ALL_COUNT = 8;

const Home2FacilitiesDirectory: React.FC = () => {
  const [query, setQuery] = useState('');
  const [activeCat, setActiveCat] = useState<'All' | FacilitySpace['cat']>('All');
  const [showAll, setShowAll] = useState(false);
  const [expandedSpace, setExpandedSpace] = useState<string | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: FACILITY_SPACES.length };
    FACILITY_SPACES.forEach((f) => {
      counts[f.cat] = (counts[f.cat] ?? 0) + 1;
    });
    return counts;
  }, []);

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

  const isDefaultAll = activeCat === 'All' && query.trim() === '';
  const canToggleExpand = isDefaultAll && filtered.length > INITIAL_ALL_COUNT;
  const visibleFacilities =
    canToggleExpand && !showAll ? filtered.slice(0, INITIAL_ALL_COUNT) : filtered;

  const resetFilters = () => {
    setQuery('');
    setActiveCat('All');
    setShowAll(false);
  };

  return (
    <>
      {/* ── MOBILE & TABLET (< lg): COMPACT COMMAND BAR + CHIP RAIL + EXPANDABLE INDEX ── */}
      <div className="lg:hidden space-y-3.5">
        {/* Compact Navy Search Bar */}
        <div className="bg-navy rounded-2xl p-2.5 shadow-[0_10px_24px_rgba(16,20,48,0.12)] border border-gold/25 flex items-center gap-2">
          <div className="relative flex-1 min-w-0">
            <Search
              size={15}
              strokeWidth={1.6}
              className="text-gold/80 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search labs, studios, courts..."
              aria-label="Search campus facilities"
              className="w-full h-10 pl-9 pr-8 rounded-xl bg-white/10 border border-white/10 text-[13px] text-white placeholder:text-white/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/40 transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear facility search"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg flex items-center justify-center text-white/70 hover:text-white"
              >
                <X size={14} strokeWidth={1.7} />
              </button>
            )}
          </div>
          <span className="shrink-0 h-10 px-3 rounded-xl bg-gold/15 border border-gold/30 inline-flex items-center justify-center text-xs font-semibold text-gold tabular-nums">
            {filtered.length}
          </span>
        </div>

        {/* Horizontal Zone Pill Rail */}
        <div
          role="tablist"
          aria-label="Filter facilities by zone"
          className="flex items-center gap-1.5 overflow-x-auto pb-1 -mx-4 px-4 sm:-mx-6 sm:px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {CATEGORIES.map((cat) => {
            const selected = activeCat === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setActiveCat(cat);
                  setShowAll(false);
                  setExpandedSpace(null);
                }}
                className={`shrink-0 inline-flex items-center gap-1.5 h-8 px-3 rounded-full text-xs font-medium border transition-colors whitespace-nowrap ${
                  selected
                    ? 'bg-navy border-navy text-white shadow-sm'
                    : 'bg-white border-bordercream text-navy/80 hover:border-navy/30'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`font-mono text-[10.5px] tabular-nums ${
                    selected ? 'text-gold' : 'text-muted'
                  }`}
                >
                  {categoryCounts[cat] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Compact Expandable Space Ledger */}
        <div className="bg-white border border-bordercream rounded-2xl overflow-hidden shadow-[0_10px_28px_rgba(16,20,48,0.05)]">
          <div className="px-4 py-2.5 bg-cream/65 border-b border-bordercream flex items-center justify-between gap-2 text-[11.5px] font-medium text-muted">
            <span>{activeCat === 'All' ? 'All campus spaces' : `${activeCat} spaces`}</span>
            <Link
              to="/campus-life#safety"
              className="inline-flex items-center gap-1 text-[#8A6318] hover:text-navy transition-colors"
            >
              <span>Safety</span>
              <ArrowRight size={12} strokeWidth={1.7} />
            </Link>
          </div>

          {visibleFacilities.length > 0 ? (
            <>
              <ul className="divide-y divide-bordercream">
                {visibleFacilities.map((fac) => {
                  const isOpen = expandedSpace === fac.name;
                  return (
                    <li key={fac.name} className={isOpen ? 'bg-ivory/50' : 'bg-white'}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setExpandedSpace(isOpen ? null : fac.name)}
                        className="w-full text-left px-4 py-3.5 flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold"
                      >
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <h3 className="font-serif-display text-[17.5px] font-medium text-navy leading-snug truncate">
                            {fac.name}
                          </h3>
                          <div className="flex items-center gap-2 text-[11px] text-muted">
                            <span className="font-medium text-[#8A6318]">{fac.cat}</span>
                            <span aria-hidden="true" className="text-bordercream">•</span>
                            <span className="tabular-nums">{fac.age}</span>
                          </div>
                        </div>
                        <span
                          aria-hidden="true"
                          className={`w-7 h-7 rounded-full grid place-items-center shrink-0 transition-all duration-200 ${
                            isOpen ? 'bg-navy text-gold rotate-180' : 'bg-ivory text-navy/60'
                          }`}
                        >
                          <ChevronDown size={14} strokeWidth={1.8} />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="px-4 pb-4 pt-0.5 space-y-2.5">
                              <p className="text-[13px] text-charcoal leading-relaxed">
                                {fac.purpose}
                              </p>
                              <p className="text-[12px] text-muted leading-relaxed">
                                {fac.desc}
                              </p>
                              <div className="flex flex-wrap gap-1.5 pt-1">
                                {fac.tags.map((tag) => (
                                  <span
                                    key={tag}
                                    className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-white text-navy/80 border border-bordercream"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ul>

              {canToggleExpand && (
                <div className="px-4 py-3 bg-cream/40 border-t border-bordercream flex items-center justify-between gap-2">
                  <span className="text-[11.5px] text-muted tabular-nums">
                    {visibleFacilities.length} of {filtered.length} spaces
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowAll((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-lg bg-navy text-white text-xs font-medium hover:bg-navy/90 transition-colors"
                  >
                    <span>{showAll ? 'Show fewer' : `View all ${filtered.length}`}</span>
                    {showAll ? (
                      <ChevronUp size={14} strokeWidth={1.6} />
                    ) : (
                      <ChevronDown size={14} strokeWidth={1.6} />
                    )}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-8 px-4 flex flex-col items-center gap-2.5">
              <MascotCompanion id="helping" size="sm" animate="pop" />
              <p className="text-muted text-sm">No facilities match your search.</p>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center justify-center h-9 px-4 rounded-lg bg-navy text-white text-xs font-medium"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── DESKTOP (lg+): SPLIT SIDEBAR + ARCHITECTURAL LEDGER ── */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-6 items-start">
      {/* Left Midnight Navy Filter Workspace */}
      <aside className="lg:col-span-4 bg-navy text-white rounded-2xl p-6 border border-gold/25 lg:sticky lg:top-24 space-y-6">
        <div className="space-y-2">
          <label htmlFor="home2-facility-search" className="text-xs font-medium text-gold block">
            Directory search
          </label>
          <div className="relative">
            <Search
              size={16}
              strokeWidth={1.5}
              className="text-white/55 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="home2-facility-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search spaces"
              className="w-full h-11 pl-10 pr-9 rounded-lg bg-white/[0.07] border border-white/15 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/25 transition-colors duration-150"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear facility search"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-md flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X size={16} strokeWidth={1.5} />
              </button>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <span className="text-xs font-medium text-white/65 block">
            Filter by zone
          </span>
          <div
            role="tablist"
            aria-label="Filter facilities by category"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2"
          >
            {CATEGORIES.map((cat) => {
              const selected = activeCat === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveCat(cat);
                    setShowAll(false);
                  }}
                  className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                    selected
                      ? 'bg-gold text-navy'
                      : 'bg-white/[0.04] text-white/80 hover:bg-white/[0.09] hover:text-white'
                  }`}
                >
                  <span className="truncate">{cat}</span>
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      selected ? 'text-navy/80' : 'text-gold/80'
                    }`}
                  >
                    {categoryCounts[cat] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-4 border-t border-white/15 flex items-center justify-between gap-3">
          <span className="text-xs text-white/65 tabular-nums">
            Showing {visibleFacilities.length} of {filtered.length}
          </span>
          <Link
            to="/campus-life#safety"
            className="inline-flex items-center gap-2 text-xs font-medium text-gold hover:text-white transition-colors duration-150"
          >
            <span>Safety &amp; Campus Life</span>
            <ArrowRight size={16} strokeWidth={1.5} />
          </Link>
        </div>
      </aside>

      {/* Right Architectural Directory Ledger (No nested scroll trap) */}
      <div className="lg:col-span-8 bg-white border border-bordercream rounded-2xl overflow-hidden">
        <div className="px-6 py-4 bg-cream/70 border-b border-bordercream flex flex-wrap items-center justify-between gap-3 text-xs font-medium text-muted">
          <span>
            {activeCat === 'All' ? 'All campus spaces' : `${activeCat} spaces`}
          </span>
          <span className="tabular-nums">
            {filtered.length} {filtered.length === 1 ? 'space' : 'spaces'}
          </span>
        </div>

        {visibleFacilities.length > 0 ? (
          <>
            <ul className="grid grid-cols-1 md:grid-cols-2">
              {visibleFacilities.map((fac, idx) => {
                const isLastSingleOdd =
                  visibleFacilities.length % 2 === 1 && idx === visibleFacilities.length - 1;
                return (
                  <li
                    key={fac.name}
                    className={`p-6 border-b border-bordercream md:odd:border-r transition-colors duration-150 hover:bg-ivory/80 flex flex-col justify-between gap-4 ${
                      isLastSingleOdd ? 'md:col-span-2 md:odd:border-r-0' : ''
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-serif-display text-xl font-medium text-navy leading-snug">
                          {fac.name}
                        </h3>
                        <span className="text-xs font-medium text-[#8A6318] tabular-nums shrink-0 pt-1">
                          {fac.age}
                        </span>
                      </div>
                      <p className="text-sm text-charcoal leading-relaxed">
                        {fac.purpose}
                      </p>
                      <p className="text-xs text-muted leading-relaxed">
                        {fac.desc}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-bordercream/60 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-2">
                        {fac.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs font-medium px-2 py-1 rounded-md bg-ivory text-muted border border-bordercream/80"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span className="text-xs font-medium text-navy/70">
                        {fac.cat}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>

            {canToggleExpand && (
              <div className="px-6 py-4 bg-cream/40 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-muted tabular-nums">
                  {showAll
                    ? `Showing all ${filtered.length} campus spaces`
                    : `Showing ${visibleFacilities.length} of ${filtered.length} campus spaces`}
                </span>
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="inline-flex items-center gap-2 h-9 px-4 rounded-lg bg-navy text-white text-xs font-medium hover:bg-navy/90 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <span>{showAll ? 'Show fewer spaces' : `View all ${filtered.length} spaces`}</span>
                  {showAll ? (
                    <ChevronUp size={16} strokeWidth={1.5} />
                  ) : (
                    <ChevronDown size={16} strokeWidth={1.5} />
                  )}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12 px-6 flex flex-col items-center gap-3">
            <MascotCompanion id="observing" size="md" animate="pop" />
            <p className="text-muted text-sm">No facilities match your search.</p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center justify-center h-9 px-4 rounded-lg bg-navy text-white text-xs font-medium hover:bg-navy/90 transition-colors duration-150"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </div>
    </>
  );
};

export default Home2FacilitiesDirectory;
