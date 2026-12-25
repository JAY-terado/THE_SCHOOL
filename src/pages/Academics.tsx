import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Check,
  ChevronRight,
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

type GradeData = {
  badge: string;
  title: string;
  subtitle: string;
  subjects: { name: string; desc: string }[];
  milestones?: string[];
  skills?: string[];
  note?: string;
};

type StageKey = 'early' | 'primary' | 'middle' | 'secondary';

type StagesData = Record<StageKey, Record<string, GradeData>>;

const defaultGradeByStage: Record<StageKey, string> = {
  early: 'pg',
  primary: 'g1',
  middle: 'g6',
  secondary: 'g9',
};

const Academics: React.FC = () => {
  const location = useLocation();
  const pageRef = useRef<HTMLDivElement | null>(null);
  const roadmapRef = useRef<HTMLElement | null>(null);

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
          scrollToTarget(roadmapRef.current, -88);
        }
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [location.hash]);

  const handleStageChange = (stage: StageKey, shouldScroll = false) => {
    setActiveStage(stage);
    setActiveGrade(savedGradeByStage[stage]);
    if (shouldScroll && roadmapRef.current) {
      scrollToTarget(roadmapRef.current, -88);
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
    desc: string;
    accent: string;
    image: string;
    imageAlt: string;
  }[] = [
      {
        id: 'early',
        title: 'Early Years',
        levels: 'Playgroup · Nursery · Jr KG · Sr KG',
        desc: 'Play-based discovery, sensory exploration, and the joy of first questions. Where curiosity takes root.',
        accent: 'border-t-gold',
        image: '/academics/early-years.webp',
        imageAlt: 'Young learners exploring wooden geometric shapes with a guiding teacher in Early Years',
      },
      {
        id: 'primary',
        title: 'Primary',
        levels: 'Grades 1–5',
        desc: 'Strong foundations in literacy, numeracy, and inquiry. Where a love of learning deepens and flourishes.',
        accent: 'border-t-teal',
        image: '/academics/primary-school.webp',
        imageAlt: 'Two primary students reading illustrated storybooks together in the sunlit library',
      },
      {
        id: 'middle',
        title: 'Middle School',
        levels: 'Grades 6–8',
        desc: 'Analytical thinking, project-based work, and leadership development. Where identity and ambition form.',
        accent: 'border-t-gold',
        image: '/academics/middle-school.webp',
        imageAlt: 'Middle school students collaborating around a solar-powered community model',
      },
      {
        id: 'secondary',
        title: 'Secondary',
        levels: 'Grades 9–12',
        desc: 'Academic excellence, career pathways, and university preparation. Where futures are intentionally built.',
        accent: 'border-t-navy',
        image: '/academics/secondary-school.webp',
        imageAlt: 'Secondary students discussing design sketches at an easel in the studio',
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
      { id: 'g11', name: 'Grade 11' },
      { id: 'g12', name: 'Grade 12' },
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
      g11: {
        badge: 'G11',
        title: 'Grade 11',
        subtitle: 'Ages 16–17 · Specialisation and depth',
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
        badge: 'G12',
        title: 'Grade 12',
        subtitle: 'Ages 17–18 · Ready for the world',
        subjects: [
          { name: 'Board Examination Mastery', desc: 'Intensive subject preparation, revision cycles, mock board series, 1-on-1 mentoring.' },
          { name: 'Competitive Exam Preparation', desc: 'JEE/NEET/CLAT/CUET/SAT coaching integrated into the academic calendar.' },
          { name: 'University Applications', desc: 'Personal statement writing, SOP coaching, scholarship applications, admission strategy.' },
          { name: 'Senior Capstone Project', desc: 'Original research or innovation project—presented to a panel of faculty and professionals.' },
          { name: 'Life Skills Programme', desc: 'Financial literacy, communication skills, decision-making, interview preparation.' },
          { name: 'Leadership & Legacy', desc: 'Senior leadership roles, mentoring juniors, graduation ceremony, future-ready mindset.' },
        ],
        skills: ['Board excellence', 'University readiness', 'Original research', 'Financial literacy', 'Leadership', 'Global perspective'],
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

  const selectedData = roadmapData[activeStage][activeGrade];
  const legacySelectedData = roadmapData[legacyStage][legacyGrade];

  return (
    <div ref={pageRef}>
      <PageHeader
        eyebrow="Academic Excellence with Purpose"
        title="Learning designed for"
        titleAccent="real life"
        description="A complete grade-by-grade roadmap from Playgroup through Grade 12 so you always know exactly what your child is learning, and why."
      />

      {/* ── GRADE-BY-GRADE ROADMAP ── */}
      <section
        ref={roadmapRef}
        className="py-10 sm:py-14 xl:py-20 px-4 sm:px-6 md:pr-14 xl:px-8 bg-ivory border-b border-bordercream"
        id="roadmap"
      >
        <div className="max-w-[1216px] mx-auto">
          <header className="mb-4 min-[601px]:mb-[26px]">
            <div className="mb-2.5">
              <SectionEyebrow>Grade-by-Grade Roadmap</SectionEyebrow>
            </div>
            <h2 className="font-serif-display text-[clamp(25px,6.7vw,32px)] min-[601px]:text-[clamp(32px,3.25vw,48px)] font-normal text-navy leading-[1.18] tracking-[-0.03em]">
              What your child learns at every stage
            </h2>
          </header>

          <div className="grid grid-cols-1 min-[901px]:grid-cols-[29%_minmax(0,1fr)] min-[1081px]:grid-cols-[31%_minmax(0,1fr)] gap-4 min-[901px]:gap-[clamp(18px,2.2vw,36px)] items-start [overflow-anchor:none]">
            {/* Left stage selector */}
            <div
              role="group"
              aria-label="Choose a learning stage"
              className="grid grid-cols-2 min-[901px]:grid-cols-1 gap-2 min-[601px]:gap-2.5 min-[901px]:gap-3.5 mb-1 min-[601px]:mb-2 min-[901px]:mb-0"
            >
              {stageCards.map((card) => {
                const isSelected = activeStage === card.id;
                return (
                  <button
                    key={card.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleStageChange(card.id)}
                    className={`group grid grid-cols-[33%_1fr] min-[601px]:grid-cols-[30%_1fr_auto] min-[901px]:grid-cols-[36%_1fr_auto] items-center text-left rounded-[9px] min-[601px]:rounded-[13px] border border-l-0 h-[69px] min-[601px]:h-[76px] min-[901px]:h-[100px] min-[1081px]:h-[clamp(110px,10.2vw,139px)] overflow-hidden transition-colors duration-150 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-gold focus-visible:outline-offset-[3px] ${
                      isSelected
                        ? 'bg-navy text-white border-navy shadow-[inset_0_-4px_0_var(--heritage-gold)]'
                        : 'bg-white text-navy border-[#10143024] hover:border-gold'
                    }`}
                  >
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      width={1200}
                      height={900}
                      className="w-full h-full min-h-0 object-cover object-[50%_40%] rounded-l-[9px] min-[601px]:rounded-l-[13px] row-start-1 self-start"
                    />
                    <span className="pl-2 pr-1 min-[601px]:pr-0 min-[601px]:pl-[clamp(12px,1.35vw,23px)] min-w-0">
                      <strong
                        className={`block leading-[1.25] tracking-[-0.02em] text-[clamp(13px,3.55vw,16px)] font-bold min-[601px]:font-normal min-[601px]:font-serif-display min-[601px]:text-[20px] min-[901px]:text-[clamp(18px,1.55vw,24px)] ${
                          isSelected ? 'text-white' : 'text-navy'
                        }`}
                      >
                        {card.title}
                      </strong>
                      <small
                        className={`block text-[11px] min-[601px]:text-[12px] min-[1081px]:text-[13px] mt-0.5 min-[901px]:mt-1.5 leading-snug ${
                          isSelected ? 'text-white/95' : 'text-[#38495e]'
                        }`}
                      >
                        {card.levels}
                      </small>
                    </span>
                    <ChevronRight
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className={`hidden min-[601px]:block w-[15px] min-[1081px]:w-[18px] h-[18px] mr-2 min-[1081px]:mr-[15px] shrink-0 ${
                        isSelected ? 'text-white' : 'text-[#b09360]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right grade details panel */}
            <article
              aria-label="Grade details"
              className="bg-white rounded-2xl border border-[#10143024] px-3.5 min-[601px]:px-[clamp(19px,2.2vw,32px)] pb-[15px] min-[601px]:pb-[25px] shadow-[0_8px_28px_rgba(16,20,48,0.02)]"
            >
              <div
                role="group"
                aria-label="Choose a grade"
                className="flex items-stretch justify-between min-[601px]:justify-start gap-0.5 min-[601px]:gap-0 overflow-x-auto scrollbar-none whitespace-nowrap border-b border-[#10143024]"
              >
                {gradeTabs[activeStage].map((tab) => {
                  const isSelected = activeGrade === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleGradeChange(tab.id)}
                      className={`relative py-[15px] min-[601px]:pt-[17px] min-[601px]:pb-[15px] px-px min-[601px]:px-[3px] min-[601px]:[&+button]:ml-[clamp(10px,2.15vw,31px)] text-[clamp(11px,3.25vw,14px)] min-[601px]:text-[15px] shrink-0 transition-colors duration-150 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-gold focus-visible:outline-offset-[3px] after:content-[''] after:absolute after:bottom-[-1px] after:left-0 after:right-0 after:h-[3px] after:bg-[#b09360] after:transition-opacity after:duration-150 ${
                        isSelected
                          ? 'text-navy font-bold after:opacity-100'
                          : 'text-[#38495e] font-normal hover:text-navy after:opacity-0 hover:after:opacity-60'
                      }`}
                    >
                      {tab.name}
                    </button>
                  );
                })}
              </div>

              <div aria-live="polite" aria-atomic="true">
                <h3 className="font-serif-display text-[25px] min-[601px]:text-[32px] font-normal text-navy leading-[1.18] tracking-[-0.03em] mt-4 min-[601px]:mt-5 mb-[3px]">
                  {selectedData.title}
                </h3>
                <p className="text-[#38495e] text-[13px] min-[601px]:text-[15px]">
                  {selectedData.subtitle}
                </p>
              </div>

              <h4 className="font-serif-display text-[19px] min-[601px]:text-[21px] font-normal text-navy tracking-[-0.02em] mt-[17px] min-[601px]:mt-5 mb-2.5 min-[601px]:mb-[13px]">
                Core curriculum areas
              </h4>

              <div className="grid grid-cols-1 min-[601px]:grid-cols-2 min-[1081px]:grid-cols-3 gap-y-[11px] min-[601px]:gap-y-[18px] min-[601px]:gap-x-[22px]">
                {selectedData.subjects.map((sub) => (
                  <div
                    key={sub.name}
                    className="border-t border-[#b09360]/45 pt-2.5 min-[601px]:pt-[11px]"
                  >
                    <strong className="block text-navy text-[15px] font-semibold leading-[1.3] mb-[3px] min-[601px]:mb-[5px]">
                      {sub.name}
                    </strong>
                    <p className="text-[#38495e] text-[14px] leading-[1.45]">{sub.desc}</p>
                  </div>
                ))}
              </div>

              {(selectedData.skills || selectedData.milestones) && (
                <div className="bg-[#b09360]/[0.08] rounded-[10px] mt-5 p-3.5 min-[601px]:pt-[15px] min-[601px]:px-[19px] min-[601px]:pb-[18px]">
                  <h4 className="font-serif-display text-[19px] min-[601px]:text-[21px] font-normal text-navy tracking-[-0.02em] mb-2.5">
                    {selectedData.milestones ? 'Key milestones' : 'Key skills developed'}
                  </h4>
                  <ul className="grid grid-cols-1 min-[601px]:grid-cols-2 gap-y-[11px] min-[601px]:gap-y-1.5 min-[601px]:gap-x-[21px] list-none p-0 m-0">
                    {(selectedData.milestones ?? selectedData.skills ?? []).map((item) => (
                      <li key={item} className="flex items-start text-[14px] text-navy leading-snug">
                        <Check
                          size={16}
                          strokeWidth={2}
                          aria-hidden="true"
                          className="text-[#967536] shrink-0 mt-0.5 mr-2"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedData.note && (
                <p className="mt-3.5 text-[14px] text-[#38495e] leading-[1.45]">
                  {selectedData.note}
                </p>
              )}
            </article>
          </div>
        </div>
      </section>

      {/* ── PREVIOUS GRADE-BY-GRADE ROADMAP (COMPARISON VIEW) ── */}
      <section
        className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 md:pr-14 xl:px-8 bg-cream border-b border-bordercream"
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

          {/* Compact 4 Image Stage Cards Selector */}
          <div
            role="tablist"
            aria-label="Academic Stages"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 pb-6 border-b border-bordercream"
          >
            {stageCards.map((card) => {
              const isSelected = legacyStage === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleLegacyStageChange(card.id)}
                  className={`group text-left border rounded-xl overflow-hidden flex flex-col transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${isSelected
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
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 md:pr-14 xl:px-8 bg-ivory">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-xl mb-12 space-y-3">
            <SectionEyebrow>Beyond the Core</SectionEyebrow>
            <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-navy leading-[1.15]">
              Enrichment that completes the learner
            </h2>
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
