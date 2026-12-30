import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Check,
  ArrowRight,
  BookOpen,
  Compass,
  Layers,
  Cpu,
  Palette,
  Trophy,
  Globe,
  Briefcase,
  HeartHandshake,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import CtaBand from '../components/CtaBand';
import { useGsapReveal } from '../hooks/useGsapReveal';
import { scrollToTarget } from '../utils/scroll';
import SectionEyebrow from '../components/SectionEyebrow';
import MascotCompanion from '../components/MascotCompanion';

type GradeData = {
  badge: string;
  title: string;
  subtitle: string;
  subjects: { name: string; desc: string }[];
  milestones?: string[];
  skills?: string[];
  note?: string;
};

type StageKey = 'early' | 'primary' | 'middle' | 'secondary' | 'advance';

type StagesData = Record<StageKey, Record<string, GradeData>>;

const defaultGradeByStage: Record<StageKey, string> = {
  early: 'pg',
  primary: 'g1',
  middle: 'g6',
  secondary: 'g9',
  advance: 'g11',
};

const Academics: React.FC = () => {
  const location = useLocation();
  const pageRef = useRef<HTMLDivElement | null>(null);
  const roadmapRef = useRef<HTMLElement | null>(null);
  const detailPanelRef = useRef<HTMLElement | null>(null);

  const getStageFromHash = (hashStr: string): StageKey | null => {
    const clean = hashStr.replace('#', '') as StageKey;
    return clean && clean in defaultGradeByStage ? clean : null;
  };

  const initialStage = getStageFromHash(location.hash) ?? 'early';
  const [prevHash, setPrevHash] = useState(location.hash);
  const [activeStage, setActiveStage] = useState<StageKey>(initialStage);
  const [savedGradeByStage, setSavedGradeByStage] = useState<Record<StageKey, string>>(() => ({
    ...defaultGradeByStage,
  }));
  const [activeGrade, setActiveGrade] = useState<string>(defaultGradeByStage[initialStage]);
  const [legacyStage, setLegacyStage] = useState<StageKey>('early');
  const [legacyGrade, setLegacyGrade] = useState<string>(defaultGradeByStage.early);

  useGsapReveal(pageRef);

  if (location.hash !== prevHash) {
    setPrevHash(location.hash);
    const nextStage = getStageFromHash(location.hash);
    if (nextStage) {
      setActiveStage(nextStage);
      setActiveGrade(savedGradeByStage[nextStage]);
    }
  }

  useEffect(() => {
    if (getStageFromHash(location.hash)) {
      const timer = setTimeout(() => {
        if (roadmapRef.current) {
          scrollToTarget(roadmapRef.current, undefined, 1.15);
        }
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [location.hash]);

  const handleStageChange = (stage: StageKey, shouldScroll = false) => {
    setActiveStage(stage);
    setActiveGrade(savedGradeByStage[stage]);
    if (shouldScroll && roadmapRef.current) {
      scrollToTarget(roadmapRef.current);
    } else if (
      typeof window !== 'undefined' &&
      window.innerWidth < 901 &&
      detailPanelRef.current
    ) {
      window.setTimeout(() => {
        if (detailPanelRef.current) {
          scrollToTarget(detailPanelRef.current, undefined, 0.75);
        }
      }, 40);
    }
  };

  const handleGradeChange = (gradeId: string) => {
    setActiveGrade(gradeId);
    setSavedGradeByStage((prev) => ({ ...prev, [activeStage]: gradeId }));
  };

  const handleLegacyStageChange = (stage: StageKey) => {
    setLegacyStage(stage);
    setLegacyGrade(defaultGradeByStage[stage]);
  };

  const stageCards: {
    id: StageKey;
    title: string;
    levels: string;
    portraitLevels: string;
    desc: string;
    accent: string;
    image: string;
    imageAlt: string;
    eyAccent?: boolean;
    portraitCardClass: string;
    portraitSelectedClass: string;
    portraitBadgeClass: string;
    gradeActivePillClass: string;
    gradeIdlePillClass: string;
    portraitTitleClass: string;
    portraitFooterBorderClass: string;
    portraitCtaClass: string;
    panelClass: string;
    panelHeaderBorderClass: string;
    panelTitleClass: string;
    panelEyebrowClass: string;
    panelSubtitleClass: string;
    panelSubjectBorderClass: string;
    panelSubjectTitleClass: string;
    panelSubjectDescClass: string;
    panelBoxClass: string;
    panelBoxTitleClass: string;
    panelCheckClass: string;
    panelBoxTextClass: string;
    panelNoteClass: string;
  }[] = [
      {
        id: 'early',
        title: 'Early Years',
        levels: 'Playgroup · Nursery · Jr KG · Sr KG',
        portraitLevels: 'Playgroup – Sr KG',
        desc: 'Play-based discovery, sensory exploration, and the joy of first questions. Where curiosity takes root.',
        accent: 'border-t-gold',
        image: '/academics/early-years.webp',
        imageAlt: 'Young learners exploring wooden geometric shapes with a guiding teacher in Early Years',
        eyAccent: true,
        portraitCardClass:
          'bg-[var(--ivory)] border-white/70 hover:border-[var(--heritage-gold)]/70 shadow-[-4px_-4px_10px_rgba(255,255,255,0.85),5px_6px_12px_rgba(40,47,58,0.1),inset_1px_1px_2px_rgba(255,255,255,0.85)] hover:shadow-[-7px_-7px_16px_rgba(255,255,255,0.92),9px_10px_20px_rgba(40,47,58,0.16)] active:shadow-[inset_4px_4px_10px_rgba(40,47,58,0.14),inset_-4px_-4px_10px_rgba(255,255,255,0.9)]',
        portraitSelectedClass:
          'stair-card-selected bg-[var(--ivory)] border-white shadow-[-6px_-6px_14px_rgba(255,255,255,0.85),14px_16px_30px_rgba(16,20,48,0.2),inset_2px_2px_4px_rgba(255,255,255,0.95)]',
        portraitBadgeClass:
          'bg-[#F7F5F2]/90 text-[var(--midnight-navy)] shadow-[inset_2px_2px_4px_rgba(40,47,58,0.08),inset_-2px_-2px_4px_rgba(255,255,255,0.85)]',
        gradeActivePillClass:
          'bg-[#EFE8DB] text-[var(--midnight-navy)] font-semibold border border-transparent shadow-[inset_3px_3px_6px_rgba(40,47,58,0.16),inset_-3px_-3px_6px_rgba(255,255,255,0.92)]',
        gradeIdlePillClass:
          'bg-white/80 text-[var(--brand-charcoal)]/80 hover:text-[var(--midnight-navy)] border border-transparent shadow-[inset_2px_2px_5px_rgba(40,47,58,0.09),inset_-2px_-2px_5px_rgba(255,255,255,0.92)]',
        portraitTitleClass: 'text-[var(--midnight-navy)]',
        portraitFooterBorderClass: 'border-[var(--midnight-navy)]/20',
        portraitCtaClass: 'text-[var(--midnight-navy)] font-semibold',
        panelClass:
          'bg-[var(--ivory)] border-white shadow-[-6px_-6px_14px_rgba(255,255,255,0.85),14px_16px_30px_rgba(16,20,48,0.2),inset_2px_2px_4px_rgba(255,255,255,0.95)]',
        panelHeaderBorderClass: 'border-[#101430]/12',
        panelTitleClass: 'text-[var(--midnight-navy)]',
        panelEyebrowClass: 'text-[#967536]',
        panelSubtitleClass: 'text-[#38495e]',
        panelSubjectBorderClass: 'border-[#b09360]/40',
        panelSubjectTitleClass: 'text-[var(--midnight-navy)]',
        panelSubjectDescClass: 'text-[#38495e]',
        panelBoxClass: 'bg-white/75 border border-[#b09360]/20',
        panelBoxTitleClass: 'text-[var(--midnight-navy)]',
        panelCheckClass: 'text-[#967536]',
        panelBoxTextClass: 'text-[var(--midnight-navy)]',
        panelNoteClass: 'text-[#38495e]',
      },
      {
        id: 'primary',
        title: 'Primary School',
        levels: 'Grades 1–5',
        portraitLevels: 'Grades 1–5',
        desc: 'Strong foundations in literacy, numeracy, and inquiry. Where a love of learning deepens and flourishes.',
        accent: 'border-t-teal',
        image: '/academics/primary-school.webp',
        imageAlt: 'Two primary students reading illustrated storybooks together in the sunlit library',
        portraitCardClass:
          'bg-[var(--stone)] border-transparent hover:border-[var(--heritage-gold)]/70 shadow-[-4px_-4px_10px_rgba(255,255,255,0.72),5px_6px_12px_rgba(40,47,58,0.14),inset_1px_1px_3px_rgba(255,255,255,0.58),inset_-2px_-2px_4px_rgba(40,47,58,0.15)] hover:shadow-[-7px_-7px_16px_rgba(255,255,255,0.82),9px_10px_20px_rgba(40,47,58,0.2)] active:shadow-[inset_4px_4px_10px_rgba(40,47,58,0.2),inset_-4px_-4px_10px_rgba(255,255,255,0.75)]',
        portraitSelectedClass:
          'stair-card-selected bg-[var(--stone)] border-white/60 shadow-[-6px_-6px_14px_rgba(255,255,255,0.72),14px_16px_30px_rgba(16,20,48,0.24),inset_2px_2px_5px_rgba(255,255,255,0.8),inset_-3px_-3px_7px_rgba(40,47,58,0.24)]',
        portraitBadgeClass:
          'bg-[var(--stone)] text-[var(--brand-charcoal)] shadow-[inset_3px_3px_6px_rgba(40,47,58,0.18),inset_-3px_-3px_6px_rgba(255,255,255,0.78)]',
        gradeActivePillClass:
          'bg-[#CFCAC1] text-[var(--brand-charcoal)] font-semibold border border-transparent shadow-[inset_3px_3px_6px_rgba(40,47,58,0.22),inset_-3px_-3px_6px_rgba(255,255,255,0.82)]',
        gradeIdlePillClass:
          'bg-[#E4E0D9]/85 text-[var(--brand-charcoal)]/80 hover:text-[var(--midnight-navy)] border border-transparent shadow-[inset_2px_2px_5px_rgba(40,47,58,0.12),inset_-2px_-2px_5px_rgba(255,255,255,0.78)]',
        portraitTitleClass: 'text-[var(--brand-charcoal)]',
        portraitFooterBorderClass: 'border-[var(--brand-charcoal)]/15',
        portraitCtaClass: 'text-[var(--brand-charcoal)] group-hover:text-[var(--midnight-navy)]',
        panelClass:
          'bg-[var(--stone)] border-white/60 shadow-[-6px_-6px_14px_rgba(255,255,255,0.72),14px_16px_30px_rgba(16,20,48,0.24),inset_2px_2px_5px_rgba(255,255,255,0.8),inset_-3px_-3px_7px_rgba(40,47,58,0.24)]',
        panelHeaderBorderClass: 'border-[var(--brand-charcoal)]/15',
        panelTitleClass: 'text-[var(--brand-charcoal)]',
        panelEyebrowClass: 'text-[#6E5426]',
        panelSubtitleClass: 'text-[#3B4250]',
        panelSubjectBorderClass: 'border-[var(--brand-charcoal)]/20',
        panelSubjectTitleClass: 'text-[var(--brand-charcoal)]',
        panelSubjectDescClass: 'text-[#3B4250]',
        panelBoxClass:
          'bg-[#CFCAC1]/70 shadow-[inset_2px_2px_5px_rgba(40,47,58,0.12),inset_-2px_-2px_5px_rgba(255,255,255,0.62)]',
        panelBoxTitleClass: 'text-[var(--brand-charcoal)]',
        panelCheckClass: 'text-[#6E5426]',
        panelBoxTextClass: 'text-[var(--brand-charcoal)]',
        panelNoteClass: 'text-[#3B4250]',
      },
      {
        id: 'middle',
        title: 'Lower Secondary',
        levels: 'Grades 6–8',
        portraitLevels: 'Grades 6–8',
        desc: 'Analytical thinking, project-based work, and leadership development. Where identity and ambition form.',
        accent: 'border-t-gold',
        image: '/academics/middle-school.webp',
        imageAlt: 'Lower secondary students collaborating around a solar-powered community model',
        portraitCardClass:
          'bg-[var(--slate-grey)] border-white/20 hover:border-[var(--heritage-gold)]/80 shadow-[-4px_-4px_10px_rgba(255,255,255,0.6),5px_6px_14px_rgba(16,20,48,0.18),inset_1px_1px_3px_rgba(255,255,255,0.18),inset_-2px_-2px_5px_rgba(40,47,58,0.34)] hover:shadow-[-7px_-7px_16px_rgba(255,255,255,0.72),9px_10px_22px_rgba(16,20,48,0.24)] active:shadow-[inset_4px_4px_10px_rgba(32,37,48,0.48),inset_-4px_-4px_9px_rgba(145,154,176,0.3)]',
        portraitSelectedClass:
          'stair-card-selected bg-[var(--slate-grey)] border-white/35 shadow-[-5px_-5px_12px_rgba(255,255,255,0.52),14px_16px_32px_rgba(16,20,48,0.3),inset_2px_2px_5px_rgba(255,255,255,0.28),inset_-3px_-3px_7px_rgba(40,47,58,0.45)]',
        portraitBadgeClass:
          'bg-[#62697A] text-white shadow-[inset_3px_3px_6px_rgba(24,28,38,0.45),inset_-2px_-2px_5px_rgba(145,154,176,0.32)]',
        gradeActivePillClass:
          'bg-[#596070] text-white font-semibold border border-transparent shadow-[inset_3px_3px_6px_rgba(24,28,38,0.5),inset_-2px_-2px_5px_rgba(145,154,176,0.34)]',
        gradeIdlePillClass:
          'bg-[#798091]/80 text-white/85 hover:text-white border border-transparent shadow-[inset_2px_2px_4px_rgba(24,28,38,0.26),inset_-2px_-2px_4px_rgba(155,164,185,0.25)]',
        portraitTitleClass: 'text-white',
        portraitFooterBorderClass: 'border-white/25',
        portraitCtaClass: 'text-white group-hover:text-white/85',
        panelClass:
          'bg-[var(--slate-grey)] border-white/35 shadow-[-5px_-5px_12px_rgba(255,255,255,0.52),14px_16px_32px_rgba(16,20,48,0.3),inset_2px_2px_5px_rgba(255,255,255,0.28),inset_-3px_-3px_7px_rgba(40,47,58,0.45)]',
        panelHeaderBorderClass: 'border-white/20',
        panelTitleClass: 'text-white',
        panelEyebrowClass: 'text-[#EFE2C6]',
        panelSubtitleClass: 'text-white/85',
        panelSubjectBorderClass: 'border-white/25',
        panelSubjectTitleClass: 'text-white',
        panelSubjectDescClass: 'text-white/85',
        panelBoxClass:
          'bg-[#5D6373]/75 shadow-[inset_2px_2px_6px_rgba(24,28,38,0.35),inset_-2px_-2px_5px_rgba(145,154,176,0.22)]',
        panelBoxTitleClass: 'text-white',
        panelCheckClass: 'text-[#EFE2C6]',
        panelBoxTextClass: 'text-white/95',
        panelNoteClass: 'text-white/85',
      },
      {
        id: 'secondary',
        title: 'Upper Secondary',
        levels: 'Grades 9–10',
        portraitLevels: 'Grades 9–10',
        desc: 'Academic excellence, career readiness, and university pathways. Where futures are intentionally built.',
        accent: 'border-t-navy',
        image: '/academics/secondary-school.webp',
        imageAlt: 'Upper secondary students discussing design sketches at an easel in the studio',
        portraitCardClass:
          'bg-[var(--midnight-navy)] border-white/10 hover:border-[var(--heritage-gold)]/70 shadow-[-4px_-4px_10px_rgba(255,255,255,0.52),5px_6px_14px_rgba(16,20,48,0.2),inset_1px_1px_3px_rgba(255,255,255,0.1),inset_-2px_-2px_5px_rgba(6,8,22,0.65)] hover:shadow-[-7px_-7px_16px_rgba(255,255,255,0.64),9px_10px_22px_rgba(16,20,48,0.28)] active:shadow-[inset_5px_5px_12px_rgba(5,7,20,0.8),inset_-4px_-4px_9px_rgba(40,48,96,0.3)]',
        portraitSelectedClass:
          'stair-card-selected bg-[var(--midnight-navy)] border-white/25 shadow-[-5px_-5px_12px_rgba(255,255,255,0.42),14px_16px_34px_rgba(16,20,48,0.38),inset_2px_2px_5px_rgba(255,255,255,0.18),inset_-3px_-3px_7px_rgba(6,8,22,0.8)]',
        portraitBadgeClass:
          'bg-[#0D1028] text-white border border-white/75 shadow-[inset_3px_3px_7px_rgba(4,5,16,0.9),inset_-2px_-2px_5px_rgba(58,70,130,0.48)]',
        gradeActivePillClass:
          'bg-[#0B0E24] text-[var(--heritage-gold)] font-semibold border border-white/80 shadow-[inset_3px_3px_7px_rgba(3,4,12,0.92),inset_-2px_-2px_5px_rgba(58,70,130,0.45)]',
        gradeIdlePillClass:
          'bg-[#181D40] text-white/80 hover:text-white border border-white/40 hover:border-white/75 shadow-[inset_2px_2px_5px_rgba(4,5,16,0.7),inset_-2px_-2px_4px_rgba(58,70,130,0.3)]',
        portraitTitleClass: 'text-white',
        portraitFooterBorderClass: 'border-white/15',
        portraitCtaClass: 'text-white group-hover:text-white/85',
        panelClass:
          'bg-[var(--midnight-navy)] border-white/25 shadow-[-5px_-5px_12px_rgba(255,255,255,0.42),14px_16px_34px_rgba(16,20,48,0.38),inset_2px_2px_5px_rgba(255,255,255,0.18),inset_-3px_-3px_7px_rgba(6,8,22,0.8)]',
        panelHeaderBorderClass: 'border-white/15',
        panelTitleClass: 'text-white',
        panelEyebrowClass: 'text-[var(--heritage-gold)]',
        panelSubtitleClass: 'text-white/80',
        panelSubjectBorderClass: 'border-[var(--heritage-gold)]/35',
        panelSubjectTitleClass: 'text-white',
        panelSubjectDescClass: 'text-white/80',
        panelBoxClass:
          'bg-[#0B0E24]/75 border border-white/10 shadow-[inset_2px_2px_6px_rgba(3,4,12,0.75)]',
        panelBoxTitleClass: 'text-[var(--heritage-gold)]',
        panelCheckClass: 'text-[var(--heritage-gold)]',
        panelBoxTextClass: 'text-white/90',
        panelNoteClass: 'text-white/80',
      },
      {
        id: 'advance',
        title: 'Advance (AS & A Level)',
        levels: 'Grades 11–12',
        portraitLevels: 'Grades 11–12',
        desc: 'AS Level in Grade 11 and full A Level across Grades 11–12—specialist academic depth and global university readiness.',
        accent: 'border-t-gold',
        image: '/campus/science-labs.webp',
        imageAlt: 'Senior students conducting advanced research and inquiry in the science laboratory',
        portraitCardClass:
          'bg-[var(--heritage-gold)] border-[#D5BC8B]/45 hover:border-[var(--midnight-navy)]/40 col-span-2 min-[901px]:col-span-1 shadow-[-4px_-4px_10px_rgba(255,255,255,0.6),5px_6px_14px_rgba(16,20,48,0.15),inset_1px_1px_3px_rgba(255,244,220,0.3),inset_-2px_-2px_5px_rgba(105,83,42,0.3)] hover:shadow-[-7px_-7px_16px_rgba(255,255,255,0.72),9px_10px_22px_rgba(16,20,48,0.22)] active:shadow-[inset_4px_4px_10px_rgba(105,83,42,0.38),inset_-4px_-4px_9px_rgba(255,244,220,0.36)]',
        portraitSelectedClass:
          'stair-card-selected bg-[var(--heritage-gold)] col-span-2 min-[901px]:col-span-1 border-[#F0DCB3]/70 shadow-[-5px_-5px_12px_rgba(255,255,255,0.48),14px_16px_32px_rgba(16,20,48,0.26),inset_2px_2px_5px_rgba(255,244,220,0.45),inset_-3px_-3px_7px_rgba(105,83,42,0.42)]',
        portraitBadgeClass:
          'bg-[#A48856] text-white font-semibold shadow-[inset_3px_3px_6px_rgba(84,65,30,0.5),inset_-2px_-2px_5px_rgba(246,229,192,0.48)]',
        gradeActivePillClass:
          'bg-[#9B7F4E] text-white font-semibold border border-transparent shadow-[inset_3px_3px_6px_rgba(78,60,28,0.55),inset_-2px_-2px_5px_rgba(246,229,192,0.42)]',
        gradeIdlePillClass:
          'bg-[#BC9F6E]/80 text-white/90 hover:text-white border border-transparent shadow-[inset_2px_2px_4px_rgba(84,65,30,0.32),inset_-2px_-2px_4px_rgba(246,229,192,0.38)]',
        portraitTitleClass: 'text-white',
        portraitFooterBorderClass: 'border-white/25',
        portraitCtaClass: 'text-white group-hover:text-white/85',
        panelClass:
          'bg-[var(--heritage-gold)] border-[#F0DCB3]/70 shadow-[-5px_-5px_12px_rgba(255,255,255,0.48),14px_16px_32px_rgba(16,20,48,0.26),inset_2px_2px_5px_rgba(255,244,220,0.45),inset_-3px_-3px_7px_rgba(105,83,42,0.42)]',
        panelHeaderBorderClass: 'border-white/25',
        panelTitleClass: 'text-white',
        panelEyebrowClass: 'text-white/95',
        panelSubtitleClass: 'text-white/90',
        panelSubjectBorderClass: 'border-white/30',
        panelSubjectTitleClass: 'text-white',
        panelSubjectDescClass: 'text-white/90',
        panelBoxClass:
          'bg-[#9B7F4E]/55 shadow-[inset_2px_2px_6px_rgba(78,60,28,0.4),inset_-2px_-2px_5px_rgba(246,229,192,0.3)]',
        panelBoxTitleClass: 'text-white',
        panelCheckClass: 'text-white',
        panelBoxTextClass: 'text-white/95',
        panelNoteClass: 'text-white/90',
      },
    ];

  const gradeTabs: Record<StageKey, { id: string; name: string }[]> = {
    early: [
      { id: 'pg', name: 'Playgroup' },
      { id: 'nur', name: 'Nursery' },
      { id: 'jkg', name: 'Junior KG' },
      { id: 'skg', name: 'Senior KG' },
    ],
    primary: [
      { id: 'g1', name: 'Grade 1' },
      { id: 'g2', name: 'Grade 2' },
      { id: 'g3', name: 'Grade 3' },
      { id: 'g4', name: 'Grade 4' },
      { id: 'g5', name: 'Grade 5' },
    ],
    middle: [
      { id: 'g6', name: 'Grade 6' },
      { id: 'g7', name: 'Grade 7' },
      { id: 'g8', name: 'Grade 8' },
    ],
    secondary: [
      { id: 'g9', name: 'Grade 9' },
      { id: 'g10', name: 'Grade 10' },
    ],
    advance: [
      { id: 'g11', name: 'Grade 11 (AS Level)' },
      { id: 'g12', name: 'Grade 12 (A Level)' },
    ],
  };

  const roadmapData: StagesData = {
    early: {
      pg: {
        badge: 'PG',
        title: 'Playgroup',
        subtitle: 'Ages 2–3 · The first spark of wonder',
        subjects: [
          { name: 'Language & Literacy', desc: 'Oral language, nursery rhymes, picture-book stories, phonemic awareness introduction.' },
          { name: 'Numeracy', desc: 'Counting 1–10, sorting shapes and colours, pattern recognition through play.' },
          { name: 'Sensory Play', desc: 'Sand, water, clay, texture exploration—developing fine and gross motor skills.' },
          { name: 'Art & Craft', desc: 'Free drawing, finger painting, tearing and pasting—building creativity and expression.' },
          { name: 'Music & Movement', desc: 'Rhymes, rhythm instruments, action songs, and movement games.' },
          { name: 'Social Skills', desc: 'Turn-taking, sharing, following simple instructions, and building peer relationships.' },
        ],
        milestones: [
          'Able to follow 2-step instructions',
          'Identifies basic shapes and colours',
          'Counts confidently to 10',
          'Uses 2–3 word phrases clearly',
          'Shows curiosity and explores independently',
          'Engages in parallel and group play',
        ],
      },
      nur: {
        badge: 'N',
        title: 'Nursery',
        subtitle: 'Ages 3–4 · Building blocks of learning',
        subjects: [
          { name: 'Language & Phonics', desc: 'Letter recognition (A–Z), beginning phonics, pre-reading activities, vocabulary building.' },
          { name: 'Mathematics', desc: 'Numbers 1–20, addition readiness, shapes in environment, measurement concepts.' },
          { name: 'Environmental Studies', desc: 'My family, my body, animals, plants, seasons—connecting learning to the real world.' },
          { name: 'Creative Arts', desc: 'Drawing, colouring within lines, craft projects, introductory storytelling.' },
          { name: 'Physical Education', desc: 'Running games, balancing, catching, basic yoga, and body awareness.' },
          { name: 'Values Education', desc: 'Sharing, kindness, respecting others\' belongings, and saying thank you.' },
        ],
        milestones: [
          'Recognises all 26 letters',
          'Writes own name legibly',
          'Counts and identifies numbers to 20',
          'Speaks in full sentences',
          'Demonstrates care for classroom environment',
          'Follows structured daily routines',
        ],
      },
      jkg: {
        badge: 'JKG',
        title: 'Junior Kindergarten',
        subtitle: 'Ages 4–5 · Reading, writing, and real curiosity',
        subjects: [
          { name: 'Reading & Phonics', desc: 'CVC words, blending sounds, simple sight words, reading readiness activities.' },
          { name: 'Writing', desc: 'Letter formation, pre-writing patterns, tracing to independent writing, journaling.' },
          { name: 'Mathematics', desc: 'Numbers 1–50, addition and subtraction with objects, 2D and 3D shapes.' },
          { name: 'EVS', desc: 'Community helpers, transport, food and nutrition, seasons and weather.' },
          { name: 'Hindi / Regional Language', desc: 'Basic vocabulary, oral work, recognition of script characters.' },
          { name: 'Computer Basics', desc: 'Introduction to keyboard, mouse, and using a tablet for educational apps.' },
        ],
        milestones: [
          'Reads simple 3-letter words independently',
          'Writes sentences with guidance',
          'Solves addition problems up to 10',
          'Describes the world around them confidently',
          'Demonstrates self-care and independence',
          'Shows empathy and emotional regulation',
        ],
      },
      skg: {
        badge: 'SKG',
        title: 'Senior Kindergarten',
        subtitle: 'Ages 5–6 · Ready for the next adventure',
        subjects: [
          { name: 'English Language', desc: 'Reading short paragraphs, creative writing, comprehension, oral presentation.' },
          { name: 'Mathematics', desc: 'Numbers to 100, addition/subtraction with regrouping, telling time, basic measurement.' },
          { name: 'Science Readiness', desc: 'Observation exercises, simple experiments, curiosity journal—the scientific method begins.' },
          { name: 'Social Studies', desc: 'My community, India\'s diversity, important landmarks, global awareness introduction.' },
          { name: 'Second Language', desc: 'Hindi/regional language—reading, writing, and conversation at age-appropriate level.' },
          { name: 'Digital Literacy', desc: 'Typing basics, age-appropriate online safety, educational software.' },
        ],
        milestones: [
          'Reads and comprehends short stories',
          'Writes independently with minimal errors',
          'Completes 2-digit arithmetic',
          'Asks questions and forms hypotheses',
          'Presents ideas confidently to peers',
          'Shows readiness for Grade 1 learning',
        ],
      },
    },
    primary: {
      g1: {
        badge: 'G1',
        title: 'Grade 1',
        subtitle: 'Ages 6–7 · Foundations take flight',
        subjects: [
          { name: 'English', desc: 'Fluent reading, story writing, grammar (nouns, verbs, adjectives), poetry.' },
          { name: 'Mathematics', desc: 'Numbers to 999, multiplication introduction, fractions, measurement, data handling.' },
          { name: 'Environmental Science', desc: 'Living & non-living, habitats, plants, food chains, human body basics.' },
          { name: 'Hindi', desc: 'Matra work, sentence construction, comprehension, creative writing in Hindi.' },
          { name: 'Art & Craft', desc: 'Perspective drawing, collage, clay modelling, design principles.' },
          { name: 'Physical Education', desc: 'Athletics, team sports introduction, yoga, cooperative games.' },
        ],
        skills: ['Independent reading', 'Creative writing', 'Number sense', 'Scientific observation', 'Team participation', 'Self-expression'],
      },
      g2: {
        badge: 'G2',
        title: 'Grade 2',
        subtitle: 'Ages 7–8 · Deepening understanding',
        subjects: [
          { name: 'English', desc: 'Reading comprehension strategies, paragraph writing, punctuation mastery, oral reports.' },
          { name: 'Mathematics', desc: 'Multiplication tables (1–10), division introduction, word problems, geometry basics.' },
          { name: 'Science', desc: 'States of matter, weather, magnetism experiments, simple machines.' },
          { name: 'Social Studies', desc: 'India\'s geography, cultural diversity, historical timelines, map skills.' },
          { name: 'Hindi', desc: 'Essay writing, comprehension, idioms and proverbs introduction.' },
          { name: 'Computer Science', desc: 'Word processing, drawing tools, internet safety, introduction to coding concepts.' },
        ],
        skills: ['Research skills', 'Logical reasoning', 'Map reading', 'Digital literacy', 'Collaborative thinking', 'Public speaking'],
      },
      g3: {
        badge: 'G3',
        title: 'Grade 3',
        subtitle: 'Ages 8–9 · Expanding horizons',
        subjects: [
          { name: 'English', desc: 'Essay writing, literary analysis introduction, debate prep, advanced grammar.' },
          { name: 'Mathematics', desc: 'Fractions and decimals, multiplication up to 4 digits, area and perimeter, graphs.' },
          { name: 'Science', desc: 'Ecosystems, food webs, human body systems, the water cycle, light and sound.' },
          { name: 'Social Studies', desc: 'Ancient civilisations, Indian history, government structures, economic concepts.' },
          { name: 'Third Language', desc: 'Introduction to Sanskrit or regional language with basic vocabulary and grammar.' },
          { name: 'STEAM Integration', desc: 'Design challenges, building bridges, coding with Scratch, STEAM problem-solving.' },
        ],
        skills: ['Critical analysis', 'Data interpretation', 'Creative problem-solving', 'Historical thinking', 'Scratch coding'],
      },
      g4: {
        badge: 'G4',
        title: 'Grade 4',
        subtitle: 'Ages 9–10 · Thinking like a scholar',
        subjects: [
          { name: 'English', desc: 'Multi-paragraph essays, poetry writing, research reports, oral presentations.' },
          { name: 'Mathematics', desc: 'Long division, decimals and percentages, introduction to algebra concepts, statistics.' },
          { name: 'Science', desc: 'Chemical changes, electricity, space and the solar system, environmental science.' },
          { name: 'Social Studies', desc: 'Empires and colonialism, Indian freedom movement, constitution basics.' },
          { name: 'Digital Citizenship', desc: 'Responsible internet use, digital footprint, online collaboration tools.' },
          { name: 'Visual & Performing Arts', desc: 'Art history survey, music theory, drama—integrated with academic content.' },
        ],
        skills: ['Research writing', 'Algebraic thinking', 'Media literacy', 'Cultural awareness', 'Presentation skills'],
      },
      g5: {
        badge: 'G5',
        title: 'Grade 5',
        subtitle: 'Ages 10–11 · Preparing for the next chapter',
        subjects: [
          { name: 'English', desc: 'Argumentative writing, literary devices, independent reading projects, debate.' },
          { name: 'Mathematics', desc: 'Ratios and proportions, introduction to geometry proofs, data and probability.' },
          { name: 'Science', desc: 'Scientific method mastery, genetics introduction, climate change, forces and motion.' },
          { name: 'Social Studies', desc: 'World geography, global issues, human rights, comparative governance.' },
          { name: 'Coding & Technology', desc: 'Python basics, block coding projects, AI awareness, digital creation.' },
          { name: 'Leadership & Service', desc: 'Student council introduction, community service projects, peer mentoring.' },
        ],
        skills: ['Argumentation', 'Computational thinking', 'Global awareness', 'Leadership', 'Self-directed learning'],
      },
    },
    middle: {
      g6: {
        badge: 'G6',
        title: 'Grade 6',
        subtitle: 'Ages 11–12 · The analytical mind awakens',
        subjects: [
          { name: 'English Language & Literature', desc: 'Novel study, literary analysis essays, advanced grammar, public speaking programme.' },
          { name: 'Mathematics', desc: 'Integers, algebra fundamentals, coordinate geometry, data interpretation.' },
          { name: 'Science', desc: 'Separate sciences begin: Physics (motion), Chemistry (elements), Biology (cells).' },
          { name: 'Social Science', desc: 'Medieval history, India through the ages, political systems, geography of Asia.' },
          { name: 'Second Language', desc: 'Advanced Hindi/regional language—comprehension, composition, oral fluency.' },
          { name: 'Computer Science', desc: 'Python programming, databases introduction, web page basics, cybersecurity awareness.' },
        ],
        skills: ['Analytical writing', 'Abstract reasoning', 'Scientific inquiry', 'Programming logic', 'Historical perspective'],
      },
      g7: {
        badge: 'G7',
        title: 'Grade 7',
        subtitle: 'Ages 12–13 · Developing the independent thinker',
        subjects: [
          { name: 'English', desc: 'Comparative literature, persuasive essays, journalism project, media analysis.' },
          { name: 'Mathematics', desc: 'Linear equations, ratio and proportion, statistics, introduction to probability.' },
          { name: 'Physics', desc: 'Speed and velocity, Newton\'s laws, light and optics, thermal energy.' },
          { name: 'Chemistry', desc: 'Periodic table, chemical reactions, acids and bases, laboratory safety.' },
          { name: 'Biology', desc: 'Human body systems in depth, plant biology, reproductive health, ecology.' },
          { name: 'Project-Based Learning', desc: 'Cross-disciplinary projects—solving real community problems using academic tools.' },
        ],
        skills: ['Persuasive writing', 'Lab skills', 'Data analysis', 'Systems thinking', 'Collaborative research'],
      },
      g8: {
        badge: 'G8',
        title: 'Grade 8',
        subtitle: 'Ages 13–14 · Building for what comes next',
        subjects: [
          { name: 'English', desc: 'Thematic novel studies, critical essays, TED-style presentations, debate championships.' },
          { name: 'Mathematics', desc: 'Quadratic equations, polynomials, trigonometry introduction, financial literacy.' },
          { name: 'Physics', desc: 'Work and energy, magnetism and electricity, wave theory.' },
          { name: 'Chemistry', desc: 'Moles and stoichiometry introduction, organic chemistry basics, environmental chemistry.' },
          { name: 'Biology', desc: 'Genetics and heredity, evolution, microbiome, biotechnology introduction.' },
          { name: 'Leadership & Ethics', desc: 'Student leadership programme, ethical reasoning, community service capstone project.' },
        ],
        skills: ['Critical essays', 'Trigonometry', 'Financial literacy', 'Ethical reasoning', 'Leadership skills', 'Research methodology'],
      },
    },
    secondary: {
      g9: {
        badge: 'G9',
        title: 'Grade 9',
        subtitle: 'Ages 14–15 · Stepping into serious scholarship',
        subjects: [
          { name: 'English (Advanced)', desc: 'Literature analysis, extended essays, grammar mastery, oral examinations.' },
          { name: 'Mathematics', desc: 'Advanced algebra, coordinate geometry, calculus readiness, statistics.' },
          { name: 'Physics', desc: 'Mechanics, electricity and magnetism, waves, thermodynamics.' },
          { name: 'Chemistry', desc: 'Stoichiometry, chemical kinetics, thermochemistry, organic reactions.' },
          { name: 'Biology', desc: 'Molecular biology, cell theory, physiology, ecosystems and conservation.' },
          { name: 'Social Sciences / Commerce', desc: 'Economics fundamentals, political science, business studies introduction.' },
        ],
        skills: ['Advanced lab techniques', 'Extended writing', 'Economic thinking', 'Exam strategy', 'Time management'],
      },
      g10: {
        badge: 'G10',
        title: 'Grade 10',
        subtitle: 'Ages 15–16 · Board examination readiness',
        subjects: [
          { name: 'All Core Subjects', desc: 'Comprehensive board exam preparation across English, Mathematics, Sciences, and Social Sciences.' },
          { name: 'Revision & Test Strategy', desc: 'Mock examinations, past-paper practice, time management, mindset coaching.' },
          { name: 'Stream Exploration', desc: 'Counselling sessions to choose streams (Science/Commerce/Humanities) for Grades 11–12.' },
          { name: 'Career Orientation', desc: 'Aptitude assessments, career counselling, university information sessions begin.' },
          { name: 'Innovation Project', desc: 'Grade 10 capstone—students design and present a solution to a real-world problem.' },
          { name: 'Wellbeing Programme', desc: 'Stress management, growth mindset, physical wellness—supporting the whole learner.' },
        ],
        skills: ['Exam readiness', 'Self-management', 'Career awareness', 'Project design', 'Stress resilience'],
      },
    },
    advance: {
      g11: {
        badge: 'G11 · AS',
        title: 'Grade 11 — AS Level',
        subtitle: 'Ages 16–17 · AS Level (1 year) · Specialisation & depth',
        subjects: [
          { name: 'Science Stream', desc: 'Physics, Chemistry, Biology/Maths, English—preparing for JEE, NEET, or international pathways.' },
          { name: 'Commerce Stream', desc: 'Accountancy, Business Studies, Economics, Mathematics/Informatics, English.' },
          { name: 'Humanities Stream', desc: 'History, Political Science, Psychology/Geography, Literature, Sociology.' },
          { name: 'Elective Subjects', desc: 'Physical Education, Fine Arts, Music, Computer Science—personalise your pathway.' },
          { name: 'University Preparation', desc: 'IELTS/SAT/CUET prep, personal statement workshops, university fair participation.' },
          { name: 'Entrepreneurship Module', desc: 'Design thinking, business model canvas, social entrepreneurship, pitch competitions.' },
        ],
        skills: ['Subject mastery', 'Entrepreneurial thinking', 'University applications', 'Independent research', 'Personal branding'],
      },
      g12: {
        badge: 'G12 · A Level',
        title: 'Grade 12 — A Level',
        subtitle: 'Ages 17–18 · A Level (2 years) · Ready for the world',
        subjects: [
          { name: 'Board & A Level Mastery', desc: 'Intensive subject preparation, revision cycles, mock examination series, 1-on-1 mentoring.' },
          { name: 'Competitive Exam Preparation', desc: 'JEE/NEET/CLAT/CUET/SAT coaching integrated into the academic calendar.' },
          { name: 'University Applications', desc: 'Personal statement writing, SOP coaching, scholarship applications, admission strategy.' },
          { name: 'Senior Capstone Project', desc: 'Original research or innovation project—presented to a panel of faculty and professionals.' },
          { name: 'Life Skills Programme', desc: 'Financial literacy, communication skills, decision-making, interview preparation.' },
          { name: 'Leadership & Legacy', desc: 'Senior leadership roles, mentoring juniors, graduation ceremony, future-ready mindset.' },
        ],
        skills: ['Board & A Level excellence', 'University readiness', 'Original research', 'Financial literacy', 'Leadership', 'Global perspective'],
        note: 'Every Grade 12 graduate from The School of Excellence leaves as a confident communicator, independent thinker, and empathetic leader—with a strong academic record and the human foundations to thrive in university and beyond.',
      },
    },
  };

  const enrichment = [
    { icon: Cpu, title: 'STEAM & Robotics', desc: 'Dedicated robotics lab, coding from Grade 1, science exhibitions, and innovation challenges across all grades.' },
    { icon: Palette, title: 'Arts Integration', desc: 'Music, visual arts, dance, and drama woven into academics—not treated as extras, but as modes of deep learning.' },
    { icon: Trophy, title: 'Sports & Fitness', desc: 'Structured sports programme across all ages—athletics, team sports, yoga, and physical education with qualified coaches.' },
    { icon: Globe, title: 'Global Perspectives', desc: 'MUN, international exchange awareness, global issues curriculum, and multilingual education throughout the journey.' },
    { icon: Briefcase, title: 'Career Readiness', desc: 'Aptitude assessments, career counselling, internship exposure, and alumni mentoring from Grade 9 onwards.' },
    { icon: HeartHandshake, title: 'Wellbeing', desc: 'Mindfulness sessions, school counsellors, peer support groups, and a culture that supports emotional health.' },
  ];

  const activeStageCard = stageCards.find((card) => card.id === activeStage) ?? stageCards[0];
  const selectedData = roadmapData[activeStage][activeGrade];
  const legacySelectedData = roadmapData[legacyStage][legacyGrade];

  return (
    <div ref={pageRef}>
      <PageHeader
        eyebrow="Academic Excellence with Purpose"
        title="Learning designed for"
        titleAccent="real life"
        description="A complete grade-by-grade roadmap from Playgroup through Grade 12 so you always know exactly what your child is learning, and why."
        bannerImage="/TSE-Hero-Banners(1)/heroes/academics.webp"
        bannerAlt="Student examining a fern leaf closely through a magnifying glass in sunlit natural light"
        bannerPosition="object-[center_20%]"
      />

      {/* ── GRADE-BY-GRADE ROADMAP ── */}
      <section
        ref={roadmapRef}
        className="py-5 xl:py-6 px-4 sm:px-6 xl:px-8 bg-ivory border-b border-bordercream"
        id="roadmap"
      >
        <div className="max-w-[1216px] mx-auto [overflow-anchor:none]">
          <header className="mb-4 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <div className="space-y-1">
              <SectionEyebrow>Grade-by-Grade Roadmap</SectionEyebrow>
              <h2 className="font-serif-display text-2xl sm:text-3xl xl:text-[34px] font-normal text-navy leading-[1.12] tracking-[-0.02em]">
                What your child learns at every stage
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <p className="text-muted text-[13px] hidden sm:block max-w-[230px] text-right leading-snug">
                Select a stage on the left to view grade-wise subjects and milestones.
              </p>
              <MascotCompanion id="building" size="xs" animate="settle" className="hidden sm:inline-flex" />
            </div>
          </header>

          <div className="grid grid-cols-1 min-[901px]:grid-cols-[31%_minmax(0,1fr)] gap-4 min-[901px]:gap-6 xl:gap-7 items-stretch">
            {/* Left column: 5 horizontal 3D cards */}
            <div
              role="group"
              aria-label="Choose a learning stage"
              className="grid grid-cols-2 min-[901px]:grid-cols-1 gap-2.5 min-[901px]:gap-3 h-full"
            >
              {stageCards.map((card) => {
                const isSelected = activeStage === card.id;
                return (
                  <button
                    key={card.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleStageChange(card.id)}
                    className={`roadmap-stage-card group relative overflow-hidden text-left stair-card-3d px-4 py-3 xl:px-5 xl:py-3.5 border rounded-xl flex items-center justify-between gap-3 min-h-[74px] min-[901px]:min-h-[82px] xl:min-h-[88px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                      isSelected ? card.portraitSelectedClass : card.portraitCardClass
                    }`}
                  >
                    {card.eyAccent && (
                      <>
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 right-0 w-[48%] bg-cover bg-center opacity-75"
                          style={{ backgroundImage: "url('/home/early-years-pattern.jpg')" }}
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background:
                              'linear-gradient(90deg, rgba(247,245,242,1) 48%, rgba(247,245,242,0.82) 68%, rgba(247,245,242,0.2) 100%)',
                          }}
                        />
                      </>
                    )}

                    <div className="relative z-10 min-w-0">
                      <span className={`inline-block rounded-full px-2.5 py-0.5 text-[10.5px] font-medium leading-snug mb-1.5 ${card.portraitBadgeClass}`}>
                        {card.portraitLevels}
                      </span>
                      <h3 className={`font-serif-display text-lg xl:text-[22px] font-medium leading-[1.15] truncate ${card.portraitTitleClass}`}>
                        {card.title}
                      </h3>
                    </div>

                    <ArrowRight
                      size={16}
                      strokeWidth={1.6}
                      aria-hidden="true"
                      className={`relative z-10 shrink-0 transition-transform duration-200 ease-smooth motion-reduce:transition-none ${card.portraitCtaClass} ${isSelected ? 'translate-x-1' : 'group-hover:translate-x-1'
                        }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right column: single-viewport grade details panel lifted to match selected stage card */}
            <article
              ref={detailPanelRef}
              aria-label="Grade details"
              className={`rounded-2xl border px-4 sm:px-6 xl:px-7 pt-3.5 pb-5 min-[901px]:-translate-y-1 transition-all duration-300 flex flex-col justify-between ${activeStageCard.panelClass}`}
            >
              <div>
                <div className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b pb-2.5 sm:min-h-[48px] ${activeStageCard.panelHeaderBorderClass}`}>
                  <div
                    role="group"
                    aria-label="Choose a grade"
                    className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto scrollbar-none whitespace-nowrap py-1"
                  >
                    {gradeTabs[activeStage].map((tab) => {
                      const isSelected = activeGrade === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => handleGradeChange(tab.id)}
                          className={`rounded-full px-3.5 py-1.5 text-[12.5px] sm:text-[13px] leading-snug shrink-0 transition-all duration-150 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-gold focus-visible:outline-offset-[2px] ${isSelected
                            ? activeStageCard.gradeActivePillClass
                            : activeStageCard.gradeIdlePillClass
                            }`}
                        >
                          {tab.name}
                        </button>
                      );
                    })}
                  </div>

                  <div aria-live="polite" aria-atomic="true" className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 sm:text-right shrink-0">
                    <h3 className={`font-serif-display text-xl xl:text-[24px] font-medium leading-tight ${activeStageCard.panelTitleClass}`}>
                      {selectedData.title}
                    </h3>
                  </div>
                </div>

                <div className="pt-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3.5 sm:flex-nowrap">
                    <h4 className={`text-[11px] uppercase tracking-[0.12em] font-semibold shrink-0 ${activeStageCard.panelEyebrowClass}`}>
                      Core curriculum areas
                    </h4>
                    <p className={`text-[12.5px] sm:text-[13px] truncate ${activeStageCard.panelSubtitleClass}`}>
                      {selectedData.subtitle}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 min-[1081px]:grid-cols-3 min-[1081px]:[grid-template-rows:106px_106px] gap-x-5 gap-y-4">
                    {selectedData.subjects.map((sub) => (
                      <div
                        key={sub.name}
                        className={`border-t pt-3 ${activeStageCard.panelSubjectBorderClass}`}
                      >
                        <strong className={`block text-[13.5px] xl:text-[14px] font-semibold leading-snug mb-1.5 ${activeStageCard.panelSubjectTitleClass}`}>
                          {sub.name}
                        </strong>
                        <p className={`text-[12.5px] xl:text-[13px] leading-[1.45] ${activeStageCard.panelSubjectDescClass}`}>{sub.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4">
                {(selectedData.skills || selectedData.milestones) && (
                  <div className={`rounded-xl px-4 py-2.5 min-[1081px]:min-h-[84px] flex items-center ${activeStageCard.panelBoxClass}`}>
                    <div className="w-full flex flex-col xl:flex-row xl:items-center gap-2.5 xl:gap-5">
                      <h4 className={`font-serif-display text-[18px] font-medium tracking-[-0.01em] shrink-0 ${activeStageCard.panelBoxTitleClass}`}>
                        {selectedData.milestones ? 'Key milestones' : 'Key skills developed'}
                      </h4>
                      <ul className="flex-1 grid grid-cols-1 sm:grid-cols-2 min-[1081px]:grid-cols-3 gap-x-4 gap-y-1.5 list-none p-0 m-0">
                        {(selectedData.milestones ?? selectedData.skills ?? []).map((item) => (
                          <li key={item} className={`flex items-start text-[12px] sm:text-[12.5px] leading-[1.35] ${activeStageCard.panelBoxTextClass}`}>
                            <Check
                              size={14}
                              strokeWidth={2}
                              aria-hidden="true"
                              className={`shrink-0 mt-0.5 mr-1.5 ${activeStageCard.panelCheckClass}`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {selectedData.note && (
                  <p className={`mt-2.5 text-[12.5px] leading-snug ${activeStageCard.panelNoteClass}`}>
                    {selectedData.note}
                  </p>
                )}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ── PREVIOUS GRADE-BY-GRADE ROADMAP (COMPARISON VIEW) ── */}
      <section
        className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-cream border-b border-bordercream"
        id="roadmap-classic"
      >
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-8 space-y-2.5">
            <SectionEyebrow>Grade-by-Grade Roadmap</SectionEyebrow>
            <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-navy leading-[1.15]">
              What your child learns at every stage
            </h2>
            <p className="text-muted text-sm leading-relaxed">
              Click any stage or grade below to see a detailed breakdown of subjects, key skills, and learning milestones — designed to give parents full visibility into their child's educational journey.
            </p>
          </div>

          {/* Compact 5 Image Stage Cards Selector */}
          <div
            role="tablist"
            aria-label="Academic Stages"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6 pb-6 border-b border-bordercream"
          >
            {stageCards.map((card) => {
              const isSelected = legacyStage === card.id;
              const smSpanClass = card.id === 'advance' ? 'sm:col-span-2 lg:col-span-1' : '';
              return (
                <button
                  key={card.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleLegacyStageChange(card.id)}
                  className={`${smSpanClass} group text-left border rounded-xl overflow-hidden flex flex-col transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${isSelected
                    ? 'bg-navy text-white border-navy'
                    : 'bg-white text-navy border-bordercream hover:border-gold'
                    }`}
                >
                  <div className="relative aspect-[16/9] w-full bg-cream overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      width={1200}
                      height={900}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div
                    className={`p-3.5 sm:p-4 flex-1 border-t-[3px] ${isSelected ? 'border-t-gold' : card.accent
                      }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <h3
                        className={`font-serif-display text-lg font-medium leading-tight ${isSelected ? 'text-white' : 'text-navy'
                          }`}
                      >
                        {card.title}
                      </h3>
                      {isSelected && (
                        <span className="text-[11px] font-medium text-navy bg-gold px-2 py-0.5 rounded-md shrink-0">
                          Selected
                        </span>
                      )}
                    </div>
                    <span
                      className={`block text-xs font-medium mb-2 ${isSelected ? 'text-gold' : 'text-muted'
                        }`}
                    >
                      {card.levels}
                    </span>
                    <p
                      className={`text-xs leading-relaxed line-clamp-2 ${isSelected ? 'text-white/80' : 'text-muted'
                        }`}
                    >
                      {card.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Grade tabs */}
          <div role="tablist" aria-label="Grades" className="flex gap-1 overflow-x-auto scrollbar-none whitespace-nowrap border-b border-bordercream mb-8">
            {gradeTabs[legacyStage].map((tab) => {
              const isSelected = legacyGrade === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setLegacyGrade(tab.id)}
                  className={`h-11 px-4 sm:px-5 text-xs sm:text-[13px] font-medium transition-colors duration-150 border-b-2 -mb-px shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${isSelected
                    ? 'border-gold text-navy font-semibold'
                    : 'border-transparent text-muted hover:text-navy'
                    }`}
                >
                  {tab.name}
                </button>
              );
            })}
          </div>

          {/* Selected grade detail panel */}
          <div className="bg-white p-6 sm:p-8 md:p-10 border border-bordercream rounded-2xl shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-bordercream pb-6 mb-8">
              <div>
                <h3 className="font-serif-display text-2xl md:text-3xl font-medium text-navy leading-tight mb-1">
                  {legacySelectedData.title}
                </h3>
                <p className="text-muted text-sm">{legacySelectedData.subtitle}</p>
              </div>
              <div className="bg-navy text-gold font-mono font-medium text-sm px-4 py-2 rounded-lg tabular-nums shrink-0">
                {legacySelectedData.badge}
              </div>
            </div>

            <div className="mb-8">
              <h4 className="font-serif-display text-xl font-medium text-navy mb-4 flex items-center gap-2">
                <Layers size={18} strokeWidth={1.5} className="text-teal-dark" />
                <span>Core Curriculum Areas</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {legacySelectedData.subjects.map((sub) => (
                  <div
                    key={sub.name}
                    className="bg-white p-5 border border-bordercream border-l-[3px] border-l-teal rounded-xl"
                  >
                    <strong className="block text-navy text-sm font-medium mb-1.5">
                      {sub.name}
                    </strong>
                    <p className="text-muted text-xs leading-relaxed">{sub.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {legacySelectedData.skills && (
              <div className="mb-4">
                <h4 className="font-serif-display text-xl font-medium text-navy mb-3 flex items-center gap-2">
                  <Compass size={18} strokeWidth={1.5} className="text-gold" />
                  <span>Key Skills Developed</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {legacySelectedData.skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-cream border border-bordercream text-navy text-xs font-medium px-3 py-1.5 rounded-lg"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {legacySelectedData.milestones && (
              <div className="mb-4">
                <h4 className="font-serif-display text-xl font-medium text-navy mb-3 flex items-center gap-2">
                  <BookOpen size={18} strokeWidth={1.5} className="text-gold" />
                  <span>Key Milestones</span>
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {legacySelectedData.milestones.map((ms) => (
                    <li key={ms} className="text-muted text-[13px] flex items-start gap-2.5 leading-normal">
                      <Check size={15} strokeWidth={1.5} className="text-teal-dark shrink-0 mt-0.5" />
                      <span>{ms}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {legacySelectedData.note && (
              <div className="bg-navy text-white p-6 rounded-xl border-l-4 border-gold mt-6">
                <h4 className="font-serif-display text-gold text-lg font-medium mb-2">
                  Grade Outcome &amp; Readiness
                </h4>
                <p className="text-white/80 text-[13px] leading-relaxed">{legacySelectedData.note}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── BEYOND THE CORE ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-ivory">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="max-w-xl space-y-3">
              <SectionEyebrow>Beyond the Core</SectionEyebrow>
              <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-navy leading-[1.15]">
                Enrichment that completes the learner
              </h2>
            </div>
            <MascotCompanion id="experimenting" size="md" animate="settle" />
          </div>

          <div data-gsap="stagger" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrichment.map((en) => {
              const Icon = en.icon;
              return (
                <div
                  key={en.title}
                  data-gsap="item"
                  className="bg-white border border-bordercream p-6 rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:border-gold transition-colors duration-150"
                >
                  <div className="w-10 h-10 rounded-lg bg-navy/10 text-navy flex items-center justify-center mb-4">
                    <Icon size={18} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-serif-display text-xl font-medium text-navy mb-2">{en.title}</h3>
                  <p className="text-muted text-[13px] leading-relaxed">{en.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        surface="cream"
        title="Curious about admissions?"
        description="Speak to our admissions team and find the right programme for your child."
        primaryAction={{ label: 'Admission Guidelines', to: '/admissions' }}
        secondaryAction={{ label: 'Get in Touch', to: '/contact' }}
      />
    </div>
  );
};

export default Academics;
