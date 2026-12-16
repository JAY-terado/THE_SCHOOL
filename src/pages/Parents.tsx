import React from 'react';
import { motion } from 'framer-motion';
import { Users, BarChart3, MessageSquare, Brain, Heart, Group } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import SectionHeading from '../components/ui/SectionHeading';
import CTABand from '../components/ui/CTABand';
import Accordion from '../components/ui/Accordion';
import { fadeInUp } from '../components/ui/motionTokens';

const Parents: React.FC = () => {
  const supportSystems = [
    {
      icon: <BarChart3 size={22} strokeWidth={1.5} className="text-teal" aria-hidden="true" />,
      title: 'Digital Progress Tracking',
      desc: "Access your child's academic progress, attendance record, homework submissions, and teacher remarks through our secure parent portal — anytime, from any device.",
      benefit: 'Continuous visibility beyond report cards',
    },
    {
      icon: <Users size={22} strokeWidth={1.5} className="text-teal" aria-hidden="true" />,
      title: 'Parent-Teacher Meetings',
      desc: 'Scheduled face-to-face PTMs every term, plus the ability to book one-on-one meetings with any educator through our scheduling desk.',
      benefit: 'Thoughtful conversations around student growth',
    },
    {
      icon: <MessageSquare size={22} strokeWidth={1.5} className="text-teal" aria-hidden="true" />,
      title: 'Real-Time Communication',
      desc: 'Direct messaging with class teachers via our parent app, school-wide announcements, and a dedicated WhatsApp channel for urgent updates.',
      benefit: 'Prompt same-day responses from faculty',
    },
    {
      icon: <Brain size={22} strokeWidth={1.5} className="text-teal" aria-hidden="true" />,
      title: 'Parenting Workshops',
      desc: 'Monthly sessions led by educators and child psychologists covering screen boundaries, exam composure, emotional regulation, and adolescent development.',
      benefit: 'Practical research-backed guidance for home',
    },
    {
      icon: <Heart size={22} strokeWidth={1.5} className="text-teal" aria-hidden="true" />,
      title: 'Family Counselling Support',
      desc: "Our school counsellors partner with parents as well as students. Whenever you're navigating a milestone or challenge, we collaborate closely together.",
      benefit: 'Shared pastoral care for every family',
    },
    {
      icon: <Group size={22} strokeWidth={1.5} className="text-teal" aria-hidden="true" />,
      title: 'Parent Community Events',
      desc: 'Annual family gatherings, grade-level parent circles, volunteering opportunities, and school showcases where families connect meaningfully.',
      benefit: 'Lasting community bonds beyond classrooms',
    },
  ];

  const terms = [
    {
      title: 'Term 1 · June – October',
      color: 'border-teal',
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
      color: 'border-gold',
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
      color: 'border-navy',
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
      quote: '"We\'d visited three schools before TSE. The moment we walked in, we felt the difference — the warmth, the calm, the sense that children actually matter here. We enrolled that week."',
      author: 'Parent of a Grade 3 Student',
      year: 'Enrolled 2022',
      initial: 'A',
    },
    {
      quote: '"The parent portal is brilliant. I can see my son\'s progress in real time. But what I appreciate most is that teachers actually call me — not just when there\'s a problem, but to share something wonderful he did."',
      author: 'Parent of a Grade 7 Student',
      year: 'Enrolled 2020',
      initial: 'M',
    },
    {
      quote: '"My daughter struggled with anxiety in her previous school. TSE\'s counsellor worked with her, and with us, over six months. She is now a confident, happy child. This school genuinely cares."',
      author: 'Parent of a Grade 5 Student',
      year: 'Enrolled 2021',
      initial: 'S',
    },
  ];

  const faqs = [
    {
      q: "How often will I receive updates on my child's progress?",
      a: 'Formal updates come through PTMs each term and end-of-term report cards. You can also access real-time updates through our parent portal at any time — attendance, coursework, assessment scores, and teacher observations are updated regularly.',
    },
    {
      q: 'What do I do if my child is facing a problem at school?',
      a: "Contact your child's class teacher directly through the parent portal or our WhatsApp channel. For academic or wellbeing concerns, reach out to our school counsellor or the Principal's office — we operate an open-door policy.",
    },
    {
      q: 'Can parents volunteer or be involved in school activities?',
      a: 'Yes — we actively welcome parent involvement. Parents are invited to speak at career talks, volunteer at exhibitions, join the Parent Advisory Committee, and participate in cultural celebrations.',
    },
    {
      q: 'How is homework managed — is there too much?',
      a: 'We follow a research-informed approach: purposeful, age-appropriate, and balanced. In Early Years and Primary, home tasks are minimal and activity-based; in Middle and Secondary, they reinforce independent consolidation rather than rote repetition.',
    },
    {
      q: "What is the school's approach to screen time and technology?",
      a: 'Technology serves clear pedagogical purposes rather than passive entertainment. Devices are used under supervision for structured computational tasks, and personal mobile phones are not permitted during school hours.',
    },
  ];

  return (
    <div>
      <PageHeader
        breadcrumb="Parents"
        eyebrow="Parent Partnership"
        title={
          <>
            You are not just parents —<br />
            <span className="italic text-gold-light font-normal">you are partners</span>
          </>
        }
        subtitle="At TSE, the strongest education happens when school and home work together. Everything you need to stay informed, involved, and connected."
      />

      {/* ── PARTNERSHIP PHILOSOPHY ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-offwhite">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
          <motion.div {...fadeInUp} className="space-y-5">
            <SectionHeading
              eyebrow="Our Partnership Philosophy"
              align="left"
              className="!mb-4"
              title="A school that keeps you in the loop"
            />
            <p className="text-muted text-sm md:text-[15px] leading-relaxed">
              Research consistently shows that children thrive when their families are thoughtfully engaged in their education. At The School of Excellence, we build genuine partnerships with every household.
            </p>
            <p className="text-muted text-sm md:text-[15px] leading-relaxed">
              From regular parent-teacher meetings to monthly dispatches, digital progress tracking, and family workshops, we ensure you have clarity and support at every developmental stage.
            </p>
            <p className="text-muted text-sm md:text-[15px] leading-relaxed">
              Our parents are never spectators — they are collaborators in helping each scholar flourish.
            </p>
          </motion.div>

          <motion.div {...fadeInUp} className="space-y-4 md:mt-6">
            <div className="bg-cream p-6 border-t-4 border-teal rounded-card shadow-card">
              <strong className="text-xs text-teal uppercase tracking-wider font-bold block mb-1.5">Our Commitment to You</strong>
              <p className="text-muted text-xs leading-relaxed">Transparent, timely communication about your child's progress, wellbeing, and school life.</p>
            </div>

            <div className="bg-cream p-6 border-t-4 border-gold rounded-card shadow-card">
              <strong className="text-xs text-gold-ink uppercase tracking-wider font-bold block mb-1.5">Your Role</strong>
              <p className="text-muted text-xs leading-relaxed">Attend parent-teacher meetings, engage with school communications, and reinforce curiosity and values at home.</p>
            </div>

            <div className="bg-cream p-6 border-t-4 border-navy rounded-card shadow-card">
              <strong className="text-xs text-navy uppercase tracking-wider font-bold block mb-1.5">Together</strong>
              <p className="text-muted text-xs leading-relaxed">When school and home are aligned, children feel secure, motivated, and supported to do their finest work.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── SUPPORT SYSTEMS ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-cream border-t border-b border-bordercream">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            eyebrow="How We Keep You Connected"
            title="Support systems built for modern families"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {supportSystems.map((item) => (
              <motion.div
                key={item.title}
                {...fadeInUp}
                className="bg-white p-7 border border-bordercream rounded-card shadow-card flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-control bg-teal-light/60 flex items-center justify-center mb-4">
                    {item.icon}
                  </div>
                  <h3 className="font-serif-display text-lg font-bold text-navy mb-2">{item.title}</h3>
                  <p className="text-muted text-xs leading-relaxed mb-6">{item.desc}</p>
                </div>
                <span className="text-xs text-teal-dark font-semibold pt-3 border-t border-bordercream block">
                  {item.benefit}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ACADEMIC YEAR AT A GLANCE ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-offwhite">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            eyebrow="Academic Year at a Glance"
            title="What to expect through the year"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {terms.map((term) => (
              <motion.div
                key={term.title}
                {...fadeInUp}
                className={`p-7 bg-cream rounded-card border-t-4 shadow-card ${term.color}`}
              >
                <h3 className="text-xs font-bold uppercase tracking-wider text-navy border-b border-bordercream pb-4 mb-4">
                  {term.title}
                </h3>
                <ul className="space-y-3">
                  {term.items.map((item) => (
                    <li key={item} className="text-muted text-xs flex items-center gap-2.5 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold-ink shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS (Dark Band) ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-navy text-white">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            eyebrow="Parent Voices"
            theme="dark"
            title="In their own words"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testi) => (
              <motion.div
                key={testi.author}
                {...fadeInUp}
                className="bg-white/[0.04] border border-white/15 border-t-4 border-t-gold p-7 rounded-card flex flex-col justify-between"
              >
                <p className="text-white/85 text-sm leading-relaxed mb-6">
                  {testi.quote}
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-white/15">
                  <div className="w-9 h-9 rounded-full bg-gold text-navy font-serif font-bold text-xs flex items-center justify-center shrink-0">
                    {testi.initial}
                  </div>
                  <div>
                    <strong className="block text-white text-xs font-semibold">{testi.author}</strong>
                    <span className="text-white/70 text-xs block mt-0.5 tabular-figures">{testi.year}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PARENT FAQS ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-offwhite">
        <div className="max-w-3xl mx-auto">
          <SectionHeading
            eyebrow="Parent FAQs"
            title="Common questions from families"
          />

          <Accordion items={faqs} idPrefix="parents-faq" />
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <CTABand
        title="Have more questions?"
        description="Our admissions and parent relations team is always happy to help. Reach out anytime."
        actions={[
          { label: 'Contact Us', to: '/contact', variant: 'primary' },
          { label: 'Apply for Admission', to: '/admissions', variant: 'secondary' },
        ]}
      />
    </div>
  );
};

export default Parents;
