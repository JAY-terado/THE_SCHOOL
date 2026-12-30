import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Check,
  AlertCircle,
  ArrowRight,
  FileText,
  BookOpen,
  Building2,
  Users,
} from 'lucide-react';
import {
  validateName,
  validatePhone,
  validateEmail,
  validateRequired,
  validateMessage,
} from '../utils/validation';
import PageHeader from '../components/PageHeader';
import SectionEyebrow from '../components/SectionEyebrow';
import MascotCompanion from '../components/MascotCompanion';
import { useGsapReveal } from '../hooks/useGsapReveal';

const Contact: React.FC = () => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useGsapReveal(pageRef);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    role: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validateField = (fieldName: string, value: string): string | null => {
    switch (fieldName) {
      case 'name':
        return validateName(value, 'Full Name');
      case 'phone':
        return validatePhone(value);
      case 'email':
        return validateEmail(value);
      case 'role':
        return validateRequired(value, 'Your Role');
      case 'subject':
        return validateRequired(value, 'Subject');
      case 'message':
        return validateRequired(value, 'Message') || validateMessage(value, 1000);
      default:
        return null;
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    let cleanValue = value;
    if (name === 'phone') {
      cleanValue = value.replace(/\D/g, '').slice(0, 10);
    }
    setFormData((prev) => ({ ...prev, [name]: cleanValue }));

    const err = validateField(name, cleanValue);
    setErrors((prev) => ({ ...prev, [name]: err || '' }));
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const err = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: err || '' }));
  };

  const isFieldValid = (name: string, value: string) => {
    return value.trim().length > 0 && !errors[name] && validateField(name, value) === null;
  };

  const getFieldClass = (name: string, value: string) => {
    const isErr = touched[name] && !!errors[name];
    const isValid = isFieldValid(name, value);

    if (isErr) {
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
    const fields = ['name', 'phone', 'email', 'role', 'subject', 'message'];

    fields.forEach((f) => {
      newTouched[f] = true;
      const err = validateField(f, formData[f as keyof typeof formData] || '');
      if (err) newErrors[f] = err;
    });

    setTouched(newTouched);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setIsSubmitted(true);
    setFormData({
      name: '',
      phone: '',
      email: '',
      role: '',
      subject: '',
      message: '',
    });
    setTouched({});
    setErrors({});
  };

  const quickLinks = [
    { icon: FileText, name: 'Admissions Guide', path: '/admissions' },
    { icon: BookOpen, name: 'Academic Roadmap', path: '/academics' },
    { icon: Building2, name: 'Safety & Campus Life', path: '/campus-life#safety' },
    { icon: Users, name: 'Parent Partnership', path: '/parents' },
  ];

  return (
    <div ref={pageRef}>
      <PageHeader
        eyebrow="Get in Touch"
        title="We'd love to"
        titleAccent="hear from you"
        description="Whether you have a question about admissions, want to schedule a campus tour, or wish to meet our educators—our team is ready to assist."
        bannerImage="/TSE-Hero-Banners(1)/heroes/contact.webp"
        bannerAlt="Welcoming admissions coordinator smiling while answering a call at the reception desk"
        bannerPosition="object-[center_20%]"
      />

      {/* ── CONTACT MAIN ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-ivory">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Info Column */}
          <div data-gsap="reveal" className="lg:col-span-5 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-3">
                <SectionEyebrow>Contact Details</SectionEyebrow>
                <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-navy leading-[1.15]">
                  Reach us <span className="text-teal-dark font-normal">any way you like</span>
                </h2>
                <p className="text-muted text-sm leading-relaxed">
                  Our admissions and administrative team is available Monday to Saturday during school hours and responds within one working day.
                </p>
              </div>
              <MascotCompanion id="welcoming" size="sm" animate="settle" className="shrink-0" />
            </div>

            <div className="space-y-3.5">
              <div className="bg-cream p-5 border border-bordercream border-l-4 border-l-gold rounded-xl">
                <h3 className="text-xs text-gold font-medium mb-1.5 flex items-center gap-1.5">
                  <MapPin size={14} strokeWidth={1.5} />
                  <span>Campus Address</span>
                </h3>
                <p className="text-navy font-medium text-[13px] leading-relaxed">
                  The School of Excellence<br />
                  Vasai West, Palghar, Maharashtra
                </p>
              </div>
              <div className="bg-cream p-5 border border-bordercream border-l-4 border-l-teal rounded-xl">
                <h3 className="text-xs text-teal-dark font-medium mb-1.5 flex items-center gap-1.5">
                  <Phone size={14} strokeWidth={1.5} />
                  <span>Admissions Office</span>
                </h3>
                <p className="text-navy font-medium text-[13px] leading-relaxed tabular-nums">
                  +91 98765 43210<br />
                  admissions@schoolofexcellence.edu
                </p>
              </div>
              <div className="bg-cream p-5 border border-bordercream border-l-4 border-l-navy rounded-xl">
                <h3 className="text-xs text-navy font-medium mb-1.5 flex items-center gap-1.5">
                  <Mail size={14} strokeWidth={1.5} />
                  <span>General Enquiries</span>
                </h3>
                <p className="text-navy font-medium text-[13px] leading-relaxed">
                  info@schoolofexcellence.edu<br />
                  careers@schoolofexcellence.edu
                </p>
              </div>
              <div className="bg-cream p-5 border border-bordercream border-l-4 border-l-gold rounded-xl">
                <h3 className="text-xs text-gold font-medium mb-1.5 flex items-center gap-1.5">
                  <Clock size={14} strokeWidth={1.5} />
                  <span>Office Hours</span>
                </h3>
                <p className="text-navy font-medium text-[13px] leading-relaxed tabular-nums">
                  Monday – Friday: 8:00 AM – 5:00 PM<br />
                  Saturday: 9:00 AM – 1:00 PM
                </p>
              </div>
            </div>

            <div className="bg-navy text-white p-6 rounded-xl border-l-4 border-gold space-y-3">
              <h3 className="text-xs text-gold font-medium">WhatsApp Admissions Desk</h3>
              <p className="text-[13px] text-white/75 leading-relaxed">
                For quick queries, campus visit bookings, and admissions guidance.
              </p>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 h-10 bg-gold text-navy text-[13px] font-medium px-4 rounded-lg hover:bg-gold/90 transition-colors duration-150"
              >
                <img
                  src="/icons/whatsapp-navy.svg"
                  alt=""
                  aria-hidden="true"
                  width={16}
                  height={16}
                  className="w-4 h-4 object-contain shrink-0"
                />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Form Column */}
          <div data-gsap="reveal" className="lg:col-span-7 space-y-6">
            <div className="bg-cream p-6 sm:p-8 md:p-10 border border-bordercream rounded-2xl">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <div>
                      <h3 className="font-serif-display text-2xl font-medium text-navy mb-1">
                        Send Us a Message
                      </h3>
                      <p className="text-[13px] text-muted mb-4">
                        Fill in the form and we will reply within one working day.
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="con-name" className="block text-xs font-medium text-navy">
                        Full name <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="con-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        placeholder="Your full name"
                        className={`w-full h-11 sm:h-10 border px-3 text-base sm:text-[13px] rounded-lg focus:outline-none transition-colors duration-150 ${getFieldClass(
                          'name',
                          formData.name
                        )}`}
                      />
                      {touched.name && errors.name && (
                        <p className="text-xs text-rose-600 flex items-center gap-1.5">
                          <AlertCircle size={13} strokeWidth={1.5} className="shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label htmlFor="con-phone" className="block text-xs font-medium text-navy">
                          Phone number <span className="text-rose-600">*</span>
                        </label>
                        <input
                          id="con-phone"
                          type="tel"
                          name="phone"
                          maxLength={10}
                          inputMode="numeric"
                          pattern="[0-9]*"
                          value={formData.phone}
                          onChange={handleInputChange}
                          onBlur={handleBlur}
                          placeholder="10-digit mobile number"
                          className={`w-full h-11 sm:h-10 border px-3 text-base sm:text-[13px] rounded-lg tabular-nums focus:outline-none transition-colors duration-150 ${getFieldClass(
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
                      <div className="space-y-1.5">
                        <label htmlFor="con-email" className="block text-xs font-medium text-navy">
                          Email address <span className="text-rose-600">*</span>
                        </label>
                        <input
                          id="con-email"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          onBlur={handleBlur}
                          placeholder="email@example.com"
                          className={`w-full h-11 sm:h-10 border px-3 text-base sm:text-[13px] rounded-lg focus:outline-none transition-colors duration-150 ${getFieldClass(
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
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label htmlFor="con-role" className="block text-xs font-medium text-navy">
                          I am a <span className="text-rose-600">*</span>
                        </label>
                        <select
                          id="con-role"
                          name="role"
                          value={formData.role}
                          onChange={handleInputChange}
                          onBlur={handleBlur}
                          className={`w-full h-11 sm:h-10 border px-3 text-base sm:text-[13px] rounded-lg focus:outline-none transition-colors duration-150 ${getFieldClass(
                            'role',
                            formData.role
                          )}`}
                        >
                          <option value="">Select role</option>
                          <option>Prospective Parent</option>
                          <option>Current Parent</option>
                          <option>Student</option>
                          <option>Media / Press</option>
                          <option>Other</option>
                        </select>
                        {touched.role && errors.role && (
                          <p className="text-xs text-rose-600 flex items-center gap-1.5">
                            <AlertCircle size={13} strokeWidth={1.5} className="shrink-0" />
                            <span>{errors.role}</span>
                          </p>
                        )}
                      </div>
                      <div className="space-y-1.5">
                        <label htmlFor="con-subject" className="block text-xs font-medium text-navy">
                          Subject <span className="text-rose-600">*</span>
                        </label>
                        <select
                          id="con-subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          onBlur={handleBlur}
                          className={`w-full h-11 sm:h-10 border px-3 text-base sm:text-[13px] rounded-lg focus:outline-none transition-colors duration-150 ${getFieldClass(
                            'subject',
                            formData.subject
                          )}`}
                        >
                          <option value="">Select a topic</option>
                          <option>Admission Enquiry</option>
                          <option>Campus Tour Request</option>
                          <option>Academic Query</option>
                          <option>Transport Information</option>
                          <option>Fee Structure</option>
                          <option>General Enquiry</option>
                        </select>
                        {touched.subject && errors.subject && (
                          <p className="text-xs text-rose-600 flex items-center gap-1.5">
                            <AlertCircle size={13} strokeWidth={1.5} className="shrink-0" />
                            <span>{errors.subject}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <label htmlFor="con-message" className="block text-xs font-medium text-navy">
                          Message <span className="text-rose-600">*</span>
                        </label>
                        <span className="text-xs text-muted tabular-nums">{formData.message.length}/1000</span>
                      </div>
                      <textarea
                        id="con-message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        maxLength={1000}
                        placeholder="Tell us how we can help you"
                        className={`w-full border px-3 py-2.5 text-base sm:text-[13px] rounded-lg focus:outline-none transition-colors duration-150 min-h-[120px] resize-y ${touched.message && errors.message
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
                      className="w-full h-11 bg-navy text-white font-medium text-sm rounded-lg hover:bg-navy/90 transition-colors duration-150 mt-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
                    >
                      Send message
                    </button>
                    <p className="text-xs text-muted text-center pt-1">
                      We respect your privacy. Your information is never shared with third parties.
                    </p>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="text-center py-10 space-y-4"
                  >
                    <MascotCompanion id="celebrating" size="md" animate="pop" />
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-navy/10 text-navy px-3 py-1 text-xs font-medium">
                      <Check size={14} strokeWidth={1.75} aria-hidden="true" />
                      <span>Message Sent</span>
                    </div>
                    <h3 className="font-serif-display text-2xl font-medium text-navy">
                      We&apos;ll reply shortly
                    </h3>
                    <p className="text-muted text-sm max-w-sm mx-auto leading-relaxed">
                      Thank you for contacting us. A representative from our team will email or call you within one working day.
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsSubmitted(false)}
                      className="inline-flex items-center justify-center h-10 border border-bordercream bg-white text-navy font-medium text-[13px] px-5 rounded-lg hover:border-navy/40 transition-colors duration-150"
                    >
                      Send another message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="bg-navy text-white p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 rounded-2xl">
              <div>
                <h3 className="font-serif-display text-xl font-medium text-gold mb-1">
                  Begin Your Child's Application
                </h3>
                <p className="text-white/75 text-[13px] leading-relaxed max-w-sm">
                  Review our 5-step admissions pathway, required documents, and 2027–28 enquiry form.
                </p>
              </div>
              <Link
                to="/admissions"
                className="inline-flex items-center gap-2 h-10 bg-gold text-navy font-medium text-[13px] px-5 rounded-lg hover:bg-gold/90 transition-colors duration-150 shrink-0 self-start sm:self-center"
              >
                <span>Admission Guidelines</span>
                <ArrowRight size={14} strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── CAMPUS LOCATION CARD ── */}
      <section className="bg-cream border-t border-b border-bordercream py-12 sm:py-14 px-4 sm:px-6 xl:px-8">
        <div data-gsap="reveal" className="max-w-6xl mx-auto bg-white border border-bordercream rounded-2xl p-6 sm:p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-[72px] h-[88px] sm:w-20 sm:h-24 rounded-xl bg-navy border border-gold/30 p-2.5 flex items-center justify-center shrink-0">
              <img
                src="/TSE-Transparent-Logos/TSE-Initials.png"
                alt="TSE institutional signature crest"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="space-y-1.5">
              <SectionEyebrow>Visit Us</SectionEyebrow>
              <h3 className="font-serif-display text-2xl font-medium text-navy">
                The School of Excellence · Vasai West
              </h3>
              <p className="text-muted text-sm">
                Vasai West, Palghar, Maharashtra · Guided campus tours available Mon–Sat, 9:00 AM – 3:00 PM
              </p>
            </div>
          </div>
          <a
            href="https://maps.google.com/?q=Vasai+West,+Maharashtra"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-lg bg-navy text-white font-medium text-sm hover:bg-navy/90 transition-colors duration-150 shrink-0 self-start md:self-center"
          >
            <span>Open in Google Maps</span>
            <ArrowRight size={16} strokeWidth={1.5} />
          </a>
        </div>
      </section>

      {/* ── QUICK LINKS GRID ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-ivory">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-xl mb-10 space-y-2.5">
            <SectionEyebrow>Looking for something specific?</SectionEyebrow>
            <h2 className="font-serif-display text-3xl font-medium text-navy leading-[1.15]">
              Explore key pages
            </h2>
          </div>

          <div data-gsap="stagger" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {quickLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  data-gsap="item"
                  className="flex items-center gap-3 p-4 sm:p-5 bg-white border border-bordercream rounded-xl text-navy hover:border-gold hover:bg-cream transition-colors duration-150 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-cream border border-bordercream flex items-center justify-center text-teal-dark shrink-0">
                    <Icon size={18} strokeWidth={1.5} />
                  </div>
                  <strong className="text-[13px] font-medium text-navy">{item.name}</strong>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
