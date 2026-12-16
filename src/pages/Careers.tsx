import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Send, CheckCircle, GraduationCap, HeartHandshake, Sparkles } from 'lucide-react';
import { validateName, validatePhone, validateEmail, validateRequired, validateMessage } from '../utils/validation';
import PageHeader from '../components/ui/PageHeader';
import SectionHeading from '../components/ui/SectionHeading';
import { FormInput, FormTextarea } from '../components/ui/FormControls';
import { fadeInUp } from '../components/ui/motionTokens';

const Careers: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [selectedRole, setSelectedRole] = useState('Cambridge IGCSE Educator — Sciences & Mathematics');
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
    const cleanValue = name === 'phone' ? value.replace(/\D/g, '').slice(0, 10) : value;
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

  const isFieldValid = (name: string, value: string) =>
    value.trim().length > 0 && !errors[name] && validateField(name, value) === null;

  const benefits = [
    {
      icon: <GraduationCap className="text-teal" size={22} strokeWidth={1.5} aria-hidden="true" />,
      title: 'Cambridge Professional Development',
      desc: 'Access world-class Cambridge International training programmes, pedagogical workshops, and recognised certifications.',
    },
    {
      icon: <Sparkles className="text-gold-ink" size={22} strokeWidth={1.5} aria-hidden="true" />,
      title: 'Culture of Academic Freedom',
      desc: 'Work in an inquiry-led sanctuary where innovative lesson design, mentorship, and creative daring are celebrated.',
    },
    {
      icon: <HeartHandshake className="text-teal" size={22} strokeWidth={1.5} aria-hidden="true" />,
      title: 'Competitive Compensation & Growth',
      desc: 'Industry-leading remuneration, comprehensive health benefits, and merit-based institutional leadership advancement.',
    },
  ];

  const openings = [
    {
      title: 'Cambridge IGCSE Educator — Sciences & Mathematics',
      dept: 'Secondary & High School',
      type: 'Full-time',
      experience: '3+ Years with Cambridge / IB Curriculum',
    },
    {
      title: 'Primary Stage Facilitator (Grades 1–5)',
      dept: 'Primary Section',
      type: 'Full-time',
      experience: '2+ Years in Experiential / Inquiry-led Learning',
    },
    {
      title: 'Head of Robotics, AI & Computational Inquiry',
      dept: 'STEM & Innovation Lab',
      type: 'Full-time',
      experience: 'B.Tech / M.Sc with hands-on STEM coaching experience',
    },
    {
      title: 'Performing Arts & Visual Expression Mentor',
      dept: 'Creative Arts Academy',
      type: 'Full-time / Part-time',
      experience: 'Demonstrated portfolio in classical / contemporary arts',
    },
    {
      title: 'Licensed Student Counsellor & Pastoral Guide',
      dept: 'Student Wellbeing Center',
      type: 'Full-time',
      experience: "Master's in Clinical / Educational Psychology",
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
  };

  return (
    <div>
      <PageHeader
        breadcrumb="Careers"
        eyebrow="Careers at TSE"
        title={
          <>
            Shape minds that will<br />
            <span className="italic text-gold-light font-normal">shape the future</span>
          </>
        }
        subtitle="Join a community of distinguished scholars, mentors, and innovators at Vasai West's premier Cambridge International school."
      />

      {/* ── WHY JOIN ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-offwhite">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            eyebrow="Faculty Experience"
            title="Why Teach & Lead at TSE"
            subtitle="We empower educators with the autonomy, resources, and institutional backing to practice teaching at its highest level."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {benefits.map((b) => (
              <motion.div
                key={b.title}
                {...fadeInUp}
                className="bg-cream p-7 border-t-4 border-gold rounded-card shadow-card flex flex-col"
              >
                <div className="w-10 h-10 rounded-control bg-white flex items-center justify-center mb-4">
                  {b.icon}
                </div>
                <h3 className="font-serif-display text-lg font-bold text-navy mb-2">{b.title}</h3>
                <p className="text-muted text-xs leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OPEN POSITIONS ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-cream border-t border-b border-bordercream" id="openings">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            eyebrow="Current Opportunities"
            title="Open Positions for Academic Year 2027–28"
          />

          <div className="space-y-4">
            {openings.map((job) => {
              const isSelected = selectedRole === job.title;
              return (
                <motion.div
                  key={job.title}
                  {...fadeInUp}
                  className={`bg-white p-6 border rounded-card shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors duration-200 ${
                    isSelected ? 'border-gold' : 'border-bordercream hover:border-gold'
                  }`}
                >
                  <div className="space-y-1.5">
                    <span className="text-xs font-semibold text-teal block">
                      {job.dept} · {job.type}
                    </span>
                    <h3 className="font-serif-display text-lg font-bold text-navy">{job.title}</h3>
                    <p className="text-muted text-xs flex items-center gap-2">
                      <Briefcase size={14} strokeWidth={1.5} className="text-gold-ink shrink-0" aria-hidden="true" />
                      <span>{job.experience}</span>
                    </p>
                  </div>
                  <a
                    href="#apply-faculty"
                    onClick={() => {
                      setSelectedRole(job.title);
                      setSubmitted(false);
                    }}
                    className={`text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded-control transition-colors duration-150 self-start sm:self-center shrink-0 ${
                      isSelected
                        ? 'bg-teal text-white'
                        : 'bg-navy text-white hover:bg-teal'
                    }`}
                  >
                    {isSelected ? 'Selected Below' : 'Apply for Role'}
                  </a>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── APPLICATION FORM ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-offwhite" id="apply-faculty">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white p-6 sm:p-8 md:p-12 border border-bordercream rounded-card shadow-card">
            <span className="text-xs font-semibold text-gold-ink uppercase tracking-widest block mb-2">
              Faculty Application
            </span>
            <h2 className="font-serif-display text-2xl md:text-3xl font-bold text-navy mb-3">
              Submit Your Candidacy
            </h2>
            <p className="text-muted text-xs sm:text-sm leading-relaxed mb-8">
              Even if your specialisation is not listed above, we invite dedicated educators to submit their profile. Direct enquiries may also be sent to{' '}
              <a href="mailto:careers@schoolofexcellence.edu" className="text-navy font-semibold underline hover:text-teal">
                careers@schoolofexcellence.edu
              </a>
              .
            </p>

            {!submitted ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormInput
                    id="career-name"
                    type="text"
                    name="name"
                    label="Full Name"
                    required
                    surface="cream"
                    value={formData.name}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    error={errors.name}
                    touched={touched.name}
                    isValid={isFieldValid('name', formData.name)}
                    placeholder="Dr. / Mr. / Ms. Full Name"
                  />
                  <FormInput
                    id="career-phone"
                    type="tel"
                    name="phone"
                    label="Contact Number"
                    required
                    surface="cream"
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormInput
                    id="career-email"
                    type="email"
                    name="email"
                    label="Email Address"
                    required
                    surface="cream"
                    value={formData.email}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    error={errors.email}
                    touched={touched.email}
                    isValid={isFieldValid('email', formData.email)}
                    placeholder="name@example.com"
                  />
                  <FormInput
                    id="career-role"
                    type="text"
                    name="selectedRole"
                    label="Applying For Position"
                    required
                    surface="cream"
                    value={selectedRole}
                    onChange={(e) => {
                      setSelectedRole(e.target.value);
                      const err = validateField('selectedRole', e.target.value);
                      setErrors((prev) => ({ ...prev, selectedRole: err || '' }));
                    }}
                    onBlur={() => {
                      setTouched((prev) => ({ ...prev, selectedRole: true }));
                      const err = validateField('selectedRole', selectedRole);
                      setErrors((prev) => ({ ...prev, selectedRole: err || '' }));
                    }}
                    error={errors.selectedRole}
                    touched={touched.selectedRole}
                    isValid={isFieldValid('selectedRole', selectedRole)}
                  />
                </div>

                <FormInput
                  id="career-experience"
                  type="text"
                  name="experience"
                  label="Years of Teaching Experience"
                  required
                  surface="cream"
                  value={formData.experience}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  error={errors.experience}
                  touched={touched.experience}
                  isValid={isFieldValid('experience', formData.experience)}
                  placeholder="e.g., 5 years in Cambridge IGCSE / ICSE"
                />

                <FormTextarea
                  id="career-philosophy"
                  rows={4}
                  name="philosophy"
                  label="Summary of Pedagogical Philosophy"
                  optionalHint="Optional"
                  surface="cream"
                  maxLength={1000}
                  value={formData.philosophy}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  error={errors.philosophy}
                  touched={touched.philosophy}
                  isValid={isFieldValid('philosophy', formData.philosophy)}
                  rightMeta={
                    <span className="text-[11px] text-muted tabular-figures">
                      {formData.philosophy.length}/1000
                    </span>
                  }
                  placeholder="Share how you cultivate curiosity and academic excellence in your classroom"
                />

                <button
                  type="submit"
                  className="w-full bg-navy text-white font-semibold text-xs uppercase tracking-wider py-3.5 rounded-control hover:bg-navy-dark transition-colors duration-150 flex items-center justify-center gap-2 mt-2 cursor-pointer shadow-card"
                >
                  <Send size={14} aria-hidden="true" />
                  <span>Submit Application</span>
                </button>
              </form>
            ) : (
              <div role="status" aria-live="polite" className="text-center py-10 space-y-3">
                <CheckCircle size={40} className="text-teal mx-auto" aria-hidden="true" />
                <h3 className="font-serif-display text-2xl font-bold text-navy">Application Received</h3>
                <p className="text-muted text-sm max-w-md mx-auto leading-relaxed">
                  Thank you for your interest in joining The School of Excellence. Our Academic Selection Committee reviews applications on a rolling basis and will contact shortlisted candidates.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="border border-navy text-navy font-semibold text-xs uppercase tracking-wider px-5 py-2.5 rounded-control hover:bg-navy hover:text-white transition-colors duration-150 mt-3 cursor-pointer"
                >
                  Submit Another Application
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
