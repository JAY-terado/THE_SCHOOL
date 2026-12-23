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
    },
    {
      id: 'academics',
      eyebrow: 'Cambridge Inquiry & STEAM',
      desktopImage: '/academics/middle-school.webp',
      imageAlt: 'Middle school students collaborating around a solar-powered sustainable community model',
      objectPosition: 'object-[center_18%]',
    },
    {
      id: 'spaces',
      eyebrow: 'Central Library & Reading Lounge',
      desktopImage: '/campus/library-lounge.webp',
      imageAlt: 'Students reading in the sunlit Central Library and Reading Lounge',
      objectPosition: 'object-[center_28%]',
    },
    {
      id: 'community',
      eyebrow: 'Campus Community',
      desktopImage: '/pages/campus-life.webp',
      imageAlt: 'Students smiling together in conversation across the sunlit courtyard',
      objectPosition: 'object-[center_20%]',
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
      num: '01',
      icon: Award,
      title: 'Holistic Development',
      desc: 'Balanced focus on academics, creativity, leadership, sports, and emotional intelligence — because the whole child matters.',
    },
    {
      num: '02',
      icon: Compass,
      title: 'Experiential Learning',
      desc: 'Hands-on projects, real-world problem-solving, and discovery-led education that makes learning genuinely meaningful.',
    },
    {
      num: '03',
      icon: BookOpen,
      title: 'Future-Ready Curriculum',
      desc: 'Critical thinking, digital literacy, communication, and collaboration woven into every grade and subject.',
    },
    {
      num: '04',
      icon: Star,
      title: 'Passionate Educators',
      desc: 'Dedicated mentors who see teaching as a calling — inspiring curiosity, building confidence, and knowing each child by name.',
    },
    {
      num: '05',
      icon: ShieldCheck,
      title: 'Safe & Nurturing Campus',
      desc: 'A child-friendly environment where every student feels emotionally safe, valued, and seen.',
    },
    {
      num: '06',
      icon: Heart,
      title: 'Individual Attention',
      desc: 'Low student-teacher ratios and personalised learning plans ensure no child is left behind or held back.',
    },
  ];

  const programmes = [
    {
      num: '01',
      stage: 'Early Years',
      levels: 'Playgroup · Nursery · Jr KG · Sr KG',
      desc: 'Play-based discovery, sensory richness, and joyful beginnings—where curiosity is born.',
      tag: 'early',
    },
    {
      num: '02',
      stage: 'Primary School',
      levels: 'Grades 1–5',
      desc: 'Strong foundations in literacy, numeracy, and inquiry—where a love of learning deepens.',
      tag: 'primary',
    },
    {
      num: '03',
      stage: 'Middle School',
      levels: 'Grades 6–8',
      desc: 'Analytical thinking, project-based learning, and leadership—where identity and ambition form.',
      tag: 'middle',
    },
    {
      num: '04',
      stage: 'Secondary School',
      levels: 'Grades 9–12',
      desc: 'Academic excellence, career readiness, and university pathways—where futures are built.',
      tag: 'secondary',
    },
  ];

  const framework = [
    {
      num: '01',
      icon: Search,
      category: 'Active Pedagogy',
      title: 'Inquiry-Based Learning',
      desc: 'Students ask questions, investigate, and construct understanding—teachers guide rather than dictate.',
      facets: ['Student Questions', 'Open Investigation', 'Guided Discovery'],
    },
    {
      num: '02',
      icon: Users,
      category: 'Social Learning',
      title: 'Collaborative Classrooms',
      desc: 'Peer learning, group projects, and communication skills built into the fabric of every lesson.',
      facets: ['Peer Dialogue', 'Group Projects', 'Shared Expression'],
    },
    {
      num: '03',
      icon: Palette,
      category: 'Daily Studio Arts',
      title: 'Creative Exploration',
      desc: 'Art, music, theatre, and storytelling are integrated daily as essential ways children learn to think.',
      facets: ['Visual Art & Music', 'Theatre Practice', 'Storytelling'],
    },
    {
      num: '04',
      icon: Cpu,
      category: 'Applied STEAM',
      title: 'Technology Integration',
      desc: 'Robotics labs, STEAM studios, and digital literacy prepare students for a fast-moving technical world.',
      facets: ['Robotics Labs', 'STEAM Studios', 'Digital Literacy'],
    },
    {
      num: '05',
      icon: Flag,
      category: 'Character & Ethics',
      title: 'Values & Leadership',
      desc: 'Character education, student councils, and service programmes develop principled, responsible citizens.',
      facets: ['Character Education', 'Student Councils', 'Community Service'],
    },
    {
      num: '06',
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
  const [activeProgIdx, setActiveProgIdx] = useState(0);
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);

  const currentPillar = pillars[activePillarIdx] ?? pillars[0];
  const CurrentPillarIcon = currentPillar.icon;
  const currentProg = programmes[activeProgIdx] ?? programmes[0];
  const currentTestimonial = testimonials[activeTestimonialIdx] ?? testimonials[0];

  return (
    <div ref={pageRef}>
      {/* ── FIRST SCREEN: FULL-VIEWPORT HERO CAROUSEL + HIGHLIGHTS BAR ── */}
      <div className="min-h-[calc(100dvh-64px-49px-max(0.5rem,env(safe-area-inset-bottom)))] md:min-h-[calc(100dvh-68px)] xl:min-h-[calc(100dvh-76px)] [@media(max-height:660px)]:md:min-h-[calc(100dvh-64px)] flex flex-col">
        <HeroCarousel slides={heroSlides} facts={heroFacts} />

        {/* ── HIGHLIGHTS: ARCHITECTURAL NAVY PILL RAIL ── */}
        <section
          className="bg-navy py-3 px-4 sm:px-6 md:pr-14 xl:px-8 border-t border-white/10 border-b border-gold/25 shrink-0"
          aria-label="School Highlights"
        >
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-wrap items-center justify-center xl:justify-between gap-2">
              {highlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-white/[0.06] border border-white/15 text-[11px] font-medium text-white/90 whitespace-nowrap"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ── PHILOSOPHY: REVERSED EDITORIAL SPLIT + HORIZONTAL FEATURE LIST ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 md:pr-14 xl:px-8 bg-cream border-b border-bordercream">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Photography Showcase + Crest Medallion */}
          <div data-gsap="reveal" className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative bg-white border border-bordercream rounded-2xl p-3 sm:p-4 shadow-[0_14px_36px_rgb(var(--navy-rgb)/0.08)]">
              <div className="aspect-[4/3] w-full rounded-xl overflow-hidden">
                <img
                  src="/home/our-philosophy.webp"
                  alt="An educator mentoring two students as they discuss a structural bridge model in class"
                  width={1448}
                  height={1086}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="mt-3 pt-3 border-t border-bordercream flex items-center justify-between gap-3 px-1">
                <p className="text-xs text-muted">
                  Intellectual mentorship &amp; character formation
                </p>
                <div className="w-9 h-9 rounded-lg bg-navy p-1.5 shrink-0 flex items-center justify-center">
                  <img
                    src="/Artboard%201100.png"
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Philosophy Copy + Stacked Row Strips */}
          <div data-gsap="reveal" className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <SectionEyebrow>Our Philosophy</SectionEyebrow>

            <h2 className="font-serif-display text-4xl sm:text-5xl font-medium text-navy leading-[1.08] tracking-[-0.01em]">
              Education that goes{' '}
              <span className="text-[#8A6318] font-normal">beyond</span> the classroom
            </h2>

            <p className="text-muted text-[15px] leading-relaxed max-w-lg">
              At The School of Excellence, we do not view education as a passive pursuit. We view it as the cultivation of intellect, character, and vision.
            </p>

            {/* Horizontal Stacked Highlight Rows */}
            <div className="bg-white border border-bordercream rounded-2xl divide-y divide-bordercream">
              {[
                { icon: GraduationCap, label: 'Holistic Development' },
                { icon: Users, label: 'Expert Faculty' },
                { icon: Trophy, label: 'Future-Ready Skills' },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <span className="w-9 h-9 rounded-lg bg-cream border border-bordercream grid place-items-center text-navy shrink-0">
                        <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <span className="text-sm font-medium text-navy">{item.label}</span>
                    </div>
                    <span className="font-mono text-xs text-muted tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="pt-1">
              <Link
                to="/about"
                className="inline-flex items-center gap-2.5 h-11 px-6 rounded-xl bg-navy text-white font-medium text-sm hover:bg-navy/90 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
              >
                <span>Our Story &amp; Philosophy</span>
                <ArrowRight size={15} strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── PILLARS: INTERACTIVE DARK SPOTLIGHT MASTER-DETAIL ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 md:pr-14 xl:px-8 bg-navy text-white border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl space-y-2.5">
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
                    className={`w-full text-left px-4 py-3.5 rounded-xl border flex items-center justify-between gap-3 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                      selected
                        ? 'bg-gold text-navy border-gold'
                        : 'bg-white/[0.04] text-white/85 border-white/10 hover:bg-white/[0.08] hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span
                        className={`font-mono text-xs tabular-nums shrink-0 ${
                          selected ? 'text-navy/80' : 'text-gold'
                        }`}
                      >
                        {pillar.num}
                      </span>
                      <Icon size={17} strokeWidth={1.5} className="shrink-0" aria-hidden="true" />
                      <span className="font-serif-display text-lg sm:text-xl font-medium truncate">
                        {pillar.title}
                      </span>
                    </span>
                    <ArrowRight
                      size={15}
                      strokeWidth={1.5}
                      className={`shrink-0 transition-transform duration-150 ${
                        selected ? 'translate-x-0.5' : 'opacity-50'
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
                <div className="flex items-center justify-between gap-3">
                  <span className="w-12 h-12 rounded-xl bg-gold/15 border border-gold/40 grid place-items-center text-gold">
                    <CurrentPillarIcon size={22} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-gold tabular-nums">
                    Pillar {currentPillar.num} / 06
                  </span>
                </div>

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
                  <ArrowRight size={14} strokeWidth={1.5} className="rotate-180" />
                  <span>Previous pillar</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActivePillarIdx((prev) => (prev + 1) % pillars.length)}
                  className="inline-flex items-center gap-2 text-xs font-medium text-gold hover:text-white transition-colors"
                >
                  <span>Next pillar</span>
                  <ArrowRight size={14} strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROGRAMMES: HORIZONTAL STEPPER & INTERACTIVE STAGE LEDGER ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 md:pr-14 xl:px-8 bg-ivory border-b border-bordercream">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-xl space-y-3">
              <SectionEyebrow>From First Steps to Final Year</SectionEyebrow>
              <h2 className="font-serif-display text-4xl sm:text-5xl font-medium text-navy leading-[1.08] tracking-[-0.01em]">
                A complete journey,{' '}
                <span className="text-[#8A6318] font-normal">thoughtfully designed</span>
              </h2>
            </div>
            <p className="text-muted text-[15px] leading-relaxed max-w-md">
              Four progressive stages tailored to how students think, question, and mature—from Playgroup foundations to Grade 12 university readiness.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Compact Stage List */}
            <div className="lg:col-span-5 bg-white border border-bordercream rounded-2xl divide-y divide-bordercream overflow-hidden">
              {programmes.map((prog, idx) => {
                const selected = idx === activeProgIdx;
                return (
                  <button
                    key={prog.tag}
                    type="button"
                    onClick={() => setActiveProgIdx(idx)}
                    className={`w-full text-left p-5 flex items-center justify-between gap-4 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                      selected
                        ? 'bg-navy text-white'
                        : 'bg-white text-navy hover:bg-cream/65'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5 mb-1">
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            selected ? 'text-gold' : 'text-muted'
                          }`}
                        >
                          {prog.num}
                        </span>
                        <span
                          className={`text-xs font-medium ${
                            selected ? 'text-white/80' : 'text-[#8A6318]'
                          }`}
                        >
                          {prog.levels}
                        </span>
                      </div>
                      <span className="font-serif-display text-2xl font-medium block leading-tight">
                        {prog.stage}
                      </span>
                    </div>
                    <ArrowRight
                      size={16}
                      strokeWidth={1.5}
                      className={`shrink-0 ${selected ? 'text-gold' : 'text-muted'}`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Active Stage Brief Sheet */}
            <div className="lg:col-span-7 bg-cream border border-bordercream rounded-2xl p-6 sm:p-10 flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-bordercream">
                  <span className="inline-block rounded-lg bg-navy text-gold px-3.5 py-1.5 text-xs font-medium">
                    {currentProg.levels}
                  </span>
                  <span className="font-mono text-xs text-muted tabular-nums">
                    Stage {currentProg.num} of 04
                  </span>
                </div>

                <h3 className="font-serif-display text-3xl sm:text-4xl font-medium text-navy leading-tight">
                  {currentProg.stage}
                </h3>

                <p className="text-charcoal text-base sm:text-lg leading-relaxed max-w-xl">
                  {currentProg.desc}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-bordercream">
                <Link
                  to={`/academics#${currentProg.tag}`}
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-navy text-white text-sm font-medium hover:bg-navy/90 transition-colors duration-150"
                >
                  <span>Explore stage</span>
                  <ArrowRight size={15} strokeWidth={1.5} />
                </Link>

                <span className="text-xs text-muted">
                  Cambridge-Aligned Continuum · Playgroup to Grade 12
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── LEARNING FRAMEWORK: STICKY PHOTO + CHAPTER INDEX ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 md:pr-14 xl:px-8 bg-cream border-b border-bordercream">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Sticky Left Header + Photo */}
          <div data-gsap="reveal" className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div className="space-y-3">
              <SectionEyebrow>Our Learning Framework</SectionEyebrow>
              <h2 className="font-serif-display text-3xl sm:text-4xl md:text-[42px] font-medium text-navy leading-[1.12]">
                Learning Beyond Textbooks
              </h2>
            </div>

            <div className="bg-white border border-bordercream rounded-2xl p-2.5 shadow-[0_12px_30px_rgb(var(--navy-rgb)/0.07)]">
              <div className="aspect-[16/10] w-full rounded-xl overflow-hidden">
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
                  key={item.num}
                  data-gsap="item"
                  className="bg-white border border-bordercream rounded-2xl p-5 sm:p-6 space-y-4 transition-colors duration-150 hover:border-gold"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-lg bg-navy text-gold grid place-items-center shrink-0">
                        <Icon size={17} strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8A6318] block">
                          {item.category}
                        </span>
                        <h3 className="font-serif-display text-xl sm:text-2xl font-medium text-navy leading-snug">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-muted tabular-nums">
                      {item.num}
                    </span>
                  </div>

                  <p className="text-muted text-sm leading-relaxed">
                    {item.desc}
                  </p>

                  <div className="pt-3 border-t border-bordercream/70 flex flex-wrap gap-2">
                    {item.facets.map((facet) => (
                      <span
                        key={facet}
                        className="inline-flex items-center gap-1.5 text-[11px] font-medium text-navy bg-ivory border border-bordercream rounded-md px-2.5 py-1"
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
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/25 border border-gold px-3 py-0.5 text-[11px] font-medium tracking-[0.04em] text-navy">
                <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" aria-hidden="true" />
                <span>Coming Soon</span>
              </span>
            </div>
            <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-navy leading-[1.15]">
              A campus designed{' '}
              <span className="text-[#8A6318] font-normal">for growth</span>
            </h2>
            <p className="text-muted text-[15px] leading-relaxed">
              Every space at TSE exists for a reason. Search or filter to see what happens here, who uses it, and why it matters.
            </p>
          </div>

          <Home2FacilitiesDirectory />
        </div>
      </section>

      {/* ── TESTIMONIALS: FEATURED EDITORIAL QUOTE STAGE ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 md:pr-14 xl:px-8 bg-navy text-white border-b border-white/10">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2.5">
              <SectionEyebrow>Parent Voices</SectionEyebrow>
              <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-white leading-[1.15]">
                What families say{' '}
                <span className="text-gold font-normal">about us</span>
              </h2>
            </div>
            <span className="font-mono text-xs text-white/60 tabular-nums">
              0{activeTestimonialIdx + 1} / 03
            </span>
          </div>

          <div className="bg-white/[0.04] border border-white/15 rounded-2xl p-6 sm:p-10 space-y-8">
            <blockquote className="font-serif-display text-2xl sm:text-3xl text-white/95 leading-snug max-w-3xl">
              {currentTestimonial.quote}
            </blockquote>

            <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="flex items-center gap-3.5">
                <span className="w-11 h-11 rounded-full bg-gold text-navy font-serif-display font-medium text-base flex items-center justify-center shrink-0">
                  {currentTestimonial.initial}
                </span>
                <div>
                  <strong className="block text-sm font-medium text-white">
                    {currentTestimonial.author}
                  </strong>
                  <span className="text-xs text-gold tabular-nums block mt-0.5">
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
                      className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                        selected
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
        <div className="max-w-5xl mx-auto bg-cream border border-gold/45 rounded-3xl p-6 sm:p-10 md:p-12 text-center space-y-6">
          <div className="flex justify-center">
            <SectionEyebrow>Academic Year 2027–28</SectionEyebrow>
          </div>

          <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl font-medium text-navy leading-[1.1]">
            Admissions Open for 2027–28
          </h2>

          <p className="text-sm sm:text-[15px] text-muted max-w-2xl mx-auto leading-relaxed">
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
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-gold text-navy font-medium text-sm hover:bg-gold/90 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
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
