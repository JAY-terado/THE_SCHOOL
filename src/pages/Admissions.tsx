import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  FileText,
  Award,
  ShieldAlert,
  Heart,
  Trophy,
  UserCheck,
  Users,
  ArrowRight,
} from 'lucide-react';
import { validateName, validatePhone, validateEmail, validateRequired, validateDob, validateMessage } from '../utils/validation';
import PageHeader from '../components/ui/PageHeader';
import SectionHeading from '../components/ui/SectionHeading';
import CTABand from '../components/ui/CTABand';
import Accordion from '../components/ui/Accordion';
import { FormInput, FormSelect, FormTextarea } from '../components/ui/FormControls';
import { fadeInUp, EASE_EDITORIAL } from '../components/ui/motionTokens';

const Admissions: React.FC = () => {
  const [formData, setFormData] = useState({
    parentName: '',
    phone: '',
    email: '',
    childName: '',
    childDob: '',
    grade: '',
    year: '2027–28',
    source: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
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
      case 'childDob':
        return validateDob(value);
      case 'grade':
        return validateRequired(value, 'Applying Grade');
      case 'message':
        return validateMessage(value, 1000);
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
    const fields = ['parentName', 'phone', 'email', 'childName', 'childDob', 'grade', 'message'];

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

    console.log('Enquiry Data Submitted:', formData);
    setIsSubmitted(true);
    setFormData({
      parentName: '',
      phone: '',
      email: '',
      childName: '',
      childDob: '',
      grade: '',
      year: '2027–28',
      source: '',
      message: '',
    });
    setTouched({});
    setErrors({});
  };

  const choicePillars = [
    { icon: <Award className="text-teal" size={22} strokeWidth={1.5} aria-hidden="true" />, title: 'Innovative Curriculum', desc: 'A future-focused academic programme that builds thinkers, not just test-takers.' },
    { icon: <UserCheck className="text-teal" size={22} strokeWidth={1.5} aria-hidden="true" />, title: 'Low Student-Teacher Ratio', desc: 'Every child receives personalised attention. No one gets lost in a crowd here.' },
    { icon: <Heart className="text-teal" size={22} strokeWidth={1.5} aria-hidden="true" />, title: 'Holistic Development', desc: 'Academics, arts, sports, and values — your child grows in every dimension.' },
    { icon: <ShieldAlert className="text-teal" size={22} strokeWidth={1.5} aria-hidden="true" />, title: 'Safe & Secure Campus', desc: 'CCTV monitoring, trained staff, child-safe architecture, and a caring culture of protection.' },
    { icon: <Users className="text-teal" size={22} strokeWidth={1.5} aria-hidden="true" />, title: 'Parent Partnership', desc: 'We keep you informed, involved, and valued at every step of your child\'s journey.' },
    { icon: <Trophy className="text-teal" size={22} strokeWidth={1.5} aria-hidden="true" />, title: 'Future Readiness', desc: 'AI literacy, entrepreneurship, and digital fluency preparing children for the world ahead.' },
  ];

  const steps = [
    { num: '01', title: 'Enquiry Form', desc: 'Fill out our online enquiry form or call us directly. Our team reaches out within 24 hours to answer your questions and share programme details.' },
    { num: '02', title: 'Campus Visit', desc: 'Schedule a guided tour of our campus. Meet our educators, see our learning spaces, and experience the TSE environment firsthand.' },
    { num: '03', title: 'Interaction & Assessment', desc: 'A friendly, age-appropriate interaction with your child — a conversation rather than a test, helping us understand how they learn and what excites them.' },
    { num: '04', title: 'Document Submission', desc: 'Submit the required documents: birth certificate, previous school records, photographs, and any medical support details we should know.' },
    { num: '05', title: 'Enrolment Confirmation', desc: 'Complete fee formalities and receive your enrolment pack, orientation schedule, and welcome kit. Your child\'s journey begins here.' },
  ];

  const faqs = [
    {
      q: 'What is the student-teacher ratio?',
      a: 'We maintain a low student-teacher ratio to ensure every child receives personalised attention. For Early Years and Primary sections, our ratio is approximately 10:1, and for Middle and Secondary sections, 15:1. This allows teachers to truly know, support, and challenge each learner.',
    },
    {
      q: 'Do you provide transport facilities?',
      a: 'Yes, we offer school bus services across all key residential sectors. Our buses are GPS-tracked, accompanied by a trained attendant, and operate on fixed, reliable routes. Detailed route plans and safety guidelines are shared during enrolment.',
    },
    {
      q: 'How do you ensure the safety of students on campus?',
      a: 'Student safety is our highest priority. Our campus is secured with 24/7 CCTV surveillance covering all areas, trained security personnel at all gates, a strict visitor verification protocol, a medical clinic staffed by a qualified nurse, and regular safety drills. All staff undergo thorough background verification.',
    },
    {
      q: 'What extracurricular activities are available?',
      a: 'We offer a wide range of activities including robotics, debate, visual arts, music, dance, drama, coding, sustainability initiatives, sports, student council, and MUN. Every child is encouraged to explore their interests beyond academics.',
    },
    {
      q: 'Is a mid-year admission possible?',
      a: 'Mid-year admissions are considered on a case-by-case basis depending on seat availability. Please contact our admissions office directly, and we will guide you through seat availability and transition support.',
    },
    {
      q: 'What meal and cafeteria facilities are available?',
      a: 'Our school cafeteria serves nutritionally balanced, hygienic meals prepared fresh daily. We offer vegetarian options as standard, with special dietary requirements accommodated, and nutritionist-reviewed menus.',
    },
    {
      q: 'How do you support children with different learning needs?',
      a: 'We believe every child thrives when properly supported. Our trained special educators, school counsellors, and differentiated teaching strategies support children with varied learning profiles.',
    },
  ];

  const docsAll = [
    "Child's birth certificate (original + copy)",
    '2 passport-size photographs of the child and 1 each of the parents',
    'Aadhaar card (child & parents)',
    'PAN Card (parents)',
    'Medical Fitness Certificate',
  ];

  const docsOlder = [
    "Previous school's Transfer Certificate (TC)",
    "Last year's academic report card",
  ];

  return (
    <div>
      <PageHeader
        breadcrumb="Admissions"
        eyebrow="Admissions Open 2027–28"
        title={
          <>
            Begin your child's<br />
            <span className="italic text-gold-light font-normal">excellence journey</span>
          </>
        }
        subtitle="A simple, transparent admissions process designed to help us understand your child — and help you understand us."
      />

      {/* ── WHY CHOOSE TSE ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-offwhite">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            eyebrow="Why Families Entrust Us"
            title="A definitive foundation for a complex world"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {choicePillars.map((pillar) => (
              <motion.div
                key={pillar.title}
                {...fadeInUp}
                className="bg-white border border-bordercream p-6 sm:p-7 rounded-card shadow-card hover:border-gold transition-colors duration-200"
              >
                <div className="w-10 h-10 rounded-control bg-teal-light/60 flex items-center justify-center mb-4">
                  {pillar.icon}
                </div>
                <h3 className="font-serif-display text-lg font-bold text-navy mb-2">{pillar.title}</h3>
                <p className="text-muted text-xs leading-relaxed">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ENROLMENT PROCESS ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-cream border-t border-b border-bordercream" id="process">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
          <motion.div {...fadeInUp} className="md:col-span-5 space-y-5">
            <SectionHeading
              eyebrow="The Process"
              align="left"
              className="!mb-4"
              title={
                <>
                  Your Pathway<br />
                  <span className="italic text-teal font-normal">to Enrolment</span>
                </>
              }
            />
            <p className="text-muted text-sm leading-relaxed">
              We've designed our admissions process to be warm, transparent, and focused on understanding your child as a whole person — not just assessing academic readiness.
            </p>
            <p className="text-muted text-sm leading-relaxed">
              From your first enquiry to your child's first day, our admissions team is here to guide you at every step.
            </p>

            <div className="bg-navy text-white p-6 rounded-card border-l-4 border-gold shadow-card flex flex-col gap-1.5">
              <span className="text-xs text-white/75 font-semibold uppercase tracking-wider">Speak to Admissions</span>
              <p className="text-base font-semibold tracking-wide text-gold-light tabular-figures">
                +1 (555) 987-6543
              </p>
              <p className="text-xs text-white/70">
                Mon – Sat, 9:00 AM – 4:00 PM
              </p>
            </div>
          </motion.div>

          <div className="md:col-span-7 space-y-6 relative">
            <div className="absolute left-6 top-6 bottom-6 w-[1.5px] bg-gold/40 hidden sm:block" aria-hidden="true" />

            {steps.map((step) => (
              <motion.div
                key={step.num}
                {...fadeInUp}
                className="flex gap-4 sm:gap-6 items-start relative z-10"
              >
                <div className="w-12 h-12 rounded-control bg-gold text-navy font-serif-display font-bold text-lg flex items-center justify-center shadow-card shrink-0 tabular-figures">
                  {step.num}
                </div>
                <div className="bg-white p-6 border border-bordercream rounded-card shadow-card flex-grow">
                  <h3 className="font-serif-display text-lg font-bold text-navy mb-1.5">{step.title}</h3>
                  <p className="text-muted text-xs leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ENQUIRY FORM ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-offwhite" id="apply">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
          <motion.div {...fadeInUp} className="md:col-span-5 space-y-5">
            <SectionHeading
              eyebrow="Apply Now"
              align="left"
              className="!mb-4"
              title={
                <>
                  Start your<br />
                  <span className="italic text-teal font-normal">enquiry today</span>
                </>
              }
            />
            <p className="text-muted text-sm leading-relaxed">
              Fill in the form and our admissions team will contact you within one working day. We look forward to welcoming your family.
            </p>

            <div className="space-y-4">
              <div className="bg-cream p-5 border-l-4 border-gold rounded-card">
                <h3 className="text-xs uppercase tracking-wider text-gold-ink font-bold mb-1">Admissions Office</h3>
                <p className="text-navy font-semibold text-xs leading-relaxed tabular-figures">
                  +1 (555) 987-6543<br />
                  admissions@schoolofexcellence.edu
                </p>
              </div>
              <div className="bg-cream p-5 border-l-4 border-gold rounded-card">
                <h3 className="text-xs uppercase tracking-wider text-gold-ink font-bold mb-1">WhatsApp Enquiries</h3>
                <p className="text-navy font-semibold text-xs leading-relaxed tabular-figures">
                  +91 98765 43210<br />
                  Available 9:00 AM – 6:00 PM
                </p>
              </div>
              <div className="bg-cream p-5 border-l-4 border-gold rounded-card">
                <h3 className="text-xs uppercase tracking-wider text-gold-ink font-bold mb-1">Prospectus</h3>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent('open-admission-modal'))}
                  className="text-teal hover:text-teal-dark font-semibold text-xs inline-flex items-center gap-1.5 hover:underline cursor-pointer"
                >
                  <span>Request 2027–28 Brochure</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>

          <motion.div {...fadeInUp} className="md:col-span-7 bg-cream p-6 sm:p-8 md:p-10 border border-bordercream rounded-card shadow-card">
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
                  <h3 className="font-serif-display text-2xl font-bold text-navy mb-2">Admission Enquiry Form</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormInput
                      id="adm-parentName"
                      type="text"
                      name="parentName"
                      label="Parent / Guardian Name"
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
                      id="adm-phone"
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
                    id="adm-email"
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

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormInput
                      id="adm-childName"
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
                    <FormInput
                      id="adm-childDob"
                      type="text"
                      name="childDob"
                      label="Child's Date of Birth"
                      required
                      value={formData.childDob}
                      onChange={handleInputChange}
                      onBlur={handleBlur}
                      error={errors.childDob}
                      touched={touched.childDob}
                      isValid={isFieldValid('childDob', formData.childDob)}
                      placeholder="DD / MM / YYYY"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormSelect
                      id="adm-grade"
                      name="grade"
                      label="Applying for Grade"
                      required
                      value={formData.grade}
                      onChange={handleInputChange}
                      onBlur={handleBlur}
                      error={errors.grade}
                      touched={touched.grade}
                      isValid={isFieldValid('grade', formData.grade)}
                    >
                      <option value="">Select Grade</option>
                      <option>Playgroup</option>
                      <option>Nursery</option>
                      <option>Junior KG</option>
                      <option>Senior KG</option>
                      {Array.from({ length: 12 }, (_, i) => (
                        <option key={i + 1}>Grade {i + 1}</option>
                      ))}
                    </FormSelect>

                    <FormSelect
                      id="adm-year"
                      name="year"
                      label="Academic Year"
                      required
                      value={formData.year}
                      onChange={handleInputChange}
                    >
                      <option>2027–28</option>
                      <option>2028–29</option>
                    </FormSelect>
                  </div>

                  <FormSelect
                    id="adm-source"
                    name="source"
                    label="How did you hear about us?"
                    optionalHint="Optional"
                    value={formData.source}
                    onChange={handleInputChange}
                  >
                    <option value="">Select</option>
                    <option>Word of mouth</option>
                    <option>Social media</option>
                    <option>Google Search</option>
                    <option>Event/Exhibition</option>
                    <option>Other</option>
                  </FormSelect>

                  <FormTextarea
                    id="adm-message"
                    name="message"
                    label="Questions or Special Requirements"
                    optionalHint="Optional"
                    maxLength={1000}
                    rows={4}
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
                    placeholder="Share any questions regarding curriculum, transport, or learning support"
                  />

                  <button
                    type="submit"
                    className="w-full bg-navy text-white font-semibold text-xs uppercase tracking-wider py-3.5 rounded-control hover:bg-navy-dark transition-colors duration-150 mt-2 cursor-pointer shadow-card"
                  >
                    Submit Enquiry
                  </button>
                  <p className="text-xs text-muted text-center pt-1">
                    We respect your privacy. Your details are used solely for admissions communication.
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
                  <h3 className="font-serif-display text-2xl font-bold text-navy">Enquiry Submitted Successfully</h3>
                  <p className="text-muted text-sm max-w-sm mx-auto leading-relaxed">
                    Thank you for your interest in The School of Excellence. Our admissions team will reach out within one working day to schedule a call and campus tour.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="border border-navy text-navy font-semibold text-xs uppercase tracking-wider px-6 py-2.5 rounded-control hover:bg-navy hover:text-white transition-colors duration-150 mt-2 cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ── DOCUMENTS REQUIRED ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-cream border-t border-b border-bordercream">
        <div className="max-w-4xl mx-auto">
          <SectionHeading
            eyebrow="Documents Required"
            title="What you need to bring"
            subtitle="Please ensure you have self-attested copies of the following documents ready at the time of verification."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <motion.div {...fadeInUp} className="bg-white p-7 sm:p-8 border-t-4 border-teal rounded-card shadow-card">
              <h3 className="font-serif-display text-lg font-bold text-navy mb-5 flex items-center gap-2.5">
                <FileText size={20} strokeWidth={1.5} className="text-teal" aria-hidden="true" />
                <span>For All Students</span>
              </h3>
              <ul className="space-y-3 text-xs md:text-sm text-muted">
                {docsAll.map((doc) => (
                  <li key={doc} className="flex gap-2.5 items-start leading-relaxed">
                    <Check size={15} className="text-teal shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div {...fadeInUp} className="bg-white p-7 sm:p-8 border-t-4 border-gold rounded-card shadow-card">
              <h3 className="font-serif-display text-lg font-bold text-navy mb-5 flex items-center gap-2.5">
                <FileText size={20} strokeWidth={1.5} className="text-gold-ink" aria-hidden="true" />
                <span>For Grades 2–12</span>
              </h3>
              <ul className="space-y-3 text-xs md:text-sm text-muted">
                {docsOlder.map((doc) => (
                  <li key={doc} className="flex gap-2.5 items-start leading-relaxed">
                    <Check size={15} className="text-gold-ink shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FAQS ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-offwhite" id="faq">
        <div className="max-w-3xl mx-auto">
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Your questions, answered"
          />

          <Accordion items={faqs} idPrefix="admissions-faq" />
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <CTABand
        title="Seats are limited for 2027–28"
        description="Don't wait — enquire today and reserve your child's place in our learning community."
        actions={[
          { label: 'Apply Now', to: '#apply', variant: 'primary', isAnchor: true },
          { label: 'Schedule Campus Visit', to: '/contact', variant: 'secondary' },
        ]}
      />
    </div>
  );
};

export default Admissions;
