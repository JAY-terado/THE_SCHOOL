import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import CtaBand from '../components/CtaBand';
import EditorialPhoto from '../components/EditorialPhoto';
import { useGsapReveal } from '../hooks/useGsapReveal';
import SectionEyebrow from '../components/SectionEyebrow';

const About: React.FC = () => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useGsapReveal(pageRef);
  const values = [
    { icon: '/icons/excellence.svg', title: 'Excellence', desc: 'Striving for the highest standards in academics, character, creativity, and personal growth.' },
    { icon: '/icons/integrity.svg', title: 'Integrity', desc: 'Cultivating honesty, responsibility, and ethical behaviour in every child, every day.' },
    { icon: '/icons/curiosity.svg', title: 'Curiosity', desc: 'Inspiring children to question, explore, discover, and develop a lifelong love of learning.' },
    { icon: '/icons/compassion.svg', title: 'Compassion', desc: 'Encouraging empathy, kindness, inclusion, and genuine respect for every individual.' },
    { icon: '/icons/creativity.svg', title: 'Creativity', desc: 'Nurturing imagination, innovation, and the confidence to think independently.' },
    { icon: '/icons/resilience.svg', title: 'Resilience', desc: 'Teaching children to embrace challenges with courage, patience, and a growth mindset.' },
    { icon: '/icons/collaboration.svg', title: 'Collaboration', desc: 'Building communication skills and a spirit of community through teamwork and shared purpose.' },
    { icon: '/icons/holistic-growth.svg', title: 'Holistic Growth', desc: 'Equal focus on intellectual, emotional, physical, social, and creative development.' },
  ];

  const philosophy = [
    { num: '01', title: 'Child-Centered Learning', desc: 'No two minds are identical. We curate learning pathways that accelerate individual strengths rather than forcing uniform metrics.' },
    { num: '02', title: 'Experiential Education', desc: 'Learning happens through exploration, projects, interaction, and real-world experiences—not passive reception.' },
    { num: '03', title: 'Future-Ready Skills', desc: 'Critical thinking, communication, creativity, collaboration, and digital literacy are woven into every grade.' },
    { num: '04', title: 'Emotional Wellbeing', desc: 'A culture of emotional reassurance and psychological safety, instilling the composure necessary for bold intellectual risk.' },
    { num: '05', title: 'Values-Based Education', desc: 'Strong character and ethics are embedded into the curriculum and school culture—not added on.' },
    { num: '06', title: 'Innovation & Creativity', desc: 'Students are encouraged to experiment, create, and think independently in every subject and activity.' },
  ];

  return (
    <div ref={pageRef}>
      <PageHeader
        eyebrow="Who We Are"
        title="Beyond academic distinction—"
        titleAccent="shaping the complete individual"
        description="The heritage, philosophy, and foundational standards that guide The School of Excellence in Vasai West."
      />

      {/* ── WELCOME MESSAGE ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 md:pr-14 xl:px-8 bg-cream border-b border-bordercream">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div data-gsap="reveal" className="lg:col-span-7 space-y-5">
            <SectionEyebrow>Welcome Message</SectionEyebrow>
            <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-navy leading-[1.15]">
              Welcome to <span className="text-teal-dark font-normal">The School of Excellence</span>
            </h2>
            <p className="text-muted text-[15px] leading-relaxed">
              The School of Excellence is a forward-thinking Cambridge International (IGCSE) school in Vasai West, bringing a distinct standard to modern schooling. We pair computational and scientific inquiry with personal mentorship, athletic discipline, and global citizenship.
            </p>
            <p className="text-muted text-[15px] leading-relaxed">
              Conceived as an intentional sanctuary for young minds, TSE redefines contemporary education through thoughtful student pathways and purposeful infrastructure. Our institutional ethos comes alive through every classroom dialogue, laboratory experiment, and creative pursuit.
            </p>
          </div>

          <div data-gsap="stagger" className="lg:col-span-5 space-y-4">
            <div data-gsap="item" className="bg-white p-5 border border-bordercream border-l-4 border-l-gold rounded-xl">
              <h3 className="font-serif-display text-lg font-medium text-navy mb-1">
                Inquiry-Led Cambridge Pedagogy
              </h3>
              <p className="text-muted text-[13px] leading-relaxed">
                Cultivating analytical mastery, conceptual reasoning, and internationally recognized academic rigour.
              </p>
            </div>
            <div data-gsap="item" className="bg-white p-5 border border-bordercream border-l-4 border-l-teal rounded-xl">
              <h3 className="font-serif-display text-lg font-medium text-navy mb-1">
                Holistic Character &amp; Moral Grounding
              </h3>
              <p className="text-muted text-[13px] leading-relaxed">
                Instilling integrity, emotional maturity, and the ethical conviction to lead with empathy.
              </p>
            </div>
            <div data-gsap="item" className="bg-white p-5 border border-bordercream border-l-4 border-l-navy rounded-xl">
              <h3 className="font-serif-display text-lg font-medium text-navy mb-1">
                Intellectual &amp; Physical Mastery
              </h3>
              <p className="text-muted text-[13px] leading-relaxed">
                Balancing cognitive agility and STEAM innovation with sportsmanship and physical grit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── OUR STORY ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 md:pr-14 xl:px-8 bg-ivory">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div data-gsap="reveal" className="lg:col-span-7 space-y-5">
            <SectionEyebrow>Our Story</SectionEyebrow>
            <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-navy leading-[1.15]">
              A vision to <span className="text-teal-dark font-normal">redefine education</span>
            </h2>
            <p className="text-muted text-[15px] leading-relaxed">
              The School of Excellence is founded on a singular conviction: that true education must honour the complete individual—recognising not merely an academic trajectory, but a human being endowed with distinct intellect, character, and promise.
            </p>
            <p className="text-muted text-[15px] leading-relaxed">
              We begin with a fundamental question: what happens when an institution is intentionally calibrated around the scholar, rather than the constraints of rigid curricula?
            </p>
            <p className="text-muted text-[15px] leading-relaxed">
              The answer is The School of Excellence—an environment where artistic daring and mathematical rigour carry equal weight, and where every mentor understands the unique measure of every child.
            </p>
          </div>

          <div data-gsap="reveal" className="lg:col-span-5 space-y-4">
            <EditorialPhoto
              src="/campus/collaborative-studios.webp"
              alt="Senior students collaborating around architectural and environmental landscape plans"
              width={1200}
              height={900}
              aspectClass="aspect-[4/3]"
              objectPosition="object-top"
              caption="Collaborative studio inquiry: students reviewing landscape architecture models"
            />
            <div className="bg-navy text-white p-6 border-l-4 border-gold rounded-xl">
              <blockquote className="font-serif-display text-lg text-white/95 leading-relaxed mb-3">
                "We did not set out to build a great school. We set out to build a place where great children could grow—and the school followed."
              </blockquote>
              <cite className="not-italic text-xs text-gold font-medium block">
                The Founders · The School of Excellence
              </cite>
            </div>
          </div>
        </div>
      </section>

      {/* ── OUR MISSION ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 md:pr-14 xl:px-8 bg-navy text-white border-t border-b border-white/10">
        <div className="max-w-4xl mx-auto">
          <div data-gsap="reveal" className="space-y-6">
            <SectionEyebrow>Our Mission</SectionEyebrow>
            <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl font-medium text-white leading-[1.12]">
              To form thoughtful, courageous &amp;{' '}
              <span className="text-gold font-normal">principled human beings</span>
            </h2>

            <div className="bg-white/[0.04] border border-white/15 p-6 sm:p-10 rounded-2xl space-y-6">
              <p className="font-serif-display text-lg sm:text-xl text-white/90 leading-relaxed">
                The School of Excellence exists to form thoughtful, courageous and principled human beings. We begin with the child, weighing every decision against what serves their long-term flourishing. We pursue mastery over marks, cultivating scholars who question, reason and form independent judgment rather than merely excel within existing systems. We shape character as deliberately as intellect, safeguarding each child’s dignity and nurturing the curiosity and creative courage that original thought requires. In trusted partnership with families, we prepare our students not for a fixed world but for shifting ground, equipping them to think deeply, create boldly and lead responsibly, and to build lives defined by lasting purpose, integrity and meaningful contribution.
              </p>

              <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs">
                <span className="text-gold font-medium">
                  Institutional Mission · The School of Excellence
                </span>
                <span className="text-white/60">
                  Cambridge International (IGCSE) · Vasai West
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── OUR MASCOT ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 md:pr-14 xl:px-8 bg-ivory border-b border-bordercream">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div data-gsap="reveal" className="lg:col-span-4 flex justify-center">
            <div className="w-40 h-40 sm:w-48 sm:h-48 lg:w-56 lg:h-56 rounded-full bg-navy flex items-center justify-center p-6 sm:p-8 border-2 border-gold/80 ring-1 ring-gold/30 ring-offset-4 ring-offset-ivory">
              <img
                src="/brand/tse-emblem.webp"
                alt="The School of Excellence Torch and Laurel Crest"
                width={616}
                height={667}
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <div data-gsap="reveal" className="lg:col-span-8 space-y-5">
            <SectionEyebrow>Our Emblem</SectionEyebrow>
            <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-navy leading-[1.15]">
              Our Mascot — <span className="text-teal-dark font-normal">why we have chosen it</span>
            </h2>
            <p className="text-muted text-[15px] leading-relaxed">
              At The School of Excellence, our emblem embodies the eternal flame of wisdom, enlightened intellect, and steady resilience. Flanked by the classical laurel of academic distinction, it represents the transformative journey every scholar undertakes within our halls.
            </p>
            <p className="text-muted text-[15px] leading-relaxed">
              We chose this symbol because true education does not fill vessels—it lights fires. The torch is a sacred trust passed from mentor to scholar, illuminating curiosity, encouraging self-discipline, and inspiring young leaders to shape our world with courage and integrity.
            </p>
            <div className="pt-1">
              <Link
                to="/mascot"
                className="inline-flex items-center gap-2 text-sm font-medium text-navy hover:text-gold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-md"
              >
                <span>Meet The TSE Wolf</span>
                <ArrowRight size={15} strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── LEADERSHIP MESSAGES ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 md:pr-14 xl:px-8 bg-cream border-b border-bordercream">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-xl mb-12 space-y-3">
            <SectionEyebrow>Leadership Messages</SectionEyebrow>
            <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-navy leading-[1.15]">
              From our <span className="text-teal-dark font-normal">founders &amp; mentors</span>
            </h2>
          </div>

          <div data-gsap="stagger" className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div data-gsap="item" className="bg-navy text-white p-6 sm:p-8 rounded-2xl border-b-4 border-gold">
              <p className="font-serif-display text-base md:text-lg text-white/90 leading-relaxed mb-4">
                Education is not merely the acquisition of knowledge. It is the cultivation of character, the awakening of curiosity, and the building of courage. At The School of Excellence, we do not measure our success by the marks our students achieve—we measure it by the people they become.
              </p>
              <p className="font-serif-display text-base md:text-lg text-white/90 leading-relaxed mb-8">
                Our commitment to every family is this: your child will be seen, heard, supported, and challenged—every single day they walk through our doors.
              </p>
              <div className="border-t border-white/10 pt-4">
                <strong className="text-gold text-sm font-medium block">Dr. Sumeet Sharma</strong>
                <span className="text-xs text-white/60 block mt-0.5">Founder &amp; Managing Director</span>
              </div>
            </div>

            <div data-gsap="item" className="bg-white p-8 border border-bordercream rounded-2xl space-y-5">
              <h3 className="font-serif-display text-2xl font-medium text-navy">
                The Principal's Message
              </h3>
              <p className="text-muted text-sm leading-relaxed">
                At The School of Excellence, we believe that the purpose of education is not to prepare children for tests—it is to prepare them for life. Every programme we design, every activity we offer, and every interaction between teacher and student is guided by one question: does this help this child grow?
              </p>
              <p className="text-muted text-sm leading-relaxed">
                Our educators are mentors, guides, and trusted adults who inspire curiosity, model integrity, and celebrate each child's unique journey. We create an environment where it is safe to ask questions, make mistakes, take risks, and learn deeply.
              </p>
              <p className="text-muted text-sm leading-relaxed">
                I am honoured to lead this community of learners, families, and educators. Together, we are building something that matters.
              </p>
              <div className="bg-cream p-4 border-l-4 border-teal rounded-lg">
                <strong className="block text-navy text-sm font-medium">Mrs. Anuradha Sharma</strong>
                <span className="text-xs text-muted block mt-0.5">Principal, The School of Excellence</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOUNDATION: MISSION, VISION & VALUES ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 md:pr-14 xl:px-8 bg-ivory">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-xl mb-12 space-y-3">
            <SectionEyebrow>Our Foundation</SectionEyebrow>
            <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-navy leading-[1.15]">
              Mission, Vision &amp; <span className="text-teal-dark font-normal">Core Values</span>
            </h2>
          </div>

          <div data-gsap="stagger" className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            <div data-gsap="item" className="bg-navy text-white p-6 sm:p-8 rounded-2xl border-b-4 border-gold">
              <span className="text-xs text-gold font-medium block mb-3">Our Mission</span>
              <p className="font-serif-display text-lg md:text-xl text-white/95 leading-relaxed">
                To nurture confident, compassionate, and future-ready learners through experiential education, strong values, academic excellence, and holistic development in a safe and inspiring environment.
              </p>
            </div>

            <div data-gsap="item" className="bg-navy text-white p-6 sm:p-8 rounded-2xl border-b-4 border-gold">
              <span className="text-xs text-gold font-medium block mb-3">Our Vision</span>
              <p className="font-serif-display text-lg md:text-xl text-white/95 leading-relaxed">
                To become a leading institution that empowers children to think independently, lead responsibly, innovate fearlessly, and contribute meaningfully to the world.
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-bordercream/80">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <h3 className="font-serif-display text-3xl md:text-4xl font-medium text-navy leading-[1.15]">
                Core Values
              </h3>
              <p className="text-muted text-sm sm:text-[15px] leading-relaxed max-w-md md:text-right">
                Eight enduring standards that define our culture, scholarship, and community.
              </p>
            </div>

            <div data-gsap="stagger" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {values.map((val) => (
                <div
                  key={val.title}
                  data-gsap="item"
                  className="group relative bg-cream/60 hover:bg-cream p-5 sm:p-6 xl:p-7 border border-bordercream hover:border-gold/70 rounded-2xl shadow-[0_1px_2px_rgb(var(--navy-rgb)/0.03)] hover:shadow-[0_12px_28px_rgb(var(--navy-rgb)/0.07)] hover:-translate-y-0.5 transition-[background-color,border-color,box-shadow,transform] duration-300 ease-smooth flex flex-col justify-between overflow-hidden motion-reduce:transition-none motion-reduce:transform-none"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gold origin-left scale-x-0 transition-transform duration-300 ease-smooth group-hover:scale-x-100 motion-reduce:transition-none"
                  />
                  <div>
                    <div className="mb-5">
                      <img
                        src={val.icon}
                        alt=""
                        aria-hidden="true"
                        width={48}
                        height={48}
                        className="w-12 h-12 rounded-full ring-1 ring-gold/35 shadow-[0_2px_8px_rgb(var(--navy-rgb)/0.04)] transition-transform duration-300 ease-smooth group-hover:scale-105 motion-reduce:transition-none motion-reduce:transform-none"
                      />
                    </div>
                    <h4 className="font-serif-display text-xl xl:text-2xl font-medium text-navy leading-[1.15] mb-2.5">
                      {val.title}
                    </h4>
                    <p className="text-muted text-[13.5px] leading-relaxed">{val.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── EDUCATIONAL PHILOSOPHY ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 md:pr-14 xl:px-8 bg-navy text-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl space-y-3">
              <SectionEyebrow>Educational Philosophy</SectionEyebrow>
              <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-white leading-[1.15]">
                Every child has unique potential
              </h2>
              <p className="text-white/70 text-sm leading-relaxed">
                Children flourish when they are heard, encouraged, challenged, inspired, and emotionally secure.
              </p>
            </div>
            <Link
              to="/academics"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-gold text-navy font-medium text-sm hover:bg-gold/90 transition-colors duration-150 self-start md:self-auto shrink-0"
            >
              <span>Explore Academic Programmes</span>
              <ArrowRight size={16} strokeWidth={1.5} />
            </Link>
          </div>

          <div data-gsap="stagger" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {philosophy.map((item) => (
              <div
                key={item.num}
                data-gsap="item"
                className="p-6 border border-white/10 bg-white/[0.03] hover:border-gold/40 transition-colors duration-150 rounded-xl"
              >
                <span className="block font-mono text-sm text-gold tabular-nums mb-3">{item.num}</span>
                <h3 className="font-serif-display text-xl font-medium text-white mb-2">{item.title}</h3>
                <p className="text-white/70 text-[13px] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        surface="cream"
        title="Ready to visit our campus?"
        description="Schedule a guided tour and meet our team. We would be glad to show you how learning comes alive here."
        primaryAction={{ label: 'Book a Campus Tour', to: '/contact' }}
        secondaryAction={{ label: 'Apply for Admission', to: '/admissions' }}
      />
    </div>
  );
};

export default About;
