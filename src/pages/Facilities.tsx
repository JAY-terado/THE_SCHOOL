import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  ShieldCheck,
  Heart,
  Sparkles,
  School,
  Users,
  BookOpen,
  Sun,
  Cpu,
  FlaskConical,
  Monitor,
  Palette,
  Music,
  Mic2,
  Trophy,
  Dumbbell,
  Compass,
  type LucideIcon,
} from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import SectionHeading from '../components/ui/SectionHeading';
import CTABand from '../components/ui/CTABand';
import { fadeInUp, EASE_EDITORIAL } from '../components/ui/motionTokens';

type FacilityItem = {
  icon: LucideIcon;
  name: string;
  desc: string;
  metric: string;
  features: string[];
};

type CategoryData = {
  [key: string]: {
    title: string;
    description: string;
    items: FacilityItem[];
  };
};

const Facilities: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'academic' | 'labs' | 'studios' | 'sports'>('academic');

  const tabs = [
    { id: 'academic', name: 'Academic Spaces' },
    { id: 'labs', name: 'Science & Tech Labs' },
    { id: 'studios', name: 'Creative Studios' },
    { id: 'sports', name: 'Sports & Fitness' },
  ] as const;

  const categoryData: CategoryData = {
    academic: {
      title: 'Academic Spaces',
      description: 'Environments designed to inspire collaboration, focus, and deep reading — nurturing intellectual curiosity every day.',
      items: [
        {
          icon: Users,
          name: 'Collaborative Learning Studios',
          desc: 'Climate-controlled academic spaces equipped with ergonomic furniture and adaptable layouts that support both focused seminar study and dynamic group inquiry.',
          metric: 'Ergonomic Architecture',
          features: ['Ergonomic seating', 'Abundant natural light', 'Acoustic design'],
        },
        {
          icon: BookOpen,
          name: 'Central Library & Reading Lounge',
          desc: 'A vast sanctuary of knowledge featuring print books, digital resources, quiet study cubicles, and comfortable reading nooks for early readers.',
          metric: '12,000+ Books & Journals',
          features: ['Digital archives access', 'Dedicated primary reading area', 'Lounge reading bays'],
        },
        {
          icon: Sun,
          name: 'Open-Air Learning Courtyard',
          desc: 'A landscaped outdoor amphitheatre and courtyard designed for outdoor lessons, poetry readings, debates, and collaborative group discussions.',
          metric: '250 Seat Capacity',
          features: ['Green landscaped setting', 'Integrated sound setup', 'Shaded tiered seating'],
        },
      ],
    },
    labs: {
      title: 'Science & Tech Labs',
      description: 'Hands-on discovery spaces where theoretical science and technology principles transform into real creations.',
      items: [
        {
          icon: Cpu,
          name: 'Robotics & STEM Lab',
          desc: 'A makerspace equipped with 3D printers, electronics workbenches, and robotics modules where students practise design thinking and coding.',
          metric: '25+ Robotics Kits',
          features: ['Dual-extruder 3D printer', 'Arduino & Raspberry Pi boards', 'Electronics assembly zones'],
        },
        {
          icon: FlaskConical,
          name: 'Modern Science Laboratories',
          desc: 'Dedicated, spacious laboratories for Physics, Chemistry, and Biology equipped with professional safety apparatus, microscopes, and ventilation hoods.',
          metric: 'Individual Workstations',
          features: ['Emergency safety showers', 'High-power optical microscopes', 'Fume ventilation hoods'],
        },
        {
          icon: Monitor,
          name: 'Junior Computer Lab',
          desc: 'A high-speed computing studio introducing younger learners to Scratch block coding, typing fluency, digital citizenship, and safe online research.',
          metric: '1:1 Device Ratio',
          features: ['Curated educational software', 'Supervised content filters', 'Height-adjustable desks'],
        },
      ],
    },
    studios: {
      title: 'Creative Studios',
      description: 'Light-filled studios where children explore self-expression, rhythm, composition, and visual storytelling.',
      items: [
        {
          icon: Palette,
          name: 'Fine Arts Courtyard',
          desc: 'A sunlit art studio designed for sketching, painting, pottery, and sculpture, complete with individual easels, wash basins, and display walls.',
          metric: '50+ Easels & Pottery Wheels',
          features: ['Natural north-facing light', 'Electric pottery wheels', 'Student gallery walls'],
        },
        {
          icon: Music,
          name: 'Dance Academy Hall',
          desc: 'A mirrored studio with sprung wooden floors and balanced audio supporting classical Indian, folk, and contemporary choreography.',
          metric: 'Mirrored & Sprung Floors',
          features: ['Shock-absorbing wooden flooring', 'Surround sound system', 'Dedicated changing suites'],
        },
        {
          icon: Mic2,
          name: 'Acoustic Music & Drama Studio',
          desc: 'Sound-insulated practice suites with pianos, percussion, strings, and recording equipment connected to our black-box rehearsal space.',
          metric: '15+ Instrument Families',
          features: ['Acoustic sound insulation', 'Digital recording console', 'Choral risers'],
        },
      ],
    },
    sports: {
      title: 'Sports & Fitness Arena',
      description: 'Physical coordination, endurance, and team spirit built across thoughtfully engineered indoor and outdoor athletic grounds.',
      items: [
        {
          icon: Trophy,
          name: 'Multi-Sport Turf Arena',
          desc: 'An all-weather synthetic turf field designed for football, athletics, cricket net practice, and track events with full perimeter netting.',
          metric: '20,000 Sq. Ft. Arena',
          features: ['Floodlight illuminated', 'All-weather drainage', 'Spectator seating pavilion'],
        },
        {
          icon: Dumbbell,
          name: 'Indoor Basketball & Badminton Complex',
          desc: 'An indoor sports hall featuring maple wood basketball courts, three badminton courts, table tennis stations, and athletic lockers.',
          metric: 'Maple Wood Courts',
          features: ['Electronic scoreboards', 'Non-slip athletic finish', 'Ventilated locker suites'],
        },
        {
          icon: Compass,
          name: 'Early Years Play Zone',
          desc: 'A soft-floored outdoor playground crafted for Playgroup and Kindergarten students, featuring sensory sandboxes, slides, and climbing structures.',
          metric: 'Impact-Cushioned Flooring',
          features: ['Sensory play sandboxes', 'Shaded canopy covers', 'Rounded safety edges'],
        },
      ],
    },
  };

  const safetyStandards = [
    {
      icon: <ShieldCheck className="text-teal" size={20} strokeWidth={1.5} aria-hidden="true" />,
      name: '24/7 CCTV & Guards',
      desc: 'Continuous surveillance of corridors, playgrounds, and campus gates by verified security personnel.',
    },
    {
      icon: <Heart className="text-teal" size={20} strokeWidth={1.5} aria-hidden="true" />,
      name: 'Infirmary & Nurse',
      desc: 'Equipped medical clinic staffed by a full-time registered nurse with rapid emergency hospital tie-ups.',
    },
    {
      icon: <Sparkles className="text-teal" size={20} strokeWidth={1.5} aria-hidden="true" />,
      name: 'RO Water & Hygiene',
      desc: 'Multi-stage RO purification stations across floors and twice-daily classroom sanitisation protocols.',
    },
    {
      icon: <School className="text-teal" size={20} strokeWidth={1.5} aria-hidden="true" />,
      name: 'Eco-Friendly & Safe',
      desc: 'Solar energy harvesting, low-VOC classroom finishes, and child-safe rounded furniture across all grades.',
    },
  ];

  const activeCategory = categoryData[activeTab];

  return (
    <div>
      <PageHeader
        breadcrumb="Infrastructure"
        eyebrow="Designed for Growth & Discovery"
        title={
          <>
            Our Campus &amp;<br />
            <span className="italic text-gold-light font-normal">purpose-built infrastructure</span>
          </>
        }
        subtitle='We believe physical spaces act as the "third teacher". Explore how our campus inspires curiosity, protects wellbeing, and supports human flourishing.'
      />

      {/* ── INTERACTIVE INFRASTRUCTURE SHOWCASE ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-offwhite">
        <div className="max-w-5xl mx-auto">
          {/* Category Tabs */}
          <div
            role="tablist"
            aria-label="Campus Infrastructure Categories"
            className="flex gap-2.5 overflow-x-auto scrollbar-none justify-start sm:justify-center mb-12 border-b border-bordercream pb-5 whitespace-nowrap"
          >
            {tabs.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="infrastructure-panel"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-5 py-3 text-xs font-semibold uppercase tracking-wider rounded-control transition-colors duration-150 shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-navy text-white shadow-card'
                      : 'bg-white text-navy border border-bordercream hover:bg-cream-light'
                  }`}
                >
                  {tab.name}
                </button>
              );
            })}
          </div>

          <div id="infrastructure-panel" role="tabpanel" aria-live="polite" className="space-y-10">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
              className="space-y-3 text-center max-w-2xl mx-auto mb-12"
            >
              <h2 className="font-serif-display text-2.5xl md:text-3xl font-bold text-navy">
                {activeCategory.title}
              </h2>
              <p className="text-muted text-sm leading-relaxed">
                {activeCategory.description}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeCategory.items.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.name}
                    {...fadeInUp}
                    className="bg-white border border-bordercream p-6 sm:p-7 rounded-card shadow-card hover:border-gold transition-colors duration-200 flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className="w-11 h-11 rounded-control bg-cream flex items-center justify-center text-teal">
                        <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-serif-display text-lg font-bold text-navy mb-2">{item.name}</h3>
                        <span className="inline-block bg-teal-light text-teal-dark text-xs font-semibold px-2.5 py-0.5 rounded-full">
                          {item.metric}
                        </span>
                      </div>
                      <p className="text-muted text-xs leading-relaxed">
                        {item.desc}
                      </p>
                    </div>

                    <div className="border-t border-bordercream pt-4 mt-6">
                      <ul className="space-y-2">
                        {item.features.map((feature) => (
                          <li key={feature} className="text-xs text-muted flex items-start gap-2 leading-normal">
                            <Check size={14} className="text-teal shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── SAFETY & HYGIENE STANDARDS ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-cream border-t border-b border-bordercream">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            eyebrow="Safe & Secure Campus"
            title="Safety and hygiene standards"
            subtitle="Before learning can happen, comfort and safety must be absolute. We maintain rigorous protocols to ensure your child remains healthy and protected."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {safetyStandards.map((std) => (
              <motion.div
                key={std.name}
                {...fadeInUp}
                className="bg-white p-6 border border-bordercream rounded-card shadow-card space-y-3"
              >
                <div className="w-10 h-10 rounded-control bg-teal-light/60 flex items-center justify-center">
                  {std.icon}
                </div>
                <h3 className="font-serif-display text-base font-bold text-navy">{std.name}</h3>
                <p className="text-muted text-xs leading-relaxed">{std.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TOUR CTA ── */}
      <CTABand
        title="Experience our campus in person"
        description="Schedule a personalised campus visit during a working school day to see inquiry-led learning in action."
        actions={[
          { label: 'Book a Campus Tour', to: '/contact', variant: 'primary' },
          { label: 'Admission Guidelines', to: '/admissions', variant: 'secondary' },
        ]}
      />
    </div>
  );
};

export default Facilities;
