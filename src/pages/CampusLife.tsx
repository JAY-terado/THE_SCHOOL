import React, { useRef } from 'react';
import {
  Cpu,
  Speech,
  Palette,
  Music,
  Terminal,
  Leaf,
  Camera,
  BookOpen,
  Droplets,
  Heart,
  School,
  ShieldCheck,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import CtaBand from '../components/CtaBand';
import EditorialPhoto from '../components/EditorialPhoto';
import { useGsapReveal } from '../hooks/useGsapReveal';
import SectionEyebrow from '../components/SectionEyebrow';
import MascotCompanion from '../components/MascotCompanion';

const CampusLife: React.FC = () => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useGsapReveal(pageRef);
  const safetyStandards = [
    { icon: ShieldCheck, name: '24/7 CCTV & Guards', desc: 'Continuous surveillance of corridors, playgrounds, and school gates by trained security staff.' },
    { icon: Heart, name: 'Infirmary & Nurse', desc: 'Equipped medical room with a registered nurse, first aid, oxygen, and emergency ambulance tie-up.' },
    { icon: Droplets, name: 'RO Water & Hygiene', desc: 'Multi-stage RO purification plants for drinking water, and classroom sanitisation twice daily.' },
    { icon: School, name: 'Eco-Friendly & Safe', desc: 'Solar panels, low-VOC wall paint, and rounded child-safe furniture edges across all grades.' },
  ];

  const clubs = [
    {
      icon: Cpu,
      title: 'Robotics & STEAM Club',
      desc: 'Build, code, and compete. Students design robots, participate in inter-school challenges, and explore engineering through hands-on making.',
    },
    {
      icon: Speech,
      title: 'Debate & MUN',
      desc: 'Public speaking, argumentation, and global perspective. Our debaters compete at district and national Model United Nations conferences.',
    },
    {
      icon: Palette,
      title: 'Visual Arts Club',
      desc: 'Painting, sculpture, photography, and digital art. Students exhibit their work at our annual Art Showcase attended by parents and guests.',
    },
    {
      icon: Music,
      title: 'Dance Academy',
      desc: 'Classical, folk, and contemporary forms. Our dance troupe performs at school celebrations and inter-school competitions.',
    },
    {
      icon: Terminal,
      title: 'Coding & Innovation Club',
      desc: 'App development, game design, and AI projects. Students learn Python and JavaScript and build working digital projects.',
    },
    {
      icon: Leaf,
      title: 'Eco & Sustainability Club',
      desc: 'Environmental stewardship, composting, waste reduction, and green campus initiatives led by student eco ambassadors.',
    },
    {
      icon: Camera,
      title: 'Photography & Media Club',
      desc: 'Storytelling through images, video editing, and school journalism. Members produce the TSE newsletter and campus chronicles.',
    },
    {
      icon: BookOpen,
      title: 'Literature & Creative Writing',
      desc: 'Poetry readings, short fiction, and a student-published literary magazine for learners who find their voice through words.',
    },
    {
      icon: Heart,
      title: 'Community Service',
      desc: 'Outreach programmes, elderly care visits, environmental clean-ups, and community drives that turn empathy into action.',
    },
  ];

  const events = [
    {
      title: 'Annual Day & Cultural Fest',
      desc: 'Our grandest celebration of the year—performances, exhibitions, awards, and the spirit of our entire school community on display.',
      accent: 'border-l-gold',
    },
    {
      title: 'Science & Innovation Exhibition',
      desc: 'Students present original experiments, inventions, and research projects to parents, educators, and invited guests.',
      accent: 'border-l-teal',
    },
    {
      title: 'Sports Day',
      desc: 'A full-day celebration of athletic achievement, house spirit, and healthy competition—from track events to team relays.',
      accent: 'border-l-navy',
    },
    {
      title: 'Early Years Celebration Day',
      desc: 'A warm day for our youngest learners—theme-based activities, parent participation, storytelling, and creative showcases.',
      accent: 'border-l-gold',
    },
    {
      title: 'Leadership Camp & Retreat',
      desc: 'Outbound leadership experiences for Middle and Secondary students—team-building, resilience challenges, and lasting camaraderie.',
      accent: 'border-l-gold',
    },
    {
      title: 'Graduation Ceremony',
      desc: 'A dignified send-off for our Grade 12 graduates—honouring their growth and launching them confidently into their next chapter.',
      accent: 'border-l-teal',
    },
  ];

  return (
    <div ref={pageRef}>
      <PageHeader
        eyebrow="Life at TSE"
        title="Where every day is"
        titleAccent="an adventure in learning"
        description="From robotics clubs to annual celebrations, campus life at The School of Excellence is vibrant, purposeful, and full of joy."
        bannerImage="/TSE-Hero-Banners(1)/heroes/campus-life.webp"
        bannerAlt="Smiling students running together on the sunlit athletics track"
        bannerPosition="object-[center_20%]"
      />

      {/* ── CO-CURRICULAR CLUBS ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-ivory">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-14">
            <div className="lg:col-span-6 space-y-3">
              <SectionEyebrow>Beyond the Classroom</SectionEyebrow>
              <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-navy leading-[1.15]">
                Activities that shape the whole child
              </h2>
              <p className="text-muted text-[15px] leading-relaxed">
                At TSE, co-curricular activities are integral to how we develop confident, well-rounded human beings. Every club and programme is designed with developmental purpose.
              </p>
            </div>
            <div className="lg:col-span-6">
              <EditorialPhoto
                src="/pages/campus-life.webp"
                alt="Students smiling and conversing together outdoors on sunlit campus steps"
                width={1536}
                height={1024}
                aspectClass="aspect-[3/2]"
                objectPosition="object-top"
                caption="Student community across houses, clubs, and peer mentoring cohorts"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <h3 className="font-serif-display text-2xl font-medium text-navy">
              Student Clubs &amp; Programmes
            </h3>
            <MascotCompanion id="drawing" size="sm" animate="settle" />
          </div>

          <div data-gsap="stagger" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {clubs.map((club) => {
              const Icon = club.icon;
              return (
                <div
                  key={club.title}
                  data-gsap="item"
                  className="bg-navy text-white p-6 border border-white/10 border-b-[3px] border-b-gold rounded-xl hover:border-gold/50 transition-colors duration-150"
                >
                  <div className="mb-4 w-10 h-10 rounded-lg bg-white/10 text-gold flex items-center justify-center">
                    <Icon size={18} strokeWidth={1.5} />
                  </div>
                  <h4 className="font-serif-display text-xl font-medium text-white mb-2">
                    {club.title}
                  </h4>
                  <p className="text-white/70 text-[13px] leading-relaxed">{club.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── ANNUAL EVENTS CALENDAR ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-cream border-t border-b border-bordercream" id="events">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
            <div className="lg:col-span-6 space-y-3">
              <SectionEyebrow>Annual Events Calendar</SectionEyebrow>
              <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-navy leading-[1.15]">
                Celebrations that build community
              </h2>
              <p className="text-muted text-[15px] leading-relaxed">
                From cultural performances in our acoustic auditorium to inter-house sports and exhibitions, school traditions unite learners, faculty, and families throughout the year.
              </p>
            </div>
            <div className="lg:col-span-6">
              <EditorialPhoto
                src="/campus/auditorium.webp"
                alt="Students performing a classical music concert before peers in the campus auditorium"
                width={1200}
                height={900}
                aspectClass="aspect-[4/3]"
                objectPosition="object-center"
                caption="Classical music ensemble performing at the TSE Auditorium"
              />
            </div>
          </div>

          <div data-gsap="stagger" className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {events.map((evt) => (
              <div
                key={evt.title}
                data-gsap="item"
                className={`bg-white p-6 md:p-7 border border-bordercream border-l-4 ${evt.accent} rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.04)]`}
              >
                <h3 className="font-serif-display text-xl font-medium text-navy mb-2">{evt.title}</h3>
                <p className="text-muted text-[13px] leading-relaxed">{evt.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STUDENT LEADERSHIP ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-ivory">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div data-gsap="reveal" className="lg:col-span-6 space-y-5">
            <SectionEyebrow>Student Leadership</SectionEyebrow>
            <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-navy leading-[1.15]">
              We develop leaders, <span className="text-teal-dark font-normal">not just achievers</span>
            </h2>
            <p className="text-muted text-[15px] leading-relaxed">
              Leadership at TSE isn't reserved for the top of the class—it is cultivated in every child through opportunities to serve, speak, decide, and inspire others.
            </p>
            <p className="text-muted text-[15px] leading-relaxed">
              Our Student Council, elected by peers from a very early age, governs student affairs, organises events, and acts as the voice of the student body in school decision-making.
            </p>
            <p className="text-muted text-[15px] leading-relaxed">
              Public speaking programmes, debate competitions, community service projects, and peer mentoring roles give every student a pathway to grow as a leader.
            </p>
            <MascotCompanion
              id="mentoring"
              variant="callout"
              size="sm"
              title="One Pack, Every Grade"
              message="Older students read with, welcome, and guide younger peers—building empathy alongside leadership."
              animate="settle"
            />
          </div>

          <div data-gsap="stagger" className="lg:col-span-6 space-y-4">
            <div data-gsap="item" className="bg-navy text-white p-6 border-l-4 border-gold rounded-xl">
              <h3 className="font-serif-display text-xl font-medium text-gold mb-1.5">
                Student Council
              </h3>
              <p className="text-white/75 text-[13px] leading-relaxed">
                Elected leadership body representing all grades—organising events, voicing student concerns, and developing governance skills.
              </p>
            </div>

            <div data-gsap="item" className="bg-navy text-white p-6 border-l-4 border-gold rounded-xl">
              <h3 className="font-serif-display text-xl font-medium text-white mb-1.5">
                House System
              </h3>
              <p className="text-white/85 text-[13px] leading-relaxed">
                Four houses — Alpha, Omega, Sigma & Delta — brings students together accross grade level, nuturing as spirit of unity, teamwork, leadership and healthy competition foster team spirit, healthy competition, and belonging across grade boundaries.
              </p>
            </div>

            <div data-gsap="item" className="bg-cream p-6 border border-bordercream border-l-4 border-l-navy rounded-xl">
              <h3 className="font-serif-display text-xl font-medium text-navy mb-1.5">
                Peer Mentoring
              </h3>
              <p className="text-muted text-[13px] leading-relaxed">
                Senior students mentor juniors in academics, campus navigation, and emotional adjustment—building empathy and responsibility.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SAFETY & HYGIENE STANDARDS ── */}
      <section
        id="safety"
        className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-cream border-t border-bordercream"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
            <div className="lg:col-span-6 space-y-3">
              <SectionEyebrow>Safe &amp; Secure Campus</SectionEyebrow>
              <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-navy leading-[1.15]">
                Safety and hygiene standards
              </h2>
              <p className="text-muted text-[15px] leading-relaxed">
                Before learning can happen, comfort and safety must be certain. We maintain strict protocols and a dedicated on-campus infirmary so every student remains healthy and protected.
              </p>
            </div>
            <div className="lg:col-span-6">
              <EditorialPhoto
                src="/campus/medical-room.webp"
                alt="School nurse tending carefully to a young student inside the sunlit campus medical room"
                width={1200}
                height={900}
                aspectClass="aspect-[4/3]"
                objectPosition="object-top"
                caption="On-campus infirmary staffed by a qualified nurse during all school hours"
              />
            </div>
          </div>

          <div data-gsap="stagger" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {safetyStandards.map((std) => {
              const Icon = std.icon;
              return (
                <div
                  key={std.name}
                  data-gsap="item"
                  className="bg-white p-6 border border-bordercream rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.04)] space-y-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-navy/10 text-navy flex items-center justify-center">
                    <Icon size={18} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-serif-display text-lg font-medium text-navy">{std.name}</h3>
                  <p className="text-muted text-[13px] leading-relaxed">{std.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        surface="offwhite"
        title="Ready to be part of this community?"
        description="Bring your child into a campus where every day has meaning and every child matters."
        primaryAction={{ label: 'Apply for Admission', to: '/admissions' }}
        secondaryAction={{ label: 'Book a Campus Tour', to: '/contact' }}
      />
    </div>
  );
};

export default CampusLife;
