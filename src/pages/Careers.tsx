import React, { useState, useRef } from 'react';
import {
  Briefcase,
  Send,
  Check,
  GraduationCap,
  HeartHandshake,
  Compass,
  AlertCircle,
} from 'lucide-react';
import {
  validateName,
  validatePhone,
  validateEmail,
  validateRequired,
  validateMessage,
} from '../utils/validation';
import PageHeader from '../components/PageHeader';
import { useGsapReveal } from '../hooks/useGsapReveal';
import SectionEyebrow from '../components/SectionEyebrow';
import MascotCompanion from '../components/MascotCompanion';

const Careers: React.FC = () => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useGsapReveal(pageRef);
  const openings = [
    {
      title: 'Cambridge IGCSE Educator — Sciences & Mathematics',
      dept: 'Secondary & High School',
      type: 'Full-time',
      experience: '3+ years with Cambridge / IB curriculum',
    },
    {
      title: 'Primary Stage Facilitator (Grades 1–5)',
      dept: 'Primary Section',
      type: 'Full-time',
      experience: '2+ years in experiential / inquiry-led learning',
    },
    {
      title: 'Head of Robotics, AI & Computational Inquiry',
      dept: 'STEAM & Innovation Lab',
      type: 'Full-time',
      experience: 'B.Tech / M.Sc with hands-on STEAM coaching experience',
    },
    {
      title: 'Performing Arts & Visual Expression Mentor',
      dept: 'Creative Arts Academy',
      type: 'Full-time / Part-time',
      experience: 'Demonstrated portfolio in classical / contemporary arts',
    },
    {
      title: 'Licensed Student Counsellor & Pastoral Guide',
      dept: 'Student Wellbeing Centre',
      type: 'Full-time',
      experience: "Master's in Clinical / Educational Psychology",
    },
  ];

  const [submitted, setSubmitted] = useState(false);
  const [selectedRole, setSelectedRole] = useState(openings[0].title);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    experience: '',
    philosophy: '',
  });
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
      case 'selectedRole':
        return validateRequired(value, 'Position');
      case 'experience':
        return validateRequired(value, 'Teaching Experience');
      case 'philosophy':
        return validateMessage(value, 1000);
      default:
        return null;
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    let cleanValue = value;
    if (name === 'phone') {
      cleanValue = value.replace(/\D/g, '').slice(0, 10);
    }
    setFormData((prev) => ({ ...prev, [name]: cleanValue }));

    const err = validateField(name, cleanValue);
    setErrors((prev) => ({ ...prev, [name]: err || '' }));
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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

  const benefits = [
    {
      icon: GraduationCap,
      title: 'Cambridge Professional Development',
      desc: 'Access Cambridge International training programmes, pedagogical workshops, and recognised certifications.',
    },
    {
      icon: Compass,
      title: 'Culture of Academic Freedom',
      desc: 'Work in an inquiry-led environment where thoughtful lesson design, mentorship, and creative teaching are valued.',
    },
    {
      icon: HeartHandshake,
      title: 'Competitive Compensation & Growth',
      desc: 'Competitive remuneration, health benefits, and merit-based pathways into academic leadership.',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: Record<string, string> = {};
    const newTouched: Record<string, boolean> = {};

    const values = {
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      selectedRole,
      experience: formData.experience,
      philosophy: formData.philosophy,
    };

    Object.entries(values).forEach(([key, val]) => {
      newTouched[key] = true;
      const err = validateField(key, val);
      if (err) newErrors[key] = err;
    });

    setTouched(newTouched);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setSubmitted(true);
    setFormData({
      name: '',
      phone: '',
      email: '',
      experience: '',
      philosophy: '',
    });
    setTouched({});
    setErrors({});
  };

  return (
    <div ref={pageRef}>
      <PageHeader
        eyebrow="Careers at TSE"
        title="Shape minds that will"
        titleAccent="shape the future"
        description="Join a community of dedicated scholars, mentors, and educators at our Cambridge International campus in Vasai West."
        bannerImage="/TSE-Hero-Banners(1)/heroes/careers.webp"
        bannerAlt="Inspiring educator smiling while teaching with a molecular model in the classroom"
        bannerPosition="object-[center_18%]"
      />

      {/* ── WHY JOIN ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-ivory">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="max-w-xl space-y-3">
              <SectionEyebrow>Faculty Experience</SectionEyebrow>
              <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-navy leading-[1.15]">
                Why Teach &amp; Lead at TSE
              </h2>
              <p className="text-muted text-sm leading-relaxed">
                We equip educators with the autonomy, resources, and institutional support to practise teaching at its highest level.
              </p>
            </div>
            <MascotCompanion id="innovating" size="md" animate="settle" />
          </div>

          <div data-gsap="stagger" className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {benefits.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  data-gsap="item"
                  className="bg-white p-6 border border-bordercream border-t-[3px] border-t-gold rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                >
                  <div className="w-10 h-10 rounded-lg bg-navy/10 text-navy flex items-center justify-center mb-4">
                    <Icon size={18} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-serif-display text-xl font-medium text-navy mb-2">{b.title}</h3>
                  <p className="text-muted text-[13px] leading-relaxed">{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── OPEN POSITIONS ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-cream border-t border-b border-bordercream" id="openings">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-xl mb-12 space-y-3">
            <SectionEyebrow>Current Opportunities</SectionEyebrow>
            <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-navy leading-[1.15]">
              Open Positions for 2027–28
            </h2>
          </div>

          <div data-gsap="stagger" className="space-y-4">
            {openings.map((job) => (
              <div
                key={job.title}
                data-gsap="item"
                className="bg-white p-6 border border-bordercream rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.04)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-gold transition-colors duration-150"
              >
                <div className="space-y-1.5">
                  <span className="text-xs font-medium text-teal-dark block">
                    {job.dept} · {job.type}
                  </span>
                  <h3 className="font-serif-display text-xl font-medium text-navy">{job.title}</h3>
                  <p className="text-muted text-[13px] flex items-center gap-2">
                    <Briefcase size={14} strokeWidth={1.5} className="text-gold shrink-0" />
                    <span>{job.experience}</span>
                  </p>
                </div>
                <a
                  href="#apply-faculty"
                  onClick={() => setSelectedRole(job.title)}
                  className="inline-flex items-center justify-center h-10 bg-navy text-white text-[13px] font-medium px-5 rounded-lg hover:bg-navy/90 transition-colors duration-150 self-start sm:self-center shrink-0"
                >
                  Apply for role
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── APPLICATION FORM ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 xl:px-8 bg-ivory" id="apply-faculty">
        <div className="max-w-3xl mx-auto">
          <div className="bg-cream p-6 sm:p-8 md:p-10 border border-bordercream rounded-2xl">
            <SectionEyebrow className="mb-2">Faculty Application</SectionEyebrow>
            <h2 className="font-serif-display text-2xl md:text-3xl font-medium text-navy mb-3">
              Submit Your Candidacy
            </h2>
            <p className="text-muted text-[13px] leading-relaxed mb-8">
              Even if your specialisation is not listed above, we welcome applications from thoughtful educators. Direct enquiries can be emailed to{' '}
              <a href="mailto:careers@schoolofexcellence.edu" className="text-navy font-medium underline decoration-bordercream hover:decoration-navy">
                careers@schoolofexcellence.edu
              </a>
              .
            </p>

            {!submitted ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="car-name" className="block text-xs font-medium text-navy">
                      Full name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="car-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      onBlur={handleBlur}
                      placeholder="Dr. / Mr. / Ms. Full name"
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
                  <div className="space-y-1.5">
                    <label htmlFor="car-phone" className="block text-xs font-medium text-navy">
                      Contact number <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="car-phone"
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="car-email" className="block text-xs font-medium text-navy">
                      Email address <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="car-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      onBlur={handleBlur}
                      placeholder="name@example.com"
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
                  <div className="space-y-1.5">
                    <label htmlFor="car-role" className="block text-xs font-medium text-navy">
                      Applying for position <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="car-role"
                      type="text"
                      value={selectedRole}
                      onChange={(e) => {
                        setSelectedRole(e.target.value);
                        if (touched.selectedRole) {
                          const err = validateField('selectedRole', e.target.value);
                          setErrors((prev) => ({ ...prev, selectedRole: err || '' }));
                        }
                      }}
                      onBlur={() => {
                        setTouched((prev) => ({ ...prev, selectedRole: true }));
                        const err = validateField('selectedRole', selectedRole);
                        setErrors((prev) => ({ ...prev, selectedRole: err || '' }));
                      }}
                      className={`w-full h-11 sm:h-10 border px-3 text-base sm:text-[13px] rounded-lg focus:outline-none transition-colors duration-150 ${getFieldClass(
                        'selectedRole',
                        selectedRole
                      )}`}
                    />
                    {touched.selectedRole && errors.selectedRole && (
                      <p className="text-xs text-rose-600 flex items-center gap-1.5">
                        <AlertCircle size={13} strokeWidth={1.5} className="shrink-0" />
                        <span>{errors.selectedRole}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="car-experience" className="block text-xs font-medium text-navy">
                    Years of teaching experience <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="car-experience"
                    type="text"
                    name="experience"
                    value={formData.experience}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    placeholder="e.g., 5 years in Cambridge IGCSE / ICSE"
                    className={`w-full h-11 sm:h-10 border px-3 text-base sm:text-[13px] rounded-lg focus:outline-none transition-colors duration-150 ${getFieldClass(
                      'experience',
                      formData.experience
                    )}`}
                  />
                  {touched.experience && errors.experience && (
                    <p className="text-xs text-rose-600 flex items-center gap-1.5">
                      <AlertCircle size={13} strokeWidth={1.5} className="shrink-0" />
                      <span>{errors.experience}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label htmlFor="car-philosophy" className="block text-xs font-medium text-navy">
                      Summary of pedagogical philosophy
                    </label>
                    <span className="text-xs text-muted tabular-nums">{formData.philosophy.length}/1000</span>
                  </div>
                  <textarea
                    id="car-philosophy"
                    rows={4}
                    name="philosophy"
                    value={formData.philosophy}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    maxLength={1000}
                    placeholder="Tell us how you cultivate curiosity and academic excellence in your classroom"
                    className={`w-full border px-3 py-2.5 text-base sm:text-[13px] rounded-lg focus:outline-none transition-colors duration-150 resize-y ${touched.philosophy && errors.philosophy
                      ? 'border-rose-400 focus:border-rose-500 bg-rose-50/20 text-navy'
                      : formData.philosophy.trim().length > 0
                        ? 'border-emerald-600 focus:border-emerald-600 bg-emerald-50/15 text-navy'
                        : 'border-bordercream focus:border-teal bg-white text-navy'
                      }`}
                  />
                  {touched.philosophy && errors.philosophy && (
                    <p className="text-xs text-rose-600 flex items-center gap-1.5">
                      <AlertCircle size={13} strokeWidth={1.5} className="shrink-0" />
                      <span>{errors.philosophy}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full h-11 bg-navy text-white font-medium text-sm rounded-lg hover:bg-navy/90 transition-colors duration-150 flex items-center justify-center gap-2 mt-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
                >
                  <Send size={15} strokeWidth={1.5} />
                  <span>Submit application</span>
                </button>
              </form>
            ) : (
              <div className="text-center py-8 space-y-4">
                <MascotCompanion id="celebrating" size="md" animate="pop" />
                <div className="inline-flex items-center gap-1.5 rounded-full bg-navy/10 text-navy px-3 py-1 text-xs font-medium">
                  <Check size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>Application Received</span>
                </div>
                <h3 className="font-serif-display text-2xl font-medium text-navy">
                  Thank you for applying!
                </h3>
                <p className="text-muted text-sm max-w-md mx-auto leading-relaxed">
                  Thank you for applying to The School of Excellence. Our Academic Selection Committee reviews applications on a rolling basis and contacts shortlisted candidates.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="inline-flex items-center justify-center h-10 border border-bordercream bg-white text-navy font-medium text-[13px] px-5 rounded-lg hover:border-navy/40 transition-colors duration-150"
                >
                  Submit another application
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;
