import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  FileText,
  ChevronDown,
  Award,
  ShieldCheck,
  Heart,
  Trophy,
  UserCheck,
  Users,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';
import {
  validateName,
  validatePhone,
  validateEmail,
  validateRequired,
  validateDob,
  validateMessage,
} from '../utils/validation';
import PageHeader from '../components/PageHeader';
import CtaBand from '../components/CtaBand';
import SectionEyebrow from '../components/SectionEyebrow';
import EditorialPhoto from '../components/EditorialPhoto';
import MascotCompanion from '../components/MascotCompanion';
import { useGsapReveal } from '../hooks/useGsapReveal';

const Admissions: React.FC = () => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useGsapReveal(pageRef);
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
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const choicePillars = [
    { icon: Award, title: 'Innovative Curriculum', desc: 'A future-focused academic programme that builds thinkers, not just test-takers.' },
    { icon: UserCheck, title: 'Low Student-Teacher Ratio', desc: 'Every child receives personalised attention. No one gets lost in a crowd here.' },
    { icon: Heart, title: 'Holistic Development', desc: 'Academics, arts, sports, and values—your child grows in every dimension.' },
    { icon: ShieldCheck, title: 'Safe & Secure Campus', desc: '24/7 CCTV, trained staff, child-safe infrastructure, and a caring culture of protection.' },
    { icon: Users, title: 'Parent Partnership', desc: 'We keep you informed, involved, and valued at every step of your child\'s journey.' },
    { icon: Trophy, title: 'Future Readiness', desc: 'AI literacy, entrepreneurship, and digital skills—preparing children for the world ahead.' },
  ];

  const steps = [
    { num: '01', title: 'Enquiry Form', desc: 'Fill out our online enquiry form or call us directly. Our team will reach out within 24 hours to answer your questions and share programme details.' },
    { num: '02', title: 'Campus Visit', desc: 'Schedule a guided tour of our campus. Meet our educators, see our facilities, and get a feel for the TSE learning environment firsthand.' },
    { num: '03', title: 'Interaction & Assessment', desc: 'A friendly, age-appropriate interaction session with your child—not a test, but a conversation to understand how they learn and what excites them.' },
    { num: '04', title: 'Document Submission', desc: 'Submit the required documents: birth certificate, previous school records, photographs, and any medical support information we should be aware of.' },
    { num: '05', title: 'Enrolment Confirmation', desc: 'Complete fee payment and receive your enrolment pack, orientation schedule, and your child\'s welcome kit. The journey begins here.' },
  ];

  const faqs = [
    {
      q: 'What curriculum does The School of Excellence follow?',
      a: 'We follow the Cambridge International (IGCSE) curriculum, enhanced with our own TSE Learning Framework that integrates 21st century skills, experiential learning, values education, and holistic development across all grades.',
    },
    {
      q: 'What is the student-teacher ratio?',
      a: 'We maintain a low student-teacher ratio to ensure every child receives personalised attention. For Early Years and Primary sections, our ratio is approximately 10:1, and for Middle and Secondary sections, 15:1. This allows teachers to truly know and support each learner.',
    },
    {
      q: 'Do you provide transport facilities?',
      a: 'Yes, we offer school bus services across key residential sectors in and around Vasai West. Our buses are GPS-tracked, accompanied by a trained attendant, and operate on fixed, reliable routes. Please contact our transport coordinator at admissions@schoolofexcellence.edu or +91 98765 43210 for route-specific details.',
    },
    {
      q: 'How do you ensure the safety of students on campus?',
      a: 'Student safety is our highest priority. Our campus is secured with CCTV surveillance covering all areas, trained security personnel at all entry and exit points, a strict visitor verification policy, a fully equipped medical room with a trained nurse, and regular safety drills. All staff undergo background verification.',
    },
    {
      q: 'What extracurricular activities are available?',
      a: 'We offer a wide range of activities including robotics, debate, visual arts, music, dance, drama, coding, eco club, sports, student council, MUN, and more. Every child is encouraged to explore their interests beyond academics — these are considered integral to holistic development, not optional add-ons.',
    },
    {
      q: 'Is a mid-year admission possible?',
      a: 'Mid-year admissions are considered on a case-by-case basis depending on seat availability. Please contact our admissions office directly, and we will do our best to accommodate your child smoothly into the learning community.',
    },
    {
      q: 'What meal and cafeteria facilities are available?',
      a: 'Our school cafeteria serves nutritionally balanced, hygienic meals prepared fresh daily. We offer vegetarian options as standard, with special dietary requirements accommodated. Menus are reviewed by a nutrition consultant. We also promote healthy tiffin habits and regularly educate students about nutrition.',
    },
    {
      q: 'How do you support children with different learning needs?',
      a: 'We believe every child can learn when properly supported. Our trained special educators, school counsellors, and differentiated learning approach ensure children with varied learning profiles — including dyslexia, ADHD, or processing differences — receive the support they need to thrive.',
    },
  ];

  const documentGroups = [
    {
      title: 'For All Students',
      borderClass: 'border-t-teal',
      accentClass: 'text-teal-dark',
      items: [
        "Child's birth certificate (original + copy)",
        '4 passport-size photographs',
        'Aadhar card (child & parent)',
        'Address proof',
        'Medical/immunisation records',
      ],
    },
    {
      title: 'For Grades 1–12',
      borderClass: 'border-t-gold',
      accentClass: 'text-gold',
      items: [
        "Previous school's Transfer Certificate (TC)",
        "Last 2 years' report cards",
        'Character certificate from previous school',
        'Any learning assessment reports',
      ],
    },
    {
      title: 'Additional',
      borderClass: 'border-t-navy',
      accentClass: 'text-navy',
      items: [
        'Any special needs / support documentation',
        'Sports or arts achievement certificates',
        'Completed application form',
        'Registration fee (as advised)',
      ],
    },
  ];

  return (
    <div ref={pageRef}>
      <PageHeader
        eyebrow="Admissions Open 2027–28"
        title="Begin your child's"
        titleAccent="excellence journey"
        description="A simple, transparent admissions process designed to help us understand your child and help you understand us."
        bannerImage="/TSE-Hero-Banners(1)/heroes/admissions.webp"
        bannerAlt="Warm educator greeting a smiling young child with a backpack on campus"
        bannerPosition="object-[center_18%]"
      />

      {/* ── WHY FAMILIES ENTRUST US ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-ivory">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-xl mb-12 space-y-3">
            <SectionEyebrow>Why Parents Choose TSE</SectionEyebrow>
            <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-navy leading-[1.15]">
              What you&apos;re choosing<br />
              <span className="italic text-gold font-normal">when you choose us</span>
            </h2>
          </div>

          <div data-gsap="stagger" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {choicePillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  data-gsap="item"
                  className="bg-white border border-bordercream p-6 rounded-xl hover:border-gold transition-colors duration-150 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                >
                  <div className="w-10 h-10 rounded-lg bg-navy/10 text-navy flex items-center justify-center mb-4">
                    <Icon size={18} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-serif-display text-xl font-medium text-navy mb-2">{pillar.title}</h3>
                  <p className="text-muted text-[13px] leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── ENROLMENT PROCESS ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-cream border-t border-b border-bordercream" id="process">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div data-gsap="reveal" className="lg:col-span-5 space-y-5">
            <SectionEyebrow>The Process</SectionEyebrow>
            <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-navy leading-[1.15]">
              Five simple steps<br />
              <span className="italic text-gold font-normal">to enrolment</span>
            </h2>
            <p className="text-muted text-[15px] leading-relaxed">
              We&apos;ve designed our admissions process to be warm, transparent, and focused on understanding your child as a whole person — not just assessing academic readiness.
            </p>
            <p className="text-muted text-[15px] leading-relaxed">
              From your first enquiry to your child&apos;s first day, our admissions team is here to guide you every step of the way.
            </p>

            <EditorialPhoto
              src="/pages/admissions-welcome.webp"
              alt="Parents and a prospective student greeted warmly at The School of Excellence admissions desk"
              width={1536}
              height={1024}
              aspectClass="aspect-[3/2]"
              objectPosition="object-top"
              caption="Personalised admissions consultations and guided campus tours, Monday to Saturday"
            />

            <div className="flex items-center gap-4 pt-1">
              <MascotCompanion id="guiding" size="md" animate="settle" />
              <p className="text-xs sm:text-[13px] text-muted leading-relaxed">
                Every family receives a dedicated admissions guide from first enquiry through orientation day.
              </p>
            </div>

            <div className="bg-navy text-white p-6 rounded-xl border-l-4 border-gold space-y-1">
              <span className="text-xs text-white/65 font-medium block">Speak to Admissions</span>
              <p className="text-base font-medium text-gold tabular-nums">
                +91 98765 43210
              </p>
              <p className="text-xs text-white/60">
                Mon – Sat, 9:00 AM – 4:00 PM
              </p>
            </div>
          </div>

          <div data-gsap="stagger" className="lg:col-span-7 space-y-5 relative">
            <div className="absolute left-[22px] top-6 bottom-6 w-px bg-bordercream hidden sm:block" />

            {steps.map((step) => (
              <div
                key={step.num}
                data-gsap="item"
                className="flex gap-4 sm:gap-5 items-start relative z-10"
              >
                <div className="w-11 h-11 rounded-xl bg-navy text-gold font-mono font-medium text-sm tabular-nums flex items-center justify-center shrink-0">
                  {step.num}
                </div>
                <div className="bg-white p-6 border border-bordercream rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.04)] flex-grow">
                  <h3 className="font-serif-display text-xl font-medium text-navy mb-1.5">{step.title}</h3>
                  <p className="text-muted text-[13px] leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ENQUIRY FORM ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-ivory" id="apply">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div data-gsap="reveal" className="lg:col-span-5 space-y-5">
            <SectionEyebrow>Apply Now</SectionEyebrow>
            <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-navy leading-[1.15]">
              Start your <span className="text-teal-dark font-normal">enquiry today</span>
            </h2>
            <p className="text-muted text-[15px] leading-relaxed">
              Fill in the form and our admissions team will contact you within one working day.
            </p>

            <div className="space-y-4 pt-2">
              <div className="bg-cream p-5 border border-bordercream border-l-4 border-l-gold rounded-xl">
                <h4 className="text-xs text-gold font-medium mb-1">Admissions Office</h4>
                <p className="text-navy font-medium text-[13px] leading-relaxed tabular-nums">
                  +91 98765 43210<br />
                  admissions@schoolofexcellence.edu
                </p>
              </div>
              <div className="bg-cream p-5 border border-bordercream border-l-4 border-l-teal rounded-xl">
                <h4 className="text-xs text-teal-dark font-medium mb-1">WhatsApp Enquiries</h4>
                <p className="text-navy font-medium text-[13px] leading-relaxed tabular-nums">
                  +91 98765 43210<br />
                  <span className="text-muted font-normal">Available 9:00 AM – 6:00 PM</span>
                </p>
              </div>
              <div className="bg-cream p-5 border border-bordercream border-l-4 border-l-navy rounded-xl">
                <h4 className="text-xs text-navy font-medium mb-1">2027–28 Prospectus</h4>
                <a
                  href="#apply"
                  onClick={(e) => {
                    e.preventDefault();
                    window.dispatchEvent(new CustomEvent('open-admission-modal'));
                  }}
                  className="text-teal-dark font-medium text-[13px] inline-flex items-center gap-1.5 hover:text-navy transition-colors duration-150"
                >
                  <span>Request digital prospectus</span>
                  <ArrowRight size={14} strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </div>

          <div data-gsap="reveal" className="lg:col-span-7 bg-cream p-6 sm:p-8 md:p-10 border border-bordercream rounded-2xl">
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
                  <h3 className="font-serif-display text-2xl font-medium text-navy mb-2">
                    Admission Enquiry Form
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="adm-parentName" className="block text-xs font-medium text-navy">
                        Parent / guardian name <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="adm-parentName"
                        type="text"
                        name="parentName"
                        value={formData.parentName}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        placeholder="Full name"
                        className={`w-full h-11 sm:h-10 border px-3 text-base sm:text-[13px] rounded-lg focus:outline-none transition-colors duration-150 ${getFieldClass(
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
                    <div className="space-y-1.5">
                      <label htmlFor="adm-phone" className="block text-xs font-medium text-navy">
                        Mobile number <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="adm-phone"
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
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="adm-email" className="block text-xs font-medium text-navy">
                      Email address <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="adm-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      onBlur={handleBlur}
                      placeholder="parent@example.com"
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

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="adm-childName" className="block text-xs font-medium text-navy">
                        Child's name <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="adm-childName"
                        type="text"
                        name="childName"
                        value={formData.childName}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        placeholder="Child's full name"
                        className={`w-full h-11 sm:h-10 border px-3 text-base sm:text-[13px] rounded-lg focus:outline-none transition-colors duration-150 ${getFieldClass(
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
                    <div className="space-y-1.5">
                      <label htmlFor="adm-childDob" className="block text-xs font-medium text-navy">
                        Child's date of birth <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="adm-childDob"
                        type="text"
                        name="childDob"
                        value={formData.childDob}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        placeholder="DD/MM/YYYY"
                        className={`w-full h-11 sm:h-10 border px-3 text-base sm:text-[13px] rounded-lg tabular-nums focus:outline-none transition-colors duration-150 ${getFieldClass(
                          'childDob',
                          formData.childDob
                        )}`}
                      />
                      {touched.childDob && errors.childDob && (
                        <p className="text-xs text-rose-600 flex items-center gap-1.5">
                          <AlertCircle size={13} strokeWidth={1.5} className="shrink-0" />
                          <span>{errors.childDob}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="adm-grade" className="block text-xs font-medium text-navy">
                        Applying for grade <span className="text-rose-600">*</span>
                      </label>
                      <select
                        id="adm-grade"
                        name="grade"
                        value={formData.grade}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        className={`w-full h-11 sm:h-10 border px-3 text-base sm:text-[13px] rounded-lg focus:outline-none transition-colors duration-150 ${getFieldClass(
                          'grade',
                          formData.grade
                        )}`}
                      >
                        <option value="">Select grade</option>
                        <option>Playgroup</option>
                        <option>Nursery</option>
                        <option>Junior KG</option>
                        <option>Senior KG</option>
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
                    <div className="space-y-1.5">
                      <label htmlFor="adm-year" className="block text-xs font-medium text-navy">
                        Academic year <span className="text-rose-600">*</span>
                      </label>
                      <select
                        id="adm-year"
                        name="year"
                        value={formData.year}
                        onChange={handleInputChange}
                        className="w-full h-11 sm:h-10 bg-white border border-bordercream px-3 text-base sm:text-[13px] rounded-lg focus:outline-none focus:border-teal transition-colors duration-150"
                      >
                        <option>2027–28</option>
                        <option>2028–29</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="adm-source" className="block text-xs font-medium text-navy">
                      How did you hear about us?
                    </label>
                    <select
                      id="adm-source"
                      name="source"
                      value={formData.source}
                      onChange={handleInputChange}
                      className="w-full h-11 sm:h-10 bg-white border border-bordercream px-3 text-base sm:text-[13px] rounded-lg focus:outline-none focus:border-teal transition-colors duration-150"
                    >
                      <option value="">Select an option</option>
                      <option>Word of mouth</option>
                      <option>Social media</option>
                      <option>Google Search</option>
                      <option>Event / Exhibition</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <label htmlFor="adm-message" className="block text-xs font-medium text-navy">
                        Questions or special requirements
                      </label>
                      <span className="text-xs text-muted tabular-nums">{formData.message.length}/1000</span>
                    </div>
                    <textarea
                      id="adm-message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      onBlur={handleBlur}
                      maxLength={1000}
                      placeholder="Tell us anything that would help us support your child better"
                      className={`w-full border px-3 py-2.5 text-base sm:text-[13px] rounded-lg focus:outline-none transition-colors duration-150 min-h-[100px] resize-y ${touched.message && errors.message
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
                    Submit enquiry
                  </button>
                  <p className="text-xs text-muted text-center pt-1">
                    Your information is kept confidential and used only for admissions communication.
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
                    <span>Enquiry Submitted</span>
                  </div>
                  <h3 className="font-serif-display text-2xl font-medium text-navy">
                    Welcome to the journey!
                  </h3>
                  <p className="text-muted text-sm max-w-sm mx-auto leading-relaxed">
                    Thank you for your interest in The School of Excellence. Our admissions team will reach out within one working day to schedule a call and campus tour.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="inline-flex items-center justify-center h-10 border border-bordercream bg-white text-navy font-medium text-[13px] px-5 rounded-lg hover:border-navy/40 transition-colors duration-150"
                  >
                    Submit another enquiry
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ── DOCUMENTS REQUIRED ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-cream border-t border-b border-bordercream">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="max-w-xl space-y-3">
              <SectionEyebrow>Documents Required</SectionEyebrow>
              <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-navy leading-[1.15]">
                What to bring<br />
                <span className="italic text-gold font-normal">for enrolment</span>
              </h2>
            </div>
            <MascotCompanion id="studying" size="md" animate="settle" />
          </div>

          <div data-gsap="stagger" className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {documentGroups.map((group) => (
              <div
                key={group.title}
                data-gsap="item"
                className={`bg-white p-6 sm:p-8 border border-bordercream border-t-[3px] ${group.borderClass} rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.04)]`}
              >
                <h3 className="font-serif-display text-xl font-medium text-navy mb-5 flex items-center gap-2.5">
                  <FileText size={18} strokeWidth={1.5} className={group.accentClass} />
                  <span>{group.title}</span>
                </h3>
                <ul className="space-y-3 text-[13px] text-muted">
                  {group.items.map((doc) => (
                    <li key={doc} className="flex gap-2.5 items-start">
                      <Check size={15} strokeWidth={1.5} className={`${group.accentClass} shrink-0 mt-0.5`} />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQS ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-ivory" id="faq">
        <div className="max-w-3xl mx-auto">
          <div className="mb-10 space-y-3 text-center flex flex-col items-center">
            <MascotCompanion id="askingQuestions" size="md" animate="settle" />
            <SectionEyebrow>Frequently Asked Questions</SectionEyebrow>
            <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-navy leading-[1.15]">
              Your questions,<br />
              <span className="italic text-gold font-normal">answered</span>
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="bg-white border border-bordercream rounded-xl px-6 py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex justify-between items-center gap-4 text-left py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-md group"
                  >
                    <span className="font-medium text-navy text-[15px] group-hover:text-teal-dark transition-colors duration-150">
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={18}
                      strokeWidth={1.5}
                      className={`text-muted shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-navy' : ''
                        }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="text-muted text-[13px] leading-relaxed pt-3 pb-1 border-t border-bordercream/60 mt-3">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        surface="cream"
        title="Seats are limited for 2027–28"
        description="Enquire today and reserve your child's place in our learning community."
        primaryAction={{ label: 'Apply Now', to: '#apply', isHash: true }}
        secondaryAction={{ label: 'Schedule Campus Visit', to: '/contact' }}
      />
    </div>
  );
};

export default Admissions;
