import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';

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
    purpose: 'Where language(s) become a living skill.',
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
    </>
  );
};

export default FacilitiesExplorer;
