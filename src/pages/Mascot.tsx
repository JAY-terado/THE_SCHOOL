import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  Compass,
  Eye,
  Flame,
  HeartHandshake,
  Lightbulb,
  Shield,
  Sparkles,
  Users,
} from 'lucide-react';
import CtaBand from '../components/CtaBand';
import SectionEyebrow from '../components/SectionEyebrow';
import { useGsapReveal } from '../hooks/useGsapReveal';

interface MascotStage {
  id: 'playgroup' | 'nursery' | 'junior-kg' | 'senior-kg' | 'grade-1-plus';
  num: string;
  label: string;
  age: string;
  tagline: string;
  description: string;
  atSchool: string;
  image: string;
  imageAlt: string;
  cardImageHeight: string;
  highlights: string[];
}

const Mascot: React.FC = () => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useGsapReveal(pageRef);

  const mascotStages: MascotStage[] = [
    {
      id: 'playgroup',
      num: '01',
      label: 'Playgroup',
      age: '1½–2½ years',
      tagline: 'A gentle welcome',
      description:
        'The little cub wears a navy TSE polo. Its round cheeks, tilted head and soft paws give children a friendly face to look for on their first day.',
      atSchool:
        'Place the cub on welcome cards and cubby labels so children can find a familiar face each morning.',
      image: '/mascot/01_Playgroup.png',
      imageAlt: 'Playgroup TSE Wolf cub seated in a navy TSE polo shirt',
      cardImageHeight: 'h-24 sm:h-28',
      highlights: ['Navy TSE polo', 'Tilted head', 'Welcome & cubby cards'],
    },
    {
      id: 'nursery',
      num: '02',
      label: 'Nursery',
      age: '2½–3½ years',
      tagline: 'Ready to explore',
      description:
        'The cub sits a little taller. Its ears stand up and its eyes look straight ahead, as if it has just heard a sound in the garden.',
      atSchool:
        'Use the cub on discovery cards with a question for the group. “What can you hear outside?”',
      image: '/mascot/02_Nursery.png',
      imageAlt: 'Nursery TSE Wolf cub sitting upright with attentive ears',
      cardImageHeight: 'h-28 sm:h-32',
      highlights: ['Upright ears', 'Curious gaze', 'Discovery cards'],
    },
    {
      id: 'junior-kg',
      num: '03',
      label: 'Junior KG',
      age: '3½–4½ years',
      tagline: 'Trying things out',
      description:
        'With a raised tail and a wide smile, the young wolf turns towards something new. Longer legs and a steady stance give it a more independent look.',
      atSchool:
        'Let the wolf introduce a building activity. “Can you make a bridge that holds three blocks?”',
      image: '/mascot/03_Junior_KG.png',
      imageAlt: 'Junior KG young TSE Wolf smiling with raised tail and steady stance',
      cardImageHeight: 'h-32 sm:h-36',
      highlights: ['Raised tail', 'Steady stance', 'Building prompts'],
    },
    {
      id: 'senior-kg',
      num: '04',
      label: 'Senior KG',
      age: '4½–6 years',
      tagline: 'Growing together',
      description:
        "The wolf's coat deepens to midnight navy. Amber eyes and a fuller ruff hint at the older wolf, while the familiar smile stays in place.",
      atSchool:
        'Use the wolf on classroom helper cards to invite children to take turns and look after one another.',
      image: '/mascot/04_Senior_KG.png',
      imageAlt: 'Senior KG TSE Wolf in midnight navy coat with amber eyes and fuller ruff',
      cardImageHeight: 'h-36 sm:h-40',
      highlights: ['Midnight navy coat', 'Amber eyes', 'Classroom helper cards'],
    },
    {
      id: 'grade-1-plus',
      num: '05',
      label: 'Grade 1 & above',
      age: 'Primary and beyond',
      tagline: 'Leading the pack',
      description:
        'The upright ears, ivory cheeks and amber eyes come together in a single emblem. Its steady gaze gives the older children a symbol they can carry as a team.',
      atSchool:
        'Use the emblem on team banners, club badges and sports day programmes. Keep the school crest for official documents.',
      image: '/mascot/05_Grade_1_and_Above.png',
      imageAlt: 'Grade 1 and above TSE Wolf head emblem with steady amber gaze',
      cardImageHeight: 'h-28 sm:h-32',
      highlights: ['Team emblem', 'Club & sports badges', 'Steady amber gaze'],
    },
  ];

  const [activeStageId, setActiveStageId] = useState<MascotStage['id']>('playgroup');
  const activeIndex = mascotStages.findIndex((stage) => stage.id === activeStageId);
  const activeStage = mascotStages[activeIndex] ?? mascotStages[0];

  const triadStatements = [
    'Strength with wisdom',
    'Courage with compassion',
    'Independence with responsibility',
  ];

  const coreValues = [
    {
      num: '01',
      icon: Eye,
      title: 'Wisdom',
      desc: 'The ability to observe, question, understand and make thoughtful decisions. We encourage students to look beyond immediate answers and develop the judgement to think for themselves.',
    },
    {
      num: '02',
      icon: Compass,
      title: 'Courage',
      desc: 'The confidence to explore the unfamiliar, embrace challenges, express ideas and learn from mistakes. Courage is not the absence of fear; it is the willingness to move forward despite it.',
    },
    {
      num: '03',
      icon: Sparkles,
      title: 'Curiosity',
      desc: 'The desire to discover, investigate and understand how the world works. We believe meaningful learning begins with questions and grows through exploration.',
    },
    {
      num: '04',
      icon: Shield,
      title: 'Resilience',
      desc: 'The determination to persevere, adapt and grow through difficulties. We teach students that setbacks are opportunities to reflect, improve and try again.',
    },
    {
      num: '05',
      icon: HeartHandshake,
      title: 'Compassion',
      desc: 'The understanding that strength must be accompanied by empathy, respect and consideration for others. Excellence has little meaning without good character.',
    },
    {
      num: '06',
      icon: Users,
      title: 'Leadership',
      desc: "The ability to take initiative, act responsibly and create a positive impact. At TSE, leadership is not defined by a title or position, but by one's actions, decisions and influence on others.",
    },
  ];

  const tclPillars = [
    {
      num: '01',
      keyword: 'Think',
      icon: Brain,
      lead: 'Thoughtful thinkers',
      summary: 'Observe before acting, challenge conventions, and build the judgement to think independently.',
      habits: [
        'Observe carefully',
        'Ask meaningful questions',
        'Challenge assumptions',
        'Make informed decisions',
      ],
    },
    {
      num: '02',
      keyword: 'Create',
      icon: Lightbulb,
      lead: 'Imaginative creators',
      summary: 'Turn open inquiry and foundational knowledge into original, practical ideas.',
      habits: [
        'Imagine possibilities',
        'Experiment with ideas',
        'Embrace innovation',
        'Shape meaningful solutions',
      ],
    },
    {
      num: '03',
      keyword: 'Lead',
      icon: Flame,
      lead: 'Responsible leaders',
      summary: 'Empower those around you through everyday integrity rather than position or title.',
      habits: [
        'Take responsibility',
        'Act with integrity',
        'Show compassion',
        'Inspire through action',
      ],
    },
  ];

  const lastingCommitments = [
    { num: '01', text: 'To think carefully before acting' },
    { num: '02', text: 'To hold the courage to explore unfamiliar ground' },
    { num: '03', text: 'To remain resilient when challenged' },
    { num: '04', text: 'To treat others with empathy and compassion' },
    { num: '05', text: 'To lead through actions rather than titles' },
  ];

  const handleStageKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const nextIndex =
      e.key === 'ArrowRight'
        ? (index + 1) % mascotStages.length
        : (index - 1 + mascotStages.length) % mascotStages.length;
    setActiveStageId(mascotStages[nextIndex].id);
  };

  const stepStage = (delta: number) => {
    const nextIndex = (activeIndex + delta + mascotStages.length) % mascotStages.length;
    setActiveStageId(mascotStages[nextIndex].id);
  };

  return (
    <div ref={pageRef}>
      {/* ── HERO SPLIT ── */}
      <section className="relative bg-navy text-white py-12 sm:py-16 xl:py-20 [@media(max-height:680px)]:py-8 px-4 sm:px-6 md:pr-14 xl:px-8 border-b border-gold/20 overflow-hidden">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <SectionEyebrow>Our Identity · The TSE Wolf</SectionEyebrow>

            <h1 className="font-serif-display text-4xl sm:text-5xl xl:text-6xl [@media(max-height:680px)]:text-4xl font-medium leading-[1.06] tracking-[-0.02em] text-white">
              The TSE Wolf —{' '}
              <span className="text-gold font-normal block sm:inline">
                A Spirit of Excellence
              </span>
            </h1>

            <p className="font-serif-display text-lg sm:text-xl text-gold/90 tracking-[0.04em]">
              Think. Create. Lead.
            </p>

            <p className="text-white/85 text-sm sm:text-[15px] md:text-base max-w-xl leading-relaxed">
              From a cub in a school polo to a wolf with a steady gaze, the TSE mascot grows alongside our students. Its upright ears and ivory cheeks stay familiar at every age—reflecting character, wisdom, and purposeful leadership from Playgroup through Grade 12.
            </p>

            <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-white/15">
              {triadStatements.map((statement) => (
                <p
                  key={statement}
                  className="pt-2 text-xs sm:text-[13px] font-medium text-white/90 leading-snug"
                >
                  {statement}
                </p>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="#wolf-progression"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-gold text-navy font-medium text-sm hover:bg-gold/90 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Meet All Five Stages</span>
                <ArrowRight size={16} strokeWidth={1.5} />
              </a>
              <a
                href="#core-values"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-lg border border-white/20 text-white/90 font-medium text-sm hover:border-gold/60 hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <span>Explore Six Values</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="relative max-w-sm sm:max-w-md mx-auto">
              <div className="rounded-2xl border border-gold/40 bg-white/[0.04] p-3 sm:p-4 shadow-[0_20px_50px_rgba(4,12,24,0.45)]">
                <div className="aspect-square w-full rounded-xl bg-ivory p-6 sm:p-8 flex items-center justify-center">
                  <img
                    src="/mascot/05_Grade_1_and_Above.png"
                    alt="The TSE Wolf official emblem with upright ears, ivory cheeks, and steady amber eyes"
                    width={1024}
                    height={1024}
                    className="w-full h-full object-contain"
                  />
                </div>
                <figcaption className="mt-3 pt-3 border-t border-white/15 flex items-center justify-between gap-2 text-xs px-1">
                  <span className="text-gold font-medium">The TSE Wolf Emblem</span>
                  <span className="text-white/70">Playgroup to Grade 12</span>
                </figcaption>
              </div>
            </figure>
          </div>
        </div>
      </section>

      {/* ── FIVE-STAGE MASCOT PROGRESSION & INTERACTIVE SHOWCASE ── */}
      <section
        id="wolf-progression"
        className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 md:pr-14 xl:px-8 bg-ivory border-b border-bordercream"
      >
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2.5">
              <SectionEyebrow>Five Stages of Growth</SectionEyebrow>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-medium text-navy leading-[1.12]">
                One mascot that grows{' '}
                <span className="text-[#8A6318] font-normal">with every age</span>
              </h2>
            </div>
            <p className="text-sm text-muted max-w-md leading-relaxed">
              Select a stage below to inspect its full illustration, character traits, and everyday campus role.
            </p>
          </div>

          {/* 5-Stage Lineup Selector (Mirrors PDF Overview Lineup) */}
          <div
            role="tablist"
            aria-label="Five stages of The TSE Wolf"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4"
          >
            {mascotStages.map((stage, index) => {
              const selected = stage.id === activeStage.id;
              return (
                <button
                  key={stage.id}
                  id={`mascot-tab-${stage.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`mascot-panel-${stage.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveStageId(stage.id)}
                  onKeyDown={(e) => handleStageKeyDown(e, index)}
                  className={`group relative rounded-2xl border p-4 sm:p-5 text-center flex flex-col justify-between transition-[background-color,border-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                    selected
                      ? 'bg-white border-navy shadow-[0_12px_30px_rgb(var(--navy-rgb)/0.1)]'
                      : 'bg-cream/60 border-bordercream hover:bg-white hover:border-gold/70'
                  } ${index === 4 ? 'col-span-2 sm:col-span-1' : ''}`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-4 top-0 h-0.5 rounded-full transition-opacity duration-200 ${
                      selected ? 'bg-gold opacity-100' : 'bg-gold opacity-0 group-hover:opacity-60'
                    }`}
                  />

                  <div className="flex items-center justify-between text-[11px] font-mono tabular-nums mb-2">
                    <span className={selected ? 'text-[#8A6318] font-medium' : 'text-muted'}>
                      {stage.num}
                    </span>
                    <span
                      className={`w-2 h-2 rounded-full transition-colors ${
                        selected ? 'bg-navy' : 'bg-bordercream group-hover:bg-gold'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="h-40 sm:h-44 flex items-end justify-center pb-3">
                    <img
                      src={stage.image}
                      alt=""
                      aria-hidden="true"
                      className={`${stage.cardImageHeight} w-auto object-contain transition-transform duration-300 ease-smooth group-hover:-translate-y-1 motion-reduce:transition-none`}
                    />
                  </div>

                  <div className="pt-3 border-t border-bordercream/80 space-y-1">
                    <span className="block font-serif-display text-xl font-medium text-navy leading-tight">
                      {stage.label}
                    </span>
                    <span className="block text-[11px] text-muted tabular-nums">
                      {stage.age}
                    </span>
                    <span className="block font-serif-display text-[15px] text-[#8A6318]">
                      {stage.tagline}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Split Detail Card (Mirrors PDF Individual Stage Pages) */}
          <div
            id={`mascot-panel-${activeStage.id}`}
            role="tabpanel"
            aria-labelledby={`mascot-tab-${activeStage.id}`}
            className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-bordercream bg-white shadow-[0_18px_44px_rgb(var(--navy-rgb)/0.08)]"
          >
            {/* Left Navy Editorial Column */}
            <div className="lg:col-span-5 bg-navy text-white p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium uppercase tracking-[0.14em] text-gold">
                    {activeStage.age}
                  </span>
                  <span className="font-mono text-xs text-white/60 tabular-nums">
                    Stage {activeStage.num} / 05
                  </span>
                </div>

                <div>
                  <h3 className="font-serif-display text-3xl sm:text-4xl font-medium text-white leading-tight">
                    {activeStage.label}
                  </h3>
                  <p className="font-serif-display text-xl text-gold mt-1">
                    {activeStage.tagline}
                  </p>
                </div>

                <p className="text-white/85 text-sm sm:text-[15px] leading-relaxed">
                  {activeStage.description}
                </p>
              </div>

              <div className="space-y-6">
                <div className="pt-5 border-t border-white/15 space-y-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold block">
                    At School
                  </span>
                  <p className="text-sm text-white/85 leading-relaxed">
                    {activeStage.atSchool}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => stepStage(-1)}
                    className="inline-flex items-center gap-2 text-xs font-medium text-white/80 hover:text-gold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded px-1.5 py-1"
                  >
                    <ArrowLeft size={14} strokeWidth={1.5} />
                    <span>Previous stage</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => stepStage(1)}
                    className="inline-flex items-center gap-2 text-xs font-medium text-gold hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded px-1.5 py-1"
                  >
                    <span>Next stage</span>
                    <ArrowRight size={14} strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Ivory Full Illustration Canvas */}
            <div className="lg:col-span-7 bg-ivory/70 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-6">
              <div className="flex-1 flex items-center justify-center min-h-[260px] sm:min-h-[340px]">
                <img
                  key={activeStage.id}
                  src={activeStage.image}
                  alt={activeStage.imageAlt}
                  className="max-h-[260px] sm:max-h-[360px] w-auto object-contain"
                />
              </div>

              <div className="pt-4 border-t border-bordercream flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {activeStage.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium text-navy bg-white border border-bordercream rounded-full px-3 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="text-xs text-muted">
                  The TSE Wolf · Stage {activeStage.num}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY A WOLF? ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 md:pr-14 xl:px-8 bg-cream border-b border-bordercream">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div data-gsap="reveal" className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
            <SectionEyebrow>Why a Wolf?</SectionEyebrow>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-medium text-navy leading-[1.12]">
              The spirit behind{' '}
              <span className="text-[#8A6318] font-normal">the symbol</span>
            </h2>
            <p className="text-muted text-[15px] leading-relaxed">
              The wolf was chosen not as a temporary motif for one age group, but as an enduring institutional standard—equally at home on a Playgroup cubby card and a Grade 12 sports banner.
            </p>
          </div>

          <div data-gsap="reveal" className="lg:col-span-7 space-y-6">
            <p className="text-charcoal text-[15px] sm:text-base leading-relaxed">
              Throughout nature, the wolf is recognised for its intelligence, adaptability, keen awareness, and resilience. It observes before acting, navigates shifting terrain with quiet determination, and demonstrates the balance between individual capability and collective strength.
            </p>
            <p className="text-muted text-[15px] leading-relaxed">
              These qualities mirror the foundations of our educational philosophy. We seek to nurture independent thinkers who remain curious about the world, courageous enough to question convention, and compassionate enough to uplift the people around them.
            </p>

            <blockquote className="bg-white border border-bordercream border-l-2 border-l-gold rounded-xl p-6 sm:p-8 space-y-3">
              <p className="font-serif-display text-xl sm:text-2xl text-navy leading-snug">
                True excellence is not simply about being the strongest or the fastest—it is having the wisdom to think independently, the courage to explore new possibilities, and the character to make a positive difference.
              </p>
              <footer className="text-xs font-medium text-muted">
                Institutional Ethos · The School of Excellence
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* ── SIX CORE VALUES ── */}
      <section
        id="core-values"
        className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 md:pr-14 xl:px-8 bg-ivory border-b border-bordercream"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl space-y-2.5">
              <SectionEyebrow>The Values Behind Our Wolf</SectionEyebrow>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-medium text-navy leading-[1.12]">
                Six qualities that shape{' '}
                <span className="text-[#8A6318] font-normal">every TSE learner</span>
              </h2>
            </div>
            <p className="text-xs font-medium text-muted tabular-nums shrink-0">
              06 Foundational Values
            </p>
          </div>

          <div
            data-gsap="stagger"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-bordercream bg-white rounded-2xl overflow-hidden border"
          >
            {coreValues.map((val) => {
              const Icon = val.icon;
              return (
                <article
                  key={val.title}
                  data-gsap="item"
                  className="group relative p-6 sm:p-7 border-b border-bordercream sm:border-r sm:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0 transition-colors duration-200 hover:bg-ivory"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-gold origin-left scale-x-0 transition-transform duration-300 ease-smooth group-hover:scale-x-100 motion-reduce:transition-none"
                  />

                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="w-10 h-10 rounded-full bg-cream border border-bordercream grid place-items-center text-navy transition-colors duration-200 group-hover:bg-navy group-hover:text-gold group-hover:border-navy">
                      <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-muted tabular-nums">
                      {val.num}
                    </span>
                  </div>

                  <h3 className="font-serif-display text-2xl font-medium text-navy leading-snug mb-2">
                    {val.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed">
                    {val.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── THINK. CREATE. LEAD. ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 md:pr-14 xl:px-8 bg-navy text-white border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-10 sm:mb-12 space-y-3">
            <SectionEyebrow>The Spirit of TSE</SectionEyebrow>
            <h2 className="font-serif-display text-3xl sm:text-4xl md:text-[42px] font-medium text-white leading-[1.12]">
              Think. Create. Lead.
            </h2>
            <p className="text-white/75 text-sm sm:text-[15px] leading-relaxed">
              The TSE Wolf brings our three foundational principles to life—shaping thoughtful thinkers, imaginative creators, and responsible leaders.
            </p>
          </div>

          <div data-gsap="stagger" className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {tclPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.keyword}
                  data-gsap="item"
                  className="rounded-2xl bg-white/[0.04] border border-white/15 p-6 sm:p-7 flex flex-col justify-between transition-colors duration-200 hover:border-gold/50"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span className="inline-flex items-center gap-2 text-xs font-mono text-gold tabular-nums">
                        <span>{pillar.num}</span>
                        <span className="w-4 h-px bg-gold/60" aria-hidden="true" />
                        <span>{pillar.lead}</span>
                      </span>
                      <Icon size={18} strokeWidth={1.5} className="text-gold shrink-0" aria-hidden="true" />
                    </div>

                    <h3 className="font-serif-display text-3xl font-medium text-white mb-2.5">
                      {pillar.keyword}.
                    </h3>
                    <p className="text-white/75 text-sm leading-relaxed mb-6">
                      {pillar.summary}
                    </p>
                  </div>

                  <ul className="pt-4 border-t border-white/10 space-y-2 text-[13px] text-white/85">
                    {pillar.habits.map((habit) => (
                      <li key={habit} className="flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" aria-hidden="true" />
                        <span>{habit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── STRONGER TOGETHER & LASTING SYMBOL ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 md:pr-14 xl:px-8 bg-cream border-b border-bordercream">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div data-gsap="reveal" className="lg:col-span-6 space-y-5">
            <SectionEyebrow>Pack &amp; Individual</SectionEyebrow>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-medium text-navy leading-[1.15]">
              Stronger together.{' '}
              <span className="text-[#8A6318] font-normal block sm:inline">
                Responsible as individuals.
              </span>
            </h2>
            <p className="text-muted text-[15px] leading-relaxed">
              The wolf reminds us that individual strength and collective responsibility walk side by side. We encourage every learner to stand with conviction while recognising the shared value of collaboration and mutual respect.
            </p>
            <p className="text-muted text-[15px] leading-relaxed">
              At The School of Excellence, leadership is never defined by dominance over others. Across team banners, club badges, and sports day programmes, the wolf emblem unites our students while our school crest continues to mark official academic records.
            </p>
            <div className="pt-1">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-medium text-navy hover:text-[#8A6318] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-md"
              >
                <span>Read Our Institutional Story</span>
                <ArrowRight size={15} strokeWidth={1.5} />
              </Link>
            </div>
          </div>

          <div
            data-gsap="reveal"
            className="lg:col-span-6 bg-navy text-white rounded-2xl p-6 sm:p-8 border border-gold/25 space-y-6"
          >
            <div className="space-y-2">
              <span className="text-xs font-medium text-gold block">
                More Than a Mascot · A Lasting Symbol
              </span>
              <h3 className="font-serif-display text-2xl sm:text-3xl font-medium text-white leading-snug">
                What our students carry forward
              </h3>
            </div>

            <ul className="divide-y divide-white/10">
              {lastingCommitments.map((item) => (
                <li key={item.num} className="py-3 flex items-baseline gap-4 text-sm text-white/90">
                  <span className="font-mono text-xs text-gold tabular-nums shrink-0">
                    {item.num}
                  </span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-white/15 space-y-1.5">
              <p className="font-serif-display text-xl sm:text-2xl text-gold leading-snug">
                Excellence is not simply something we achieve. It is something we become.
              </p>
              <p className="text-xs text-white/65 tracking-[0.06em]">
                The TSE Wolf · The School of Excellence
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        surface="offwhite"
        title="See how the TSE spirit lives on campus"
        description="Discover how Think. Create. Lead. shapes every classroom, studio, and stage from Playgroup to Grade 12."
        primaryAction={{ label: 'Explore Admissions', to: '/admissions' }}
        secondaryAction={{ label: 'View Academics', to: '/academics' }}
      />
    </div>
  );
};

export default Mascot;
