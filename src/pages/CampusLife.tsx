import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Speech, Palette, Music, Terminal, Leaf, Camera, BookOpen, Heart } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import SectionHeading from '../components/ui/SectionHeading';
import CTABand from '../components/ui/CTABand';
import { fadeInUp } from '../components/ui/motionTokens';

const CampusLife: React.FC = () => {
  const clubs = [
    {
      icon: <Cpu size={20} strokeWidth={1.5} className="text-gold-light" aria-hidden="true" />,
      title: 'Robotics & STEM Club',
      desc: 'Build, code, and compete. Students design robots, participate in inter-school challenges, and explore engineering principles through hands-on making.',
    },
    {
      icon: <Speech size={20} strokeWidth={1.5} className="text-gold-light" aria-hidden="true" />,
      title: 'Debate & MUN',
      desc: 'Public speaking, argumentation, and global perspective. Our debaters regularly compete at district and national Model United Nations conferences.',
    },
    {
      icon: <Palette size={20} strokeWidth={1.5} className="text-gold-light" aria-hidden="true" />,
      title: 'Visual Arts Club',
      desc: 'Painting, sculpture, photography, and digital art. Students exhibit their work at our annual Art Showcase attended by families and community guests.',
    },
    {
      icon: <Music size={20} strokeWidth={1.5} className="text-gold-light" aria-hidden="true" />,
      title: 'Dance Academy',
      desc: 'Classical, folk, and contemporary choreography. Our troupe performs at school celebrations and inter-school cultural festivals.',
    },
    {
      icon: <Terminal size={20} strokeWidth={1.5} className="text-gold-light" aria-hidden="true" />,
      title: 'Coding & Innovation Club',
      desc: 'App development, game design, and applied computing. Students build projects in Python and JavaScript that solve tangible everyday problems.',
    },
    {
      icon: <Leaf size={20} strokeWidth={1.5} className="text-gold-light" aria-hidden="true" />,
      title: 'Eco & Sustainability Club',
      desc: 'Environmental stewardship, composting, waste reduction, and campus biodiversity initiatives led by our student eco ambassadors.',
    },
    {
      icon: <Camera size={20} strokeWidth={1.5} className="text-gold-light" aria-hidden="true" />,
      title: 'Photography & Media Club',
      desc: 'Visual storytelling, editing, and campus journalism. Members curate the school chronicle and student editorial dispatches.',
    },
    {
      icon: <BookOpen size={20} strokeWidth={1.5} className="text-gold-light" aria-hidden="true" />,
      title: 'Literature & Creative Writing',
      desc: 'Poetry circles, short story workshops, and a student-edited literary journal for learners who discover their voice through words.',
    },
    {
      icon: <Heart size={20} strokeWidth={1.5} className="text-gold-light" aria-hidden="true" />,
      title: 'Community Service',
      desc: 'Outreach programmes, community drives, and local partnerships that translate empathy into meaningful civic responsibility.',
    },
  ];

  const events = [
    {
      title: 'Annual Day & Cultural Fest',
      desc: 'Our grandest celebration of the year — performances, exhibitions, awards, and the spirit of our entire school community on full display.',
      color: 'border-gold',
    },
    {
      title: 'Science & Innovation Exhibition',
      desc: 'Students present original experiments, inventions, and research inquiries to parents, educators, and invited industry mentors.',
      color: 'border-teal',
    },
    {
      title: 'Sports Day',
      desc: 'A full-day celebration of athletic achievement, house spirit, and fair play — from track finals to team relays and inter-house championships.',
      color: 'border-navy',
    },
    {
      title: 'Early Years Celebration Day',
      desc: 'A joyful showcase for our youngest learners featuring theme-based discovery stations, storytelling, and family participation.',
      color: 'border-orange-500',
    },
    {
      title: 'Leadership Camp & Retreat',
      desc: 'Outbound leadership experiences for Middle and Secondary scholars focused on teamwork, resilience, and independent judgement.',
      color: 'border-gold',
    },
    {
      title: 'Graduation Ceremony',
      desc: 'A dignified send-off honouring our Grade 12 graduates as they step into university and the wider world.',
      color: 'border-teal',
    },
  ];

  return (
    <div>
      <PageHeader
        breadcrumb="Campus Life"
        eyebrow="Life at TSE"
        title={
          <>
            Where every day is<br />
            <span className="italic text-gold-light font-normal">an adventure in learning</span>
          </>
        }
        subtitle="From robotics clubs to annual celebrations, campus life at The School of Excellence is vibrant, purposeful, and joyful."
      />

      {/* ── CO-CURRICULAR CLUBS ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-offwhite">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            eyebrow="Beyond the Classroom"
            title="Activities that shape the whole child"
            subtitle="At TSE, co-curricular clubs are integral to how we develop confident, well-rounded human beings — every club and programme carries clear developmental intent."
          />

          <h3 className="font-serif-display text-xl font-bold text-navy mb-6">Student Clubs &amp; Programmes</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {clubs.map((club) => (
              <motion.div
                key={club.title}
                {...fadeInUp}
                className="bg-navy text-white p-7 border-b-[3px] border-gold rounded-card shadow-card flex flex-col"
              >
                <div className="mb-4 w-10 h-10 rounded-control bg-white/10 flex items-center justify-center">
                  {club.icon}
                </div>
                <h4 className="font-serif-display text-lg font-bold text-white mb-2">{club.title}</h4>
                <p className="text-white/75 text-xs leading-relaxed">{club.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ANNUAL EVENTS CALENDAR ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-cream border-t border-b border-bordercream" id="events">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            eyebrow="Annual Events Calendar"
            title="Celebrations that build community"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {events.map((evt) => (
              <motion.div
                key={evt.title}
                {...fadeInUp}
                className={`bg-white p-6 md:p-8 border-l-4 rounded-card shadow-card flex flex-col justify-center ${evt.color}`}
              >
                <h3 className="font-serif-display text-lg font-bold text-navy mb-2">{evt.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{evt.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STUDENT LEADERSHIP ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-offwhite">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
          <motion.div {...fadeInUp} className="space-y-5">
            <SectionHeading
              eyebrow="Student Leadership"
              align="left"
              className="!mb-4"
              title={
                <>
                  We develop leaders,<br />
                  <span className="italic text-teal font-normal">not just achievers</span>
                </>
              }
            />
            <p className="text-muted text-sm md:text-[15px] leading-relaxed">
              Leadership at TSE isn't reserved for the top of the class — it's cultivated in every child through opportunities to serve, speak, decide, and inspire others.
            </p>
            <p className="text-muted text-sm md:text-[15px] leading-relaxed">
              Our Student Council, elected by peers from Grades 5–12, governs student affairs, organises events, and acts as the voice of the student body in school decision-making.
            </p>
            <p className="text-muted text-sm md:text-[15px] leading-relaxed">
              Public speaking programmes, debate competitions, community service projects, and peer mentoring roles give every student a pathway to grow as a leader in their own unique way.
            </p>
          </motion.div>

          <motion.div {...fadeInUp} className="space-y-4 md:mt-6">
            <div className="bg-navy text-white p-6 border-l-4 border-gold rounded-card shadow-card">
              <h3 className="font-serif-display text-base font-bold text-gold-light mb-1.5">Student Council</h3>
              <p className="text-white/75 text-xs leading-relaxed">
                Elected leadership body representing all grades — organising events, voicing student perspectives, and developing real governance skills.
              </p>
            </div>

            <div className="bg-teal text-white p-6 border-l-4 border-white/50 rounded-card shadow-card">
              <h3 className="font-serif-display text-base font-bold text-white mb-1.5">House System</h3>
              <p className="text-white/90 text-xs leading-relaxed">
                Four houses (Tagore, Ashoka, Radhakrishnan, Raman) foster team spirit, healthy competition, and belonging across grade levels.
              </p>
            </div>

            <div className="bg-cream p-6 border-l-4 border-navy rounded-card shadow-card border border-bordercream">
              <h3 className="font-serif-display text-base font-bold text-navy mb-1.5">Peer Mentoring</h3>
              <p className="text-muted text-xs leading-relaxed">
                Senior students mentor juniors in academics, campus navigation, and emotional adjustment — building empathy and shared responsibility.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <CTABand
        title="Ready to be part of this community?"
        description="Bring your child into a campus where every day has meaning and every child matters."
        actions={[
          { label: 'Apply for Admission', to: '/admissions', variant: 'primary' },
          { label: 'Book a Campus Tour', to: '/contact', variant: 'secondary' },
        ]}
      />
    </div>
  );
};

export default CampusLife;
