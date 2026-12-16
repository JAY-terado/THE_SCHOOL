import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Check, ClipboardList, BookOpen, FileText, Building2 } from 'lucide-react';
import { validateName, validatePhone, validateEmail, validateRequired, validateMessage } from '../utils/validation';
import PageHeader from '../components/ui/PageHeader';
import SectionHeading from '../components/ui/SectionHeading';
import { FormInput, FormSelect, FormTextarea } from '../components/ui/FormControls';
import { fadeInUp, EASE_EDITORIAL } from '../components/ui/motionTokens';

const Contact: React.FC = () => {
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
    const cleanValue = name === 'phone' ? value.replace(/\D/g, '').slice(0, 10) : value;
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

  const isFieldValid = (name: string, value: string) =>
    value.trim().length > 0 && !errors[name] && validateField(name, value) === null;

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

    console.log('Contact Message Submitted:', formData);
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
    { icon: ClipboardList, name: 'Apply Now', path: '/admissions' },
    { icon: BookOpen, name: 'View Academics', path: '/academics' },
    { icon: FileText, name: 'Download Brochure', path: '/admissions#apply' },
    { icon: Building2, name: 'See Infrastructure', path: '/infrastructure' },
  ];

  return (
    <div>
      <PageHeader
        breadcrumb="Contact Us"
        eyebrow="Get in Touch"
        title={
          <>
            We'd love to<br />
            <span className="italic text-gold-light font-normal">hear from you</span>
          </>
        }
        subtitle="Whether you have a question about admissions, want to schedule a campus tour, or simply want to learn more — our team is here to help."
      />

      {/* ── CONTACT MAIN ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-offwhite">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
          {/* Info Column */}
          <motion.div {...fadeInUp} className="md:col-span-5 space-y-6">
            <div>
              <SectionHeading
                eyebrow="Contact Details"
                align="left"
                className="!mb-3"
                title={
                  <>
                    Reach us<br />
                    <span className="italic text-teal font-normal">any way you like</span>
                  </>
                }
                subtitle="Our admissions and administrative team is available Monday to Saturday during school hours. We respond to all enquiries within one working day."
              />
            </div>

            <div className="space-y-4">
              <div className="bg-cream p-5 border-l-4 border-gold rounded-card">
                <h3 className="text-xs uppercase tracking-wider text-gold-ink font-bold mb-1.5 flex items-center gap-1.5">
                  <MapPin size={13} aria-hidden="true" />
                  <span>Campus Address</span>
                </h3>
                <p className="text-navy font-semibold text-xs leading-relaxed">
                  The School of Excellence<br />
                  RAJHANS DREAMS EMERALD TOPAZ, behind Bishop House,<br />
                  Suyog Nagar, Vasai West, Vasai-Virar, Maharashtra 401202
                </p>
              </div>
              <div className="bg-cream p-5 border-l-4 border-gold rounded-card">
                <h3 className="text-xs uppercase tracking-wider text-gold-ink font-bold mb-1.5 flex items-center gap-1.5">
                  <Phone size={13} aria-hidden="true" />
                  <span>Admissions Office</span>
                </h3>
                <p className="text-navy font-semibold text-xs leading-relaxed tabular-figures">
                  +1 (555) 987-6543<br />
                  admissions@schoolofexcellence.edu
                </p>
              </div>
              <div className="bg-cream p-5 border-l-4 border-gold rounded-card">
                <h3 className="text-xs uppercase tracking-wider text-gold-ink font-bold mb-1.5 flex items-center gap-1.5">
                  <Mail size={13} aria-hidden="true" />
                  <span>General Enquiries</span>
                </h3>
                <p className="text-navy font-semibold text-xs leading-relaxed tabular-figures">
                  +1 (555) 123-4567<br />
                  info@schoolofexcellence.edu
                </p>
              </div>
              <div className="bg-cream p-5 border-l-4 border-gold rounded-card">
                <h3 className="text-xs uppercase tracking-wider text-gold-ink font-bold mb-1.5 flex items-center gap-1.5">
                  <Clock size={13} aria-hidden="true" />
                  <span>Office Hours</span>
                </h3>
                <p className="text-navy font-semibold text-xs leading-relaxed">
                  Monday – Friday: 8:00 AM – 5:00 PM<br />
                  Saturday: 9:00 AM – 1:00 PM
                </p>
              </div>
            </div>

            <div className="bg-navy text-white p-6 rounded-card border-l-4 border-gold shadow-card space-y-3">
              <h3 className="text-xs uppercase tracking-widest text-gold-light font-bold">WhatsApp Desk</h3>
              <p className="text-xs text-white/80 leading-relaxed">
                For quick queries, campus visit bookings, and admissions enquiries.
              </p>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="inline-block bg-gold text-navy text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded-control hover:bg-gold-light transition-colors duration-150"
              >
                Chat on WhatsApp →
              </a>
            </div>
          </motion.div>

          {/* Form Column */}
          <motion.div {...fadeInUp} className="md:col-span-7 space-y-6">
            <div className="bg-cream p-6 sm:p-8 md:p-10 border border-bordercream rounded-card shadow-card">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                    className="space-y-4"
                  >
                    <div>
                      <h3 className="font-serif-display text-2xl font-bold text-navy mb-1">Send Us a Message</h3>
                      <p className="text-xs text-muted mb-4">
                        Fill in the form and our team will respond within one working day.
                      </p>
                    </div>

                    <FormInput
                      id="contact-name"
                      type="text"
                      name="name"
                      label="Full Name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      onBlur={handleBlur}
                      error={errors.name}
                      touched={touched.name}
                      isValid={isFieldValid('name', formData.name)}
                      placeholder="Your full name"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <FormInput
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        label="Phone Number"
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
                      <FormInput
                        id="contact-email"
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
                        placeholder="name@example.com"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <FormSelect
                        id="contact-role"
                        name="role"
                        label="I am a"
                        required
                        value={formData.role}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        error={errors.role}
                        touched={touched.role}
                        isValid={isFieldValid('role', formData.role)}
                      >
                        <option value="">Select</option>
                        <option>Prospective Parent</option>
                        <option>Current Parent</option>
                        <option>Student</option>
                        <option>Media / Press</option>
                        <option>Other</option>
                      </FormSelect>

                      <FormSelect
                        id="contact-subject"
                        name="subject"
                        label="Subject"
                        required
                        value={formData.subject}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        error={errors.subject}
                        touched={touched.subject}
                        isValid={isFieldValid('subject', formData.subject)}
                      >
                        <option value="">Select a topic</option>
                        <option>Admission Enquiry</option>
                        <option>Campus Tour Request</option>
                        <option>Academic Query</option>
                        <option>Transport Information</option>
                        <option>Fee Structure</option>
                        <option>General Enquiry</option>
                      </FormSelect>
                    </div>

                    <FormTextarea
                      id="contact-message"
                      name="message"
                      label="Message"
                      required
                      maxLength={1000}
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      onBlur={handleBlur}
                      error={errors.message}
                      touched={touched.message}
                      isValid={isFieldValid('message', formData.message)}
                      rightMeta={
                        <span className="text-[11px] text-muted tabular-figures">
                          {formData.message.length}/1000
                        </span>
                      }
                      placeholder="How can our team help you?"
                    />

                    <button
                      type="submit"
                      className="w-full bg-navy text-white font-semibold text-xs uppercase tracking-wider py-3.5 rounded-control hover:bg-navy-dark transition-colors duration-150 mt-2 cursor-pointer shadow-card"
                    >
                      Send Message
                    </button>
                    <p className="text-xs text-muted text-center pt-1">
                      We respect your privacy. Your details will never be shared with third parties.
                    </p>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                    className="text-center py-12 space-y-4"
                  >
                    <div className="w-14 h-14 bg-teal-light text-teal-dark rounded-full flex items-center justify-center mx-auto mb-2">
                      <Check size={28} aria-hidden="true" />
                    </div>
                    <h3 className="font-serif-display text-2xl font-bold text-navy">Message Sent Successfully</h3>
                    <p className="text-muted text-sm max-w-sm mx-auto leading-relaxed">
                      Thank you for contacting us. We have received your query and a team member will respond within one working day.
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsSubmitted(false)}
                      className="border border-navy text-navy font-semibold text-xs uppercase tracking-wider px-6 py-2.5 rounded-control hover:bg-navy hover:text-white transition-colors duration-150 mt-2 cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="bg-navy text-white p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-card rounded-card">
              <div>
                <h3 className="font-serif-display text-lg font-bold text-gold-light mb-1">Schedule a Campus Tour</h3>
                <p className="text-white/75 text-xs leading-relaxed max-w-sm">
                  The best way to experience TSE is in person. Book a guided visit and see our campus come alive.
                </p>
              </div>
              <Link
                to="/admissions"
                className="bg-gold text-navy font-semibold text-xs uppercase tracking-wider px-5 py-3 rounded-control hover:bg-gold-light transition-colors duration-150 shrink-0"
              >
                Book a Tour →
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── MAP BLOCK ── */}
      <section className="bg-cream border-t border-b border-bordercream py-14 px-4">
        <div className="max-w-xl mx-auto flex flex-col items-center justify-center gap-3 text-center">
          <div className="w-12 h-12 rounded-full bg-white border border-bordercream flex items-center justify-center text-teal shadow-card mb-1">
            <MapPin size={22} strokeWidth={1.5} aria-hidden="true" />
          </div>
          <h3 className="font-serif-display text-2xl font-bold text-navy">The School of Excellence</h3>
          <p className="text-muted text-xs max-w-md leading-relaxed">
            RAJHANS DREAMS EMERALD TOPAZ, behind Bishop House, Suyog Nagar, Vasai West, Vasai-Virar, Maharashtra 401202
          </p>
          <a
            href="https://www.google.com/maps/search/?api=1&query=RAJHANS+DREAMS+EMERALD+TOPAZ+behind+Bishop+House+Suyog+Nagar+Vasai+West+Maharashtra+401202"
            target="_blank"
            rel="noreferrer"
            className="border border-navy text-navy font-semibold text-xs uppercase tracking-wider px-6 py-3 rounded-control hover:bg-navy hover:text-white transition-colors duration-150 mt-2"
          >
            Open in Google Maps →
          </a>
        </div>
      </section>

      {/* ── QUICK LINKS GRID ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-offwhite">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            eyebrow="Looking for something specific?"
            title="Quick links for common needs"
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className="flex flex-col items-center gap-3 p-7 bg-white border border-bordercream rounded-card text-center text-navy hover:bg-navy hover:text-white hover:border-navy transition-colors duration-200 group shadow-card"
                >
                  <div className="w-11 h-11 rounded-control bg-cream group-hover:bg-white/10 flex items-center justify-center text-teal group-hover:text-gold-light transition-colors duration-200">
                    <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <strong className="text-xs uppercase tracking-wider font-semibold">{link.name}</strong>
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
