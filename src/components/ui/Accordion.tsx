import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { EASE_EDITORIAL } from './motionTokens';

export interface AccordionItem {
  q: string;
  a: string;
}

export interface AccordionProps {
  items: AccordionItem[];
  idPrefix?: string;
}

/**
 * Accessible FAQ accordion implementing WAI-ARIA disclosure attributes and smooth transitions.
 */
const Accordion: React.FC<AccordionProps> = ({ items, idPrefix = 'faq' }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="divide-y divide-bordercream border-t border-b border-bordercream">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const buttonId = `${idPrefix}-btn-${idx}`;
        const panelId = `${idPrefix}-panel-${idx}`;

        return (
          <div key={idx} className="py-4">
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(idx)}
              className="w-full flex justify-between items-center gap-4 text-left py-2 rounded-control group cursor-pointer"
            >
              <span className="font-semibold text-navy text-sm md:text-base group-hover:text-teal transition-colors duration-150">
                {item.q}
              </span>
              <ChevronDown
                size={18}
                aria-hidden="true"
                className={`text-gold-ink shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                  className="overflow-hidden"
                >
                  <p className="text-muted text-sm leading-relaxed pt-2 pb-1 pr-6">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;
