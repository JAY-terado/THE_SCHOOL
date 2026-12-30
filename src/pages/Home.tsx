import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Star,
  ArrowRight,
  BookOpen,
  Compass,
  Award,
  ShieldCheck,
  Heart,
  GraduationCap,
  Users,
  Trophy,
} from 'lucide-react';
import CtaBand from '../components/CtaBand';
import HeroCarousel from '../components/HeroCarousel';
import type { HeroSlide } from '../components/HeroCarousel';
import FrameworkPanels from '../components/FrameworkPanels';
import FacilitiesExplorer from '../components/FacilitiesExplorer';
import SectionEyebrow from '../components/SectionEyebrow';
import MascotCompanion from '../components/MascotCompanion';
import { useGsapReveal } from '../hooks/useGsapReveal';

const Home: React.FC = () => {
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

  const programmes: {
    num: string;
    stage: string;
    levels: string;
    desc?: string;
    bullets?: string[];
    cardClass: string;
    badgeClass: string;
    numClass: string;
    titleClass: string;
    descClass: string;
    footerBorderClass: string;
    ctaClass: string;
    tag: string;
  }[] = [
    {
      num: '01',
      stage: 'Early Years',
      levels: 'Playgroup · Nursery · Jr KG · Sr KG',
      desc: 'Play-based discovery, sensory richness, and joyful beginnings—where curiosity is born.',
      cardClass: 'bg-white border-bordercream hover:border-gold xl:min-h-[268px]',
      badgeClass: 'bg-cream text-navy',
      numClass: 'text-muted/60',
      titleClass: 'text-navy',
      descClass: 'text-muted',
      footerBorderClass: 'border-bordercream',
      ctaClass: 'text-teal-dark group-hover:text-navy',
      tag: 'early',
    },
    {
      num: '02',
      stage: 'Primary School',
      levels: 'Grades 1–5',
      desc: 'Strong foundations in literacy, numeracy, and inquiry—where a love of learning deepens.',
      cardClass: 'bg-cream border-[var(--cream-border-warm)] hover:border-gold xl:min-h-[304px]',
      badgeClass: 'bg-[var(--cream-badge)] text-navy',
      numClass: 'text-muted/60',
      titleClass: 'text-navy',
      descClass: 'text-muted',
      footerBorderClass: 'border-[var(--cream-border-warm)]',
      ctaClass: 'text-teal-dark group-hover:text-navy',
      tag: 'primary',
    },
    {
      num: '03',
      stage: 'Lower Secondary',
      levels: 'Grades 6–8',
      desc: 'Analytical thinking, project-based learning, and leadership—where identity and ambition form.',
      cardClass: 'bg-navy border-navy hover:border-gold/80 xl:min-h-[344px]',
      badgeClass: 'bg-white/15 text-white',
      numClass: 'text-white/50',
      titleClass: 'text-white',
      descClass: 'text-white/80',
      footerBorderClass: 'border-white/15',
      ctaClass: 'text-gold group-hover:text-white',
      tag: 'middle',
    },
    {
      num: '04',
      stage: 'Upper Secondary',
      levels: 'Grades 9–10',
      desc: 'Academic excellence, career readiness, and university pathways—where futures are built.',
      cardClass: 'bg-navy border-navy hover:border-gold/80 xl:min-h-[384px]',
      badgeClass: 'bg-white/15 text-white',
      numClass: 'text-white/50',
      titleClass: 'text-white',
      descClass: 'text-white/80',
      footerBorderClass: 'border-white/15',
      ctaClass: 'text-gold group-hover:text-white',
      tag: 'secondary',
    },
    {
      num: '05',
      stage: 'Advance (AS & A Level)',
      levels: 'Grades 11–12',
      bullets: [
        'AS Level — Advanced Subsidiary Level, typically completed in one year (Grade 11).',
        'A Level — Advanced Level, typically completed over two years (Grades 11–12).',
      ],
      cardClass: 'bg-navy border-gold/45 hover:border-gold sm:col-span-2 lg:col-span-2 xl:col-span-1 xl:min-h-[428px]',
      badgeClass: 'bg-gold text-navy font-semibold',
      numClass: 'text-gold/80',
      titleClass: 'text-white',
      descClass: 'text-white/85',
      footerBorderClass: 'border-white/15',
      ctaClass: 'text-gold group-hover:text-white',
      tag: 'advance',
    },
  ];

  const framework = [
    { num: '01', title: 'Inquiry-Based Learning', desc: 'Students ask questions, investigate, and construct understanding—teachers guide rather than dictate.' },
    { num: '02', title: 'Collaborative Classrooms', desc: 'Peer learning, group projects, and communication skills built into the fabric of every lesson.' },
    { num: '03', title: 'Creative Exploration', desc: 'Art, music, theatre, and storytelling are integrated daily as essential ways children learn to think.' },
    { num: '04', title: 'Technology Integration', desc: 'Robotics labs, STEAM studios, and digital literacy prepare students for a fast-moving technical world.' },
    { num: '05', title: 'Values & Leadership', desc: 'Character education, student councils, and service programmes develop principled, responsible citizens.' },
    { num: '06', title: 'Emotional Wellbeing', desc: 'A calm child learns best. Our counsellors and school culture ensure every learner feels heard and secure.' },
  ];

  const testimonials = [
    {
      quote: '"My daughter came home on the first day and said, \'Mama, school is fun.\' That told me everything I needed to know about this place."',
      author: 'Parent of a Grade 2 Student',
      year: 'Enrolled 2027-28',
      initial: 'P',
    },
    {
      quote: '"The teachers here do not just teach—they listen. My son\'s confidence has grown in ways I never anticipated when we first enrolled."',
      author: 'Parent of a Grade 5 Student',
      year: 'Enrolled 2027-28',
      initial: 'R',
    },
    {
      quote: '"What sets TSE apart is the balance—academics, sports, arts, values. My child is learning to be a human being, not just a student."',
      author: 'Parent of a Grade 9 Student',
      year: 'Enrolled 2027-28',
      initial: 'S',
    },
  ];

  return (
    <div ref={pageRef}>
      {/* ── FIRST SCREEN: FULL-VIEWPORT HERO CAROUSEL + HIGHLIGHTS BAR ── */}
      <div className="min-h-[calc(100dvh-64px-49px-max(0.5rem,env(safe-area-inset-bottom)))] md:min-h-[calc(100dvh-68px)] xl:min-h-[calc(100dvh-76px)] [@media(max-height:660px)]:md:min-h-[calc(100dvh-64px)] flex flex-col">
        <HeroCarousel slides={heroSlides} facts={heroFacts} />

        {/* ── HIGHLIGHTS STRIP ── */}
        <section className="relative bg-gold py-2 sm:py-2.5 border-b border-gold/30 shrink-0 overflow-hidden" aria-label="School Highlights">
          {/* Mobile & Tablet: seamless infinite marquee with soft edge fades */}
          <div className="xl:hidden relative overflow-hidden">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-7 sm:w-10 bg-gradient-to-r from-gold to-transparent z-10"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-7 sm:w-10 bg-gradient-to-l from-gold to-transparent z-10"
            />
            <div className="flex w-max animate-highlights-marquee hover:[animation-play-state:paused] active:[animation-play-state:paused] motion-reduce:overflow-x-auto motion-reduce:w-full motion-reduce:scrollbar-none">
              {[0, 1].map((dupIdx) => (
                <div
                  key={dupIdx}
                  aria-hidden={dupIdx === 1}
                  className="flex shrink-0 items-center gap-4 sm:gap-5 pr-4 sm:pr-5 text-[10.5px] sm:text-[11px] font-semibold text-navy uppercase tracking-[0.06em] whitespace-nowrap"
                >
                  {highlights.map((item, idx) => (
                    <React.Fragment key={item}>
                      {idx > 0 && (
                        <span className="text-navy/50 shrink-0" aria-hidden="true">
                          ✦
                        </span>
                      )}
                      <span>{item}</span>
                    </React.Fragment>
                  ))}
                  <span className="text-navy/50 shrink-0" aria-hidden="true">
                    ✦
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Desktop: full single-row strip with centered star separators */}
          <div className="hidden xl:block px-8">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center justify-between gap-x-2 text-[10.5px] font-semibold text-navy uppercase tracking-[0.05em]">
                {highlights.map((item, idx) => (
                  <React.Fragment key={item}>
                    {idx > 0 && (
                      <span className="text-navy/50 shrink-0" aria-hidden="true">
                        ✦
                      </span>
                    )}
                    <span className="whitespace-nowrap">{item}</span>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ── PHILOSOPHY ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-ivory overflow-hidden">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div data-gsap="reveal" className="lg:col-span-6 space-y-6">
            <SectionEyebrow>Our Philosophy</SectionEyebrow>

            <h2 className="font-serif-display text-4xl sm:text-5xl font-medium text-navy leading-[1.08] tracking-[-0.01em]">
              Education that goes<br />
              <span className="italic text-gold font-normal">beyond</span> the classroom
            </h2>

            <p className="text-muted text-[15px] leading-relaxed max-w-md">
              At The School of Excellence, we do not view education as a passive pursuit. We view it as the cultivation of intellect, character, and vision.
            </p>

            {/* Three Mini Feature Cards */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 max-w-lg pt-1">
              <div className="bg-cream rounded-xl p-2.5 sm:p-4 text-center flex flex-col items-center justify-center gap-2 sm:gap-2.5 border border-bordercream/60">
                <GraduationCap size={22} strokeWidth={1.5} className="text-navy sm:w-6 sm:h-6" />
                <span className="text-[11px] sm:text-xs font-medium text-navy leading-snug">
                  Holistic<br />Development
                </span>
              </div>
              <div className="bg-cream rounded-xl p-2.5 sm:p-4 text-center flex flex-col items-center justify-center gap-2 sm:gap-2.5 border border-bordercream/60">
                <Users size={22} strokeWidth={1.5} className="text-navy sm:w-6 sm:h-6" />
                <span className="text-[11px] sm:text-xs font-medium text-navy leading-snug">
                  Expert<br />Faculty
                </span>
              </div>
              <div className="bg-cream rounded-xl p-2.5 sm:p-4 text-center flex flex-col items-center justify-center gap-2 sm:gap-2.5 border border-bordercream/60">
                <Trophy size={22} strokeWidth={1.5} className="text-navy sm:w-6 sm:h-6" />
                <span className="text-[11px] sm:text-xs font-medium text-navy leading-snug">
                  Future-Ready<br />Skills
                </span>
              </div>
            </div>

            <div className="pt-1">
              <Link
                to="/about"
                className="inline-flex items-center gap-2.5 h-11 px-6 rounded-full bg-navy text-white font-medium text-[13px] hover:bg-navy/90 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
              >
                <span>Our Story &amp; Philosophy</span>
                <ArrowRight size={15} strokeWidth={1.5} />
              </Link>
            </div>
          </div>

          <div data-gsap="reveal" className="lg:col-span-6">
            <div className="relative pt-8 pr-14 sm:pt-10 sm:pr-20 pb-6 sm:pb-8">
              {/* Architectural Navy Backplate with Crest */}
              <div
                className="absolute top-0 right-0 bottom-0 left-20 sm:left-28 bg-navy rounded-tl-2xl"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 44px), calc(100% - 44px) 100%, 0 100%)',
                }}
              >
                <img
                  src="/TSE-Transparent-Logos/TSE-Emblem.png"
                  alt=""
                  aria-hidden="true"
                  className="absolute top-4 right-3 sm:top-5 sm:right-5 w-11 h-11 sm:w-14 sm:h-14 object-contain"
                />
              </div>

              {/* White-Framed Philosophy Photography */}
              <div className="relative z-10 bg-white p-2 sm:p-2.5 rounded-2xl shadow-[0_16px_40px_rgb(var(--navy-rgb)/0.14)]">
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
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PILLARS ── */}
        <section className="py-10 sm:py-12 xl:py-16 px-4 sm:px-6 xl:px-8 bg-ivory">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div className="max-w-2xl space-y-2.5">
                <SectionEyebrow>Why Families Choose Us</SectionEyebrow>
                <h2 className="font-serif-display text-3xl sm:text-4xl font-medium text-navy leading-[1.1] tracking-[-0.01em]">
                  Six pillars of a<br />
                  <span className="italic text-gold font-normal">transformative education</span>
                </h2>
              </div>

              <Link
                to="/about"
                className="group inline-flex items-center gap-2 text-sm font-medium text-navy hover:text-gold transition-colors duration-200 self-start md:self-auto shrink-0 motion-reduce:transition-none"
              >
                <span>Our Heritage &amp; Values</span>
                <ArrowRight
                  size={16}
                  strokeWidth={1.5}
                  className="transition-transform duration-200 ease-smooth group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </Link>
            </div>

            <div data-gsap="stagger" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-bordercream/70">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    data-gsap="item"
                    className="group relative px-5 sm:px-6 py-4 sm:py-5 border-b border-bordercream/70 transition-colors duration-300 ease-smooth hover:bg-cream/55 focus-within:bg-cream/55 motion-reduce:transition-none sm:border-r sm:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gold origin-left scale-x-0 transition-transform duration-300 ease-smooth group-hover:scale-x-100 group-focus-within:scale-x-100 motion-reduce:transition-none"
                    />
                    <div className="transition-transform duration-300 ease-smooth group-hover:-translate-y-0.5 group-focus-within:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none">
                      <Icon
                        size={22}
                        strokeWidth={1.25}
                        className="text-gold mb-3 transition-colors duration-300 group-hover:text-navy motion-reduce:transition-none"
                      />
                      <h3 className="font-serif-display text-xl xl:text-2xl leading-[1.15] font-medium text-navy mb-1.5">
                        {pillar.title}
                      </h3>
                      <p className="text-muted text-[13px] leading-[1.6]">{pillar.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── PROGRAMMES OVERVIEW ── */}
        <section className="relative overflow-hidden py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-ivory">
          {/* Smooth layered cream contour planes rising subtly behind the staircase */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 720"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none select-none absolute inset-0 w-full h-full"
          >
            <path
              d="M 0 430 C 420 430, 820 225, 1440 195 L 1440 720 L 0 720 Z"
              fill="var(--cream-contour)"
            />
            <path
              d="M 0 555 C 480 545, 920 345, 1440 295 L 1440 720 L 0 720 Z"
              fill="var(--cream-warm)"
              fillOpacity="0.6"
            />
          </svg>

          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="max-w-xl mb-8 space-y-3">
              <SectionEyebrow>From First Steps to Final Year</SectionEyebrow>
              <h2 className="font-serif-display text-4xl sm:text-5xl font-medium text-navy leading-[1.08] tracking-[-0.01em]">
                A complete journey,<br />
                <span className="italic text-gold font-normal">thoughtfully designed</span>
              </h2>
              <p className="text-muted text-[15px] leading-relaxed pt-1 max-w-md">
                Five progressive stages tailored to how students think, question, and mature—from Playgroup foundations to Grade 12 university readiness.
              </p>
            </div>

            <div className="mb-8 flex justify-center">
              <MascotCompanion
                id="fiveStagesLineup"
                size="lineup"
                animate="settle"
                className="max-w-3xl"
              />
            </div>

            <div data-gsap="stagger" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 xl:gap-5 xl:items-end">
              {programmes.map((prog) => (
                <Link
                  key={prog.stage}
                  to={`/academics#${prog.tag}`}
                  data-gsap="item"
                  className={`group p-5 xl:p-5 border rounded-2xl flex flex-col justify-between min-h-[248px] transition-[transform,border-color,box-shadow] duration-200 ease-smooth hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgb(var(--navy-rgb)/0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold motion-reduce:transition-none ${prog.cardClass}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2.5 mb-5">
                      <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium leading-snug ${prog.badgeClass}`}>
                        {prog.levels}
                      </span>
                      <span className={`font-mono text-xs tabular-nums shrink-0 pt-1 ${prog.numClass}`}>
                        {prog.num}
                      </span>
                    </div>
                    <h3 className={`font-serif-display text-2xl font-medium leading-[1.15] mb-3 ${prog.titleClass}`}>
                      {prog.stage}
                    </h3>
                    {prog.bullets ? (
                      <ul className={`space-y-2 text-[13px] leading-relaxed list-none p-0 m-0 ${prog.descClass}`}>
                        {prog.bullets.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="text-gold shrink-0 mt-0.5" aria-hidden="true">–</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className={`text-sm leading-relaxed ${prog.descClass}`}>
                        {prog.desc}
                      </p>
                    )}
                  </div>

                  <div className={`mt-6 pt-4 border-t flex items-center justify-between text-[13px] font-medium transition-colors duration-200 motion-reduce:transition-none ${prog.footerBorderClass} ${prog.ctaClass}`}>
                    <span>Explore stage</span>
                    <ArrowRight
                      size={15}
                      strokeWidth={1.5}
                      className="transition-transform duration-200 ease-smooth group-hover:translate-x-1 motion-reduce:transition-none"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── LEARNING FRAMEWORK ── */}
        <section className="relative overflow-hidden py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-navy text-white">
          <img
            src="/campus/library-lounge.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/45 to-navy/75"
          />
          <div className="relative z-10 max-w-6xl mx-auto">
            <div className="max-w-xl mb-11 space-y-2.5">
              <SectionEyebrow>Our Learning Framework</SectionEyebrow>
              <h2 className="font-serif-display text-3xl md:text-[44px] font-medium text-white leading-[1.12]">Learning Beyond Textbooks</h2>
            </div>
            <FrameworkPanels items={framework} />
          </div>
        </section>

        {/* ── FACILITIES EXPLORER ── */}
        <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-ivory">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
              <div className="max-w-xl space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <SectionEyebrow>Campus &amp; Facilities</SectionEyebrow>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/25 border border-gold px-3 py-0.5 text-[11px] font-medium tracking-[0.04em] text-navy">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" aria-hidden="true" />
                    <span>Coming Soon</span>
                  </span>
                </div>
                <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-navy leading-[1.15]">
                  A campus designed <span className="text-teal-dark font-normal">for growth</span>
                </h2>
                <p className="text-muted text-[15px] leading-relaxed">
                  Every space at TSE exists for a reason. Search or filter to see what happens here, who uses it, and why it matters.
                </p>
              </div>
              <Link
                to="/campus-life#safety"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-white border border-bordercream text-navy font-medium text-sm hover:border-navy/40 hover:bg-cream transition-colors duration-150 self-start md:self-auto shrink-0"
              >
                <span>Safety &amp; Campus Life</span>
                <ArrowRight size={16} strokeWidth={1.5} />
              </Link>
            </div>

            <FacilitiesExplorer />
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-cream border-t border-bordercream">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div className="max-w-xl space-y-3">
                <SectionEyebrow>Parent Voices</SectionEyebrow>
                <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-navy leading-[1.15]">
                  What families say <span className="text-teal-dark font-normal">about us</span>
                </h2>
              </div>
              <MascotCompanion
                id="encouraging"
                variant="badge"
                size="sm"
                className="hidden sm:inline-flex"
              />
            </div>

            <div data-gsap="stagger" className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
              {testimonials.map((testi) => (
                <div
                  key={testi.author}
                  data-gsap="item"
                  className="bg-white p-6 border border-bordercream rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.04)] flex flex-col justify-between"
                >
                  <p className="text-charcoal text-sm leading-relaxed mb-6">
                    {testi.quote}
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-bordercream/70">
                    <div className="w-9 h-9 rounded-full bg-cream border border-bordercream text-navy font-serif-display font-medium text-sm flex items-center justify-center shrink-0">
                      {testi.initial}
                    </div>
                    <div className="text-xs">
                      <strong className="block text-navy font-medium">{testi.author}</strong>
                      <span className="text-muted block mt-0.5 tabular-nums">{testi.year}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── ADMISSIONS CTA ── */}
        <CtaBand
          surface="offwhite"
          title="Admissions Open for 2027–28"
          description="Join a learning community where every child is known, valued, and challenged to become the best version of themselves."
          primaryAction={{ label: 'Apply Now', to: '/admissions' }}
          secondaryAction={{ label: 'Schedule a Visit', to: '/contact' }}
          tertiaryAction={{
            label: 'Download Brochure',
            onClick: () => window.dispatchEvent(new CustomEvent('open-admission-modal')),
          }}
        />
    </div>
  );
};

export default Home;
