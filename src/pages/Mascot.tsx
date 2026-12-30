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
import MascotCompanion from '../components/MascotCompanion';
import { MASCOT_CATALOG } from '../data/mascots';
import type { MascotId } from '../data/mascots';
import { useGsapReveal } from '../hooks/useGsapReveal';

interface MascotStage {
  id: 'playgroup' | 'nursery' | 'junior-kg' | 'senior-kg' | 'grade-1-plus';
  mascotId: MascotId;
  label: string;
  age: string;
  tagline: string;
  description: string;
  atSchool: string;
  cardImageHeight: string;
  highlights: string[];
}

const Mascot: React.FC = () => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useGsapReveal(pageRef);

  const mascotStages: MascotStage[] = [
    {
      id: 'playgroup',
      mascotId: 'stageEarlyYears',
      label: 'Early Years',
      age: 'Playgroup – Sr KG',
      tagline: 'A gentle welcome',
      description:
        'The little cub wears a navy TSE hoodie. Its round cheeks, tilted ears and soft paws give our youngest learners a friendly, reassuring face on their very first day.',
      atSchool:
        'Place the cub on welcome cards, cubby labels, and story-time displays so children find a familiar face each morning.',
      cardImageHeight: 'h-24 sm:h-28',
      highlights: ['Navy TSE hoodie', 'Gentle seated pose', 'Welcome & cubby cards'],
    },
    {
      id: 'nursery',
      mascotId: 'stagePrimary',
      label: 'Primary School',
      age: 'Grades 1–5',
      tagline: 'Ready to explore',
      description:
        'With a navy and gold polo, school backpack, and raised fist, the Primary wolf captures curiosity, growing confidence, and enthusiasm for hands-on discovery.',
      atSchool:
        'Use on inquiry boards, reading passports, and project corners to celebrate effort and everyday breakthroughs.',
      cardImageHeight: 'h-28 sm:h-32',
      highlights: ['Backpack & polo', 'Enthusiastic pose', 'Discovery & reading cards'],
    },
    {
      id: 'junior-kg',
      mascotId: 'stageMiddle',
      label: 'Lower Secondary',
      age: 'Grades 6–8',
      tagline: 'Growing independent',
      description:
        'Wearing a sleek navy zip hoodie with gold accents, the Lower Secondary wolf stands steady and self-assured—mirroring students stepping into analytical thinking and teamwork.',
      atSchool:
        'Feature on robotics club guides, project briefs, and house spirit displays as students build identity and collaboration.',
      cardImageHeight: 'h-32 sm:h-36',
      highlights: ['Navy zip hoodie', 'Steady stance', 'Clubs & project guides'],
    },
    {
      id: 'senior-kg',
      mascotId: 'stageHigh',
      label: 'Upper Secondary',
      age: 'Grades 9–10',
      tagline: 'Leading with poise',
      description:
        'With folded arms and a warm, confident smile in the signature polo, the Upper Secondary wolf represents discipline, resilience, and purposeful preparation.',
      atSchool:
        'Use across student council boards, debate showcases, and academic challenge initiatives throughout Grades 9–10.',
      cardImageHeight: 'h-36 sm:h-40',
      highlights: ['Signature school polo', 'Confident posture', 'Council & athletics boards'],
    },
    {
      id: 'grade-1-plus',
      mascotId: 'stageSenior',
      label: 'Advance (AS & A Level)',
      age: 'Grades 11–12',
      tagline: 'Ready for the world',
      description:
        'In a tailored navy blazer with gold trim and striped tie, the Senior School wolf embodies scholarship, maturity, and principled leadership. Our crest stays reserved for official records.',
      atSchool:
        'Display on university readiness guides, graduation programmes, mentorship handbooks, and senior house banners.',
      cardImageHeight: 'h-36 sm:h-44',
      highlights: ['Formal blazer & tie', 'Senior leadership', 'Graduation & alumni'],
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
      icon: Eye,
      title: 'Wisdom',
      desc: 'The ability to observe, question, understand and make thoughtful decisions. We encourage students to look beyond immediate answers and develop the judgement to think for themselves.',
    },
    {
      icon: Compass,
      title: 'Courage',
      desc: 'The confidence to explore the unfamiliar, embrace challenges, express ideas and learn from mistakes. Courage is not the absence of fear; it is the willingness to move forward despite it.',
    },
    {
      icon: Sparkles,
      title: 'Curiosity',
      desc: 'The desire to discover, investigate and understand how the world works. We believe meaningful learning begins with questions and grows through exploration.',
    },
    {
      icon: Shield,
      title: 'Resilience',
      desc: 'The determination to persevere, adapt and grow through difficulties. We teach students that setbacks are opportunities to reflect, improve and try again.',
    },
    {
      icon: HeartHandshake,
      title: 'Compassion',
      desc: 'The understanding that strength must be accompanied by empathy, respect and consideration for others. Excellence has little meaning without good character.',
    },
    {
      icon: Users,
      title: 'Leadership',
      desc: "The ability to take initiative, act responsibly and create a positive impact. At TSE, leadership is not defined by a title or position, but by one's actions, decisions and influence on others.",
    },
  ];

  const tclPillars: {
    keyword: string;
    icon: typeof Brain;
    mascotId: MascotId;
    lead: string;
    summary: string;
    habits: string[];
  }[] = [
    {
      keyword: 'Think',
      icon: Brain,
      mascotId: 'thinking',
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
      keyword: 'Create',
      icon: Lightbulb,
      mascotId: 'drawing',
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
      keyword: 'Lead',
      icon: Flame,
      mascotId: 'standingConfidently',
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
    'To think carefully before acting',
    'To hold the courage to explore unfamiliar ground',
    'To remain resilient when challenged',
    'To treat others with empathy and compassion',
    'To lead through actions rather than titles',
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
      <section className="bg-navy text-white py-12 sm:py-16 xl:py-20 [@media(max-height:680px)]:py-8 px-4 sm:px-6 xl:px-8 border-b border-gold/20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <SectionEyebrow>Our Identity · The TSE Wolf</SectionEyebrow>

            <h1 className="font-serif-display text-4xl sm:text-5xl xl:text-6xl [@media(max-height:680px)]:text-4xl font-medium leading-[1.06] tracking-[-0.02em] text-white">
              The TSE Wolf —{' '}
              <span className="text-gold font-normal block sm:inline">
                A Spirit of Excellence
              </span>
            </h1>

            <p className="font-serif-display text-lg sm:text-xl text-gold">
              Think. Create. Lead.
            </p>

            <p className="text-white/85 text-sm sm:text-base max-w-xl leading-relaxed">
              From a cub in a school polo to a wolf with a steady gaze, the TSE mascot grows alongside our students. Its upright ears and ivory cheeks stay familiar at every age—reflecting character, wisdom, and purposeful leadership from Playgroup through Grade 12.
            </p>

            <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-white/15">
              {triadStatements.map((statement) => (
                <p
                  key={statement}
                  className="pt-2 text-xs sm:text-sm font-medium text-white/90 leading-snug"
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
                <span>Explore stages</span>
                <ArrowRight size={16} strokeWidth={1.5} />
              </a>
              <a
                href="#core-values"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-lg border border-white/20 text-white/90 font-medium text-sm hover:border-gold/60 hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <span>Core values</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="max-w-sm sm:max-w-md mx-auto">
              <div className="rounded-2xl border border-gold/30 bg-white/[0.04] p-2">
                <div className="aspect-square w-full rounded-lg bg-ivory p-4 sm:p-6 flex items-end justify-center overflow-hidden">
                  <MascotCompanion
                    id="seniorBookHero"
                    eager
                    size="xl"
                    imgClassName="max-h-[260px] sm:max-h-[340px] w-auto object-contain"
                  />
                </div>
                <figcaption className="px-3 py-3 border-t border-white/15 flex items-center justify-between gap-2 text-xs">
                  <span className="text-gold font-medium">The TSE Wolf</span>
                  <span className="text-white/70">Playgroup to Grade 12</span>
                </figcaption>
              </div>
            </figure>
          </div>
        </div>
      </section>

      {/* ── MASCOT PROGRESSION & INTERACTIVE SHOWCASE ── */}
      <section
        id="wolf-progression"
        className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-ivory border-b border-bordercream"
      >
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-3">
              <SectionEyebrow>Stages of Growth</SectionEyebrow>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-medium text-navy leading-[1.12]">
                One mascot that grows{' '}
                <span className="text-[#8A6318] font-normal">with every age</span>
              </h2>
            </div>
            <p className="text-sm text-muted max-w-md leading-relaxed">
              Select a stage below to inspect its full illustration, character traits, and everyday campus role.
            </p>
          </div>

          {/* Stage Lineup Selector */}
          <div
            role="tablist"
            aria-label="Stages of The TSE Wolf"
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
                  className={`group relative rounded-2xl border p-4 sm:p-5 text-center flex flex-col justify-between transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                    selected
                      ? 'bg-white border-navy'
                      : 'bg-cream/60 border-bordercream hover:bg-white hover:border-gold/70'
                  } ${index === 4 ? 'col-span-2 sm:col-span-1' : ''}`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-4 top-0 h-px transition-opacity duration-150 ${
                      selected ? 'bg-navy opacity-100' : 'bg-gold opacity-0 group-hover:opacity-80'
                    }`}
                  />

                  <div className="h-40 sm:h-44 flex items-end justify-center pb-3 pt-2">
                    <img
                      src={MASCOT_CATALOG[stage.mascotId].src}
                      alt=""
                      aria-hidden="true"
                      width={MASCOT_CATALOG[stage.mascotId].width}
                      height={MASCOT_CATALOG[stage.mascotId].height}
                      loading="lazy"
                      decoding="async"
                      className={`${stage.cardImageHeight} w-auto object-contain`}
                    />
                  </div>

                  <div className="pt-3 border-t border-bordercream/80 space-y-1">
                    <span className="block font-serif-display text-xl font-medium text-navy leading-tight">
                      {stage.label}
                    </span>
                    <span className="block text-xs text-muted tabular-nums">
                      {stage.age}
                    </span>
                    <span className="block font-serif-display text-sm text-[#8A6318]">
                      {stage.tagline}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Split Detail Card */}
          <div
            id={`mascot-panel-${activeStage.id}`}
            role="tabpanel"
            aria-labelledby={`mascot-tab-${activeStage.id}`}
            className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-bordercream bg-white"
          >
            {/* Left Navy Editorial Column */}
            <div className="lg:col-span-5 bg-navy text-white p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <span className="text-xs font-medium text-gold block">
                  {activeStage.age}
                </span>

                <div>
                  <h3 className="font-serif-display text-3xl sm:text-4xl font-medium text-white leading-tight">
                    {activeStage.label}
                  </h3>
                  <p className="font-serif-display text-xl text-gold mt-1">
                    {activeStage.tagline}
                  </p>
                </div>

                <p className="text-white/85 text-sm sm:text-base leading-relaxed">
                  {activeStage.description}
                </p>
              </div>

              <div className="space-y-6">
                <div className="pt-5 border-t border-white/15 space-y-2">
                  <span className="text-xs font-medium text-gold block">
                    At school
                  </span>
                  <p className="text-sm text-white/85 leading-relaxed">
                    {activeStage.atSchool}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => stepStage(-1)}
                    className="inline-flex items-center gap-2 text-xs font-medium text-white/80 hover:text-gold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded px-2 py-1"
                  >
                    <ArrowLeft size={16} strokeWidth={1.5} />
                    <span>Previous stage</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => stepStage(1)}
                    className="inline-flex items-center gap-2 text-xs font-medium text-gold hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded px-2 py-1"
                  >
                    <span>Next stage</span>
                    <ArrowRight size={16} strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Ivory Full Illustration Canvas */}
            <div className="lg:col-span-7 bg-ivory/70 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-6">
              <div className="flex-1 flex items-center justify-center min-h-[260px] sm:min-h-[340px]">
                <MascotCompanion
                  key={activeStage.id}
                  id={activeStage.mascotId}
                  size="xl"
                  animate="pop"
                  imgClassName="max-h-[260px] sm:max-h-[360px] w-auto object-contain"
                />
              </div>

              <div className="pt-4 border-t border-bordercream flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {activeStage.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium text-navy bg-white border border-bordercream rounded-md px-3 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="text-xs text-muted">
                  The TSE Wolf · {activeStage.label}
                </span>
              </div>
            </div>
          </div>
          <div className="max-w-6xl mx-auto">
            <div className="rounded-2xl bg-white border border-bordercream p-4 sm:p-6 flex flex-col items-center gap-2">
              <MascotCompanion id="fiveStagesLineup" size="lineup" animate="settle" />
              <p className="text-xs text-muted text-center">
                Five progressive stages of the TSE Wolf — Early Years through Advance (AS &amp; A Level)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY A WOLF? ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-cream border-b border-bordercream">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div data-gsap="reveal" className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
            <SectionEyebrow>Why a Wolf?</SectionEyebrow>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-medium text-navy leading-[1.12]">
              The spirit behind{' '}
              <span className="text-[#8A6318] font-normal">the symbol</span>
            </h2>
            <p className="text-muted text-sm sm:text-base leading-relaxed">
              The wolf was chosen not as a temporary motif for one age group, but as an enduring institutional standard—equally at home on a Playgroup cubby card and a Grade 12 sports banner.
            </p>
          </div>

          <div data-gsap="reveal" className="lg:col-span-7 space-y-6">
            <p className="text-charcoal text-sm sm:text-base leading-relaxed">
              Throughout nature, the wolf is recognised for its intelligence, adaptability, keen awareness, and resilience. It observes before acting, navigates shifting terrain with quiet determination, and demonstrates the balance between individual capability and collective strength.
            </p>
            <p className="text-muted text-sm sm:text-base leading-relaxed">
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

      {/* ── CORE VALUES ── */}
      <section
        id="core-values"
        className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-ivory border-b border-bordercream"
      >
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl space-y-3 mb-10">
            <SectionEyebrow>The Values Behind Our Wolf</SectionEyebrow>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-medium text-navy leading-[1.12]">
              Six qualities that shape{' '}
              <span className="text-[#8A6318] font-normal">every TSE learner</span>
            </h2>
          </div>

          <div
            data-gsap="stagger"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 bg-white rounded-2xl overflow-hidden border border-bordercream"
          >
            {coreValues.map((val) => {
              const Icon = val.icon;
              return (
                <article
                  key={val.title}
                  data-gsap="item"
                  className="group relative p-6 border-b border-bordercream sm:border-r sm:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0 transition-colors duration-200 hover:bg-ivory"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gold origin-left scale-x-0 transition-transform duration-300 ease-smooth group-hover:scale-x-100 motion-reduce:transition-none"
                  />

                  <span className="w-10 h-10 rounded-lg bg-cream border border-bordercream grid place-items-center text-navy mb-4 transition-colors duration-200 group-hover:bg-navy group-hover:text-gold group-hover:border-navy">
                    <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                  </span>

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
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-navy text-white border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-10 sm:mb-12 space-y-3">
            <SectionEyebrow>The Spirit of TSE</SectionEyebrow>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-medium text-white leading-[1.12]">
              Think. Create. Lead.
            </h2>
            <p className="text-white/75 text-sm sm:text-base leading-relaxed">
              The TSE Wolf brings our three foundational principles to life—shaping thoughtful thinkers, imaginative creators, and responsible leaders.
            </p>
          </div>

          <div data-gsap="stagger" className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tclPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.keyword}
                  data-gsap="item"
                  className="rounded-2xl bg-white/[0.04] border border-white/15 p-6 flex flex-col justify-between transition-colors duration-200 hover:border-gold/50"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="text-xs font-medium text-gold">
                        {pillar.lead}
                      </span>
                      <Icon size={18} strokeWidth={1.5} className="text-gold shrink-0" aria-hidden="true" />
                    </div>

                    <div className="mb-5 flex justify-center">
                      <MascotCompanion id={pillar.mascotId} variant="badge" size="md" />
                    </div>

                    <h3 className="font-serif-display text-3xl font-medium text-white mb-3">
                      {pillar.keyword}.
                    </h3>
                    <p className="text-white/75 text-sm leading-relaxed mb-6">
                      {pillar.summary}
                    </p>
                  </div>

                  <ul className="pt-4 border-t border-white/10 space-y-2 text-sm text-white/85">
                    {pillar.habits.map((habit) => (
                      <li key={habit} className="flex items-center gap-3">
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
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-cream border-b border-bordercream">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div data-gsap="reveal" className="lg:col-span-6 space-y-5">
            <SectionEyebrow>Pack &amp; Individual</SectionEyebrow>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-medium text-navy leading-[1.15]">
              Stronger together.{' '}
              <span className="text-[#8A6318] font-normal block sm:inline">
                Responsible as individuals.
              </span>
            </h2>
            <p className="text-muted text-sm sm:text-base leading-relaxed">
              The wolf reminds us that individual strength and collective responsibility walk side by side. We encourage every learner to stand with conviction while recognising the shared value of collaboration and mutual respect.
            </p>
            <p className="text-muted text-sm sm:text-base leading-relaxed">
              At The School of Excellence, leadership is never defined by dominance over others. Across team banners, club badges, and sports day programmes, the wolf emblem unites our students while our school crest continues to mark official academic records.
            </p>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-medium text-navy hover:text-[#8A6318] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-md"
              >
                <span>Read Our Institutional Story</span>
                <ArrowRight size={16} strokeWidth={1.5} />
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
              {lastingCommitments.map((commitment) => (
                <li key={commitment} className="py-3 flex items-center gap-3 text-sm text-white/90">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" aria-hidden="true" />
                  <span>{commitment}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-white/15 space-y-2">
              <p className="font-serif-display text-xl sm:text-2xl text-gold leading-snug">
                Excellence is not simply something we achieve. It is something we become.
              </p>
              <p className="text-xs text-white/70">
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
