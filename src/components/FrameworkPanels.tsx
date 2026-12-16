import React, { useState } from 'react';
import { Search, Users, Palette, Cpu, Flag, Sun } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface FrameworkItem {
  num: string;
  title: string;
  desc: string;
}

interface FrameworkMeta {
  icon: LucideIcon;
  category: string;
  facets: [string, string, string];
}

interface FrameworkPanelsProps {
  items: FrameworkItem[];
}

const frameworkMeta: FrameworkMeta[] = [
  {
    icon: Search,
    category: 'Active Pedagogy',
    facets: ['Student Questions', 'Open Investigation', 'Guided Discovery'],
  },
  {
    icon: Users,
    category: 'Social Learning',
    facets: ['Peer Dialogue', 'Group Projects', 'Shared Expression'],
  },
  {
    icon: Palette,
    category: 'Daily Studio Arts',
    facets: ['Visual Art & Music', 'Theatre Practice', 'Storytelling'],
  },
  {
    icon: Cpu,
    category: 'Applied STEM',
    facets: ['Robotics Labs', 'STEM Studios', 'Digital Literacy'],
  },
  {
    icon: Flag,
    category: 'Character & Ethics',
    facets: ['Character Education', 'Student Councils', 'Community Service'],
  },
  {
    icon: Sun,
    category: 'Pastoral Care',
    facets: ['School Counsellors', 'Safe Culture', 'Every Voice Heard'],
  },
];

const canHoverExpand = (): boolean =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (min-width: 1024px)').matches;

const FrameworkPanels: React.FC<FrameworkPanelsProps> = ({ items }) => {
  const [active, setActive] = useState(0);

  return (
    <div
      data-gsap="stagger"
      className="flex flex-col lg:flex-row gap-2.5 lg:h-[360px] xl:h-[400px] [@media(max-height:680px)]:lg:h-[330px]"
    >
      {items.map((item, i) => {
        const meta = frameworkMeta[i] ?? frameworkMeta[0];
        const Icon = meta.icon;
        const isActive = i === active;

        return (
          <button
            type="button"
            key={item.title}
            data-gsap="item"
            aria-expanded={isActive}
            onClick={() => setActive(i)}
            onFocus={() => setActive(i)}
            onMouseEnter={() => {
              if (canHoverExpand()) setActive(i);
            }}
            className={`relative min-w-0 min-h-[72px] overflow-hidden rounded-2xl border p-4 sm:p-5 lg:p-5 xl:p-6 text-left flex flex-row lg:flex-col items-start gap-3.5 sm:gap-4 lg:gap-0 lg:basis-0 backdrop-blur-md transition-[flex-grow,background-color,border-color] duration-500 ease-smooth motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-gold-light ${
              isActive
                ? 'lg:grow-[4.4] bg-navy/85 bg-gradient-to-br from-gold/[0.16] to-navy/85 border-gold/65'
                : 'lg:grow bg-navy/60 border-white/20 hover:border-gold/50 hover:bg-navy/70'
            }`}
          >
            <span className="flex-none w-10 h-10 xl:w-11 xl:h-11 rounded-full grid place-items-center text-gold-light border border-gold/50 bg-gold/[0.1]">
              <Icon size={18} strokeWidth={1.5} />
            </span>

            {/* Desktop top category rule aligned with icon when expanded */}
            <span
              aria-hidden="true"
              className={`hidden lg:flex items-center gap-3 lg:absolute lg:left-[76px] xl:left-[84px] lg:right-5 xl:right-6 lg:top-5 xl:top-6 lg:h-10 xl:h-11 transition-opacity duration-300 motion-reduce:transition-none ${
                isActive ? 'lg:opacity-100 lg:delay-150' : 'lg:opacity-0 lg:pointer-events-none'
              }`}
            >
              <span className="flex-1 h-px bg-white/15" />
              <span className="text-xs font-medium text-gold-light whitespace-nowrap">
                {meta.category}
              </span>
            </span>

            {/* Collapsed vertical title (desktop / Nest Hub only, decorative) */}
            <span
              aria-hidden="true"
              className={`hidden lg:block mt-auto pt-3 font-serif-display text-base xl:text-xl font-medium text-white/85 whitespace-nowrap [writing-mode:vertical-rl] rotate-180 transition-opacity duration-200 motion-reduce:transition-none ${
                isActive ? 'opacity-0' : 'opacity-100'
              }`}
            >
              {item.title}
            </span>

            {/* Title, description, and key classroom practices */}
            <span
              className={`block min-w-0 w-full self-center lg:self-auto lg:w-auto lg:absolute lg:inset-x-5 xl:inset-x-6 lg:top-[76px] xl:top-[96px] lg:bottom-5 xl:bottom-6 lg:flex lg:flex-col lg:justify-between transition-[opacity,transform] duration-300 motion-reduce:transition-none ${
                isActive
                  ? 'lg:opacity-100 lg:translate-y-0 lg:delay-150'
                  : 'lg:opacity-0 lg:translate-y-2 lg:pointer-events-none'
              }`}
            >
              <span>
                <span className="block font-serif-display text-xl sm:text-[22px] lg:text-[26px] xl:text-[34px] font-medium text-white leading-[1.12]">
                  {item.title}
                </span>
                <span
                  className={`grid transition-[grid-template-rows,opacity,margin] duration-300 motion-reduce:transition-none lg:grid-rows-[1fr] lg:opacity-100 lg:mt-2.5 xl:mt-3.5 ${
                    isActive ? 'grid-rows-[1fr] opacity-100 mt-2' : 'grid-rows-[0fr] opacity-0 mt-0'
                  }`}
                >
                  <span className="block min-h-0 overflow-hidden text-white/80 text-sm xl:text-[15px] leading-[1.65] lg:max-w-[44ch]">
                    {item.desc}
                  </span>
                </span>
              </span>

              <span
                className={`grid transition-[grid-template-rows,opacity,margin] duration-300 motion-reduce:transition-none lg:grid-rows-[1fr] lg:opacity-100 lg:mt-0 ${
                  isActive ? 'grid-rows-[1fr] opacity-100 mt-3.5' : 'grid-rows-[0fr] opacity-0 mt-0'
                }`}
              >
                <span className="block min-h-0 overflow-hidden">
                  <span className="flex flex-wrap lg:grid lg:grid-cols-3 gap-x-3 xl:gap-x-4 gap-y-2 border-t border-white/15 pt-3 xl:pt-4">
                    {meta.facets.map((facet) => (
                      <span
                        key={facet}
                        className="inline-flex items-center gap-2 text-xs font-medium text-cream-light"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" aria-hidden="true" />
                        <span>{facet}</span>
                      </span>
                    ))}
                  </span>
                </span>
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default FrameworkPanels;
