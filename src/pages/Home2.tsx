import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  Cpu,
  Flag,
  GraduationCap,
  Heart,
  Palette,
  Search,
  ShieldCheck,
  Star,
  Sun,
  Trophy,
  Users,
} from 'lucide-react';
import HeroCarousel from '../components/HeroCarousel';
import type { HeroSlide } from '../components/HeroCarousel';
import SectionEyebrow from '../components/SectionEyebrow';
import Home2FacilitiesDirectory from '../components/Home2FacilitiesDirectory';
import { useGsapReveal } from '../hooks/useGsapReveal';

const Home2: React.FC = () => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useGsapReveal(pageRef);

  const heroSlides: HeroSlide[] = [
    {
      id: 'excellence',
      eyebrow: 'Vasai West Colonnade',
      desktopImage: '/home/hero-desktop.webp',
      mobileImage: '/home/hero-mobile.webp',
      imageAlt: 'Students in navy and gold blazers walking through the sunlit colonnade at The School of Excellence',
      objectPosition: 'object-[center_20%]',
      headlineTop: 'WHERE POTENTIAL',
      headlineBottom: 'BECOMES EXCELLENCE',
    },
    {
      id: 'academics',
      eyebrow: 'Cambridge Inquiry & STEAM',
      desktopImage: '/academics/middle-school.webp',
      imageAlt: 'Middle school students collaborating around a solar-powered sustainable community model',
      objectPosition: 'object-[center_18%]',
      headlineTop: 'WHERE CURIOSITY',
      headlineBottom: 'SHAPES THE FUTURE',
    },
    {
      id: 'spaces',
      eyebrow: 'Central Library & Reading Lounge',
      desktopImage: '/campus/library-lounge.webp',
      imageAlt: 'Students reading in the sunlit Central Library and Reading Lounge',
      objectPosition: 'object-[center_28%]',
      headlineTop: 'WHERE READING',
      headlineBottom: 'IGNITES IMAGINATION',
    },
    {
      id: 'community',
      eyebrow: 'Campus Community',
      desktopImage: '/pages/campus-life.webp',
      imageAlt: 'Students smiling together in conversation across the sunlit courtyard',
      objectPosition: 'object-[center_20%]',
      headlineTop: 'WHERE CHARACTER',
      headlineBottom: 'LEADS WITH PURPOSE',
    },
  ];

  const heroFacts = [
    { num: '16', label: 'Years of Learning' },
    { num: '8', label: 'Core Values' },
    { num: '21st', label: 'Century Curriculum' },
    { num: '100%', label: 'Holistic Focus' },
  ];

  const highlights = [
    '21st Century Learning',
    'Safe & Secure Campus',
    'Experienced Educators',
    'Holistic Development',
    'Sports & Performing Arts',
    'Activity-Based Learning',
    'Parent Partnership',
  ];

  const pillars = [
    {
      icon: Award,
      title: 'Holistic Development',
      desc: 'Balanced focus on academics, creativity, leadership, sports, and emotional intelligence — because the whole child matters.',
    },
    {
      icon: Compass,
      title: 'Experiential Learning',
      desc: 'Hands-on projects, real-world problem-solving, and discovery-led education that makes learning genuinely meaningful.',
    },
    {
      icon: BookOpen,
      title: 'Future-Ready Curriculum',
      desc: 'Critical thinking, digital literacy, communication, and collaboration woven into every grade and subject.',
    },
    {
      icon: Star,
      title: 'Passionate Educators',
      desc: 'Dedicated mentors who see teaching as a calling — inspiring curiosity, building confidence, and knowing each child by name.',
    },
    {
      icon: ShieldCheck,
      title: 'Safe & Nurturing Campus',
      desc: 'A child-friendly environment where every student feels emotionally safe, valued, and seen.',
    },
    {
      icon: Heart,
      title: 'Individual Attention',
      desc: 'Low student-teacher ratios and personalised learning plans ensure no child is left behind or held back.',
    },
  ];

  const programmes = [
    {
      stage: 'Early Years',
      levels: 'Playgroup · Nursery · Jr KG · Sr KG',
      focusTag: 'Sensory Discovery',
      frameLabel: 'Foundational discovery & joyful beginnings',
      desc: 'Play-based discovery, sensory richness, and joyful beginnings—where curiosity is born.',
      image: '/academics/early-years.webp',
      imageAlt: 'Young learners exploring wooden geometric shapes with a guiding teacher in Early Years',
      tag: 'early',
      theme: 'cream' as const,
    },
    {
      stage: 'Primary School',
      levels: 'Grades 1–5',
      focusTag: 'Core Foundations',
      frameLabel: 'Literacy, numeracy & guided inquiry',
      desc: 'Strong foundations in literacy, numeracy, and inquiry—where a love of learning deepens.',
      image: '/academics/primary-school.webp',
      imageAlt: 'Two primary students reading illustrated storybooks together in the sunlit library',
      tag: 'primary',
      theme: 'navy' as const,
    },
    {
      stage: 'Middle School',
      levels: 'Grades 6–8',
      focusTag: 'Inquiry & Leadership',
      frameLabel: 'Project-based thinking & collaboration',
      desc: 'Analytical thinking, project-based learning, and leadership—where identity and ambition form.',
      image: '/academics/middle-school.webp',
      imageAlt: 'Middle school students collaborating around a solar-powered sustainable community model',
      tag: 'middle',
      theme: 'warm' as const,
    },
    {
      stage: 'Secondary School',
      levels: 'Grades 9–12',
      focusTag: 'University Pathways',
      frameLabel: 'Academic mastery & career readiness',
      desc: 'Academic excellence, career readiness, and university pathways—where futures are built.',
      image: '/academics/secondary-school.webp',
      imageAlt: 'Secondary students discussing design sketches at an easel in the studio',
      tag: 'secondary',
      theme: 'navy' as const,
    },
  ];

  const framework = [
    {
      icon: Search,
      category: 'Active Pedagogy',
      title: 'Inquiry-Based Learning',
      desc: 'Students ask questions, investigate, and construct understanding—teachers guide rather than dictate.',
      facets: ['Student Questions', 'Open Investigation', 'Guided Discovery'],
    },
    {
      icon: Users,
      category: 'Social Learning',
      title: 'Collaborative Classrooms',
      desc: 'Peer learning, group projects, and communication skills built into the fabric of every lesson.',
      facets: ['Peer Dialogue', 'Group Projects', 'Shared Expression'],
    },
    {
      icon: Palette,
      category: 'Daily Studio Arts',
      title: 'Creative Exploration',
      desc: 'Art, music, theatre, and storytelling are integrated daily as essential ways children learn to think.',
      facets: ['Visual Art & Music', 'Theatre Practice', 'Storytelling'],
    },
    {
      icon: Cpu,
      category: 'Applied STEAM',
      title: 'Technology Integration',
      desc: 'Robotics labs, STEAM studios, and digital literacy prepare students for a fast-moving technical world.',
      facets: ['Robotics Labs', 'STEAM Studios', 'Digital Literacy'],
    },
    {
      icon: Flag,
      category: 'Character & Ethics',
      title: 'Values & Leadership',
      desc: 'Character education, student councils, and service programmes develop principled, responsible citizens.',
      facets: ['Character Education', 'Student Councils', 'Community Service'],
    },
    {
      icon: Sun,
      category: 'Pastoral Care',
      title: 'Emotional Wellbeing',
      desc: 'A calm child learns best. Our counsellors and school culture ensure every learner feels heard and secure.',
      facets: ['School Counsellors', 'Safe Culture', 'Every Voice Heard'],
    },
  ];

  const testimonials = [
    {
      quote: '"My daughter came home on the first day and said, \'Mama, school is fun.\' That told me everything I needed to know about this place."',
      author: 'Parent of a Grade 2 Student',
      year: 'Enrolled 2023',
      initial: 'P',
    },
    {
      quote: '"The teachers here do not just teach—they listen. My son\'s confidence has grown in ways I never anticipated when we first enrolled."',
      author: 'Parent of a Grade 5 Student',
      year: 'Enrolled 2021',
      initial: 'R',
    },
    {
      quote: '"What sets TSE apart is the balance—academics, sports, arts, values. My child is learning to be a human being, not just a student."',
      author: 'Parent of a Grade 9 Student',
      year: 'Enrolled 2018',
      initial: 'S',
    },
  ];

  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);

  const currentPillar = pillars[activePillarIdx] ?? pillars[0];
  const CurrentPillarIcon = currentPillar.icon;
  const currentTestimonial = testimonials[activeTestimonialIdx] ?? testimonials[0];

  return (
    <div ref={pageRef}>
      {/* ── FIRST SCREEN: FULL-VIEWPORT HERO CAROUSEL + HIGHLIGHTS BAR ── */}
      <div className="min-h-[calc(100dvh-64px-49px-max(0.5rem,env(safe-area-inset-bottom)))] md:min-h-[calc(100dvh-68px)] xl:min-h-[calc(100dvh-76px)] [@media(max-height:660px)]:md:min-h-[calc(100dvh-64px)] flex flex-col">
        <HeroCarousel slides={heroSlides} facts={heroFacts} />

        {/* ── HIGHLIGHTS: ARCHITECTURAL NAVY HAIRLINE RIBBON ── */}
        <section
          className="bg-navy py-2.5 border-t border-gold/25 border-b border-gold/40 shrink-0"
          aria-label="School Highlights"
        >
          {/* Mobile, Tablet & Nest Hub (<1280px): seamless single-line ticker */}
          <div className="xl:hidden relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-navy to-transparent z-10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-navy to-transparent z-10"
            />
            <div className="flex w-max animate-highlights-marquee hover:[animation-play-state:paused] active:[animation-play-state:paused] motion-reduce:overflow-x-auto motion-reduce:w-full motion-reduce:scrollbar-none">
              {[0, 1].map((dupIdx) => (
                <div
                  key={dupIdx}
                  aria-hidden={dupIdx === 1}
                  className="flex shrink-0 items-center gap-4 sm:gap-5 pr-4 sm:pr-5 text-[11px] font-medium text-white/90 uppercase tracking-[0.07em] whitespace-nowrap"
                >
                  {highlights.map((item) => (
                    <React.Fragment key={item}>
                      <span className="inline-flex items-center gap-2">
                        <span className="w-1 h-1 rotate-45 bg-gold shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </span>
                      <span className="h-3 w-px bg-gold/30 shrink-0" aria-hidden="true" />
                    </React.Fragment>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Desktop & Nest Hub Max (1280px+): single-row typographic hairline rail */}
          <div className="hidden xl:block px-12 2xl:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center justify-between gap-x-2 text-[11px] font-medium uppercase tracking-[0.06em]">
                {highlights.map((item, idx) => (
                  <React.Fragment key={item}>
                    {idx > 0 && (
                      <span className="h-3 w-px bg-gold/30 shrink-0" aria-hidden="true" />
                    )}
                    <span className="inline-flex items-center gap-2 text-white/90 hover:text-gold transition-colors duration-200 whitespace-nowrap cursor-default">
                      <span className="w-1 h-1 rotate-45 bg-gold/80 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </span>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ── PHILOSOPHY: ORGANIC EDITORIAL SPLIT + HAIRLINE ICON COLUMNS ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 md:pr-14 xl:px-8 bg-ivory border-b border-bordercream overflow-hidden">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[43%_minmax(0,1fr)] gap-10 lg:gap-12 xl:gap-16 items-center">
          {/* Left Organic Photography Showcase */}
          <div data-gsap="reveal" className="order-2 lg:order-1">
            <div className="relative max-w-[500px] mx-auto lg:mx-0">
              {/* Soft organic sand backdrop + golden hairline offset */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-5 -left-4 w-[78%] h-[78%] rounded-[110px_44px_90px_48px] bg-[#EFE8DA]/80"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2.5 -left-2.5 right-3 top-3 rounded-[96px_48px_24px_64px] border border-gold/45"
              />

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[96px_48px_24px_64px] shadow-[0_14px_36px_rgba(11,28,52,0.08)] bg-cream">
                <img
                  src="/home/our-philosophy.webp"
                  alt="An educator mentoring two students as they discuss a structural bridge model in class"
                  width={1448}
                  height={1086}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
            <p className="mt-4 text-xs text-muted text-center max-w-[500px] mx-auto lg:mx-0">
              Intellectual mentorship &amp; character formation
            </p>
          </div>

          {/* Right Philosophy Copy + Hairline-Divided Icon Pillars */}
          <div data-gsap="reveal" className="order-1 lg:order-2 text-center">
            <div className="inline-flex items-center justify-center gap-3.5 sm:gap-5 mb-4">
              <span className="w-10 sm:w-16 h-px bg-[#C49E54]/70" aria-hidden="true" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#8A6318] whitespace-nowrap">
                Our Philosophy
              </span>
              <span className="w-10 sm:w-16 h-px bg-[#C49E54]/70" aria-hidden="true" />
            </div>

            <h2 className="font-serif-display text-4xl sm:text-5xl font-medium text-navy leading-[1.08] tracking-[-0.01em] mb-4">
              Education that goes{' '}
              <span className="text-[#8A6318] font-normal">beyond</span> the classroom
            </h2>

            <p className="text-[#38495e] text-sm sm:text-base leading-relaxed max-w-xl mx-auto mb-8 sm:mb-10">
              At The School of Excellence, we do not view education as a passive pursuit. We view it as the cultivation of intellect, character, and vision.
            </p>

            {/* Horizontal Hairline-Divided Feature Columns */}
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#C49E54]/30 max-w-xl mx-auto">
              {[
                { icon: GraduationCap, label: 'Holistic Development' },
                { icon: Users, label: 'Expert Faculty' },
                { icon: Trophy, label: 'Future-Ready Skills' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="py-4 sm:py-1 px-4 flex flex-col items-center justify-start text-center"
                  >
                    <Icon
                      size={30}
                      strokeWidth={1.35}
                      aria-hidden="true"
                      className="text-navy mb-3 shrink-0"
                    />
                    <span className="font-serif-display text-lg sm:text-[19px] font-medium text-navy leading-snug">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="pt-8 flex justify-center">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-navy text-white font-medium text-sm hover:bg-navy/90 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
              >
                <span>Our Story &amp; Philosophy</span>
                <ArrowRight size={16} strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── PILLARS: INTERACTIVE DARK SPOTLIGHT MASTER-DETAIL ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 md:pr-14 xl:px-8 bg-navy text-white border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl space-y-3">
              <SectionEyebrow>Why Families Choose Us</SectionEyebrow>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-medium text-white leading-[1.1] tracking-[-0.01em]">
                Six pillars of a{' '}
                <span className="text-gold font-normal">transformative education</span>
              </h2>
            </div>

            <Link
              to="/about"
              className="group inline-flex items-center gap-2 text-sm font-medium text-gold hover:text-white transition-colors duration-200 self-start md:self-auto shrink-0"
            >
              <span>Our Heritage &amp; Values</span>
              <ArrowRight
                size={16}
                strokeWidth={1.5}
                className="transition-transform duration-200 ease-smooth group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Selectable Index */}
            <div
              role="tablist"
              aria-label="Six pillars of a transformative education"
              className="lg:col-span-5 flex flex-col gap-2"
            >
              {pillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                const selected = idx === activePillarIdx;
                return (
                  <button
                    key={pillar.title}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActivePillarIdx(idx)}
                    className={`w-full text-left px-4 py-3.5 rounded-xl border flex items-center justify-between gap-3 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${selected
                      ? 'bg-gold text-navy border-gold'
                      : 'bg-white/[0.04] text-white/85 border-white/10 hover:bg-white/[0.08] hover:text-white'
                      }`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <Icon size={18} strokeWidth={1.5} className="shrink-0" aria-hidden="true" />
                      <span className="font-serif-display text-lg sm:text-xl font-medium truncate">
                        {pillar.title}
                      </span>
                    </span>
                    <ArrowRight
                      size={16}
                      strokeWidth={1.5}
                      className={`shrink-0 transition-transform duration-150 ${selected ? 'translate-x-0.5' : 'opacity-50'
                        }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Active Spotlight Card */}
            <div
              role="tabpanel"
              className="lg:col-span-7 bg-white/[0.05] border border-gold/30 rounded-2xl p-6 sm:p-10 flex flex-col justify-between gap-8"
            >
              <div className="space-y-6">
                <span className="w-12 h-12 rounded-xl bg-gold/15 border border-gold/40 grid place-items-center text-gold">
                  <CurrentPillarIcon size={20} strokeWidth={1.5} aria-hidden="true" />
                </span>

                <div className="space-y-3">
                  <h3 className="font-serif-display text-3xl sm:text-4xl font-medium text-white leading-tight">
                    {currentPillar.title}
                  </h3>
                  <p className="text-white/80 text-base sm:text-lg leading-relaxed max-w-xl">
                    {currentPillar.desc}
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-white/15 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setActivePillarIdx((prev) => (prev - 1 + pillars.length) % pillars.length)}
                  className="inline-flex items-center gap-2 text-xs font-medium text-white/80 hover:text-gold transition-colors"
                >
                  <ArrowRight size={16} strokeWidth={1.5} className="rotate-180" />
                  <span>Previous pillar</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActivePillarIdx((prev) => (prev + 1) % pillars.length)}
                  className="inline-flex items-center gap-2 text-xs font-medium text-gold hover:text-white transition-colors"
                >
                  <span>Next pillar</span>
                  <ArrowRight size={16} strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROGRAMMES: ARCHITECTURAL STACKED STAGE SHOWCASE ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 md:pr-14 xl:px-8 bg-ivory border-b border-bordercream">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-xl space-y-3">
              <SectionEyebrow>From First Steps to Final Year</SectionEyebrow>
              <h2 className="font-serif-display text-4xl sm:text-5xl font-medium text-navy leading-[1.08] tracking-[-0.01em]">
                A complete journey,{' '}
                <span className="text-[#8A6318] font-normal">thoughtfully designed</span>
              </h2>
            </div>
            <p className="text-muted text-sm sm:text-base leading-relaxed max-w-md">
              Four progressive stages tailored to how students think, question, and mature—from Playgroup foundations to Grade 12 university readiness.
            </p>
          </div>

          <div className="space-y-8 lg:space-y-12">
            {programmes.map((prog, idx) => {
              const isDarkMat = prog.theme === 'navy';
              const matBgClass =
                prog.theme === 'navy'
                  ? 'bg-navy text-white'
                  : prog.theme === 'warm'
                    ? 'bg-[var(--cream-warm)] text-navy'
                    : 'bg-cream text-navy';
              const stickyOffsetClass =
                idx === 0
                  ? '[@media(min-width:1024px)_and_(min-height:780px)]:top-24'
                  : idx === 1
                    ? '[@media(min-width:1024px)_and_(min-height:780px)]:top-28'
                    : idx === 2
                      ? '[@media(min-width:1024px)_and_(min-height:780px)]:top-32'
                      : '[@media(min-width:1024px)_and_(min-height:780px)]:top-36';

              return (
                <article
                  key={prog.tag}
                  className={`bg-ivory border-t border-bordercream pt-6 [@media(min-width:1024px)_and_(min-height:780px)]:sticky ${stickyOffsetClass}`}
                >
                  {/* Top Editorial Row (Title + Tags left, Description right) */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start mb-6">
                    <div className="md:col-span-6 space-y-3">
                      <h3 className="font-serif-display text-3xl sm:text-4xl font-medium text-navy leading-tight">
                        {prog.stage}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-md bg-white border border-bordercream text-xs font-medium text-navy">
                          {prog.levels}
                        </span>
                        <span className="inline-flex items-center px-3 py-1 rounded-md bg-white border border-bordercream text-xs font-medium text-[#8A6318]">
                          {prog.focusTag}
                        </span>
                      </div>
                    </div>

                    <div className="md:col-span-6 md:pt-1">
                      <p className="text-muted text-sm sm:text-base leading-relaxed max-w-md md:ml-auto">
                        {prog.desc}
                      </p>
                    </div>
                  </div>

                  {/* Chamfered Showcase Container + Framed Stage Preview */}
                  <Link
                    to={`/academics#${prog.tag}`}
                    className={`group block relative px-5 sm:px-8 lg:px-12 pt-5 sm:pt-6 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${matBgClass}`}
                    style={{
                      clipPath:
                        'polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 0 100%)',
                    }}
                  >
                    {/* Top Frame Caption + Action */}
                    <div className="flex items-center justify-between gap-4 mb-5 sm:mb-6">
                      <span
                        className={`text-xs font-medium ${isDarkMat ? 'text-white/75' : 'text-muted'
                          }`}
                      >
                        {prog.frameLabel}
                      </span>
                      <span
                        className={`inline-flex items-center gap-2 text-xs font-medium transition-colors duration-150 shrink-0 ${isDarkMat
                          ? 'text-gold group-hover:text-white'
                          : 'text-navy group-hover:text-[#8A6318]'
                          }`}
                      >
                        <span>Explore stage</span>
                        <ArrowRight
                          size={16}
                          strokeWidth={1.5}
                          className="transition-transform duration-200 ease-smooth group-hover:translate-x-1"
                        />
                      </span>
                    </div>

                    {/* Framed Window Card Rising from Bottom Edge */}
                    <div className="max-w-4xl mx-auto">
                      <div className="bg-white border border-b-0 border-bordercream rounded-t-xl overflow-hidden transition-transform duration-300 ease-smooth group-hover:-translate-y-1 motion-reduce:transform-none">
                        <div className="px-4 py-2.5 bg-cream/70 border-b border-bordercream flex items-center justify-between gap-3">
                          <div className="flex items-center gap-1.5" aria-hidden="true">
                            <span className="w-2 h-2 rounded-full bg-bordercream" />
                            <span className="w-2 h-2 rounded-full bg-bordercream" />
                            <span className="w-2 h-2 rounded-full bg-bordercream" />
                          </div>
                          <span className="text-xs font-medium text-muted truncate">
                            The School of Excellence · {prog.stage}
                          </span>
                          <span className="text-xs font-medium text-navy hidden sm:inline">
                            {prog.levels}
                          </span>
                        </div>

                        <div className="aspect-[16/9] sm:aspect-[21/10] w-full overflow-hidden bg-cream">
                          <img
                            src={prog.image}
                            alt={prog.imageAlt}
                            width={1200}
                            height={800}
                            loading="lazy"
                            className="w-full h-full object-cover object-[center_22%]"
                          />
                        </div>
                      </div>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── LEARNING FRAMEWORK: STICKY PHOTO + ARCHITECTURAL CHAPTERS ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 md:pr-14 xl:px-8 bg-cream border-b border-bordercream">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Sticky Left Header + Photo */}
          <div data-gsap="reveal" className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div className="space-y-3">
              <SectionEyebrow>Our Learning Framework</SectionEyebrow>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-medium text-navy leading-[1.12]">
                Learning Beyond Textbooks
              </h2>
            </div>

            <div className="bg-white border border-bordercream rounded-2xl p-2">
              <div className="aspect-[16/10] w-full rounded-lg overflow-hidden">
                <img
                  src="/campus/library-lounge.webp"
                  alt="Students reading in the sunlit Central Library and Reading Lounge"
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Right Vertical Architectural Chapters */}
          <div data-gsap="stagger" className="lg:col-span-7 space-y-4">
            {framework.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  data-gsap="item"
                  className="bg-white border border-bordercream rounded-2xl p-6 space-y-4 transition-colors duration-150 hover:border-gold"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-lg bg-navy text-gold grid place-items-center shrink-0">
                      <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <div>
                      <span className="text-xs font-medium text-[#8A6318] block">
                        {item.category}
                      </span>
                      <h3 className="font-serif-display text-xl sm:text-2xl font-medium text-navy leading-snug">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-muted text-sm leading-relaxed">
                    {item.desc}
                  </p>

                  <div className="pt-3 border-t border-bordercream/70 flex flex-wrap gap-2">
                    {item.facets.map((facet) => (
                      <span
                        key={facet}
                        className="inline-flex items-center gap-2 text-xs font-medium text-navy bg-ivory border border-bordercream rounded-md px-3 py-1"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" aria-hidden="true" />
                        <span>{facet}</span>
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FACILITIES DIRECTORY: SPLIT SIDEBAR + ARCHITECTURAL LEDGER ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 md:pr-14 xl:px-8 bg-ivory border-b border-bordercream">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl space-y-3 mb-10">
            <div className="flex flex-wrap items-center gap-3">
              <SectionEyebrow>Campus &amp; Facilities</SectionEyebrow>
              <span className="inline-flex items-center gap-2 rounded-md bg-cream border border-gold/60 px-3 py-1 text-xs font-medium text-navy">
                <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" aria-hidden="true" />
                <span>Coming Soon</span>
              </span>
            </div>
            <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-navy leading-[1.15]">
              A campus designed{' '}
              <span className="text-[#8A6318] font-normal">for growth</span>
            </h2>
            <p className="text-muted text-sm sm:text-base leading-relaxed">
              Every space at TSE exists for a reason. Search or filter to see what happens here, who uses it, and why it matters.
            </p>
          </div>

          <Home2FacilitiesDirectory />
        </div>
      </section>

      {/* ── TESTIMONIALS: FEATURED EDITORIAL QUOTE STAGE ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 md:pr-14 xl:px-8 bg-navy text-white border-b border-white/10">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="space-y-3">
            <SectionEyebrow>Parent Voices</SectionEyebrow>
            <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-white leading-[1.15]">
              What families say{' '}
              <span className="text-gold font-normal">about us</span>
            </h2>
          </div>

          <div className="bg-white/[0.04] border border-white/15 rounded-2xl p-6 sm:p-10 space-y-8">
            <blockquote className="font-serif-display text-2xl sm:text-3xl text-white/95 leading-snug max-w-3xl">
              {currentTestimonial.quote}
            </blockquote>

            <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-full bg-gold text-navy font-serif-display font-medium text-base flex items-center justify-center shrink-0">
                  {currentTestimonial.initial}
                </span>
                <div>
                  <strong className="block text-sm font-medium text-white">
                    {currentTestimonial.author}
                  </strong>
                  <span className="text-xs text-gold tabular-nums block mt-1">
                    {currentTestimonial.year}
                  </span>
                </div>
              </div>

              <div role="tablist" aria-label="Select family testimonial" className="flex flex-wrap gap-2">
                {testimonials.map((t, idx) => {
                  const selected = idx === activeTestimonialIdx;
                  return (
                    <button
                      key={t.author}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveTestimonialIdx(idx)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${selected
                        ? 'bg-gold text-navy'
                        : 'bg-white/[0.06] text-white/75 border border-white/15 hover:text-white hover:bg-white/[0.1]'
                        }`}
                    >
                      {t.year}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ADMISSIONS CTA: FRAMED ARCHITECTURAL INVITATION CARD ── */}
      <section className="py-12 sm:py-16 xl:py-20 px-4 sm:px-6 md:pr-14 xl:px-8 bg-ivory">
        <div className="max-w-5xl mx-auto bg-cream border border-gold/45 rounded-2xl p-6 sm:p-10 md:p-12 text-center space-y-6">
          <div className="flex justify-center">
            <SectionEyebrow>Academic Year 2027–28</SectionEyebrow>
          </div>

          <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl font-medium text-navy leading-[1.1]">
            Admissions Open for 2027–28
          </h2>

          <p className="text-sm sm:text-base text-muted max-w-2xl mx-auto leading-relaxed">
            Join a learning community where every child is known, valued, and challenged to become the best version of themselves.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
            <Link
              to="/admissions"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-navy text-white font-medium text-sm hover:bg-navy/90 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <span>Apply Now</span>
              <ArrowRight size={16} strokeWidth={1.5} />
            </Link>
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-white border border-bordercream text-navy font-medium text-sm hover:border-navy/40 hover:bg-ivory transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <span>Schedule a Visit</span>
            </Link>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('open-admission-modal'))}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-ivory border border-bordercream text-navy font-medium text-sm hover:border-navy/40 hover:bg-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <span>Download Brochure</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home2;
