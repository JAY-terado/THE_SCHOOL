import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageHeader from '../components/ui/PageHeader';
import SectionHeading from '../components/ui/SectionHeading';
import CTABand from '../components/ui/CTABand';
import { fadeInUp } from '../components/ui/motionTokens';

const About: React.FC = () => {
  const values = [
    { num: '01', title: 'Excellence', desc: 'Striving for the highest standards in academics, character, creativity, and personal growth.' },
    { num: '02', title: 'Integrity', desc: 'Cultivating honesty, responsibility, and ethical behaviour in every child, every day.' },
    { num: '03', title: 'Curiosity', desc: 'Inspiring children to question, explore, discover, and develop a lifelong love of learning.' },
    { num: '04', title: 'Compassion', desc: 'Encouraging empathy, kindness, inclusion, and genuine respect for every individual.' },
    { num: '05', title: 'Creativity', desc: 'Nurturing imagination, innovation, and the confidence to think independently.' },
    { num: '06', title: 'Resilience', desc: 'Teaching children to embrace challenges with courage, patience, and a growth mindset.' },
    { num: '07', title: 'Collaboration', desc: 'Building communication skills and a spirit of community through teamwork and shared purpose.' },
    { num: '08', title: 'Holistic Growth', desc: 'Equal focus on intellectual, emotional, physical, social, and creative development.' },
  ];

  const philosophy = [
    { num: '01', title: 'Child-Centered Learning', desc: 'No two minds are identical. We curate learning pathways that accelerate individual strengths rather than forcing uniform metrics.' },
    { num: '02', title: 'Experiential Education', desc: 'Learning happens through exploration, projects, interaction, and real-world experiences — not passive reception.' },
    { num: '03', title: 'Future-Ready Skills', desc: 'Critical thinking, communication, creativity, collaboration, and digital literacy are woven into every grade.' },
    { num: '04', title: 'Emotional Wellbeing', desc: 'A culture of profound emotional reassurance and psychological safety, instilling the inner composure necessary for bold intellectual risk.' },
    { num: '05', title: 'Values-Based Education', desc: 'Strong character and ethics are embedded into the curriculum and school culture — not added on.' },
    { num: '06', title: 'Innovation & Creativity', desc: 'Students are encouraged to experiment, create, and think independently in every subject and activity.' },
  ];

  const pillars = [
    {
      accent: 'border-gold',
      title: 'Inquiry-Led Cambridge Pedagogy',
      desc: 'Cultivating analytical mastery, deep conceptual reasoning, and internationally recognised academic rigor.',
    },
    {
      accent: 'border-teal',
      title: 'Holistic Character and Moral Grounding',
      desc: 'Instilling integrity, emotional maturity, and the ethical conviction to lead with empathy.',
    },
    {
      accent: 'border-navy',
      title: 'Advanced Intellectual and Physical Mastery',
      desc: 'Balancing cognitive agility and STEM innovation with elite sportsmanship and physical grit.',
    },
  ];

  return (
    <div>
      <PageHeader
        breadcrumb="About Us"
        eyebrow="Who We Are"
        title={
          <>
            Beyond academic distinction —<br />
            <span className="italic text-gold-light font-normal">shaping the complete individual</span>
          </>
        }
        subtitle="The heritage, philosophy, and foundational standards that guide The School of Excellence."
      />

      {/* ── WELCOME MESSAGE ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-cream border-b border-bordercream">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          <motion.div {...fadeInUp} className="md:col-span-7 space-y-5">
            <SectionHeading
              eyebrow="Welcome Message"
              align="left"
              className="!mb-4"
              title={
                <>
                  Welcome to<br />
                  <span className="italic text-teal font-normal">The School of Excellence</span>
                </>
              }
            />
            <p className="text-muted text-sm md:text-[15px] leading-relaxed">
              The School of Excellence is a forward-thinking Cambridge International (IGCSE) school in Vasai West, bringing a distinct, world-class standard to modern schooling. We pair advanced computational and scientific inquiry with profound personal mentorship, athletic discipline, and global citizenship.
            </p>
            <p className="text-muted text-sm md:text-[15px] leading-relaxed">
              Conceived as an intentional sanctuary for young minds, TSE redefines contemporary education through bespoke student pathways and world-standard infrastructure. Our institutional ethos comes alive through every classroom dialogue, laboratory experiment, and creative pursuit.
            </p>
          </motion.div>

          <motion.div {...fadeInUp} className="md:col-span-5 space-y-4">
            {pillars.map((item) => (
              <div key={item.title} className={`bg-white p-5 border-l-4 ${item.accent} rounded-card shadow-card`}>
                <h3 className="font-serif-display text-base font-bold text-navy mb-1">{item.title}</h3>
                <p className="text-muted text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── OUR STORY ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-offwhite">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center">
          <motion.div {...fadeInUp} className="space-y-5">
            <SectionHeading
              eyebrow="Our Story"
              align="left"
              className="!mb-4"
              title={
                <>
                  A vision to<br />
                  <span className="italic text-teal font-normal">redefine education</span>
                </>
              }
            />
            <p className="text-muted text-sm md:text-[15px] leading-relaxed">
              The School of Excellence is founded on a singular conviction: that true education must honour the complete individual — recognising not merely an academic trajectory, but a human being endowed with distinct intellect, character, and promise.
            </p>
            <p className="text-muted text-sm md:text-[15px] leading-relaxed">
              We begin with a fundamental question: what happens when an institution is intentionally calibrated around the scholar, rather than the constraints of standardised metrics and rigid curricula?
            </p>
            <p className="text-muted text-sm md:text-[15px] leading-relaxed">
              The answer is The School of Excellence. Designed as a sanctuary of uncompromising scholarship and authentic pastoral care — an environment where artistic daring and mathematical rigor carry equal weight, and where every mentor understands the unique measure of every child.
            </p>
          </motion.div>

          <motion.div {...fadeInUp} className="bg-navy text-white p-8 md:p-10 border-l-4 border-gold rounded-card shadow-elevated relative">
            <span aria-hidden="true" className="absolute top-3 right-6 text-5xl text-gold/20 font-serif select-none pointer-events-none">
              “
            </span>
            <blockquote className="font-serif-display text-lg md:text-xl text-white/95 leading-relaxed mb-6 relative z-10">
              "We did not set out to build a great school. We set out to build a place where great children could grow — and the school followed."
            </blockquote>
            <cite className="not-italic text-xs text-gold-light font-semibold uppercase tracking-wider block">
              — The Founders, The School of Excellence
            </cite>
          </motion.div>
        </div>
      </section>

      {/* ── OUR MISSION (110 words) ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-navy text-white border-t border-b border-gold/20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div {...fadeInUp} className="space-y-6">
            <span className="inline-block bg-gold/15 border border-gold/30 text-gold-light text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-control">
              Our Mission
            </span>

            <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
              To form thoughtful, courageous &amp;<br />
              <span className="italic text-gold-light font-normal">principled human beings</span>
            </h2>

            <div className="bg-white/[0.04] border border-gold/30 p-8 sm:p-10 md:p-12 rounded-card relative mt-6 text-left">
              <span aria-hidden="true" className="absolute top-4 left-7 text-5xl text-gold/25 font-serif select-none pointer-events-none">
                “
              </span>
              <p className="font-serif-display text-lg sm:text-xl text-white/95 leading-[1.7] relative z-10">
                The School of Excellence exists to form thoughtful, courageous and principled human beings. We begin with the child, weighing every decision against what serves their long-term flourishing. We pursue mastery over marks, cultivating scholars who question, reason and form independent judgment rather than merely excel within existing systems. We shape character as deliberately as intellect, safeguarding each child’s dignity and nurturing the curiosity and creative courage that original thought requires. In trusted partnership with families, we prepare our students not for a fixed world but for shifting ground, equipping them to think deeply, create boldly and lead responsibly, and to build lives defined by lasting purpose, integrity and meaningful contribution.
              </p>

              <div className="mt-8 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-xs">
                <span className="text-gold-light uppercase tracking-widest font-semibold">
                  Institutional Mission · The School of Excellence
                </span>
                <span className="text-white/70">
                  Cambridge International (IGCSE) · Vasai West
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── OUR MASCOT (THE WOLF) ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-offwhite">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          <motion.div {...fadeInUp} className="md:col-span-4 flex justify-center">
            <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-navy flex items-center justify-center p-6 border-4 border-gold shadow-elevated">
              <img
                src="/logo.png"
                alt="The Wolf — Mascot of The School of Excellence"
                className="w-full h-full object-contain"
              />
            </div>
          </motion.div>

          <motion.div {...fadeInUp} className="md:col-span-8 space-y-5">
            <SectionHeading
              eyebrow="Our Mascot"
              align="left"
              className="!mb-3"
              title={
                <>
                  Our Mascot —<br />
                  <span className="italic text-teal font-normal">Why we have chosen it</span>
                </>
              }
            />
            <p className="text-muted text-sm md:text-[15px] leading-relaxed">
              Our mascot, the wolf, embodies the spirit of The School of Excellence. Intelligent, observant and fiercely loyal to its pack, the wolf represents strength guided by character, independence rooted in belonging, and leadership grounded in responsibility.
            </p>
            <p className="text-muted text-sm md:text-[15px] leading-relaxed">
              Like our scholars, it moves with purpose across changing terrain, calm, courageous and thoughtful. In the wolf, we see the child we hope to nurture: a confident thinker who stands tall, walks together, and leads with integrity.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── PRINCIPAL'S MESSAGE ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-cream border-t border-b border-bordercream">
        <div className="max-w-3xl mx-auto">
          <SectionHeading
            eyebrow="Leadership Message"
            className="!mb-10"
            title={
              <>
                The Principal's <span className="italic text-teal font-normal">Message</span>
              </>
            }
          />

          <motion.div {...fadeInUp} className="bg-white p-8 sm:p-12 border border-bordercream rounded-card shadow-card space-y-5">
            <p className="text-muted text-sm md:text-base leading-relaxed">
              At The School of Excellence, we believe that the purpose of education is not to prepare children for tests — it is to prepare them for life. Every programme we design, every activity we offer, every interaction between teacher and student is guided by one question: does this help this child grow?
            </p>
            <p className="text-muted text-sm md:text-base leading-relaxed">
              Our educators are not merely instructors. They are mentors, guides, and trusted adults who inspire curiosity, model integrity, and celebrate each child's unique journey. We create an environment where it is safe to ask questions, make mistakes, take risks, and — above all — learn.
            </p>
            <p className="text-muted text-sm md:text-base leading-relaxed">
              I am honoured to lead this community of learners, families, and educators. Together, we are building something that matters.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── CORE VALUES ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-offwhite">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            eyebrow="Our Foundation"
            title={
              <>
                Our Core <span className="italic text-teal font-normal">Values</span>
              </>
            }
            subtitle="Eight enduring standards that define our culture, scholarship, and community."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
            {values.map((val) => (
              <motion.div
                key={val.num}
                {...fadeInUp}
                className="bg-cream p-6 border-t-[3px] border-gold rounded-card text-center shadow-card"
              >
                <span className="font-serif-display text-2xl text-gold-ink font-bold block mb-2 tabular-figures">
                  {val.num}
                </span>
                <h3 className="font-serif-display text-lg font-bold text-navy mb-2">{val.title}</h3>
                <p className="text-muted text-xs leading-relaxed">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EDUCATIONAL PHILOSOPHY ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-navy text-white">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            eyebrow="Educational Philosophy"
            theme="dark"
            title="Every child has unique potential"
            subtitle="Children flourish when they are heard, encouraged, challenged, inspired, and emotionally secure. Our learning framework is built on six foundational principles."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {philosophy.map((item) => (
              <motion.div
                key={item.num}
                {...fadeInUp}
                className="p-6 border border-white/15 bg-white/[0.04] hover:border-gold/50 transition-colors duration-200 rounded-card"
              >
                <span className="block font-serif-display text-2xl text-gold-light/70 font-bold mb-3 leading-none tabular-figures">
                  {item.num}
                </span>
                <h3 className="font-serif-display text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-white/75 text-xs leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/academics"
              className="inline-block bg-gold text-navy font-semibold text-xs uppercase tracking-wider px-7 py-3.5 rounded-control hover:bg-gold-light shadow-card transition-colors duration-200"
            >
              Explore Our Academic Programmes
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <CTABand
        title="Ready to visit our campus?"
        description="Schedule a guided tour and meet our team. We'd love to show you what learning looks like here."
        actions={[
          { label: 'Book a Campus Tour', to: '/contact', variant: 'primary' },
          { label: 'Apply for Admission', to: '/admissions', variant: 'secondary' },
        ]}
      />
    </div>
  );
};

export default About;
