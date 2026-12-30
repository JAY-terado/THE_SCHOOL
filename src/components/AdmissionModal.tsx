import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react';
import { validateName, validatePhone, validateEmail, validateRequired, validateMessage } from '../utils/validation';
import { stopLenis, startLenis } from '../utils/scroll';
import SectionEyebrow from './SectionEyebrow';
import MascotCompanion from './MascotCompanion';

const AdmissionModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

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

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('open-admission-modal', handleOpen);
    return () => window.removeEventListener('open-admission-modal', handleOpen);
  }, []);

  useEffect(() => {
    if (isOpen) {
      stopLenis();
    } else {
      startLenis();
    }
    return () => startLenis();
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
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
      const activeTag = document.activeElement?.tagName;
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT') {
        return;
      }
      setIsOpen(true);
    }, 20000);

    return () => clearTimeout(timer);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    let cleanValue = value;

    if (name === 'phone') {
      cleanValue = value.replace(/\D/g, '').slice(0, 10);
    }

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

  const isFieldValid = (name: string, value: string) => {
    return value.trim().length > 0 && !errors[name] && validateField(name, value) === null;
  };

  const getFieldClass = (name: string, value: string) => {
    const isError = touched[name] && !!errors[name];
    const isValid = isFieldValid(name, value);

    if (isError) {
      return 'border-rose-400 focus:border-rose-500 bg-rose-50/20 text-navy';
    }
    if (isValid) {
      return 'border-emerald-600 focus:border-emerald-600 bg-emerald-50/15 text-navy';
    }
    return 'border-bordercream focus:border-teal bg-white text-navy';
  };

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
          data-lenis-prevent
          className="fixed inset-0 z-[100] flex items-start sm:items-center [@media(max-height:680px)]:items-start justify-center p-3 sm:p-6 [@media(max-height:680px)]:py-3 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={handleClose}
            className="fixed inset-0 bg-navy-dark/65 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative bg-white w-full max-w-xl max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] overflow-y-auto rounded-2xl shadow-[0_16px_48px_rgb(var(--navy-rgb)/0.22)] border border-bordercream z-10 my-auto"
          >
            <div className="h-1 w-full bg-gold sticky top-0 z-20" />

            <button
              type="button"
              onClick={handleClose}
              className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-20 w-9 h-9 rounded-lg bg-cream hover:bg-bordercream/70 text-muted hover:text-navy flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              aria-label="Close admission enquiry dialog"
            >
              <X size={17} strokeWidth={1.5} />
            </button>

            <div className="p-5 sm:p-7 md:p-8 [@media(max-height:680px)]:p-5">
              {!isSubmitted ? (
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5 [@media(max-height:680px)]:mb-4 pr-9">
                    <div className="space-y-1.5 min-w-0">
                      <SectionEyebrow>Admissions Open 2027–28 · Vasai West</SectionEyebrow>
                      <h3 id="admission-modal-title" className="font-serif-display text-2xl sm:text-3xl font-medium text-navy leading-tight">
                        Enquire for Admission
                      </h3>
                      <p className="text-muted text-[13px] leading-relaxed">
                        Cambridge International education from Playgroup to Grade 12. Our admissions desk responds within one working day.
                      </p>
                    </div>
                    <MascotCompanion
                      id="waving"
                      variant="badge"
                      size="sm"
                      className="hidden sm:inline-flex"
                    />
                  </div>

                  <form onSubmit={handleSubmit} noValidate className="space-y-3.5 sm:space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label htmlFor="modal-parentName" className="block text-xs font-medium text-navy">
                          Parent's name <span className="text-rose-600">*</span>
                        </label>
                        <input
                          id="modal-parentName"
                          type="text"
                          name="parentName"
                          value={formData.parentName}
                          onChange={handleInputChange}
                          onBlur={handleBlur}
                          placeholder="Full name"
                          className={`w-full h-10 border px-3 text-base sm:text-[13px] rounded-lg focus:outline-none transition-colors duration-150 placeholder:text-muted/60 ${getFieldClass(
                            'parentName',
                            formData.parentName
                          )}`}
                        />
                        {touched.parentName && errors.parentName && (
                          <p className="text-xs text-rose-600 flex items-center gap-1.5">
                            <AlertCircle size={13} strokeWidth={1.5} className="shrink-0" />
                            <span>{errors.parentName}</span>
                          </p>
                        )}
                      </div>

                      <div className="space-y-1">
                        <label htmlFor="modal-phone" className="block text-xs font-medium text-navy">
                          Mobile number <span className="text-rose-600">*</span>
                        </label>
                        <input
                          id="modal-phone"
                          type="tel"
                          name="phone"
                          maxLength={10}
                          inputMode="numeric"
                          pattern="[0-9]*"
                          value={formData.phone}
                          onChange={handleInputChange}
                          onBlur={handleBlur}
                          placeholder="10-digit mobile number"
                          className={`w-full h-10 border px-3 text-base sm:text-[13px] rounded-lg tabular-nums focus:outline-none transition-colors duration-150 placeholder:text-muted/60 ${getFieldClass(
                            'phone',
                            formData.phone
                          )}`}
                        />
                        {touched.phone && errors.phone && (
                          <p className="text-xs text-rose-600 flex items-center gap-1.5">
                            <AlertCircle size={13} strokeWidth={1.5} className="shrink-0" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="modal-email" className="block text-xs font-medium text-navy">
                        Email address <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="modal-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        placeholder="parent@example.com"
                        className={`w-full h-10 border px-3 text-base sm:text-[13px] rounded-lg focus:outline-none transition-colors duration-150 placeholder:text-muted/60 ${getFieldClass(
                          'email',
                          formData.email
                        )}`}
                      />
                      {touched.email && errors.email && (
                        <p className="text-xs text-rose-600 flex items-center gap-1.5">
                          <AlertCircle size={13} strokeWidth={1.5} className="shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label htmlFor="modal-childName" className="block text-xs font-medium text-navy">
                          Child's name <span className="text-rose-600">*</span>
                        </label>
                        <input
                          id="modal-childName"
                          type="text"
                          name="childName"
                          value={formData.childName}
                          onChange={handleInputChange}
                          onBlur={handleBlur}
                          placeholder="Child's full name"
                          className={`w-full h-10 border px-3 text-base sm:text-[13px] rounded-lg focus:outline-none transition-colors duration-150 placeholder:text-muted/60 ${getFieldClass(
                            'childName',
                            formData.childName
                          )}`}
                        />
                        {touched.childName && errors.childName && (
                          <p className="text-xs text-rose-600 flex items-center gap-1.5">
                            <AlertCircle size={13} strokeWidth={1.5} className="shrink-0" />
                            <span>{errors.childName}</span>
                          </p>
                        )}
                      </div>

                      <div className="space-y-1">
                        <label htmlFor="modal-grade" className="block text-xs font-medium text-navy">
                          Applying for grade <span className="text-rose-600">*</span>
                        </label>
                        <select
                          id="modal-grade"
                          name="grade"
                          value={formData.grade}
                          onChange={handleInputChange}
                          onBlur={handleBlur}
                          className={`w-full h-10 border px-3 text-base sm:text-[13px] rounded-lg focus:outline-none transition-colors duration-150 cursor-pointer ${getFieldClass(
                            'grade',
                            formData.grade
                          )}`}
                        >
                          <option value="">Select grade</option>
                          <option>Playgroup (Age 2+)</option>
                          <option>Nursery (Age 3+)</option>
                          <option>Junior KG (Age 4+)</option>
                          <option>Senior KG (Age 5+)</option>
                          {Array.from({ length: 12 }, (_, i) => (
                            <option key={i + 1}>Grade {i + 1}</option>
                          ))}
                        </select>
                        {touched.grade && errors.grade && (
                          <p className="text-xs text-rose-600 flex items-center gap-1.5">
                            <AlertCircle size={13} strokeWidth={1.5} className="shrink-0" />
                            <span>{errors.grade}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <label htmlFor="modal-message" className="block text-xs font-medium text-navy">
                          Questions or remarks <span className="text-muted font-normal">(optional)</span>
                        </label>
                        <span className="text-xs text-muted tabular-nums">
                          {formData.message.length}/500
                        </span>
                      </div>
                      <input
                        id="modal-message"
                        type="text"
                        name="message"
                        maxLength={500}
                        value={formData.message}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        placeholder="Curriculum, transport, or campus visit questions"
                        className={`w-full h-10 border px-3 text-base sm:text-[13px] rounded-lg focus:outline-none transition-colors duration-150 placeholder:text-muted/60 ${touched.message && errors.message
                          ? 'border-rose-400 focus:border-rose-500 bg-rose-50/20 text-navy'
                          : formData.message.trim().length > 0
                            ? 'border-emerald-600 focus:border-emerald-600 bg-emerald-50/15 text-navy'
                            : 'border-bordercream focus:border-teal bg-white text-navy'
                          }`}
                      />
                      {touched.message && errors.message && (
                        <p className="text-xs text-rose-600 flex items-center gap-1.5">
                          <AlertCircle size={13} strokeWidth={1.5} className="shrink-0" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full h-11 bg-navy hover:bg-navy/90 text-white font-medium text-sm rounded-lg transition-colors duration-150 flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
                    >
                      <span>Submit admission enquiry</span>
                      <ArrowRight size={16} strokeWidth={1.5} />
                    </button>

                    <div className="pt-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <ShieldCheck size={14} strokeWidth={1.5} className="text-teal" />
                        <span>Confidential</span>
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>No obligation</span>
                      <span aria-hidden="true">·</span>
                      <span>2027–28 Admissions</span>
                    </div>
                  </form>
                </div>
              ) : (
                <div className="text-center py-8 space-y-4 max-w-sm mx-auto">
                  <MascotCompanion id="celebrating" size="md" animate="pop" />
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-navy/10 text-navy px-3 py-1 text-xs font-medium">
                    <Check size={14} strokeWidth={1.75} aria-hidden="true" />
                    <span>Enquiry Received</span>
                  </div>
                  <h3 className="font-serif-display text-2xl font-medium text-navy">
                    Thank you! We&apos;ll be in touch
                  </h3>
                  <p className="text-muted text-[13px] leading-relaxed">
                    Thank you for your interest in The School of Excellence. Our admissions team will review your enquiry for{' '}
                    <span className="font-medium text-navy">{formData.childName}</span> and contact you at{' '}
                    <span className="font-medium text-navy tabular-nums">{formData.phone}</span> within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="inline-flex items-center justify-center h-10 bg-cream border border-bordercream text-navy font-medium text-[13px] px-6 rounded-lg hover:border-navy/40 transition-colors duration-150"
                  >
                    Close window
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
