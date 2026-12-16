import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, ArrowRight, ShieldCheck } from 'lucide-react';
import { validateName, validatePhone, validateEmail, validateRequired, validateMessage } from '../utils/validation';
import { FormInput, FormSelect } from './ui/FormControls';
import { EASE_EDITORIAL } from './ui/motionTokens';

const AdmissionModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const [formData, setFormData] = useState({
    parentName: '',
    phone: '',
    email: '',
    childName: '',
    grade: '',
    year: '2027–28',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validateField = (name: string, value: string): string | null => {
    switch (name) {
      case 'parentName':
        return validateName(value, "Parent's Name");
      case 'phone':
        return validatePhone(value);
      case 'email':
        return validateEmail(value);
      case 'childName':
        return validateName(value, "Child's Name");
      case 'grade':
        return validateRequired(value, 'Applying Grade');
      case 'message':
        return validateMessage(value, 500);
      default:
        return null;
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('tse_admission_modal_dismissed', 'true');
  };

  // Listen for custom open modal event from RightActionTabs
  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('open-admission-modal', handleOpen);
    return () => window.removeEventListener('open-admission-modal', handleOpen);
  }, []);

  // Move focus into dialog on open & handle Escape key
  useEffect(() => {
    if (!isOpen) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    const isDismissed = sessionStorage.getItem('tse_admission_modal_dismissed');
    if (isDismissed) return;

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 20000);

    return () => clearTimeout(timer);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const cleanValue = name === 'phone' ? value.replace(/\D/g, '').slice(0, 10) : value;

    setFormData((prev) => ({ ...prev, [name]: cleanValue }));
    const error = validateField(name, cleanValue);
    setErrors((prev) => ({ ...prev, [name]: error || '' }));
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error || '' }));
  };

  const isFieldValid = (name: string, value: string) =>
    value.trim().length > 0 && !errors[name] && validateField(name, value) === null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: Record<string, string> = {};
    const newTouched: Record<string, boolean> = {};

    const fieldsToValidate = ['parentName', 'phone', 'email', 'childName', 'grade', 'message'];
    fieldsToValidate.forEach((field) => {
      newTouched[field] = true;
      const error = validateField(field, formData[field as keyof typeof formData] || '');
      if (error) {
        newErrors[field] = error;
      }
    });

    setTouched(newTouched);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    console.log('Admission Enquiry Submitted:', formData);
    setIsSubmitted(true);
    sessionStorage.setItem('tse_admission_modal_dismissed', 'true');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="admission-modal-title"
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          {/* Neutral Frosted Dark Backdrop (Non-blue as required) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 bg-neutral-950/60 backdrop-blur-md"
          />

          {/* Minimalist Luxury Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
            className="relative bg-offwhite w-full max-w-xl rounded-modal shadow-modal border border-bordercream overflow-hidden z-10 my-auto"
          >
            {/* Architectural Gold Top Accent Bar */}
            <div className="h-1 w-full bg-gold" />

            {/* Close Button */}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={handleClose}
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-cream hover:bg-bordercream text-muted hover:text-navy flex items-center justify-center transition-colors duration-150 cursor-pointer"
              aria-label="Close modal"
            >
              <X size={16} aria-hidden="true" />
            </button>

            <div className="p-6 sm:p-8">
              {!isSubmitted ? (
                <div>
                  {/* Header */}
                  <div className="text-center max-w-md mx-auto mb-6 space-y-2">
                    <span className="text-xs font-semibold text-gold-ink tracking-widest uppercase block">
                      Admissions Open 2027–28
                    </span>
                    <h2
                      id="admission-modal-title"
                      className="font-serif-display text-2xl sm:text-3xl font-bold text-navy tracking-tight"
                    >
                      Enquire for Admission
                    </h2>
                    <p className="text-muted text-xs leading-relaxed">
                      Cambridge International excellence at Vasai West. Our admissions desk will connect with you within 24 hours.
                    </p>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <FormInput
                        id="modal-parentName"
                        type="text"
                        name="parentName"
                        label="Parent's Name"
                        required
                        value={formData.parentName}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        error={errors.parentName}
                        touched={touched.parentName}
                        isValid={isFieldValid('parentName', formData.parentName)}
                        placeholder="Full name"
                      />
                      <FormInput
                        id="modal-phone"
                        type="tel"
                        name="phone"
                        label="Mobile Number"
                        required
                        maxLength={10}
                        inputMode="numeric"
                        pattern="[0-9]*"
                        value={formData.phone}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        error={errors.phone}
                        touched={touched.phone}
                        isValid={isFieldValid('phone', formData.phone)}
                        placeholder="10-digit mobile number"
                      />
                    </div>

                    <FormInput
                      id="modal-email"
                      type="email"
                      name="email"
                      label="Email Address"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      onBlur={handleBlur}
                      error={errors.email}
                      touched={touched.email}
                      isValid={isFieldValid('email', formData.email)}
                      placeholder="parent@example.com"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <FormInput
                        id="modal-childName"
                        type="text"
                        name="childName"
                        label="Child's Name"
                        required
                        value={formData.childName}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        error={errors.childName}
                        touched={touched.childName}
                        isValid={isFieldValid('childName', formData.childName)}
                        placeholder="Child's full name"
                      />
                      <FormSelect
                        id="modal-grade"
                        name="grade"
                        label="Applying For Grade"
                        required
                        value={formData.grade}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        error={errors.grade}
                        touched={touched.grade}
                        isValid={isFieldValid('grade', formData.grade)}
                      >
                        <option value="">Select Grade</option>
                        <option>Playgroup (Age 2+)</option>
                        <option>Nursery (Age 3+)</option>
                        <option>Junior KG (Age 4+)</option>
                        <option>Senior KG (Age 5+)</option>
                        {Array.from({ length: 12 }, (_, i) => (
                          <option key={i + 1}>Grade {i + 1}</option>
                        ))}
                      </FormSelect>
                    </div>

                    <FormInput
                      id="modal-message"
                      type="text"
                      name="message"
                      label="Questions or Remarks"
                      optionalHint="Optional"
                      maxLength={500}
                      value={formData.message}
                      onChange={handleInputChange}
                      onBlur={handleBlur}
                      error={errors.message}
                      touched={touched.message}
                      isValid={isFieldValid('message', formData.message)}
                      rightMeta={
                        <span className="text-[11px] text-muted tabular-figures">
                          {formData.message.length}/500
                        </span>
                      }
                      placeholder="Curriculum, transport, or campus visits"
                    />

                    <button
                      type="submit"
                      className="w-full bg-navy hover:bg-navy-dark text-white font-semibold text-xs tracking-wider uppercase py-3.5 rounded-control shadow-card transition-colors duration-150 flex items-center justify-center gap-2 mt-2 cursor-pointer"
                    >
                      <span>Submit Admission Enquiry</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>

                    <div className="pt-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-muted">
                      <span className="inline-flex items-center gap-1">
                        <ShieldCheck size={13} className="text-teal" aria-hidden="true" /> Confidential
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>No Obligation</span>
                      <span aria-hidden="true">·</span>
                      <span>Priority 2027–28</span>
                    </div>
                  </form>
                </div>
              ) : (
                <div className="text-center py-8 space-y-4 max-w-sm mx-auto">
                  <div className="w-12 h-12 bg-teal-light text-teal-dark rounded-full flex items-center justify-center mx-auto">
                    <Check size={24} aria-hidden="true" />
                  </div>
                  <h2 id="admission-modal-title" className="font-serif-display text-2xl font-bold text-navy">
                    Enquiry Received
                  </h2>
                  <p className="text-muted text-sm leading-relaxed">
                    Thank you for your interest in The School of Excellence. Our admissions team will review your enquiry for{' '}
                    <strong className="text-navy">{formData.childName}</strong> and contact you at{' '}
                    <strong className="text-navy tabular-figures">{formData.phone}</strong> within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="inline-block bg-cream border border-bordercream text-navy font-semibold text-xs px-6 py-2.5 rounded-control hover:bg-bordercream/50 transition-colors duration-150 mt-2 cursor-pointer"
                  >
                    Close Window
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AdmissionModal;
