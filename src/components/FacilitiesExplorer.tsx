import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { startLenis, stopLenis } from '../utils/scroll';

export interface FacilitySpace {
  name: string;
  cat: 'Academic' | 'Innovation' | 'Creative' | 'Physical' | 'Nature' | 'Student Life';
  purpose: string;
  desc: string;
  age: string;
  tags: string[];
}

const CATEGORIES: Array<'All' | FacilitySpace['cat']> = [
  'All',
  'Academic',
  'Innovation',
  'Creative',
  'Physical',
  'Nature',
  'Student Life',
];

const FACILITY_SPACES: FacilitySpace[] = [
  {
    name: 'Science Laboratories',
    cat: 'Academic',
    purpose: 'Where questions become experiments.',
    desc: 'Fully equipped labs for physics, chemistry and biology, scaled to student age.',
    age: 'Grade 3+',
    tags: ['Science', 'Research', 'Inquiry'],
  },
  {
    name: 'Mathematics Studio',
    cat: 'Academic',
    purpose: 'Where numbers become visible and tangible.',
    desc: 'A hands-on space with manipulatives and visualisation tools for concrete-to-abstract learning.',
    age: 'All ages',
    tags: ['Mathematics', 'Problem-solving'],
  },
  {
    name: 'Language Lab',
    cat: 'Academic',
    purpose: 'Where a second language becomes a living skill.',
    desc: 'Immersive audio-visual language learning with small-group conversation practice.',
    age: 'Grade 1+',
    tags: ['Languages', 'Communication'],
  },
  {
    name: 'The Library',
    cat: 'Academic',
    purpose: 'Where curiosity has no deadline.',
    desc: 'An open, browsable collection supporting independent reading and research across every age.',
    age: 'All ages',
    tags: ['Reading', 'Research'],
  },
  {
    name: 'STEAM Lab',
    cat: 'Innovation',
    purpose: 'Where science, art and engineering meet on one table.',
    desc: 'A flexible project space for cross-disciplinary design and build challenges.',
    age: 'Grade 2+',
    tags: ['STEAM', 'Design', 'Making'],
  },
  {
    name: 'Robotics Lab',
    cat: 'Innovation',
    purpose: 'Where ideas learn to move.',
    desc: 'Robotics kits and competition-grade equipment supporting a progression from block coding to autonomous systems.',
    age: 'Grade 3+',
    tags: ['Robotics', 'Coding'],
  },
  {
    name: 'AI & Data Studio',
    cat: 'Innovation',
    purpose: 'Where students learn to question, not just use, technology.',
    desc: 'A space for data analysis, visualisation and introductory applied AI projects.',
    age: 'Grade 6+',
    tags: ['AI', 'Data', 'Technology'],
  },
  {
    name: 'Fab Lab',
    cat: 'Innovation',
    purpose: 'Where a prototype becomes a real object.',
    desc: '3D printing, laser cutting and digital fabrication tools for turning designs into physical products.',
    age: 'Grade 6+',
    tags: ['Fabrication', 'Design', 'Making'],
  },
  {
    name: 'Entrepreneurship Studio',
    cat: 'Innovation',
    purpose: 'Where a school project can become a real venture.',
    desc: 'A workspace for student ventures, pitch practice and applied economics projects.',
    age: 'Grade 8+',
    tags: ['Entrepreneurship', 'Economics'],
  },
  {
    name: 'Creative Studio',
    cat: 'Creative',
    purpose: 'Where visual ideas take shape.',
    desc: 'An open studio for drawing, painting and mixed media across every stage of skill.',
    age: 'All ages',
    tags: ['Art', 'Design'],
  },
  {
    name: 'Pottery Studio',
    cat: 'Creative',
    purpose: 'Where hands learn patience.',
    desc: 'Wheel and hand-building pottery space with kiln access for older students.',
    age: 'Grade 3+',
    tags: ['Ceramics', 'Making'],
  },
  {
    name: 'Music Rooms',
    cat: 'Creative',
    purpose: 'Where sound becomes practice.',
    desc: 'Individual and ensemble rehearsal rooms for instrumental and vocal music.',
    age: 'All ages',
    tags: ['Music', 'Performance'],
  },
  {
    name: 'Theatre',
    cat: 'Creative',
    purpose: 'Where a student finds their voice in front of others.',
    desc: 'A full performance space for drama, assemblies and student productions.',
    age: 'Grade 1+',
    tags: ['Theatre', 'Performance'],
  },
  {
    name: 'Dance Studio',
    cat: 'Creative',
    purpose: 'Where movement becomes expression.',
    desc: 'A sprung-floor studio for dance technique and choreography.',
    age: 'All ages',
    tags: ['Dance', 'Movement'],
  },
  {
    name: 'Swimming Pool',
    cat: 'Physical',
    purpose: 'Where every child learns a life skill.',
    desc: 'A coached programme from water confidence to competitive stroke technique.',
    age: 'All ages',
    tags: ['Swimming', 'Fitness'],
  },
  {
    name: 'Football Field',
    cat: 'Physical',
    purpose: 'Where teamwork is practised at full speed.',
    desc: 'A full-size pitch supporting coached training and inter-school fixtures.',
    age: 'Grade 1+',
    tags: ['Football', 'Team sport'],
  },
  {
    name: 'Tennis & Badminton Courts',
    cat: 'Physical',
    purpose: 'Where individual discipline meets competition.',
    desc: 'Coached courts supporting technique progression from beginner to competitive play.',
    age: 'Grade 1+',
    tags: ['Tennis', 'Badminton'],
  },
  {
    name: 'Cricket Ground',
    cat: 'Physical',
    purpose: 'Where patience and precision are trained together.',
    desc: 'A full ground with nets for structured skills coaching and match play.',
    age: 'Grade 2+',
    tags: ['Cricket', 'Team sport'],
  },
  {
    name: 'Athletics Track',
    cat: 'Physical',
    purpose: 'Where a child discovers what their body can do.',
    desc: 'A track and field space for speed, endurance and technique development.',
    age: 'All ages',
    tags: ['Athletics', 'Fitness'],
  },
  {
    name: 'Fitness Centre',
    cat: 'Physical',
    purpose: 'Where strength and healthy habits are built early.',
    desc: 'Age-appropriate strength and conditioning equipment for senior students.',
    age: 'Grade 9+',
    tags: ['Fitness', 'Wellbeing'],
  },
  {
    name: 'Biodiversity & Living Lab',
    cat: 'Nature',
    purpose: 'Where the campus itself becomes the curriculum.',
    desc: 'A living ecosystem of plants, water and soil used for real student research.',
    age: 'Grade 2+',
    tags: ['Ecology', 'Sustainability'],
  },
  {
    name: 'Outdoor Learning Spaces',
    cat: 'Nature',
    purpose: "Where a lesson doesn't need four walls.",
    desc: 'Open-air classrooms used across subjects for observation-based learning.',
    age: 'All ages',
    tags: ['Outdoor', 'Inquiry'],
  },
  {
    name: 'School Gardens',
    cat: 'Nature',
    purpose: 'Where students grow what they study.',
    desc: 'Working garden plots for science, sustainability and food-systems learning.',
    age: 'All ages',
    tags: ['Gardening', 'Sustainability'],
  },
  {
    name: 'Reading Nest',
    cat: 'Student Life',
    purpose: 'Where a young child falls in love with stories.',
    desc: 'A low-shelved, cushioned reading space designed specifically for Early Years.',
    age: 'Playgroup–Grade 2',
    tags: ['Reading', 'Early Years'],
  },
  {
    name: 'Collaboration Commons',
    cat: 'Student Life',
    purpose: 'Where group work has room to spread out.',
    desc: 'Flexible furniture and writable surfaces for project-based teamwork.',
    age: 'Grade 3+',
    tags: ['Collaboration', 'Project work'],
  },
  {
    name: 'Dining Hall',
    cat: 'Student Life',
    purpose: 'Where the school community eats together.',
    desc: 'A shared dining space supporting healthy, balanced meals across the day.',
    age: 'All ages',
    tags: ['Community', 'Wellbeing'],
  },
  {
    name: 'Performance Hall',
    cat: 'Student Life',
    purpose: 'Where the whole school gathers.',
    desc: 'A multi-purpose hall for assemblies, performances and school events.',
    age: 'All ages',
    tags: ['Performance', 'Community'],
  },
];

const FacilitiesExplorer: React.FC = () => {
  const [query, setQuery] = useState('');
  const [activeCat, setActiveCat] = useState<'All' | FacilitySpace['cat']>('All');
  const [selected, setSelected] = useState<FacilitySpace | null>(null);

  useEffect(() => {
    if (!selected) {
      startLenis();
      return;
    }
    stopLenis();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelected(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      startLenis();
    };
  }, [selected]);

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
            <button
              key={fac.name}
              type="button"
              onClick={() => setSelected(fac)}
              className="group text-left bg-white border border-bordercream rounded-xl p-5 sm:p-6 flex flex-col justify-between transition-[border-color,box-shadow,transform] duration-200 ease-smooth hover:-translate-y-0.5 hover:border-gold hover:shadow-[0_10px_24px_rgb(var(--navy-rgb)/0.07)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold motion-reduce:transition-none motion-reduce:transform-none"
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
                <h3 className="font-serif-display text-xl font-medium text-navy leading-snug mb-2 group-hover:text-navy/85">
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
            </button>
          ))}
        </div>
      ) : (
        <div className="text-center py-14 px-4 bg-cream/50 border border-dashed border-bordercream rounded-2xl space-y-3">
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

      {/* Facility Details Modal */}
      <AnimatePresence>
        {selected && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="facility-modal-title"
            data-lenis-prevent
            className="fixed inset-0 z-[100] flex items-start sm:items-center [@media(max-height:680px)]:items-start justify-center p-3 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 bg-navy/65 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 10 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative bg-white w-full max-w-lg max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] overflow-y-auto rounded-2xl border border-bordercream shadow-[0_18px_48px_rgb(var(--navy-rgb)/0.24)] z-10 my-auto"
            >
              <div className="h-1 w-full bg-gold sticky top-0 z-20" />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close facility details"
                className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-cream hover:bg-bordercream/70 text-muted hover:text-navy flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <X size={16} strokeWidth={1.5} />
              </button>

              <div className="p-6 sm:p-8 space-y-5">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-gold block mb-1.5">
                    {selected.cat}
                  </span>
                  <h3
                    id="facility-modal-title"
                    className="font-serif-display text-2xl sm:text-3xl font-medium text-navy leading-tight pr-8"
                  >
                    {selected.name}
                  </h3>
                  <p className="text-xs font-medium text-muted mt-1 tabular-nums">{selected.age}</p>
                </div>

                <div className="space-y-4 pt-4 border-t border-bordercream">
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-muted mb-1">
                      Purpose
                    </span>
                    <p className="font-serif-display italic text-base text-navy leading-relaxed">
                      &ldquo;{selected.purpose}&rdquo;
                    </p>
                  </div>

                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-muted mb-1">
                      About this space
                    </span>
                    <p className="text-sm text-charcoal/90 leading-relaxed">{selected.desc}</p>
                  </div>

                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-muted mb-2">
                      Related activities
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {selected.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-medium px-3 py-1 rounded-full bg-cream text-navy border border-bordercream"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="h-10 px-6 rounded-full bg-navy text-white text-xs font-medium hover:bg-navy/90 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default FacilitiesExplorer;
