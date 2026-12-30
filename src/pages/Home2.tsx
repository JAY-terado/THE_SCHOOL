import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Cpu,
  Download,
  Flag,
  GraduationCap,
  Heart,
  MapPin,
  Palette,
  Pause,
  Play,
  Search,
  ShieldCheck,
  Star,
  Sun,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import HeroCarousel from '../components/HeroCarousel';
import type { HeroSlide } from '../components/HeroCarousel';
import SectionEyebrow from '../components/SectionEyebrow';
import Home2FacilitiesDirectory from '../components/Home2FacilitiesDirectory';
import MascotCompanion from '../components/MascotCompanion';
import { useGsapReveal } from '../hooks/useGsapReveal';

const Home2: React.FC = () => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useGsapReveal(pageRef);

  const heroSlides: HeroSlide[] = [
    {
      id: 'primary',
      eyebrow: 'Primary School · Grades 1–5',
      desktopImage: '/TSE-Uniform-Banners/WebP/Primary.webp',
      imageAlt: 'Two smiling Primary students in navy TSE-crested polo shirts reading an illustrated storybook together',
      objectPosition: 'object-[70%_18%] md:object-[center_18%]',
      headlineTop: 'WHERE POTENTIAL',
      headlineBottom: 'BECOMES EXCELLENCE',
    },
    {
      id: 'lower-secondary',
      eyebrow: 'Lower Secondary · Grades 6–8',
      desktopImage: '/TSE-Uniform-Banners/WebP/Lower-Secondary.webp',
      imageAlt: 'Two Lower Secondary students in TSE polos assembling a wind turbine and solar-powered sustainable village model',
      objectPosition: 'object-[68%_18%] md:object-[center_18%]',
      headlineTop: 'WHERE CURIOSITY',
      headlineBottom: 'SHAPES THE FUTURE',
    },
    {
      id: 'upper-secondary',
      eyebrow: 'Upper Secondary · Grades 9–10',
      desktopImage: '/TSE-Uniform-Banners/WebP/Upper-Secondary.webp',
      imageAlt: 'Two Upper Secondary students in TSE polos testing a wooden truss bridge model and sketching blueprints',
      objectPosition: 'object-[66%_18%] md:object-[center_18%]',
      headlineTop: 'WHERE IDEAS',
      headlineBottom: 'BECOME PRECISION',
    },
    {
      id: 'as-a-level',
      eyebrow: 'Advance · AS & A Level',
      desktopImage: '/TSE-Uniform-Banners/WebP/AS-A-Level.webp',
      imageAlt: 'Two AS and A Level students in TSE blazers, striped ties, and lab coats inspecting a specimen through a microscope',
      objectPosition: 'object-[66%_18%] md:object-[center_18%]',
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

  const programmes: {
    stage: string;
    levels: string;
    focusTag: string;
    frameLabel: string;
    desc?: string;
    bullets?: string[];
    image: string;
    imageAlt: string;
    tag: string;
    featured?: boolean;
  }[] = [
      {
        stage: 'Early Years',
        levels: 'Playgroup · Nursery · Jr KG · Sr KG',
        focusTag: 'Sensory Discovery',
        frameLabel: 'Foundational discovery & joyful beginnings',
        desc: 'Play-based discovery, sensory richness, and joyful beginnings—where curiosity is born.',
        image: '/academics/early-years.webp',
        imageAlt: 'Young learners exploring wooden geometric shapes with a guiding teacher in Early Years',
        tag: 'early',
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
      },
      {
        stage: 'Lower Secondary',
        levels: 'Grades 6–8',
        focusTag: 'Inquiry & Leadership',
        frameLabel: 'Project-based thinking & collaboration',
        desc: 'Analytical thinking, project-based learning, and leadership—where identity and ambition form.',
        image: '/academics/middle-school.webp',
        imageAlt: 'Lower secondary students collaborating around a solar-powered sustainable community model',
        tag: 'middle',
      },
      {
        stage: 'Upper Secondary',
        levels: 'Grades 9–10',
        focusTag: 'University Pathways',
        frameLabel: 'Academic mastery & career readiness',
        desc: 'Academic excellence, career readiness, and university pathways—where futures are built.',
        image: '/academics/secondary-school.webp',
        imageAlt: 'Upper secondary students discussing design sketches at an easel in the studio',
        tag: 'secondary',
      },
      {
        stage: 'Advance (AS & A Level)',
        levels: 'Grades 11–12',
        focusTag: 'Cambridge Pathways',
        frameLabel: 'Pre-university specialist qualifications',
        bullets: [
          'AS Level — Advanced Subsidiary Level, typically completed in one year (Grade 11).',
          'A Level — Advanced Level, typically completed over two years (Grades 11–12).',
        ],
        image: '/campus/science-labs.webp',
        imageAlt: 'Senior students conducting advanced research and inquiry in the science laboratory',
        tag: 'advance',
        featured: true,
      },
    ];

  const staircaseProgrammes: {
    stage: string;
    levels: string;
    desc?: string;
    bullets?: string[];
    eyAccent?: boolean;
    cardClass: string;
    badgeClass: string;
    titleClass: string;
    descClass: string;
    footerBorderClass: string;
    ctaClass: string;
    tag: string;
  }[] = [
      {
        stage: 'Early Years',
        levels: 'Playgroup – Sr KG',
        desc: 'Play-based discovery, sensory richness, and joyful beginnings—where curiosity is born.',
        eyAccent: true,
        cardClass:
          'bg-[var(--ivory)] border-white/80 hover:border-[var(--heritage-gold)]/70 aspect-[759/1066] xl:min-h-[296px] shadow-[-10px_-10px_22px_rgba(255,255,255,0.9),12px_12px_26px_rgba(40,47,58,0.22)] hover:shadow-[-12px_-12px_26px_rgba(255,255,255,0.96),16px_16px_34px_rgba(40,47,58,0.28)] active:shadow-[inset_6px_6px_14px_rgba(40,47,58,0.22),inset_-6px_-6px_14px_rgba(255,255,255,0.85)]',
        badgeClass:
          'bg-[#F7F5F2]/85 backdrop-blur-sm text-[var(--midnight-navy)] shadow-[inset_2px_2px_5px_rgba(40,47,58,0.08),inset_-2px_-2px_5px_rgba(255,255,255,0.88)]',
        titleClass: 'text-[var(--midnight-navy)]',
        descClass: 'text-[var(--midnight-navy)]/90 font-medium',
        footerBorderClass: 'border-[var(--midnight-navy)]/20',
        ctaClass: 'text-[var(--midnight-navy)] font-semibold group-hover:opacity-80',
        tag: 'early',
      },
      {
        stage: 'Primary School',
        levels: 'Grades 1–5',
        desc: 'Strong foundations in literacy, numeracy, and inquiry—where a love of learning deepens.',
        cardClass:
          'bg-[var(--stone)] border-transparent hover:border-[var(--heritage-gold)]/70 xl:min-h-[374px] shadow-[-9px_-9px_20px_rgba(255,255,255,0.78),12px_14px_28px_rgba(40,47,58,0.24),inset_2px_2px_5px_rgba(255,255,255,0.68),inset_-3px_-3px_7px_rgba(40,47,58,0.24)] hover:shadow-[-11px_-11px_24px_rgba(255,255,255,0.85),16px_18px_36px_rgba(40,47,58,0.3),inset_2px_2px_6px_rgba(255,255,255,0.75),inset_-3px_-3px_8px_rgba(40,47,58,0.28)] active:shadow-[inset_6px_6px_14px_rgba(40,47,58,0.26),inset_-5px_-5px_12px_rgba(255,255,255,0.78)]',
        badgeClass:
          'bg-[var(--stone)] text-[var(--brand-charcoal)] shadow-[inset_3px_3px_6px_rgba(40,47,58,0.18),inset_-3px_-3px_6px_rgba(255,255,255,0.78)]',
        titleClass: 'text-[var(--brand-charcoal)]',
        descClass: 'text-[#3B4250]',
        footerBorderClass: 'border-[var(--brand-charcoal)]/15',
        ctaClass: 'text-[var(--brand-charcoal)] group-hover:text-[var(--midnight-navy)]',
        tag: 'primary',
      },
      {
        stage: 'Lower Secondary',
        levels: 'Grades 6–8',
        desc: 'Analytical thinking, project-based learning, and leadership—where identity and ambition form.',
        cardClass:
          'bg-[var(--slate-grey)] border-white/25 hover:border-[var(--heritage-gold)]/80 xl:min-h-[416px] shadow-[-9px_-9px_20px_rgba(255,255,255,0.7),12px_14px_28px_rgba(16,20,48,0.28),inset_2px_2px_5px_rgba(255,255,255,0.22),inset_-3px_-3px_7px_rgba(40,47,58,0.45)] hover:shadow-[-11px_-11px_24px_rgba(255,255,255,0.78),16px_18px_36px_rgba(16,20,48,0.34),inset_2px_2px_6px_rgba(255,255,255,0.28),inset_-3px_-3px_8px_rgba(40,47,58,0.52)] active:shadow-[inset_6px_6px_14px_rgba(32,37,48,0.55),inset_-4px_-4px_10px_rgba(145,154,176,0.35)]',
        badgeClass:
          'bg-[#62697A] text-white shadow-[inset_3px_3px_6px_rgba(24,28,38,0.45),inset_-2px_-2px_5px_rgba(145,154,176,0.32)]',
        titleClass: 'text-white',
        descClass: 'text-white/95',
        footerBorderClass: 'border-white/25',
        ctaClass: 'text-white group-hover:text-white/85',
        tag: 'middle',
      },
      {
        stage: 'Upper Secondary',
        levels: 'Grades 9–10',
        desc: 'Academic excellence, career readiness, and university pathways—where futures are built.',
        cardClass:
          'bg-[var(--midnight-navy)] border-white/10 hover:border-[var(--heritage-gold)]/70 xl:min-h-[458px] shadow-[-8px_-8px_20px_rgba(255,255,255,0.62),12px_14px_28px_rgba(16,20,48,0.34),inset_2px_2px_5px_rgba(255,255,255,0.12),inset_-3px_-3px_7px_rgba(6,8,22,0.75)] hover:shadow-[-10px_-10px_24px_rgba(255,255,255,0.72),16px_18px_36px_rgba(16,20,48,0.4),inset_2px_2px_6px_rgba(255,255,255,0.16),inset_-3px_-3px_8px_rgba(6,8,22,0.85)] active:shadow-[inset_7px_7px_16px_rgba(5,7,20,0.85),inset_-5px_-5px_12px_rgba(40,48,96,0.35)]',
        badgeClass:
          'bg-[#0D1028] text-white shadow-[inset_3px_3px_7px_rgba(4,5,16,0.9),inset_-2px_-2px_5px_rgba(58,70,130,0.48)]',
        titleClass: 'text-white',
        descClass: 'text-white/85',
        footerBorderClass: 'border-white/15',
        ctaClass: 'text-[var(--heritage-gold)] group-hover:text-white',
        tag: 'secondary',
      },
      {
        stage: 'Advance (AS & A Level)',
        levels: 'Grades 11–12',
        bullets: [
          'AS Level — Advanced Subsidiary Level, typically completed in one year (Grade 11).',
          'A Level — Advanced Level, typically completed over two years (Grades 11–12).',
        ],
        cardClass:
          'bg-[var(--heritage-gold)] border-[#D5BC8B]/50 hover:border-[var(--midnight-navy)]/40 sm:col-span-2 lg:col-span-2 xl:col-span-1 xl:min-h-[500px] shadow-[-8px_-8px_20px_rgba(255,255,255,0.68),12px_14px_28px_rgba(16,20,48,0.22),inset_2px_2px_5px_rgba(255,244,220,0.35),inset_-3px_-3px_7px_rgba(105,83,42,0.38)] hover:shadow-[-10px_-10px_24px_rgba(255,255,255,0.8),16px_18px_36px_rgba(16,20,48,0.28),inset_2px_2px_6px_rgba(255,244,220,0.45),inset_-3px_-3px_8px_rgba(105,83,42,0.45)] active:shadow-[inset_6px_6px_14px_rgba(105,83,42,0.45),inset_-5px_-5px_12px_rgba(255,244,220,0.4)]',
        badgeClass:
          'bg-[#A48856] text-[var(--midnight-navy)] font-semibold shadow-[inset_3px_3px_6px_rgba(84,65,30,0.5),inset_-2px_-2px_5px_rgba(246,229,192,0.48)]',
        titleClass: 'text-[var(--midnight-navy)]',
        descClass: 'text-[var(--midnight-navy)]/90',
        footerBorderClass: 'border-[var(--midnight-navy)]/15',
        ctaClass: 'text-[var(--midnight-navy)] group-hover:text-[var(--brand-charcoal)]',
        tag: 'advance',
      },
    ];

  const framework = [
    {
      icon: Search,
      category: 'Active Pedagogy',
      title: 'Inquiry-Based Learning',
      image: '/campus/science-labs.webp',
      imageAlt: 'Students investigating concepts together in the science laboratory',
      videoGallery: [
        '/campus/science-labs.webp',
        '/campus/collaborative-studios.webp',
        '/campus/robotics-stem.webp',
      ],
      desc: 'Students ask questions, investigate, and construct understanding—teachers guide rather than dictate.',
      highlight: 'Curiosity-First Lessons  •  Guided Discovery',
      ctaTo: '/academics',
      quote: 'Great learning begins with a thoughtful question.',
      facets: [
        { title: 'Student Questions', desc: 'Curiosity shapes the direction of every unit.' },
        { title: 'Open Investigation', desc: 'Hands-on testing before textbook conclusions.' },
        { title: 'Guided Discovery', desc: 'Teachers mentor thinking without dictating answers.' },
      ],
    },
    {
      icon: Users,
      category: 'Social Learning',
      title: 'Collaborative Classrooms',
      image: '/campus/collaborative-studios.webp',
      imageAlt: 'Students working together inside a collaborative learning studio',
      desc: 'Peer learning, group projects, and communication skills built into the fabric of every lesson.',
      highlight: 'Peer Learning  •  Project-Based Teamwork',
      ctaTo: '/academics',
      quote: 'Shared dialogue builds confident thinkers.',
      facets: [
        { title: 'Peer Dialogue', desc: 'Structured discussion deepens understanding.' },
        { title: 'Group Projects', desc: 'Real briefs solved across complementary strengths.' },
        { title: 'Shared Expression', desc: 'Presenting ideas clearly to peers and mentors.' },
      ],
    },
    {
      icon: Palette,
      category: 'Daily Studio Arts',
      title: 'Creative Exploration',
      image: '/campus/art-music-studios.webp',
      imageAlt: 'Students creating art and practicing music in the studio',
      desc: 'Art, music, theatre, and storytelling are integrated daily as essential ways children learn to think.',
      highlight: 'Daily Studio Practice  •  Arts Across Subjects',
      ctaTo: '/campus-life',
      quote: 'Creativity gives every learner an authentic voice.',
      facets: [
        { title: 'Visual Art & Music', desc: 'Hands-on expression built into weekly timetables.' },
        { title: 'Theatre Practice', desc: 'Stagecraft that strengthens poise and empathy.' },
        { title: 'Storytelling', desc: 'Imagination woven through reading and writing.' },
      ],
    },
    {
      icon: Cpu,
      category: 'Applied STEAM',
      title: 'Technology Integration',
      image: '/campus/robotics-stem.webp',
      imageAlt: 'Students building and programming inside the robotics and STEAM lab',
      videoGallery: [
        '/campus/robotics-stem.webp',
        '/campus/science-labs.webp',
        '/campus/collaborative-studios.webp',
      ],
      desc: 'Robotics labs, STEAM studios, and digital literacy prepare students for a fast-moving technical world.',
      highlight: 'Robotics & Coding  •  Responsible Digital Skills',
      ctaTo: '/academics',
      quote: 'Purposeful technology amplifies human curiosity.',
      facets: [
        { title: 'Robotics Labs', desc: 'Design, build, and iterate working prototypes.' },
        { title: 'STEAM Studios', desc: 'Science, engineering, and design thinking combined.' },
        { title: 'Digital Literacy', desc: 'Safe, ethical, and fluent use of modern tools.' },
      ],
    },
    {
      icon: Flag,
      category: 'Character & Ethics',
      title: 'Values & Leadership',
      image: '/campus/library-lounge.webp',
      imageAlt: 'Students reading thoughtfully inside the sunlit Central Library',
      videoGallery: [
        '/campus/library-lounge.webp',
        '/campus/auditorium.webp',
        '/pages/campus-life.webp',
      ],
      desc: 'Character education, student councils, and service programmes develop principled, responsible citizens.',
      highlight: 'Principled Action  •  Active Student Leadership',
      ctaTo: '/campus-life',
      quote: 'Leading through service and quiet integrity.',
      facets: [
        { title: 'Character Education', desc: 'Moral reasoning, ethics, and personal growth.' },
        { title: 'Student Councils', desc: 'Student-led voice, ownership, and responsibility.' },
        { title: 'Community Service', desc: 'Social impact, civic care, and active outreach.' },
      ],
    },
    {
      icon: Sun,
      category: 'Pastoral Care',
      title: 'Emotional Wellbeing',
      image: '/pages/campus-life.webp',
      imageAlt: 'Smiling students enjoying a calm, supportive day on campus',
      desc: 'A calm child learns best. Our counsellors and school culture ensure every learner feels heard and secure.',
      highlight: 'Dedicated Counselling  •  Safe, Warm Culture',
      ctaTo: '/campus-life',
      quote: 'When students feel safe, confidence follows.',
      facets: [
        { title: 'School Counsellors', desc: 'Proactive pastoral care for every stage.' },
        { title: 'Safe Culture', desc: 'Respectful routines that calm and reassure.' },
        { title: 'Every Voice Heard', desc: 'Close mentor ratios that notice every child.' },
      ],
    },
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

  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);
  const [isTestimonialPaused, setIsTestimonialPaused] = useState(false);
  const [expandedMobileStage, setExpandedMobileStage] = useState<string | null>(null);
  const [activeFrameworkIdx, setActiveFrameworkIdx] = useState(0);
  const [videoModalIdx, setVideoModalIdx] = useState<number | null>(null);
  const [videoPlaying, setVideoPlaying] = useState(true);
  const [videoProgress, setVideoProgress] = useState(0);

  useEffect(() => {
    if (videoModalIdx === null || !videoPlaying) return;
    const id = window.setInterval(() => {
      setVideoProgress((prev) => (prev >= 100 ? 0 : prev + 1.25));
    }, 150);
    return () => window.clearInterval(id);
  }, [videoModalIdx, videoPlaying]);

  useEffect(() => {
    if (videoModalIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVideoModalIdx(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [videoModalIdx]);
  const touchStartXRef = useRef<number | null>(null);

  const goToTestimonial = (nextIdx: number) => {
    setActiveTestimonialIdx((nextIdx + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    if (isTestimonialPaused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const id = window.setInterval(() => {
      setActiveTestimonialIdx((prev) => (prev + 1) % testimonials.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, [isTestimonialPaused, activeTestimonialIdx, testimonials.length]);

  return (
    <div ref={pageRef}>
      {/* ── FIRST SCREEN: FULL-VIEWPORT HERO CAROUSEL + HIGHLIGHTS BAR ── */}
      <div className="w-full min-h-[clamp(516px,138vw,660px)] md:min-h-[calc(100svh-68px)] xl:min-h-[calc(100svh-76px)] [@media(max-height:660px)]:md:min-h-[calc(100svh-64px)] flex flex-col">
        <HeroCarousel slides={heroSlides} facts={heroFacts} disableAnimations />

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
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-ivory border-b border-bordercream overflow-hidden">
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

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[96px_48px_24px_64px] shadow-[0_14px_36px_rgba(16,20,48,0.08)] bg-cream">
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
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#C49E54]/30 max-w-2xl mx-auto">
              {[
                { icon: GraduationCap, label: 'Holistic Development' },
                { icon: Users, label: 'Expert Faculty' },
                { icon: Trophy, label: 'Future-Ready Skills' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="py-4 sm:py-1 px-2 sm:px-3 flex flex-col items-center justify-start text-center"
                  >
                    <Icon
                      size={30}
                      strokeWidth={1.35}
                      aria-hidden="true"
                      className="text-navy mb-3 shrink-0"
                    />
                    <span className="font-serif-display text-lg lg:text-[17px] xl:text-[18px] font-medium text-navy leading-snug sm:whitespace-nowrap">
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

      {/* ── PILLARS: WHY FAMILIES CHOOSE US (NAVY EDITION) ── */}
      <section className="py-12 sm:py-16 xl:py-20 px-4 sm:px-6 xl:px-8 bg-navy text-white border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div data-gsap="reveal" className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center justify-center gap-3.5 sm:gap-5 mb-4">
              <span className="w-10 sm:w-16 h-px bg-gold/60" aria-hidden="true" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-gold whitespace-nowrap">
                Why Families Choose Us
              </span>
              <span className="w-10 sm:w-16 h-px bg-gold/60" aria-hidden="true" />
            </div>

            <h2 className="font-serif-display text-4xl sm:text-5xl font-medium text-white leading-[1.08] tracking-[-0.01em]">
              Six pillars of a<br />
              <span className="italic text-gold font-normal">transformative education</span>
            </h2>
          </div>

          <div data-gsap="stagger" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-white/15">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  data-gsap="item"
                  className="group relative px-5 sm:px-6 py-4 sm:py-5 border-b border-white/15 transition-colors duration-300 ease-smooth hover:bg-white/[0.04] focus-within:bg-white/[0.04] motion-reduce:transition-none sm:border-r sm:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gold origin-left scale-x-0 transition-transform duration-300 ease-smooth group-hover:scale-x-100 group-focus-within:scale-x-100 motion-reduce:transition-none"
                  />
                  <div className="transition-transform duration-300 ease-smooth group-hover:-translate-y-0.5 group-focus-within:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none">
                    <Icon
                      size={22}
                      strokeWidth={1.25}
                      className="text-gold mb-3 transition-colors duration-300 group-hover:text-white motion-reduce:transition-none"
                    />
                    <h3 className="font-serif-display text-xl xl:text-2xl leading-[1.15] font-medium text-white mb-1.5">
                      {pillar.title}
                    </h3>
                    <p className="text-white/75 text-[13px] leading-[1.6]">{pillar.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── PROGRAMMES: SINGLE-VIEWPORT 5-COLUMN ARCHITECTURAL GALLERY ── */}
      <section className="py-10 sm:py-12 xl:py-12 px-4 sm:px-6 xl:px-10 bg-ivory border-b border-bordercream">
        <div className="max-w-7xl mx-auto">
          <div data-gsap="reveal" className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-3.5 sm:gap-5 mb-3">
                <span className="w-10 sm:w-16 h-px bg-[#C49E54]/70" aria-hidden="true" />
                <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#8A6318] whitespace-nowrap">
                  From First Steps to Final Year
                </span>
                <span className="w-10 sm:w-16 h-px bg-[#C49E54]/70" aria-hidden="true" />
              </div>

              <h2 className="font-serif-display text-3xl sm:text-4xl xl:text-[42px] font-medium text-navy leading-[1.08] tracking-[-0.01em]">
                A complete journey,<br />
                <span className="italic text-[#8A6318] font-normal">thoughtfully designed</span>
              </h2>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-3 max-w-md">
              <MascotCompanion
                id="fiveStagesLineup"
                size="lineup"
                animate="settle"
                className="max-w-xs sm:max-w-sm"
              />
              <p className="text-[#38495e] text-sm sm:text-[15px] leading-relaxed lg:text-right">
                Five progressive stages tailored to how students think, question, and mature—from Playgroup foundations to Grade 12 university readiness.
              </p>
            </div>
          </div>

          <div
            data-gsap="stagger"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 xl:gap-4 items-stretch"
          >
            {programmes.map((prog) => (
              <Link
                key={prog.stage}
                to={`/academics#${prog.tag}`}
                data-gsap="item"
                className="group bg-white border border-bordercream rounded-2xl overflow-hidden flex flex-col transition-[border-color,box-shadow,transform] duration-200 ease-smooth hover:-translate-y-0.5 hover:border-gold hover:shadow-[0_12px_28px_rgb(var(--navy-rgb)/0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold motion-reduce:transition-none"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-cream shrink-0">
                  <img
                    src={prog.image}
                    alt={prog.imageAlt}
                    width={1200}
                    height={800}
                    loading="lazy"
                    className="w-full h-full object-cover object-[center_22%]"
                  />
                </div>

                <div className="p-3.5 xl:p-4 flex-1 flex flex-col justify-between gap-3.5 min-w-0">
                  <div className="space-y-1.5">
                    <span className="block text-[11px] font-semibold text-[#8A6318] leading-snug">
                      {prog.levels}
                    </span>

                    <h3 className="font-serif-display text-lg xl:text-[20px] font-medium text-navy leading-tight group-hover:text-[#8A6318] transition-colors duration-200">
                      {prog.stage}
                    </h3>

                    {prog.bullets ? (
                      <ul className="space-y-1.5 pt-0.5 text-muted text-[11.5px] leading-[1.45] list-none p-0 m-0">
                        {prog.bullets.map((item) => (
                          <li key={item} className="flex items-start gap-1.5">
                            <span className="text-[#8A6318] font-medium shrink-0" aria-hidden="true">–</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-muted text-xs leading-relaxed">
                        {prog.desc}
                      </p>
                    )}
                  </div>

                  <div className="pt-2.5 border-t border-bordercream/80 flex items-center justify-between gap-2 text-xs font-medium text-navy group-hover:text-[#8A6318] transition-colors duration-150">
                    <span>Explore stage</span>
                    <ArrowRight
                      size={14}
                      strokeWidth={1.5}
                      className="transition-transform duration-200 ease-smooth group-hover:translate-x-0.5"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROGRAMMES OVERVIEW (FROM HOME COMPARISON) ── */}
      <section className="relative overflow-hidden py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-ivory border-b border-bordercream">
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
          <div className="max-w-xl mb-6 sm:mb-10 space-y-2.5 sm:space-y-3">
            <div className="inline-flex items-center gap-2.5 sm:gap-4">
              <span className="w-6 sm:w-12 md:w-16 h-px bg-[#C49E54]/70 shrink-0" aria-hidden="true" />
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#8A6318] whitespace-nowrap">
                From First Steps to Final Year
              </span>
              <span className="w-6 sm:w-12 md:w-16 h-px bg-[#C49E54]/70 shrink-0" aria-hidden="true" />
            </div>
            <h2 className="font-serif-display text-3xl sm:text-5xl font-medium text-navy leading-[1.08] tracking-[-0.01em]">
              A complete journey,<br />
              <span className="italic text-gold font-normal">thoughtfully designed</span>
            </h2>
            <p className="text-muted text-sm sm:text-[15px] leading-relaxed pt-1 max-w-md">
              Five progressive stages tailored to how students think, question, and mature—from Playgroup foundations to Grade 12 university readiness.
            </p>
          </div>

          {/* Mobile (< 640px): Collapsible 1 + 2 + 2 Editorial Bento Mosaic */}
          <div className="sm:hidden grid grid-cols-2 gap-3 pt-1">
            {[
              {
                stage: 'Early Years',
                levels: 'Playgroup – Sr KG',
                desc: 'Play-based discovery, sensory richness, and joyful beginnings—where curiosity is born.',
                tag: 'early',
                eyAccent: true,
                collapsedLayout: 'col-span-2 min-h-[130px] p-5',
                expandedLayout: 'col-span-2 p-5',
                titleSize: 'text-[29px] leading-[1.08]',
                cardClass:
                  'bg-[var(--ivory)] border-white/80 shadow-[-4px_-4px_10px_rgba(255,255,255,0.88),6px_8px_16px_rgba(40,47,58,0.14),inset_1px_1px_2px_rgba(255,255,255,0.9)]',
                badgeClass:
                  'bg-[#F7F5F2]/90 text-[var(--midnight-navy)] shadow-[inset_2px_2px_4px_rgba(40,47,58,0.08),inset_-2px_-2px_4px_rgba(255,255,255,0.85)]',
                titleClass: 'text-[var(--midnight-navy)]',
                descClass: 'text-[var(--midnight-navy)]/85',
                dividerClass: 'border-[var(--midnight-navy)]/15',
                ctaBtnClass:
                  'bg-[var(--midnight-navy)] text-white hover:bg-[var(--brand-charcoal)] shadow-[0_6px_16px_rgba(16,20,48,0.18)]',
                arrowWrapClass:
                  'bg-[#F7F5F2]/90 text-[var(--midnight-navy)] shadow-[inset_1px_1px_2px_rgba(255,255,255,0.95),2px_3px_8px_rgba(40,47,58,0.14)]',
              },
              {
                stage: 'Primary School',
                levels: 'Grades 1–5',
                desc: 'Strong foundations in literacy, numeracy, and inquiry—where a love of learning deepens.',
                tag: 'primary',
                collapsedLayout: 'min-h-[154px] p-4',
                expandedLayout: 'col-span-2 p-5',
                titleSize: 'text-[22px] leading-[1.12]',
                cardClass:
                  'bg-[var(--stone)] border-transparent shadow-[-4px_-4px_10px_rgba(255,255,255,0.75),6px_8px_16px_rgba(40,47,58,0.18),inset_1px_1px_3px_rgba(255,255,255,0.6),inset_-2px_-2px_4px_rgba(40,47,58,0.18)]',
                badgeClass:
                  'bg-[var(--stone)] text-[var(--brand-charcoal)] shadow-[inset_2px_2px_5px_rgba(40,47,58,0.18),inset_-2px_-2px_5px_rgba(255,255,255,0.78)]',
                titleClass: 'text-[var(--brand-charcoal)]',
                descClass: 'text-[#3B4250]',
                dividerClass: 'border-[var(--brand-charcoal)]/15',
                ctaBtnClass:
                  'bg-[var(--brand-charcoal)] text-white hover:bg-[var(--midnight-navy)] shadow-[0_6px_16px_rgba(40,47,58,0.18)]',
                arrowWrapClass:
                  'bg-white/45 text-[var(--brand-charcoal)] shadow-[inset_1px_1px_2px_rgba(255,255,255,0.7),2px_3px_6px_rgba(40,47,58,0.14)]',
              },
              {
                stage: 'Lower Secondary',
                levels: 'Grades 6–8',
                desc: 'Analytical thinking, project-based learning, and leadership—where identity and ambition form.',
                tag: 'middle',
                collapsedLayout: 'min-h-[154px] p-4',
                expandedLayout: 'col-span-2 p-5',
                titleSize: 'text-[22px] leading-[1.12]',
                cardClass:
                  'bg-[var(--slate-grey)] border-white/20 shadow-[-4px_-4px_10px_rgba(255,255,255,0.62),6px_8px_16px_rgba(16,20,48,0.22),inset_1px_1px_3px_rgba(255,255,255,0.2),inset_-2px_-2px_5px_rgba(40,47,58,0.38)]',
                badgeClass:
                  'bg-[#62697A] text-white shadow-[inset_2px_2px_5px_rgba(24,28,38,0.45),inset_-2px_-2px_4px_rgba(145,154,176,0.3)]',
                titleClass: 'text-white',
                descClass: 'text-white/95',
                dividerClass: 'border-white/20',
                ctaBtnClass:
                  'bg-white text-[var(--midnight-navy)] hover:bg-[var(--ivory)] shadow-[0_6px_16px_rgba(16,20,48,0.16)]',
                arrowWrapClass: 'bg-white/15 text-white border border-white/25',
              },
              {
                stage: 'Upper Secondary',
                levels: 'Grades 9–10',
                desc: 'Academic excellence, career readiness, and university pathways—where futures are built.',
                tag: 'secondary',
                collapsedLayout: 'min-h-[164px] p-4',
                expandedLayout: 'col-span-2 p-5',
                titleSize: 'text-[22px] leading-[1.12]',
                cardClass:
                  'bg-[var(--midnight-navy)] border-white/15 shadow-[-4px_-4px_10px_rgba(255,255,255,0.55),6px_8px_18px_rgba(16,20,48,0.28),inset_1px_1px_3px_rgba(255,255,255,0.15),inset_-2px_-2px_5px_rgba(6,8,22,0.7)]',
                badgeClass:
                  'bg-[#0D1028] text-white border border-white/75 shadow-[inset_2px_2px_5px_rgba(4,5,16,0.9),inset_-2px_-2px_4px_rgba(58,70,130,0.45)]',
                titleClass: 'text-white',
                descClass: 'text-white/90',
                dividerClass: 'border-white/15',
                ctaBtnClass:
                  'bg-[var(--heritage-gold)] text-[var(--midnight-navy)] hover:bg-[#c0a473] shadow-[0_6px_16px_rgba(0,0,0,0.24)]',
                arrowWrapClass: 'bg-white/15 text-white border border-white/25',
              },
              {
                stage: 'Advance (AS & A Level)',
                levels: 'Grades 11–12',
                bullets: [
                  'AS Level — Advanced Subsidiary Level, typically completed in one year (Grade 11).',
                  'A Level — Advanced Level, typically completed over two years (Grades 11–12).',
                ],
                tag: 'advance',
                collapsedLayout: 'min-h-[164px] p-4',
                expandedLayout: 'col-span-2 p-5',
                titleSize: 'text-[20px] leading-[1.12]',
                cardClass:
                  'bg-[var(--heritage-gold)] border-[#D5BC8B]/50 shadow-[-4px_-4px_10px_rgba(255,255,255,0.62),6px_8px_18px_rgba(16,20,48,0.22),inset_1px_1px_3px_rgba(255,244,220,0.35),inset_-2px_-2px_5px_rgba(105,83,42,0.32)]',
                badgeClass:
                  'bg-[#A48856] text-white font-semibold shadow-[inset_2px_2px_5px_rgba(84,65,30,0.48),inset_-2px_-2px_4px_rgba(246,229,192,0.45)]',
                titleClass: 'text-white',
                descClass: 'text-white/95',
                dividerClass: 'border-white/25',
                ctaBtnClass:
                  'bg-white text-[var(--midnight-navy)] hover:bg-[var(--ivory)] shadow-[0_6px_16px_rgba(84,65,30,0.18)]',
                arrowWrapClass: 'bg-white/20 text-white border border-white/30',
              },
            ].map((item) => {
              const isOpen = expandedMobileStage === item.tag;
              const panelId = `mobile-stage-panel-${item.tag}`;

              return (
                <motion.div
                  key={item.stage}
                  layout="position"
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative overflow-hidden border rounded-[22px] flex flex-col transition-shadow duration-200 ${
                    isOpen ? item.expandedLayout : item.collapsedLayout
                  } ${item.cardClass}`}
                >
                  {item.eyAccent && (
                    <>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 right-0 w-[56%] bg-cover bg-center opacity-85"
                        style={{ backgroundImage: "url('/home/early-years-pattern.jpg')" }}
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background: isOpen
                            ? 'linear-gradient(92deg, rgba(247,245,242,1) 56%, rgba(247,245,242,0.92) 78%, rgba(247,245,242,0.34) 100%)'
                            : 'linear-gradient(92deg, rgba(247,245,242,1) 42%, rgba(247,245,242,0.84) 60%, rgba(247,245,242,0.12) 100%)',
                        }}
                      />
                    </>
                  )}

                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setExpandedMobileStage((prev) => (prev === item.tag ? null : item.tag))
                    }
                    className="relative z-10 w-full flex-1 text-left flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-[16px]"
                  >
                    <div>
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[10.5px] font-medium leading-snug ${item.badgeClass}`}
                      >
                        {item.levels}
                      </span>
                    </div>

                    <div className="flex items-end justify-between gap-2.5 pt-3">
                      <h3
                        className={`font-serif-display font-medium ${
                          isOpen ? 'text-[27px] leading-[1.08]' : item.titleSize
                        } ${item.titleClass}`}
                      >
                        {item.stage}
                      </h3>

                      <span
                        aria-hidden="true"
                        className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        } ${item.arrowWrapClass}`}
                      >
                        <ChevronDown size={15} strokeWidth={1.9} />
                      </span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="relative z-10 overflow-hidden"
                      >
                        <div className={`mt-4 pt-3.5 border-t ${item.dividerClass}`}>
                          {item.bullets ? (
                            <ul className={`space-y-2 text-[13.5px] leading-relaxed ${item.descClass}`}>
                              {item.bullets.map((bullet) => (
                                <li key={bullet} className="flex items-start gap-2.5">
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 w-1.5 h-1.5 rounded-full bg-current shrink-0 opacity-90"
                                  />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className={`text-[13.5px] leading-relaxed ${item.descClass}`}>
                              {item.desc}
                            </p>
                          )}

                          <div className="mt-4">
                            <Link
                              to={`/academics#${item.tag}`}
                              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12.5px] font-medium transition-colors ${item.ctaBtnClass}`}
                            >
                              <span>Explore stage</span>
                              <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Tablet & Desktop (>= 640px): 5-column rising 3D neumorphic staircase */}
          <div
            data-gsap="stagger"
            className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 xl:gap-6 xl:items-end py-4"
          >
            {staircaseProgrammes.map((prog) => (
              <Link
                key={prog.stage}
                to={`/academics#${prog.tag}`}
                data-gsap="item"
                onMouseMove={(e) => {
                  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
                  const rect = e.currentTarget.getBoundingClientRect();
                  const px = (e.clientX - rect.left) / rect.width - 0.5;
                  const py = (e.clientY - rect.top) / rect.height - 0.5;
                  e.currentTarget.style.setProperty('--rx', `${(-py * 5.5).toFixed(2)}deg`);
                  e.currentTarget.style.setProperty('--ry', `${(px * 6.5).toFixed(2)}deg`);
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.removeProperty('--rx');
                  e.currentTarget.style.removeProperty('--ry');
                }}
                className={`group relative stair-card-3d ${prog.eyAccent ? '' : 'p-5'} border rounded-2xl flex flex-col justify-between min-h-[248px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${prog.cardClass}`}
              >
                {prog.eyAccent ? (
                  <>
                    <span className="sr-only">
                      Early Years — Playgroup to Sr KG. Think. Create. Lead. Curious minds. Creative hands. Caring hearts. Explore stage.
                    </span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[15px] overflow-hidden"
                    >
                      <img
                        src="/home/early-years-card.jpg"
                        alt=""
                        width={759}
                        height={1066}
                        loading="lazy"
                        className="w-full h-full object-cover object-center"
                      />
                    </span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-10 rounded-[15px] shadow-[inset_2px_2px_4px_rgba(255,255,255,0.85),inset_-3px_-3px_7px_rgba(40,47,58,0.18)]"
                    />
                  </>
                ) : (
                  <>
                    <div className="relative z-10 stair-card-3d-inner">
                      <div className="mb-4">
                        <span className={`inline-block rounded-full px-3 py-1 text-[11px] font-medium leading-snug ${prog.badgeClass}`}>
                          {prog.levels}
                        </span>
                      </div>
                      <h3 className={`font-serif-display text-2xl font-medium leading-[1.15] mb-3 ${prog.titleClass}`}>
                        {prog.stage}
                      </h3>
                      {prog.bullets ? (
                        <ul className={`space-y-2 text-[13px] leading-relaxed list-none p-0 m-0 ${prog.descClass}`}>
                          {prog.bullets.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="font-semibold shrink-0 mt-0.5 opacity-80" aria-hidden="true">–</span>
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

                    <div className={`relative z-10 stair-card-3d-inner mt-6 pt-4 border-t flex items-center justify-between text-[13px] font-medium transition-colors duration-200 motion-reduce:transition-none ${prog.footerBorderClass} ${prog.ctaClass}`}>
                      <span>Explore stage</span>
                      <ArrowRight
                        size={15}
                        strokeWidth={1.5}
                        className="transition-transform duration-200 ease-smooth group-hover:translate-x-1 motion-reduce:transition-none"
                      />
                    </div>
                  </>
                )}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── LEARNING FRAMEWORK: CENTERED TABS + SPOTLIGHT SHOWCASE (DESKTOP) / ACCORDION (MOBILE) ── */}
      <section className="py-12 sm:py-14 lg:py-6 xl:py-8 px-4 sm:px-6 xl:px-8 bg-cream border-b border-bordercream">
        <div className="max-w-6xl mx-auto">
          {/* Centered Section Header using existing SectionEyebrow & Serif Display */}
          <div data-gsap="reveal" className="max-w-2xl mx-auto text-center space-y-1.5 mb-5 lg:mb-4">
            <div className="inline-flex items-center justify-center gap-2.5 sm:gap-4">
              <span className="w-6 sm:w-12 md:w-16 h-px bg-[#C49E54]/70 shrink-0" aria-hidden="true" />
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#8A6318] whitespace-nowrap">
                Our Learning Framework
              </span>
              <span className="w-6 sm:w-12 md:w-16 h-px bg-[#C49E54]/70 shrink-0" aria-hidden="true" />
            </div>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-[36px] xl:text-[42px] font-medium text-navy leading-[1.08] tracking-[-0.01em]">
              Learning Beyond <span className="italic text-gold font-normal">Textbooks</span>
            </h2>
            <p className="text-muted text-[13.5px] sm:text-sm leading-relaxed">
              An integrated curriculum designed to cultivate curious minds, creative hands, and caring hearts.
            </p>
          </div>

          {/* Desktop (lg+): Horizontal Tab Bar + 2-Column Showcase */}
          {(() => {
            const spotlightIdx = activeFrameworkIdx >= 0 ? activeFrameworkIdx : 0;
            const activeItem = framework[spotlightIdx];
            const ActiveIcon = activeItem.icon;

            return (
              <div className="hidden lg:block space-y-4">
                {/* Pill Tab Strip */}
                <div
                  role="tablist"
                  aria-label="Learning framework pillars"
                  className="bg-white border border-bordercream rounded-2xl p-1.5 shadow-[0_8px_24px_rgba(16,20,48,0.04)] flex items-center justify-between gap-1"
                >
                  {framework.map((item, idx) => {
                    const Icon = item.icon;
                    const isActive = spotlightIdx === idx;
                    return (
                      <button
                        key={item.title}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveFrameworkIdx(idx)}
                        className={`flex-1 min-w-0 inline-flex items-center justify-center gap-1.5 rounded-xl px-2 py-2.5 text-[11.5px] xl:text-[12.5px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold whitespace-nowrap ${
                          isActive
                            ? 'bg-navy text-white shadow-[0_6px_16px_rgba(16,20,48,0.18)]'
                            : 'text-navy/75 hover:bg-ivory hover:text-navy'
                        }`}
                      >
                        <Icon
                          size={15}
                          strokeWidth={1.4}
                          aria-hidden="true"
                          className={`shrink-0 transition-colors ${
                            isActive ? 'text-gold' : 'text-navy/55'
                          }`}
                        />
                        <span className="truncate">{item.title}</span>
                      </button>
                    );
                  })}
                </div>

                {/* 2-Column Split: Featured Photo (Left) + Stacked Cards (Right) */}
                <div className="grid grid-cols-12 gap-5 items-stretch">
                  {/* Left: Full-bleed Photo Card (all images stacked for seamless crossfade) */}
                  <div className="col-span-6 relative rounded-2xl overflow-hidden bg-ivory border border-bordercream shadow-[0_18px_40px_rgba(16,20,48,0.09)] min-h-[340px] lg:h-[365px] xl:h-[395px]">
                    {framework.map((item, idx) => {
                      const isCurrent = spotlightIdx === idx;
                      return (
                        <img
                          key={item.image}
                          src={item.image}
                          alt={item.imageAlt}
                          aria-hidden={!isCurrent}
                          className={`absolute inset-0 w-full h-full object-cover object-center transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isCurrent
                              ? 'opacity-100 scale-100 z-[1]'
                              : 'opacity-0 scale-[1.015] z-0 pointer-events-none'
                          }`}
                        />
                      );
                    })}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-[2]"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(16,20,48,0) 62%, rgba(16,20,48,0.22) 100%)',
                      }}
                    />

                    {'videoGallery' in activeItem && activeItem.videoGallery && (
                      <button
                        type="button"
                        onClick={() => {
                          setVideoProgress(0);
                          setVideoPlaying(true);
                          setVideoModalIdx(spotlightIdx);
                        }}
                        className="group absolute bottom-4 left-4 z-[3] inline-flex items-center gap-2.5 rounded-xl bg-navy/85 hover:bg-navy backdrop-blur-sm border border-white/15 p-1.5 pr-3.5 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                      >
                        <div className="relative flex items-center gap-1">
                          <span className="w-8 h-8 rounded-lg bg-white text-navy grid place-items-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                            <Play size={14} className="fill-navy translate-x-[1px]" aria-hidden="true" />
                          </span>
                          {activeItem.videoGallery.map((thumb, tIdx) => (
                            <img
                              key={thumb}
                              src={thumb}
                              alt={`${activeItem.title} preview ${tIdx + 1}`}
                              className="w-9 h-8 rounded-md object-cover border border-white/20"
                            />
                          ))}
                        </div>
                        <span className="text-[11px] font-medium text-white/95 whitespace-nowrap">
                          Video Preview &bull; {activeItem.videoGallery.length} Photos
                        </span>
                      </button>
                    )}
                  </div>

                  {/* Right: Stacked Content Cards */}
                  <div className="col-span-6 flex flex-col gap-4 lg:h-[365px] xl:h-[395px]">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={activeItem.title}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="flex-1 flex flex-col gap-4 min-h-0"
                      >
                        {/* Top Card: Icon + Title + Description + Highlight Strip */}
                        <div className="bg-white border border-bordercream rounded-2xl p-5 xl:p-6 shadow-[0_10px_28px_rgba(16,20,48,0.05)] flex flex-col justify-between gap-3">
                          <div className="space-y-2">
                            <div className="flex items-center gap-3">
                              <ActiveIcon
                                size={24}
                                strokeWidth={1.35}
                                aria-hidden="true"
                                className="text-gold shrink-0"
                              />
                              <h3 className="font-serif-display text-2xl xl:text-[28px] font-medium text-navy leading-[1.12]">
                                {activeItem.title}
                              </h3>
                            </div>
                            <p className="text-muted text-[13.5px] xl:text-[14px] leading-relaxed">
                              {activeItem.desc}
                            </p>
                          </div>

                          <div className="rounded-xl bg-ivory border border-bordercream/70 px-3.5 py-2 text-[12px] font-medium text-navy/85">
                            {activeItem.highlight}
                          </div>
                        </div>

                        {/* Bottom Card: 3 Facet Mini-Cards + CTA & Principle Quote */}
                        <div className="flex-1 bg-white border border-bordercream rounded-2xl p-4 xl:p-5 shadow-[0_10px_28px_rgba(16,20,48,0.05)] flex flex-col justify-between gap-3.5">
                          <div className="grid grid-cols-3 gap-2.5 flex-1">
                            {activeItem.facets.map((facet) => (
                              <div
                                key={facet.title}
                                className="rounded-xl bg-ivory/75 border border-bordercream p-3 flex flex-col justify-start gap-1.5"
                              >
                                <span
                                  className="w-1.5 h-1.5 rounded-full bg-gold shrink-0"
                                  aria-hidden="true"
                                />
                                <h4 className="text-[12.5px] font-semibold text-navy leading-snug">
                                  {facet.title}
                                </h4>
                                <p className="text-[11.5px] text-muted leading-snug">
                                  {facet.desc}
                                </p>
                              </div>
                            ))}
                          </div>

                          <div className="pt-2.5 border-t border-bordercream/70 flex items-center justify-between gap-3">
                            <Link
                              to={activeItem.ctaTo}
                              className="inline-flex items-center gap-2 rounded-xl border border-bordercream bg-white hover:bg-navy hover:border-navy hover:text-white px-3.5 py-2 text-[12.5px] font-medium text-navy transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                            >
                              <span>Explore {activeItem.title}</span>
                              <ArrowRight size={14} strokeWidth={1.6} aria-hidden="true" />
                            </Link>
                            <p className="text-[11.5px] italic text-muted text-right leading-snug">
                              &ldquo;{activeItem.quote}&rdquo;
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Mobile & Tablet (< lg): Compact Pill Grid + Unified Showcase Card */}
          {(() => {
            const mobileIdx = activeFrameworkIdx >= 0 ? activeFrameworkIdx : 0;
            const mobileItem = framework[mobileIdx];
            const MobileIcon = mobileItem.icon;
            return (
              <div className="lg:hidden space-y-3">
                {/* 2-col (mobile) / 3-col (tablet) Selector Grid — all 6 visible without scrolling */}
                <div
                  role="tablist"
                  aria-label="Learning framework pillars"
                  className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 bg-white border border-bordercream rounded-2xl p-1.5 shadow-[0_6px_20px_rgba(16,20,48,0.04)]"
                >
                  {framework.map((item, idx) => {
                    const Icon = item.icon;
                    const isActive = mobileIdx === idx;
                    return (
                      <button
                        key={item.title}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveFrameworkIdx(idx)}
                        className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-left text-[11.5px] font-medium leading-tight transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                          isActive
                            ? 'bg-navy text-white shadow-[0_4px_12px_rgba(16,20,48,0.16)]'
                            : 'text-navy/75 hover:bg-ivory'
                        }`}
                      >
                        <Icon
                          size={14}
                          strokeWidth={1.4}
                          aria-hidden="true"
                          className={`shrink-0 transition-colors ${
                            isActive ? 'text-gold' : 'text-navy/55'
                          }`}
                        />
                        <span className="truncate">{item.title}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Unified Showcase Card: Crossfading Photo + Compact Details */}
                <div className="bg-white border border-bordercream rounded-2xl overflow-hidden shadow-[0_14px_34px_rgba(16,20,48,0.07)]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-ivory">
                    {framework.map((item, idx) => {
                      const isCurrent = mobileIdx === idx;
                      return (
                        <img
                          key={item.image}
                          src={item.image}
                          alt={item.imageAlt}
                          aria-hidden={!isCurrent}
                          className={`absolute inset-0 w-full h-full object-cover object-center transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isCurrent
                              ? 'opacity-100 scale-100 z-[1]'
                              : 'opacity-0 scale-[1.015] z-0 pointer-events-none'
                          }`}
                        />
                      );
                    })}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-[2]"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(16,20,48,0) 62%, rgba(16,20,48,0.22) 100%)',
                      }}
                    />
                    {'videoGallery' in mobileItem && mobileItem.videoGallery && (
                      <button
                        type="button"
                        onClick={() => {
                          setVideoProgress(0);
                          setVideoPlaying(true);
                          setVideoModalIdx(mobileIdx);
                        }}
                        className="absolute bottom-2.5 left-2.5 z-[3] inline-flex items-center gap-1.5 rounded-full bg-navy/85 backdrop-blur-sm border border-white/15 px-3 py-1.5 text-[11px] font-medium text-white shadow-sm"
                      >
                        <Play size={11} className="fill-gold text-gold" aria-hidden="true" />
                        <span>Video Preview &bull; {mobileItem.videoGallery.length} Photos</span>
                      </button>
                    )}
                  </div>

                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={mobileItem.title}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="p-4 space-y-3"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2.5">
                          <MobileIcon
                            size={20}
                            strokeWidth={1.35}
                            aria-hidden="true"
                            className="text-gold shrink-0"
                          />
                          <h3 className="font-serif-display text-[22px] font-medium text-navy leading-[1.15]">
                            {mobileItem.title}
                          </h3>
                        </div>
                        <p className="text-[13px] text-muted leading-relaxed">
                          {mobileItem.desc}
                        </p>
                      </div>

                      <div className="rounded-lg bg-ivory border border-bordercream/70 px-3 py-1.5 text-[11.5px] font-medium text-navy/85">
                        {mobileItem.highlight}
                      </div>

                      <div className="rounded-xl bg-ivory/60 border border-bordercream/80 divide-y divide-bordercream/70 px-3">
                        {mobileItem.facets.map((facet) => (
                          <div key={facet.title} className="py-2 flex items-start gap-2">
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 mt-1.5"
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <span className="text-[12px] font-semibold text-navy block leading-snug">
                                {facet.title}
                              </span>
                              <span className="text-[11.5px] text-muted block leading-snug">
                                {facet.desc}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="pt-0.5 flex items-center justify-between gap-2">
                        <Link
                          to={mobileItem.ctaTo}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-bordercream px-3.5 py-2 text-[12px] font-medium text-navy hover:bg-navy hover:text-white transition-colors"
                        >
                          <span>Explore {mobileItem.title}</span>
                          <ArrowRight size={13} strokeWidth={1.6} aria-hidden="true" />
                        </Link>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* ── DUMMY VIDEO PREVIEW MODAL (IMAGE REEL) ── */}
      <AnimatePresence>
        {videoModalIdx !== null && (() => {
          const item = framework[videoModalIdx];
          const gallery = item?.videoGallery ?? [item.image];
          const slideIdx = Math.min(
            gallery.length - 1,
            Math.floor((videoProgress / 100) * gallery.length),
          );
          const currentFrame = gallery[slideIdx];
          const elapsedSec = Math.round((videoProgress / 100) * 12);
          const formattedTime = "0:" + elapsedSec.toString().padStart(2, "0");

          return (
            <motion.div
              key="framework-video-modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setVideoModalIdx(null)}
              className="fixed inset-0 z-[95] bg-navy/80 backdrop-blur-sm flex items-center justify-center p-4"
              role="dialog"
              aria-modal="true"
              aria-label={item.title + " video preview"}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 10 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-3xl rounded-2xl overflow-hidden bg-[#0b1024] border border-white/15 shadow-2xl"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-navy">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.img
                      key={currentFrame}
                      src={currentFrame}
                      alt={item.title + " frame " + (slideIdx + 1)}
                      initial={{ opacity: 0.35, scale: 1.01 }}
                      animate={{
                        opacity: 1,
                        scale: videoPlaying ? 1.06 : 1.01,
                      }}
                      exit={{ opacity: 0.35 }}
                      transition={{
                        opacity: { duration: 0.35 },
                        scale: { duration: 4, ease: "linear" },
                      }}
                      className="absolute inset-0 w-full h-full object-cover object-center"
                    />
                  </AnimatePresence>

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(16,20,48,0.5) 0%, rgba(16,20,48,0) 35%, rgba(16,20,48,0.78) 100%)",
                    }}
                  />

                  <div className="absolute inset-x-0 top-0 p-4 flex items-center justify-end">
                    <button
                      type="button"
                      onClick={() => setVideoModalIdx(null)}
                      aria-label="Close preview"
                      className="w-8 h-8 rounded-full bg-navy/80 hover:bg-white text-white hover:text-navy border border-white/20 grid place-items-center transition-colors"
                    >
                      <X size={16} strokeWidth={1.8} />
                    </button>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-4 space-y-2.5">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setVideoPlaying((p) => !p)}
                        aria-label={videoPlaying ? "Pause preview" : "Play preview"}
                        className="w-9 h-9 rounded-full bg-white text-navy grid place-items-center shrink-0 hover:bg-gold transition-colors"
                      >
                        {videoPlaying ? (
                          <Pause size={15} className="fill-navy" aria-hidden="true" />
                        ) : (
                          <Play size={15} className="fill-navy translate-x-[1px]" aria-hidden="true" />
                        )}
                      </button>

                      <button
                        type="button"
                        aria-label="Seek video preview"
                        onClick={(e) => {
                          const rect = e.currentTarget.getBoundingClientRect();
                          const pct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
                          setVideoProgress(pct);
                        }}
                        className="relative flex-1 h-2 rounded-full bg-white/25 overflow-hidden"
                      >
                        <span
                          className="absolute inset-y-0 left-0 bg-gold rounded-full transition-[width] duration-150"
                          style={{ width: videoProgress + "%" }}
                        />
                      </button>

                      <span className="text-xs font-medium tabular-nums text-white/90 shrink-0">
                        {formattedTime} / 0:12
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {gallery.map((thumb, tIdx) => (
                        <button
                          key={thumb}
                          type="button"
                          onClick={() => setVideoProgress((tIdx / gallery.length) * 100 + 1)}
                          className={
                            "relative rounded-md overflow-hidden border transition-all " +
                            (slideIdx === tIdx
                              ? "border-gold ring-1 ring-gold scale-105"
                              : "border-white/20 opacity-65 hover:opacity-100")
                          }
                        >
                          <img
                            src={thumb}
                            alt={"Jump to scene " + (tIdx + 1)}
                            className="w-12 h-8 object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      {/* ── FACILITIES DIRECTORY: SPLIT SIDEBAR + ARCHITECTURAL LEDGER ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-ivory border-b border-bordercream">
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

      {/* ── TESTIMONIALS: AUTO-PLAYING EDITORIAL CAROUSEL ── */}
      <section
        className="relative overflow-hidden py-14 sm:py-20 xl:py-24 px-4 sm:px-6 xl:px-8 bg-navy text-white border-b border-white/10"
        aria-label="Parent Testimonials"
        onMouseEnter={() => setIsTestimonialPaused(true)}
        onMouseLeave={() => setIsTestimonialPaused(false)}
        onFocusCapture={() => setIsTestimonialPaused(true)}
        onBlurCapture={() => setIsTestimonialPaused(false)}
      >
        {/* Subtle ambient heritage-gold architectural wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-gold/[0.09] blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-24 w-[360px] h-[360px] rounded-full bg-gold/[0.05] blur-[100px]"
        />

        <div className="relative z-10 max-w-6xl mx-auto space-y-10">
          {/* Header with centered hierarchy & mobile arrows */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2.5 sm:gap-4">
                <span className="w-6 sm:w-12 md:w-16 h-px bg-gold/60 shrink-0" aria-hidden="true" />
                <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-gold whitespace-nowrap">
                  Parent Voices
                </span>
                <span className="w-6 sm:w-12 md:w-16 h-px bg-gold/60 shrink-0" aria-hidden="true" />
              </div>
              <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-medium text-white leading-[1.08] tracking-[-0.01em]">
                What families say{' '}
                <span className="italic text-gold font-normal">about us</span>
              </h2>
            </div>

            <div className="flex items-center gap-3 self-start sm:self-auto">
              <MascotCompanion
                id="encouraging"
                variant="badge"
                size="xs"
                className="hidden sm:inline-flex mr-1"
              />
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() => goToTestimonial(activeTestimonialIdx - 1)}
                className="w-10 h-10 rounded-full border border-white/20 bg-white/[0.04] text-white/85 flex items-center justify-center hover:border-gold hover:text-gold hover:bg-white/[0.08] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <ChevronLeft size={18} strokeWidth={1.6} />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => goToTestimonial(activeTestimonialIdx + 1)}
                className="w-10 h-10 rounded-full border border-white/20 bg-white/[0.04] text-white/85 flex items-center justify-center hover:border-gold hover:text-gold hover:bg-white/[0.08] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <ChevronRight size={18} strokeWidth={1.6} />
              </button>
            </div>
          </div>

          {/* Smooth physical 3-card sliding carousel deck */}
          <div
            className="relative min-h-[320px] sm:min-h-[350px] flex items-center justify-center"
            onTouchStart={(e) => {
              touchStartXRef.current = e.touches[0]?.clientX ?? null;
              setIsTestimonialPaused(true);
            }}
            onTouchEnd={(e) => {
              const startX = touchStartXRef.current;
              const endX = e.changedTouches[0]?.clientX ?? null;
              touchStartXRef.current = null;
              if (startX !== null && endX !== null) {
                const delta = endX - startX;
                if (delta < -45) goToTestimonial(activeTestimonialIdx + 1);
                else if (delta > 45) goToTestimonial(activeTestimonialIdx - 1);
              }
              setIsTestimonialPaused(false);
            }}
          >
            {testimonials.map((t, idx) => {
              const rawOffset = (idx - activeTestimonialIdx + testimonials.length) % testimonials.length;
              const slot = rawOffset === 2 ? -1 : rawOffset;
              const isActive = slot === 0;
              return (
                <motion.article
                  key={t.author}
                  initial={false}
                  animate={{
                    x: slot === 0 ? '0%' : slot === -1 ? '-58%' : '58%',
                    scale: isActive ? 1 : 0.85,
                    opacity: isActive ? 1 : 0.38,
                    zIndex: isActive ? 20 : 10,
                  }}
                  transition={{
                    duration: 0.72,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() => {
                    if (!isActive) goToTestimonial(idx);
                  }}
                  aria-hidden={!isActive}
                  className={`absolute w-full max-w-3xl rounded-3xl p-7 sm:p-10 lg:p-12 overflow-hidden flex flex-col justify-between min-h-[290px] sm:min-h-[325px] border transition-[border-color,box-shadow] duration-500 ${
                    isActive
                      ? 'bg-gradient-to-br from-[#171C42] via-[#121636] to-[#0B0E24] border-gold/30 shadow-[0_28px_70px_rgba(4,6,18,0.55),inset_1px_1px_0_rgba(255,255,255,0.09)]'
                      : 'hidden lg:flex bg-gradient-to-br from-[#151A3C] to-[#0D1028] border-white/10 shadow-[0_14px_40px_rgba(4,6,18,0.35)] cursor-pointer hover:border-gold/30'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none font-serif-display text-[120px] sm:text-[160px] leading-none text-gold/[0.14] absolute top-1 right-6 sm:right-8"
                  >
                    &ldquo;
                  </span>

                  <div className="relative z-10 space-y-5">
                    <div className="flex items-center gap-1 text-gold" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          size={14}
                          strokeWidth={1.5}
                          className="fill-gold text-gold"
                          aria-hidden="true"
                        />
                      ))}
                    </div>

                    <blockquote className="font-serif-display text-2xl sm:text-3xl lg:text-[34px] text-white/95 leading-[1.28] pr-4 sm:pr-12">
                      {t.quote}
                    </blockquote>
                  </div>

                  <div className="relative z-10 pt-6 mt-8 border-t border-white/12 flex items-center gap-4">
                    <span className="w-12 h-12 rounded-full bg-gold text-navy font-serif-display font-semibold text-lg flex items-center justify-center shrink-0 shadow-[0_0_0_4px_rgba(176,147,96,0.18)]">
                      {t.initial}
                    </span>
                    <div>
                      <strong className="block text-[15px] font-medium text-white">
                        {t.author}
                      </strong>
                      <span className="text-xs font-medium text-gold tabular-nums block mt-0.5">
                        {t.year}
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Auto-advancing progress pill bar */}
          <div
            role="tablist"
            aria-label="Testimonial slides"
            className="flex items-center justify-center gap-2.5 pt-1"
          >
            {testimonials.map((t, idx) => {
              const selected = idx === activeTestimonialIdx;
              return (
                <button
                  key={t.author}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-label={`View testimonial from ${t.author}`}
                  onClick={() => goToTestimonial(idx)}
                  className={`relative h-1.5 rounded-full overflow-hidden transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy ${
                    selected ? 'w-14 bg-white/20' : 'w-2.5 bg-white/25 hover:bg-white/45'
                  }`}
                >
                  {selected && (
                    <motion.span
                      key={`${activeTestimonialIdx}-${isTestimonialPaused ? 'p' : 'r'}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: isTestimonialPaused ? 0 : 1 }}
                      transition={{
                        duration: isTestimonialPaused ? 0.15 : 5.5,
                        ease: 'linear',
                      }}
                      className="block w-full h-full bg-gold origin-left rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── ADMISSIONS CTA: FULL-WIDTH SEAMLESS LOBBY INVITATION ── */}
      <section className="relative w-full overflow-hidden bg-ivory border-t border-bordercream/70">
        {/* Desktop background full-bleed right photo blended into ivory */}
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-[56%] xl:w-[54%]"
        >
          <img
            src="/home/admissions-lobby.jpg"
            alt=""
            loading="lazy"
            className="w-full h-full object-cover object-[center_58%]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #F7F5F2 0%, rgba(247,245,242,0.88) 10%, rgba(247,245,242,0.32) 26%, rgba(247,245,242,0) 48%)',
            }}
          />
        </div>

        {/* Mobile/Tablet top photo */}
        <div className="lg:hidden relative w-full aspect-[4/3] sm:aspect-[16/9] overflow-hidden bg-cream">
          <img
            src="/home/admissions-lobby.jpg"
            alt="Family welcomed by an admissions educator inside The School of Excellence atrium"
            loading="lazy"
            className="w-full h-full object-cover object-[center_42%]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(247,245,242,0) 62%, #F7F5F2 100%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 xl:px-10 pt-5 pb-12 sm:py-12 lg:py-24 xl:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
            {/* Left: Editorial Copy, Pills, Actions & Direct Contact */}
            <div data-gsap="reveal" className="lg:col-span-7 xl:col-span-6 space-y-4 sm:space-y-6">
              <div className="inline-flex items-center gap-2.5 sm:gap-4">
                <span className="w-6 sm:w-12 h-px bg-[#C49E54]/70 shrink-0" aria-hidden="true" />
                <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#8A6318] whitespace-nowrap">
                  Academic Year 2027–28
                </span>
                <span className="w-6 sm:w-12 h-px bg-[#C49E54]/70 shrink-0" aria-hidden="true" />
              </div>

              <h2 className="font-serif-display text-[29px] sm:text-4xl lg:text-[44px] xl:text-[50px] font-medium text-navy leading-[1.1] tracking-[-0.01em]">
                Admissions Open for{' '}
                <span className="italic text-[#8A6318] font-normal">2027–28</span>
                <br />
                Early Years to Grade 12
              </h2>

              <p className="text-[13.5px] sm:text-[15.5px] text-muted max-w-xl leading-relaxed">
                Join a learning community where curiosity is nurtured, potential is celebrated, and every child becomes the best version of themselves.
              </p>

              {/* Info Pills */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                <span className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-cream/90 border border-bordercream px-3 sm:px-3.5 py-1.5 text-[11.5px] sm:text-xs font-medium text-navy">
                  <GraduationCap size={13} strokeWidth={1.5} className="text-[#8A6318] shrink-0" aria-hidden="true" />
                  Playgroup – Grade 12
                </span>
                <span className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-cream/90 border border-bordercream px-3 sm:px-3.5 py-1.5 text-[11.5px] sm:text-xs font-medium text-navy">
                  <MapPin size={13} strokeWidth={1.5} className="text-[#8A6318] shrink-0" aria-hidden="true" />
                  Vasai West Campus
                </span>
                <span className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-cream/90 border border-bordercream px-3 sm:px-3.5 py-1.5 text-[11.5px] sm:text-xs font-medium text-navy">
                  <Building2 size={13} strokeWidth={1.5} className="text-[#8A6318] shrink-0" aria-hidden="true" />
                  Personalised Campus Tours
                </span>
              </div>

              {/* Action Row */}
              <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
                <Link
                  to="/admissions"
                  className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-navy text-white font-medium text-sm shadow-[0_10px_24px_rgba(16,20,48,0.2)] hover:bg-navy/90 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <span>Apply for 2027–28</span>
                  <ArrowRight size={15} strokeWidth={1.6} aria-hidden="true" />
                </Link>

                <div className="grid grid-cols-2 sm:flex sm:items-center gap-2.5 sm:gap-3">
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-1.5 sm:gap-2 h-11 px-3 sm:px-5 rounded-xl bg-white border border-bordercream text-navy font-medium text-[12.5px] sm:text-sm hover:border-navy/35 hover:bg-cream transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <Calendar size={14} strokeWidth={1.5} className="text-[#8A6318] shrink-0" aria-hidden="true" />
                    <span>Book Campus Visit</span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => window.dispatchEvent(new CustomEvent('open-admission-modal'))}
                    className="inline-flex items-center justify-center gap-1.5 h-11 px-2.5 sm:px-3 text-[12.5px] sm:text-sm font-medium text-navy/80 hover:text-navy transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-xl"
                  >
                    <Download size={14} strokeWidth={1.6} className="text-[#8A6318] shrink-0" aria-hidden="true" />
                    <span className="sm:hidden">Prospectus (PDF)</span>
                    <span className="hidden sm:inline">Download Prospectus (PDF)</span>
                  </button>
                </div>
              </div>

              {/* Micro-assurance & direct support line */}
              <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-y-1 sm:gap-x-4 text-xs text-muted">
                <span>Limited Seats per Cohort</span>
                <span aria-hidden="true" className="hidden sm:inline text-bordercream">|</span>
                <span>
                  Personalised Admissions Support:{' '}
                  <a
                    href="tel:+919876543210"
                    className="font-medium text-navy tabular-nums hover:text-[#8A6318] transition-colors"
                  >
                    +91 98765 43210
                  </a>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home2;
