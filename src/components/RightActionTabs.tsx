import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, FileText } from 'lucide-react';

const RightActionTabs: React.FC = () => {
  const openEnquiryModal = () => {
    window.dispatchEvent(new CustomEvent('open-admission-modal'));
  };

  return (
    <>
      {/* Tablet, Nest Hub & Desktop docked edge tabs */}
      <aside
        aria-label="Quick Admissions Actions"
        className="hidden md:flex fixed right-0 top-1/2 -translate-y-1/2 z-40 flex-col rounded-l-lg overflow-hidden border border-r-0 border-navy/15 shadow-[0_8px_24px_rgba(11,31,58,0.16)] select-none"
      >
        <Link
          to="/contact"
          title="Book a Campus Tour"
          className="bg-navy hover:bg-navy-light text-white font-medium text-[11px] xl:text-xs px-2.5 xl:px-3 py-3.5 xl:py-5 [@media(max-height:660px)]:py-3 flex items-center justify-center transition-colors duration-150 border-b border-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <span className="[writing-mode:vertical-rl] rotate-180 flex items-center gap-1.5 xl:gap-2 whitespace-nowrap">
            <Calendar size={13} strokeWidth={1.5} className="rotate-90 text-gold-light" />
            <span>Book a Campus Tour</span>
          </span>
        </Link>

        <button
          type="button"
          onClick={openEnquiryModal}
          title="Enquire for Admission"
          className="bg-gold hover:bg-gold-light text-navy font-medium text-[11px] xl:text-xs px-2.5 xl:px-3 py-3.5 xl:py-5 [@media(max-height:660px)]:py-3 flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
        >
          <span className="[writing-mode:vertical-rl] rotate-180 flex items-center gap-1.5 xl:gap-2 whitespace-nowrap">
            <FileText size={13} strokeWidth={1.5} className="rotate-90" />
            <span>Enquire Now</span>
          </span>
        </button>
      </aside>

      {/* Mobile sticky bottom action bar with iOS safe-area inset */}
      <aside
        aria-label="Quick Admissions Actions"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-navy/95 backdrop-blur-md border-t border-white/15 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] grid grid-cols-2 gap-2 shadow-[0_-4px_16px_rgba(7,20,38,0.22)]"
      >
        <Link
          to="/contact"
          className="h-10 rounded-lg bg-navy-light border border-white/15 text-white text-xs font-medium flex items-center justify-center gap-2 hover:bg-white/10 transition-colors duration-150"
        >
          <Calendar size={15} strokeWidth={1.5} className="text-gold-light" />
          <span>Book a Tour</span>
        </Link>
        <button
          type="button"
          onClick={openEnquiryModal}
          className="h-10 rounded-lg bg-gold text-navy text-xs font-medium flex items-center justify-center gap-2 hover:bg-gold-light transition-colors duration-150"
        >
          <FileText size={15} strokeWidth={1.5} />
          <span>Enquire Now</span>
        </button>
      </aside>
    </>
  );
};

export default RightActionTabs;
