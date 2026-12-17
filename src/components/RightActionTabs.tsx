import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, FileText } from 'lucide-react';

const RightActionTabs: React.FC = () => {
  const openEnquiryModal = () => {
    window.dispatchEvent(new CustomEvent('open-admission-modal'));
  };

  return (
    /* Mobile sticky bottom action bar with iOS safe-area inset */
    <aside
      aria-label="Quick Admissions Actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-navy/95 backdrop-blur-md border-t border-white/15 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] grid grid-cols-2 gap-2 shadow-[0_-4px_16px_rgb(var(--navy-rgb)/0.22)]"
    >
      <Link
        to="/contact"
        className="h-10 rounded-lg bg-white/[0.08] border border-white/20 text-white text-xs font-medium flex items-center justify-center gap-2 hover:bg-white/15 transition-colors duration-150"
      >
        <Calendar size={15} strokeWidth={1.5} className="text-gold-light" />
        <span>Book a Tour</span>
      </Link>
      <button
        type="button"
        onClick={openEnquiryModal}
        className="h-10 rounded-lg bg-gold text-navy text-xs font-medium flex items-center justify-center gap-2 hover:bg-gold/90 transition-colors duration-150"
      >
        <FileText size={15} strokeWidth={1.5} />
        <span>Enquire Now</span>
      </button>
    </aside>
  );
};

export default RightActionTabs;
