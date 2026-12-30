import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Users,
  BarChart3,
  Brain,
  Calendar,
  Check,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import CtaBand from '../components/CtaBand';
import { useGsapReveal } from '../hooks/useGsapReveal';
import SectionEyebrow from '../components/SectionEyebrow';
import MascotCompanion from '../components/MascotCompanion';

const Parents: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const pageRef = useRef<HTMLDivElement | null>(null);
  useGsapReveal(pageRef);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const supportSystems = [
    {
      icon: BarChart3,
      title: 'Digital Progress Tracking',
      desc: "Access your child's academic progress, attendance record, homework submissions, and teacher remarks through our secure parent portal — anytime, from any device.",
      benefit: 'Always know how your child is doing, not just at report card time',
    },
    {
      icon: Users,
      title: 'Parent-Teacher Meetings',
      desc: 'Scheduled face-to-face PTMs every term, plus the ability to book one-on-one meetings with any teacher at any time through our online scheduling system.',
      benefit: 'Meaningful conversations, not just report-reading sessions',
    },
    {
      icon: Brain,
      title: 'Parenting Workshops',
      desc: 'Monthly sessions led by educators, child psychologists, and specialists covering topics like screen time, exam stress, emotional regulation, and adolescent development.',
      benefit: 'Practical tools to support your child at home',
    },
    {
      icon: Calendar,
      title: 'Parent Community Events',
      desc: 'Annual family day, grade-specific parent socials, volunteering opportunities, and celebration events where our parent community connects and grows together.',
      benefit: 'Build friendships, not just school connections',
    },
  ];

  const terms = [
    {
      title: 'Term 1 · June – October',
      accent: 'border-t-teal',
      items: [
        'New academic year orientation',
        'Parent-Teacher Meeting (Term 1)',
        'Mid-term assessments',
        'Science & Innovation Exhibition',
        'Sports Day',
        'Term 1 report cards issued',
      ],
    },
    {
      title: 'Term 2 · November – February',
      accent: 'border-t-gold',
      items: [
        'Parent-Teacher Meeting (Term 2)',
        'Annual Day & Cultural Fest',
        'Leadership Camp (Grades 7–10)',
        'Debate & MUN competitions',
        'Mid-year assessments',
        'Term 2 report cards issued',
      ],
    },
    {
      title: 'Term 3 · March – May',
      accent: 'border-t-navy',
      items: [
        'Final examinations',
        'Board exams (Grades 10 & 12)',
        'Art Showcase & Exhibitions',
        'Graduation Ceremony (Grade 12)',
        'Annual reports & promotions',
        'Admissions open for next year',
      ],
    },
  ];

  const testimonials = [
    {
      quote: '"We visited three schools before TSE. The moment we walked in, we felt the difference—the warmth, the calm, the sense that children matter here. We enrolled that week."',
      author: 'Parent of a Grade 3 Student',
      year: 'Enrolled 2027-28',
      initial: 'A',
    },
    {
      quote: '"The parent portal is clear and helpful. I can see my son\'s progress in real time, and teachers actually call—not just when there is a problem, but to share something wonderful he did."',
      author: 'Parent of a Grade 7 Student',
      year: 'Enrolled 2027-28',
      initial: 'M',
    },
    {
      quote: '"My daughter struggled with anxiety in her previous school. TSE\'s counsellor worked with her and with us over six months. She is now a confident, happy child."',
      author: 'Parent of a Grade 5 Student',
      year: 'Enrolled 2027-28',
      initial: 'S',
    },
  ];

  const faqs = [
    {
      q: "How often will I receive updates on my child's progress?",
      a: 'Formal updates come through PTMs each term and end-of-term report cards. You can also check attendance, homework, assessment scores, and teacher notes through our parent portal anytime, or request a one-on-one meeting with teachers.',
    },
    {
      q: 'What do I do if my child is facing a problem at school?',
      a: "Contact your child's class teacher directly through the parent portal or our WhatsApp channel. For more serious concerns—emotional distress or academic difficulties—reach out to the school counsellor or the Principal's office. We maintain an open-door policy.",
    },
    {
      q: 'Can parents volunteer or be involved in school activities?',
      a: 'Yes—we actively welcome parent involvement. Parents are invited to speak at career talks, volunteer at events, join the Parent Advisory Committee, and participate in cultural celebrations.',
    },
    {
      q: 'How is homework managed—is there too much?',
      a: 'We follow a research-informed approach to homework: purposeful, age-appropriate, and balanced. For Early Years and Primary, homework is minimal and activity-based; for Middle and Secondary, it consolidates classroom inquiry without rote overload.',
    },
    {
      q: "What is the school's approach to screen time and technology?",
      a: 'Technology is used as a purposeful learning tool under teacher supervision. We teach digital citizenship and healthy tech habits, and personal mobile phones are not permitted during school hours.',
    },
  ];

  return (
    <div ref={pageRef}>
      <PageHeader
        eyebrow="Parent Partnership"
        title="You are not just parents—"
        titleAccent="you are partners"
        description="At TSE, we believe the best education happens when school and home work together. Here's everything you need to stay informed, involved, and connected."
        bannerImage="/TSE-Hero-Banners(1)/heroes/parents.webp"
        bannerAlt="Father and smiling daughter reviewing her drawing together at home"
        bannerPosition="object-[center_18%]"
      />

      {/* ── PARTNERSHIP PHILOSOPHY ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-ivory">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div data-gsap="reveal" className="lg:col-span-7 space-y-5">
            <SectionEyebrow>Our Partnership Philosophy</SectionEyebrow>
            <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-navy leading-[1.15]">
              A school that keeps you in the loop
            </h2>
            <p className="text-muted text-[15px] leading-relaxed">
              Research consistently shows that children thrive when their parents are actively engaged in their education. At The School of Excellence, we build genuine relationships with every family.
            </p>
            <p className="text-muted text-[15px] leading-relaxed">
              From regular parent-teacher meetings to monthly newsletters, digital progress tracking, and workshops on parenting across developmental stages, we equip you to support your child at home.
            </p>
            <p className="text-muted text-[15px] leading-relaxed">
              Our parents are not spectators. They are partners—and we treat them that way in every interaction.
            </p>
            <MascotCompanion
              id="mentoring"
              size="md"
              animate="settle"
              className="pt-2"
            />
          </div>

          <div data-gsap="stagger" className="lg:col-span-5 space-y-4">
            <div data-gsap="item" className="bg-cream p-5 border border-bordercream border-t-[3px] border-t-teal rounded-xl">
              <strong className="text-xs text-teal-dark font-medium block mb-1.5">Our Commitment to You</strong>
              <p className="text-muted text-[13px] leading-relaxed">
                Transparent, timely communication about your child&apos;s progress, wellbeing, and school life — always.
              </p>
            </div>

            <div data-gsap="item" className="bg-cream p-5 border border-bordercream border-t-[3px] border-t-gold rounded-xl">
              <strong className="text-xs text-gold font-medium block mb-1.5">Your Role</strong>
              <p className="text-muted text-[13px] leading-relaxed">
                Attend parent-teacher meetings, engage with school communications, and reinforce values and learning at home.
              </p>
            </div>

            <div data-gsap="item" className="bg-cream p-5 border border-bordercream border-t-[3px] border-t-navy rounded-xl">
              <strong className="text-xs text-navy font-medium block mb-1.5">Together</strong>
              <p className="text-muted text-[13px] leading-relaxed">
                When school and home are aligned, children feel secure, motivated, and supported to become their best selves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SUPPORT SYSTEMS ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-cream border-t border-b border-bordercream">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="max-w-xl space-y-3">
              <SectionEyebrow>How We Keep You Connected</SectionEyebrow>
              <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-navy leading-[1.15]">
                Support systems built for modern families
              </h2>
            </div>
            <MascotCompanion id="laptopDigital" size="md" animate="settle" />
          </div>

          <div data-gsap="stagger" className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
            {supportSystems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  data-gsap="item"
                  className="bg-white p-6 lg:p-7 border border-bordercream hover:border-gold/50 rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:shadow-[0_6px_20px_rgba(16,20,48,0.06)] transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-navy/10 text-navy flex items-center justify-center mb-4">
                      <Icon size={18} strokeWidth={1.5} />
                    </div>
                    <h3 className="font-serif-display text-xl font-medium text-navy mb-2">{item.title}</h3>
                    <p className="text-muted text-[13px] leading-relaxed mb-5 max-w-[54ch]">{item.desc}</p>
                  </div>
                  <span className="text-xs text-teal-dark font-medium pt-3 border-t border-bordercream block">
                    {item.benefit}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── ACADEMIC YEAR AT A GLANCE ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-ivory">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-xl mb-12 space-y-3">
            <SectionEyebrow>Academic Year at a Glance</SectionEyebrow>
            <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-navy leading-[1.15]">
              What to expect through the year
            </h2>
          </div>

          <div data-gsap="stagger" className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {terms.map((term) => (
              <div
                key={term.title}
                data-gsap="item"
                className={`p-6 bg-cream rounded-xl border border-bordercream border-t-[3px] ${term.accent}`}
              >
                <h3 className="font-serif-display text-xl font-medium text-navy border-b border-bordercream pb-3 mb-4">
                  {term.title}
                </h3>
                <ul className="space-y-2.5">
                  {term.items.map((item) => (
                    <li key={item} className="text-muted text-[13px] flex items-start gap-2 leading-relaxed">
                      <Check size={14} strokeWidth={1.5} className="text-teal-dark shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-navy text-white">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-xl mb-12 space-y-3">
            <SectionEyebrow>Parent Voices</SectionEyebrow>
            <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-white leading-[1.15]">
              In their own words
            </h2>
          </div>

          <div data-gsap="stagger" className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {testimonials.map((testi) => (
              <div
                key={testi.author}
                data-gsap="item"
                className="bg-white/[0.04] border border-white/15 p-6 border-t-[3px] border-t-gold rounded-xl flex flex-col justify-between"
              >
                <p className="text-white/85 text-sm leading-relaxed mb-6">
                  {testi.quote}
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <div className="w-9 h-9 rounded-full bg-gold text-navy font-serif-display font-medium text-sm flex items-center justify-center shrink-0">
                    {testi.initial}
                  </div>
                  <div>
                    <strong className="block text-white text-xs font-medium">{testi.author}</strong>
                    <span className="text-white/60 text-xs block mt-0.5 tabular-nums">{testi.year}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PARENT FAQS ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-ivory">
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="space-y-3">
              <SectionEyebrow>Parent FAQs</SectionEyebrow>
              <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-navy leading-[1.15]">
                Common questions from families
              </h2>
            </div>
            <MascotCompanion id="askingQuestions" size="sm" animate="settle" />
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="bg-white border border-bordercream rounded-xl px-6 py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex justify-between items-center gap-4 text-left py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-md group"
                  >
                    <span className="font-medium text-navy text-[15px] group-hover:text-teal-dark transition-colors duration-150">
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={18}
                      strokeWidth={1.5}
                      className={`text-muted shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-navy' : ''
                        }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="text-muted text-[13px] leading-relaxed pt-3 pb-1 border-t border-bordercream/60 mt-3">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        surface="cream"
        title="Have more questions?"
        description="Our admissions and parent relations team is glad to help anytime."
        primaryAction={{ label: 'Contact Us', to: '/contact' }}
        secondaryAction={{ label: 'Apply for Admission', to: '/admissions' }}
      />
    </div>
  );
};

export default Parents;
