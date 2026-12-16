import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Star,
  ArrowRight,
  BookOpen,
  Compass,
  Award,
  ShieldCheck,
  Heart,
  FlaskConical,
  Cpu,
  Library,
  Theater,
  Dumbbell,
  Palette,
  Users,
  Stethoscope,
} from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import CTABand from '../components/ui/CTABand';
import { fadeInUp, staggerContainer } from '../components/ui/motionTokens';

const Home: React.FC = () => {
  const stats = [
    { num: '12+', label: 'Years of Learning' },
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
      icon: <Award className="text-teal" size={22} strokeWidth={1.5} aria-hidden="true" />,
      title: 'Holistic Development',
      desc: 'Deliberate synthesis of advanced scholarship, athletic discipline, the arts, and emotional maturity — cultivating the complete individual.',
    },
    {
      icon: <Compass className="text-teal" size={22} strokeWidth={1.5} aria-hidden="true" />,
      title: 'Experiential Learning',
      desc: 'Hands-on projects, real-world problem-solving, and discovery-led education that makes learning genuinely meaningful.',
    },
    {
      icon: <BookOpen className="text-teal" size={22} strokeWidth={1.5} aria-hidden="true" />,
      title: 'Future-Ready Curriculum',
      desc: 'Instilling the intellectual agility, technological command, and collaborative leadership essential for an evolving global landscape.',
    },
    {
      icon: <Star className="text-teal" size={22} strokeWidth={1.5} aria-hidden="true" />,
      title: 'Passionate Educators',
      desc: 'Exceptional mentors who do more than instruct — they cultivate ambition, foster resilience, and know the unique measure of every learner.',
    },
    {
      icon: <ShieldCheck className="text-teal" size={22} strokeWidth={1.5} aria-hidden="true" />,
      title: 'Safe & Nurturing Campus',
      desc: 'An inspiring haven built on uncompromising security and emotional reassurance, allowing young minds to explore and excel with confidence.',
    },
    {
      icon: <Heart className="text-teal" size={22} strokeWidth={1.5} aria-hidden="true" />,
      title: 'Individual Attention',
      desc: 'Low student-teacher ratios and personalised learning plans ensure every child is known, mentored, and appropriately challenged.',
    },
  ];

  const programmes = [
    {
      stage: 'Early Years',
      levels: 'Playgroup · Nursery · Jr KG · Sr KG',
      desc: 'Play-based discovery, sensory richness, and joyful beginnings — where curiosity is born.',
      accent: 'border-b-4 border-orange-500 bg-orange-50/50 hover:bg-orange-50/80',
      tag: 'early',
    },
    {
      stage: 'Primary School',
      levels: 'Grades 1–5',
      desc: 'Strong foundations in literacy, numeracy, and inquiry — where love of learning deepens.',
      accent: 'border-b-4 border-teal bg-teal-light/25 hover:bg-teal-light/40',
      tag: 'primary',
    },
    {
      stage: 'Middle School',
      levels: 'Grades 6–8',
      desc: 'Analytical thinking, project-based learning, and leadership — where identity and ambition form.',
      accent: 'border-b-4 border-gold bg-cream/60 hover:bg-cream',
      tag: 'middle',
    },
    {
      stage: 'Secondary School',
      levels: 'Grades 9–12',
      desc: 'Academic excellence, career readiness, and university pathways — where futures are built.',
      accent: 'border-b-4 border-navy bg-navy/[0.04] hover:bg-navy/[0.08]',
      tag: 'secondary',
    },
  ];

  const facilities = [
    { icon: FlaskConical, name: 'Science Labs' },
    { icon: Cpu, name: 'Robotics & STEM' },
    { icon: Library, name: 'Library & Lounge' },
    { icon: Theater, name: 'Auditorium' },
    { icon: Dumbbell, name: 'Sports Complex' },
    { icon: Palette, name: 'Art & Music Studios' },
    { icon: Users, name: 'Collaborative Studios' },
    { icon: Stethoscope, name: 'Medical Room' },
  ];

  const testimonials = [
    {
      quote: '"My daughter came home on the first day and said, \'Mama, school is fun.\' That told me everything I needed to know about this place."',
      author: 'Parent of a Grade 2 Student',
      year: 'Enrolled 2023',
      initial: 'P',
    },
    {
      quote: '"The teachers here don\'t just teach — they listen. My son\'s confidence has grown in ways I never anticipated when we first enrolled."',
      author: 'Parent of a Grade 5 Student',
      year: 'Enrolled 2021',
      initial: 'R',
    },
    {
      quote: '"What sets TSE apart is the balance — academics, sports, arts, values. My child is learning to be a human being, not just a student."',
      author: 'Parent of a Grade 9 Student',
      year: 'Enrolled 2018',
      initial: 'S',
    },
  ];

  return (
    <div className="relative">
      {/* ── HERO SECTION ── */}
      <section className="relative bg-navy text-white min-h-[72vh] md:min-h-[78vh] flex flex-col justify-center items-center overflow-hidden py-20 px-4 md:px-8 border-b border-gold/20">
        <div className="bg-glow-radial absolute inset-0 pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10 py-10 md:py-16">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-block bg-gold/15 border border-gold/30 text-gold-light text-xs font-semibold uppercase tracking-widest px-4 py-1.5 mb-6 rounded-control"
          >
            Admissions Open 2027–28
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="font-serif-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.08] tracking-tight"
          >
            Where Potential<br />
            <span className="italic text-gold-light font-normal">Becomes</span> Excellence
          </motion.h1>
        </div>
      </section>

      {/* ── HIGHLIGHTS TICKER ── */}
      <section aria-label="Institutional Highlights" className="bg-gold py-3.5 overflow-hidden border-b border-gold-dark/25">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <div className="flex gap-8 md:gap-10 overflow-x-auto scrollbar-none justify-between whitespace-nowrap">
            {highlights.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-xs font-semibold text-navy uppercase tracking-wider shrink-0"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-navy/50" aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PHILOSOPHY ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-offwhite">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          <motion.div {...fadeInUp} className="space-y-5">
            <SectionHeading
              eyebrow="Our Philosophy"
              align="left"
              className="!mb-4"
              title={
                <>
                  Education that goes<br />
                  <span className="italic text-teal font-normal">beyond the classroom</span>
                </>
              }
            />
            <p className="text-muted text-sm md:text-[15px] leading-relaxed">
              At The School of Excellence, we do not view education as a passive pursuit. We view it as the cultivation of intellect, character, and vision.
            </p>
            <p className="text-muted text-sm md:text-[15px] leading-relaxed">
              Here, rigorous academic enquiry meets creative daring and emotional composure. We develop agile thinkers who move effortlessly between analytical complexity and human empathy — scholars prepared not merely to navigate the modern world, but to shape it.
            </p>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 border border-navy text-navy font-semibold text-xs uppercase tracking-wider px-6 py-3 rounded-control hover:bg-navy hover:text-white transition-colors duration-200"
              >
                <span>Our Story &amp; Philosophy</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </motion.div>

          <motion.div {...fadeInUp}>
            <div className="bg-navy text-white p-8 md:p-10 border-l-4 border-gold rounded-card relative shadow-elevated">
              <span
                aria-hidden="true"
                className="absolute top-3 right-6 text-5xl text-gold/20 font-serif select-none pointer-events-none"
              >
                “
              </span>
              <blockquote className="font-serif-display text-lg md:text-xl text-white/95 leading-relaxed mb-5 relative z-10">
                "Every child learns differently. We personalise experiences to support individual growth — not just academic achievement, but human flourishing."
              </blockquote>
              <cite className="not-italic text-xs text-gold-light font-semibold uppercase tracking-wider block">
                — The School of Excellence Learning Framework
              </cite>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── PILLARS ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-cream border-t border-b border-bordercream">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            eyebrow="Why Leading Families Entrust Us"
            title={
              <>
                The six hallmarks of<br />
                <span className="italic text-teal font-normal">enduring excellence</span>
              </>
            }
          />

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {pillars.map((pillar) => (
              <motion.div
                key={pillar.title}
                variants={fadeInUp}
                className="bg-offwhite border border-bordercream p-6 sm:p-7 rounded-card shadow-card hover:border-gold transition-colors duration-200 flex flex-col"
              >
                <div className="w-10 h-10 rounded-control bg-teal-light/60 flex items-center justify-center mb-4 shrink-0">
                  {pillar.icon}
                </div>
                <h3 className="font-serif-display text-lg font-bold text-navy mb-2">{pillar.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{pillar.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── PROGRAMMES OVERVIEW ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-offwhite">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            eyebrow="From First Steps to Final Year"
            title={
              <>
                A complete journey,<br />
                <span className="italic text-teal font-normal">thoughtfully designed</span>
              </>
            }
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {programmes.map((prog) => (
              <motion.div
                key={prog.tag}
                {...fadeInUp}
                className={`p-6 rounded-card flex flex-col justify-between min-h-[248px] border border-bordercream/70 shadow-card transition-colors duration-200 ${prog.accent}`}
              >
                <div>
                  <h3 className="font-serif-display text-xl font-bold text-navy mb-1.5">{prog.stage}</h3>
                  <span className="block text-xs text-muted font-medium border-b border-bordercream pb-3 mb-3.5">
                    {prog.levels}
                  </span>
                  <p className="text-muted text-xs leading-relaxed">{prog.desc}</p>
                </div>
                <Link
                  to={`/academics#${prog.tag}`}
                  className="text-teal hover:text-teal-dark text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 mt-5 transition-colors"
                >
                  <span>Explore</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/academics"
              className="inline-block bg-gold text-navy font-semibold text-xs uppercase tracking-wider px-7 py-3.5 rounded-control hover:bg-gold-light shadow-card transition-colors duration-200"
            >
              View Grade-by-Grade Roadmap
            </Link>
          </div>
        </div>
      </section>

      {/* ── FACILITIES GLIMPSE ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-cream border-t border-b border-bordercream">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            eyebrow="Campus & Infrastructure"
            title={
              <>
                A campus designed<br />
                <span className="italic text-teal font-normal">for growth</span>
              </>
            }
          />

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
            {facilities.map((fac) => {
              const Icon = fac.icon;
              return (
                <motion.div
                  key={fac.name}
                  {...fadeInUp}
                  className="bg-white border border-bordercream py-6 px-4 rounded-card text-center flex flex-col items-center gap-3 shadow-card hover:border-gold transition-colors duration-200"
                >
                  <div className="w-10 h-10 rounded-control bg-cream flex items-center justify-center text-teal">
                    <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <span className="font-semibold text-xs text-navy tracking-wide">{fac.name}</span>
                </motion.div>
              );
            })}
          </div>

          <div className="text-center">
            <Link
              to="/infrastructure"
              className="inline-flex items-center gap-2 border border-navy text-navy font-semibold text-xs uppercase tracking-wider px-6 py-3 rounded-control hover:bg-navy hover:text-white transition-colors duration-200"
            >
              <span>Tour Our Infrastructure</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-offwhite">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            eyebrow="Parent Voices"
            title={
              <>
                What families say<br />
                <span className="italic text-teal font-normal">about us</span>
              </>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testi) => (
              <motion.div
                key={testi.author}
                {...fadeInUp}
                className="bg-white p-6 sm:p-7 border border-bordercream rounded-card shadow-card flex flex-col justify-between"
              >
                <p className="text-charcoal/85 text-sm leading-relaxed mb-6">
                  {testi.quote}
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-bordercream/70">
                  <div className="w-9 h-9 rounded-full bg-gold text-navy font-serif font-bold text-xs flex items-center justify-center shrink-0">
                    {testi.initial}
                  </div>
                  <div className="text-xs">
                    <strong className="block text-navy font-semibold">{testi.author}</strong>
                    <span className="text-muted block mt-0.5 tabular-figures">{testi.year}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS STRIP (Placed directly above Admissions Open for 2027–28) ── */}
      <section className="bg-navy py-12 md:py-16 px-4 md:px-8 border-t border-gold/20">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <motion.div key={stat.label} {...fadeInUp} className="text-center relative px-2">
              <span className="block font-serif-display text-3xl md:text-4.5xl font-bold text-gold-light mb-1 tabular-figures">
                {stat.num}
              </span>
              <span className="text-xs text-white/75 uppercase tracking-wider font-medium">
                {stat.label}
              </span>
              {idx < stats.length - 1 && (
                <div className="hidden md:block absolute right-0 top-1/4 h-8 w-px bg-white/15" aria-hidden="true" />
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── ADMISSIONS CTA ── */}
      <CTABand
        title="Admissions Open for 2027–28"
        description="Join a learning community where every child is known, valued, and challenged to become the best version of themselves."
        actions={[
          { label: 'Apply Now', to: '/admissions', variant: 'primary' },
          { label: 'Schedule a Visit', to: '/contact', variant: 'secondary' },
          { label: 'Download Brochure', to: '/admissions#apply', variant: 'ghost' },
        ]}
      />
    </div>
  );
};

export default Home;
