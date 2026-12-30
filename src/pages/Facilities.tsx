import React, { useState, useRef } from 'react';
import {
  Check,
  ShieldCheck,
  Heart,
  Droplets,
  School,
  BookOpen,
  Library,
  Sun,
  Cpu,
  Microscope,
  Monitor,
  Palette,
  Music,
  Mic,
  Activity,
  Award,
  Compass,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import CtaBand from '../components/CtaBand';
import EditorialPhoto from '../components/EditorialPhoto';
import MascotCompanion from '../components/MascotCompanion';
import type { MascotId } from '../data/mascots';
import { useGsapReveal } from '../hooks/useGsapReveal';
import SectionEyebrow from '../components/SectionEyebrow';

type FacilityItem = {
  icon: LucideIcon;
  name: string;
  desc: string;
  metric: string;
  features: string[];
};

type CategoryKey = 'academic' | 'labs' | 'studios' | 'sports';

type CategoryData = Record<
  CategoryKey,
  {
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    imageCaption: string;
    items: FacilityItem[];
  }
>;

const Facilities: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CategoryKey>('academic');
  const pageRef = useRef<HTMLDivElement | null>(null);
  useGsapReveal(pageRef, activeTab);

  const tabs: { id: CategoryKey; name: string }[] = [
    { id: 'academic', name: 'Academic Spaces' },
    { id: 'labs', name: 'Science & Tech Labs' },
    { id: 'studios', name: 'Creative Studios' },
    { id: 'sports', name: 'Sports & Fitness' },
  ];

  const categoryData: CategoryData = {
    academic: {
      title: 'Academic Spaces',
      description: 'Environments designed to inspire collaboration, focus, and deep reading—nurturing intellectual curiosity every day.',
      image: '/campus/library-lounge.webp',
      imageAlt: 'Students reading quietly in the sunlit Central Library & Reading Lounge',
      imageCaption: 'Central Library & Reading Lounge · 12,000+ books, digital archives, and quiet study zones',
      items: [
        {
          icon: BookOpen,
          name: 'Collaborative Learning Studios',
          desc: 'Climate-controlled academic spaces equipped with ergonomic furniture and adaptable layouts that support both focused seminar study and dynamic group inquiry.',
          metric: 'Ergonomic Architecture',
          features: ['Ergonomic seating', 'Abundant natural light', 'Acoustic design'],
        },
        {
          icon: Library,
          name: 'Central Library & Reading Lounge',
          desc: 'A vast sanctuary of knowledge featuring print books, digital resources, quiet study cubicles, and comfortable reading nooks for early readers.',
          metric: '12,000+ Books & Journals',
          features: ['Digital archives access', 'Dedicated primary reading area', 'Quiet lounge seating'],
        },
        {
          icon: Sun,
          name: 'Open-Air Learning Courtyard',
          desc: 'A landscaped outdoor amphitheatre and courtyard designed for outdoor lessons, poetry readings, debates, and collaborative discussions.',
          metric: '250 Seat Capacity',
          features: ['Green environment', 'Integrated sound setup', 'Shaded seating tiers'],
        },
      ],
    },
    labs: {
      title: 'Science & Tech Labs',
      description: 'Hands-on discovery spaces where theoretical science and technology principles transform into real creations.',
      image: '/campus/science-labs.webp',
      imageAlt: 'Students wearing safety glasses observing specimens through a microscope in the science laboratory',
      imageCaption: 'Modern Science Laboratories · Dedicated Physics, Chemistry, and Biology workstations',
      items: [
        {
          icon: Cpu,
          name: 'Robotics & STEAM Lab',
          desc: 'A makerspace equipped with 3D printers, electronics workbench kits, and robotics modules where students learn design thinking and coding.',
          metric: '25+ Robotics Kits',
          features: ['Dual-extruder 3D printer', 'Arduino & Raspberry Pi boards', 'Soldering & assembly zones'],
        },
        {
          icon: Microscope,
          name: 'Modern Science Laboratories',
          desc: 'Dedicated laboratories for Physics, Chemistry, and Biology, each equipped with professional safety apparatus, microscopes, and venting hoods.',
          metric: 'Individual Workstations',
          features: ['Emergency safety showers', 'High-power optical microscopes', 'Ventilation hoods'],
        },
        {
          icon: Monitor,
          name: 'Junior Computer Lab',
          desc: 'A computing environment where younger learners explore Scratch coding, typing skills, digital citizenship, and guided online research.',
          metric: '1:1 Device Ratio',
          features: ['Curated educational software', 'Strict content filters', 'Adjustable height monitors'],
        },
      ],
    },
    studios: {
      title: 'Creative Studios',
      description: 'Open studios where children explore self-expression, rhythm, composition, and visual storytelling.',
      image: '/campus/art-music-studios.webp',
      imageAlt: 'Students painting watercolours, playing keyboard, and sculpting clay in the Creative Arts Studios',
      imageCaption: 'Creative Arts Studios · North-lit painting easels, pottery wheels, and music suites',
      items: [
        {
          icon: Palette,
          name: 'Fine Arts Courtyard',
          desc: 'A sunlit art studio designed for sketching, painting, pottery, and sculpture, complete with individual easels, wash sinks, and gallery panels.',
          metric: '50+ Easels & Wheels',
          features: ['Natural north-facing light', 'Electric pottery wheels', 'Student gallery walls'],
        },
        {
          icon: Music,
          name: 'Dance Academy Hall',
          desc: 'A mirrored dance studio with sprung wooden floors and audio setup, supporting classical Indian dance forms, folk, and contemporary choreography.',
          metric: 'Sprung Wooden Floors',
          features: ['Impact-safe sprung flooring', 'Surround sound system', 'Attached changing rooms'],
        },
        {
          icon: Mic,
          name: 'Acoustic Music & Drama Studio',
          desc: 'Sound-insulated practice suites with pianos, percussion sets, string instruments, and recording gear connected to our black-box rehearsal space.',
          metric: '15+ Instrument Types',
          features: ['Acoustic sound insulation', 'Digital recording console', 'Choral risers'],
        },
      ],
    },
    sports: {
      title: 'Sports & Fitness Arena',
      description: 'Physical coordination, endurance, and team spirit are built across our indoor and outdoor sports facilities.',
      image: '/campus/sports-complex.webp',
      imageAlt: 'Students playing basketball on the outdoor court under coach supervision at the Sports Complex',
      imageCaption: 'Sports & Fitness Complex · All-weather multi-sport turf and coached court athletics',
      items: [
        {
          icon: Activity,
          name: 'Multi-Sport Turf Arena',
          desc: 'An all-weather synthetic turf field designed for football, athletics, cricket net practice, and track events, enclosed with safety nets.',
          metric: '20,000 Sq. Ft. Area',
          features: ['Floodlight illuminated', 'All-weather drainage', 'Spectator seating pavilion'],
        },
        {
          icon: Award,
          name: 'Indoor Basketball & Badminton',
          desc: 'An indoor sports centre featuring maple wood basketball courts, three badminton courts, table tennis tables, and athletic gear lockers.',
          metric: 'Maple Wood Courts',
          features: ['Electronic scoreboards', 'Non-slip floor sealing', 'Ventilated lockers'],
        },
        {
          icon: Compass,
          name: 'Early Years Play Zone',
          desc: 'A soft-floored outdoor playground designed for playgroup and kindergarten students, with sensory sandboxes, slides, and climbing blocks.',
          metric: 'Impact-Safe Flooring',
          features: ['Sensory play sandboxes', 'Shaded canopy covers', 'Rounded safety edges'],
        },
      ],
    },
  };

  const safetyStandards = [
    { icon: ShieldCheck, name: '24/7 CCTV & Guards', desc: 'Continuous surveillance of corridors, playgrounds, and school gates by trained security staff.' },
    { icon: Heart, name: 'Infirmary & Nurse', desc: 'Equipped medical room with a registered nurse, first aid, oxygen, and emergency ambulance tie-up.' },
    { icon: Droplets, name: 'RO Water & Hygiene', desc: 'Multi-stage RO purification plants for drinking water, and classroom sanitisation twice daily.' },
    { icon: School, name: 'Eco-Friendly & Safe', desc: 'Solar panels, low-VOC wall paint, and rounded child-safe furniture edges across all grades.' },
  ];

  const categoryMascots: Record<CategoryKey, MascotId> = {
    academic: 'reading',
    labs: 'experimenting',
    studios: 'drawing',
    sports: 'encouraging',
  };

  const activeCategory = categoryData[activeTab];

  return (
    <div ref={pageRef}>
      <PageHeader
        eyebrow="Designed for Growth & Discovery"
        title="Our Campus &"
        titleAccent="world-class infrastructure"
        description='Physical spaces serve as the "third teacher." Explore how our campus is built to inspire wonder, protect safety, and support human flourishing.'
      />

      {/* ── INTERACTIVE FACILITY SHOWCASE ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-ivory">
        <div className="max-w-6xl mx-auto">
          <div
            role="tablist"
            aria-label="Facility Categories"
            className="flex gap-2 overflow-x-auto scrollbar-none justify-start sm:justify-center pb-5 mb-12 border-b border-bordercream whitespace-nowrap"
          >
            {tabs.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`h-10 sm:h-11 px-4 sm:px-5 text-xs sm:text-[13px] font-medium rounded-lg transition-colors duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${isSelected
                    ? 'bg-navy text-white'
                    : 'bg-white text-navy border border-bordercream hover:bg-cream'
                    }`}
                >
                  {tab.name}
                </button>
              );
            })}
          </div>

          <div className="space-y-10">
            <div
              key={activeTab}
              data-gsap="reveal"
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-6 space-y-4">
                <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-navy leading-[1.15]">
                  {activeCategory.title}
                </h2>
                <p className="text-muted text-[15px] leading-relaxed">
                  {activeCategory.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {activeCategory.items.map((item) => (
                    <span
                      key={item.name}
                      className="text-xs font-mono text-navy bg-cream border border-bordercream px-2.5 py-1 rounded-md tabular-nums"
                    >
                      {item.metric}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-4 pt-2">
                  <MascotCompanion id={categoryMascots[activeTab]} size="sm" animate="pop" key={activeTab} />
                  <p className="text-xs text-muted leading-relaxed">
                    Designed to nurture focused discovery, creative courage, and everyday confidence.
                  </p>
                </div>
              </div>
              <div className="lg:col-span-6">
                <EditorialPhoto
                  src={activeCategory.image}
                  alt={activeCategory.imageAlt}
                  width={1200}
                  height={900}
                  aspectClass="aspect-[4/3]"
                  objectPosition="object-top"
                  caption={activeCategory.imageCaption}
                />
              </div>
            </div>

            <div key={`grid-${activeTab}`} data-gsap="stagger" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeCategory.items.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.name}
                    data-gsap="item"
                    className="bg-white border border-bordercream p-5 xl:p-6 rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:border-gold transition-colors duration-150 flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                        <div className="w-10 h-10 rounded-lg bg-navy/10 text-navy flex items-center justify-center shrink-0">
                          <Icon size={18} strokeWidth={1.5} />
                        </div>
                        <span className="text-xs font-mono text-teal-dark bg-cream border border-bordercream px-2.5 py-1 rounded-md tabular-nums">
                          {item.metric}
                        </span>
                      </div>
                      <h3 className="font-serif-display text-xl font-medium text-navy">
                        {item.name}
                      </h3>
                      <p className="text-muted text-[13px] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>

                    <div className="border-t border-bordercream pt-4 mt-6">
                      <ul className="space-y-2">
                        {item.features.map((feature) => (
                          <li key={feature} className="text-xs text-muted flex items-start gap-2 leading-normal">
                            <Check size={14} strokeWidth={1.5} className="text-teal-dark shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── SAFETY & HYGIENE STANDARDS ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-cream border-t border-bordercream">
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
        title="Experience our campus in person"
        description="Pictures only tell half the story. Schedule a guided campus visit during a school day to see learning in action."
        primaryAction={{ label: 'Book a Campus Tour', to: '/contact' }}
        secondaryAction={{ label: 'Admission Guidelines', to: '/admissions' }}
      />
    </div>
  );
};

export default Facilities;
