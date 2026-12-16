import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, FileText } from 'lucide-react';

const RightActionTabs: React.FC = () => {
  const openEnquiryModal = () => {
    window.dispatchEvent(new CustomEvent('open-admission-modal'));
  };

  return (
    <aside
      aria-label="Quick Admissions Actions"
      className="fixed right-0 top-1/2 -translate-y-1/2 z-40 flex flex-col shadow-elevated rounded-l-card overflow-hidden select-none border border-r-0 border-navy/15"
    >
      {/* 1. Book a Campus Tour */}
      <Link
        to="/contact"
        title="Book a Campus Tour"
        className="group bg-[#D4A338] hover:bg-gold-light text-navy font-semibold text-[11px] sm:text-xs uppercase tracking-wider px-2.5 sm:px-3.5 py-4 sm:py-5 flex items-center justify-center transition-colors duration-150 border-b border-navy/15 focus-visible:ring-inset focus-visible:ring-2 focus-visible:ring-navy"
      >
        <span className="[writing-mode:vertical-rl] rotate-180 flex items-center gap-2 whitespace-nowrap">
          <Calendar size={14} strokeWidth={1.75} className="rotate-90" aria-hidden="true" />
          <span>Book a Campus Tour</span>
        </span>
      </Link>

      {/* 2. Enquire Now / Apply for Admission */}
      <button
        type="button"
        onClick={openEnquiryModal}
        title="Enquire Now for Admission"
        className="group bg-gold hover:bg-gold-light text-navy font-semibold text-[11px] sm:text-xs uppercase tracking-wider px-2.5 sm:px-3.5 py-4 sm:py-5 flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:ring-inset focus-visible:ring-2 focus-visible:ring-navy"
      >
        <span className="[writing-mode:vertical-rl] rotate-180 flex items-center gap-2 whitespace-nowrap">
          <FileText size={14} strokeWidth={1.75} className="rotate-90" aria-hidden="true" />
          <span>Enquire Now</span>
        </span>
      </button>
    </aside>
  );
};

export default RightActionTabs;
