import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { CATEGORIES, FACILITY_SPACES } from '../data/facilities';
import type { FacilitySpace } from '../data/facilities';

const Home2FacilitiesDirectory: React.FC = () => {
  const [query, setQuery] = useState('');
  const [activeCat, setActiveCat] = useState<'All' | FacilitySpace['cat']>('All');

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

  const resetFilters = () => {
    setQuery('');
    setActiveCat('All');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Midnight Navy Filter Workspace */}
      <aside className="lg:col-span-4 bg-navy text-white rounded-2xl p-5 sm:p-6 border border-gold/25 lg:sticky lg:top-24 space-y-5">
        <div className="space-y-2">
          <label htmlFor="home2-facility-search" className="text-xs font-medium text-gold block">
            Directory Search
          </label>
          <div className="relative">
            <Search
              size={16}
              strokeWidth={1.6}
              className="text-white/55 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="home2-facility-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search robotics, swimming, library…"
              className="w-full h-11 pl-10 pr-9 rounded-xl bg-white/[0.07] border border-white/15 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/25 transition-colors duration-150"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear facility search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X size={14} strokeWidth={1.75} />
              </button>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <span className="text-xs font-medium text-white/65 block">
            Filter by Zone
          </span>
          <div
            role="tablist"
            aria-label="Filter facilities by category"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1.5"
          >
            {CATEGORIES.map((cat) => {
              const selected = activeCat === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCat(cat)}
                  className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-[13px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                    selected
                      ? 'bg-gold text-navy'
                      : 'bg-white/[0.04] text-white/80 hover:bg-white/[0.09] hover:text-white'
                  }`}
                >
                  <span className="truncate">{cat}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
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
            Showing {filtered.length} of {FACILITY_SPACES.length}
          </span>
          <Link
            to="/infrastructure"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-gold hover:text-white transition-colors duration-150"
          >
            <span>Tour Our Facilities</span>
            <ArrowRight size={14} strokeWidth={1.5} />
          </Link>
        </div>
      </aside>

      {/* Right Architectural Directory Ledger */}
      <div className="lg:col-span-8 bg-white border border-bordercream rounded-2xl overflow-hidden">
        <div className="px-5 sm:px-6 py-3.5 bg-cream/70 border-b border-bordercream flex items-center justify-between gap-3 text-xs font-medium text-muted">
          <span>Space &amp; Purpose</span>
          <span className="hidden sm:inline">Zone · Age Readiness</span>
        </div>

        {filtered.length > 0 ? (
          <ul className="divide-y divide-bordercream max-h-[640px] overflow-y-auto">
            {filtered.map((fac) => (
              <li
                key={fac.name}
                className="group p-5 sm:px-6 sm:py-5 transition-colors duration-150 hover:bg-ivory/80"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1.5 max-w-xl">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-serif-display text-xl sm:text-[22px] font-medium text-navy leading-snug">
                        {fac.name}
                      </h3>
                    </div>
                    <p className="text-sm text-charcoal leading-relaxed">
                      {fac.purpose}
                    </p>
                    <p className="text-xs text-muted leading-relaxed">
                      {fac.desc}
                    </p>
                  </div>

                  <div className="sm:text-right shrink-0 flex sm:flex-col items-center sm:items-end gap-2">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-cream border border-bordercream text-[11px] font-medium text-navy">
                      {fac.cat}
                    </span>
                    <span className="text-xs font-medium text-[#8A6318] tabular-nums">
                      {fac.age}
                    </span>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-bordercream/50 flex flex-wrap gap-1.5">
                  {fac.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-ivory text-muted border border-bordercream/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="text-center py-16 px-6 space-y-3">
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
  );
};

export default Home2FacilitiesDirectory;
