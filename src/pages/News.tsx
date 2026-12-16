import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, ArrowRight, Bell, X } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import EditorialPhoto from '../components/EditorialPhoto';
import { useGsapReveal } from '../hooks/useGsapReveal';
import { stopLenis, startLenis } from '../utils/scroll';

interface Article {
  id: number;
  tag: string;
  date: string;
  title: string;
  desc: string;
  body: string[];
  readTime: string;
  image?: string;
  imageAlt?: string;
}

const News: React.FC = () => {
  const [activeTag, setActiveTag] = useState<string>('All');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const pageRef = useRef<HTMLDivElement | null>(null);
  useGsapReveal(pageRef, activeTag);

  useEffect(() => {
    if (!selectedArticle) {
      startLenis();
      return;
    }
    stopLenis();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedArticle(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      startLenis();
    };
  }, [selectedArticle]);

  const articles: Article[] = [
    {
      id: 1,
      tag: 'Academic Milestone',
      date: 'October 15, 2025',
      title: 'The School of Excellence Affiliates with Cambridge Assessment International Education',
      desc: 'TSE announces full Cambridge International (IGCSE) alignment for our secondary and high school pathways at our campus in Vasai West, setting a benchmark for inquiry-led scholarship.',
      body: [
        'The School of Excellence has completed alignment with the Cambridge Assessment International Education pathway for our Secondary and Senior Secondary programmes in Vasai West.',
        'Through inquiry-led coursework, conceptual reasoning, and laboratory investigation, students build deep subject mastery rather than relying on rote memorisation. Faculty members are completing specialised Cambridge pedagogical workshops ahead of the upcoming academic cycle.',
        'Families interested in understanding subject combinations and assessment progression for Grades 9–12 can review our curriculum guide on the Academics page or request a consultation with the admissions desk.',
      ],
      readTime: '4 min read',
    },
    {
      id: 2,
      tag: 'STEM & Innovation',
      date: 'November 2, 2025',
      title: 'Inaugural Computational & Robotics Exposition Celebrates Young Inventors',
      desc: 'Students from Grades 4 through 9 demonstrated self-navigating robotics, environmental sensor networks, and interactive AI models developed in our STEM Makerspace.',
      body: [
        'Over forty student teams from Grades 4 through 9 showcased functional prototypes at TSE’s inaugural Computational and Robotics Exposition.',
        'Highlights included autonomous line-following rovers built with Lego Mindstorms and Arduino controllers, soil moisture alert sensors designed for campus gardens, and early coding projects from our Primary Scratch cohort.',
        'Visiting parents and faculty mentors reviewed each project through live demonstrations and Q&A sessions focused on problem framing and iterative testing.',
      ],
      readTime: '3 min read',
      image: '/campus/robotics-stem.webp',
      imageAlt: 'Two students assembling and testing an ultrasonic robotics rover in the STEM Makerspace',
    },
    {
      id: 3,
      tag: 'Campus & Ethos',
      date: 'November 20, 2025',
      title: 'Unveiling Our Institutional Mascot: The Torch of Wisdom and Mastery',
      desc: 'Reflecting our conviction that true education lights fires rather than filling vessels, the TSE community unveiled the emblem that guides our houses and scholars.',
      body: [
        'At a whole-school assembly attended by students, faculty, and parents, The School of Excellence formally unveiled its Torch and Laurel emblem.',
        'The open book and rising flame symbolise inquiry and intellectual courage, while the surrounding laurel honours steady discipline and character across academics, arts, and athletics.',
        'The emblem anchors our four student houses—Tagore, Ashoka, Radhakrishnan, and Raman—uniting peer mentoring and inter-house events across every grade.',
      ],
      readTime: '5 min read',
    },
    {
      id: 4,
      tag: 'Athletics & Leadership',
      date: 'December 10, 2025',
      title: 'Inter-House Athletics Meet Fosters Composure, Grit, and Camaraderie',
      desc: 'Over 400 student-athletes competed across track, basketball, and relay events, embodying our foundational standard of physical discipline and collective sportsmanship.',
      body: [
        'Our Multi-Sport Turf Arena and indoor courts hosted the annual Inter-House Athletics Meet, bringing together over 400 participants from Early Years through Grade 12.',
        'From Early Years balance relays to senior track finals and house basketball matches, the meet emphasised preparation, fair play, and supporting teammates on and off the field.',
      ],
      readTime: '3 min read',
    },
    {
      id: 5,
      tag: 'Community & Dialogue',
      date: 'January 14, 2026',
      title: 'Vasai West Community Seminar: Preparing Children for an AI-Driven Century',
      desc: 'TSE leadership hosted a dialogue with educational researchers on balancing digital literacy with emotional wellbeing and ethical judgement.',
      body: [
        'Parents and educators gathered in our auditorium for an evening seminar on raising thoughtful, adaptable learners in an era of rapid technological change.',
        'Speakers addressed practical boundaries around screen use, helping children verify information critically, and why human skills—empathy, writing clarity, and collaborative problem-solving—remain central at every stage.',
      ],
      readTime: '6 min read',
    },
  ];

  const tags = ['All', ...Array.from(new Set(articles.map((a) => a.tag)))];
  const filteredArticles = activeTag === 'All' ? articles : articles.filter((a) => a.tag === activeTag);
  const leadArticle = filteredArticles[0];
  const photoFeatureArticle = filteredArticles.find((a) => a.id === 2 && a.id !== leadArticle?.id);
  const gridArticles = filteredArticles.filter(
    (a) => a.id !== leadArticle?.id && a.id !== photoFeatureArticle?.id
  );

  const renderPhotoFeature = (item: Article) => (
    <article
      key={item.id}
      data-gsap="reveal"
      className="bg-white border border-bordercream rounded-2xl overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.04)] grid grid-cols-1 lg:grid-cols-12"
    >
      <div className="lg:col-span-7 p-6 sm:p-8 md:p-10 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3 text-xs text-teal-dark font-medium mb-3">
            <span className="bg-cream border border-bordercream px-2.5 py-1 rounded-md">
              {item.tag}
            </span>
            <span className="flex items-center gap-1.5 text-muted tabular-nums">
              <Calendar size={13} strokeWidth={1.5} />
              <span>{item.date}</span>
            </span>
            <span className="text-muted tabular-nums">· {item.readTime}</span>
          </div>
          <h2 className="font-serif-display text-2xl sm:text-3xl font-medium text-navy mb-3 leading-[1.15]">
            {item.title}
          </h2>
          <p className="text-muted text-sm leading-relaxed mb-6">
            {item.desc}
          </p>
        </div>
        <div>
          <button
            type="button"
            onClick={() => setSelectedArticle(item)}
            className="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-navy text-white font-medium text-[13px] hover:bg-navy-light transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <span>Read dispatch</span>
            <ArrowRight size={14} strokeWidth={1.5} />
          </button>
        </div>
      </div>
      {item.image && (
        <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-bordercream">
          <EditorialPhoto
            src={item.image}
            alt={item.imageAlt ?? item.title}
            width={1200}
            height={900}
            aspectClass="aspect-[4/3] lg:aspect-auto lg:flex-1"
            objectPosition="object-top"
            framed={false}
            caption="STEM Makerspace · Autonomous robotics prototype showcase"
            className="h-full flex flex-col justify-between"
          />
        </div>
      )}
    </article>
  );

  return (
    <div ref={pageRef}>
      <PageHeader
        eyebrow="Institutional Chronicles"
        title="News, Milestones &"
        titleAccent="Campus Dialogues"
        description="Stay informed on institutional milestones, academic breakthroughs, and student achievements at The School of Excellence."
      />

      {/* ── ARTICLES LIST ── */}
      <section className="py-12 sm:py-16 xl:py-24 px-4 sm:px-6 md:pr-14 xl:px-8 bg-offwhite">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Category Filter */}
          <div
            role="tablist"
            aria-label="Filter news by topic"
            className="flex gap-2 overflow-x-auto scrollbar-none whitespace-nowrap pb-4 border-b border-bordercream"
          >
            {tags.map((tag) => {
              const isSelected = activeTag === tag;
              return (
                <button
                  key={tag}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveTag(tag)}
                  className={`h-10 px-4 text-xs sm:text-[13px] font-medium rounded-lg transition-colors duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                    isSelected
                      ? 'bg-navy text-white'
                      : 'bg-white text-navy border border-bordercream hover:bg-cream-light'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>

          {/* Lead Story (or Photo Feature when STEM tab selected directly) */}
          {leadArticle && (
            leadArticle.image ? (
              renderPhotoFeature(leadArticle)
            ) : (
              <article
                data-gsap="reveal"
                className="bg-cream p-6 sm:p-8 md:p-10 border border-bordercream border-l-4 border-l-gold rounded-2xl"
              >
                <div className="flex flex-wrap items-center gap-3 text-xs text-teal-dark font-medium mb-3">
                  <span className="bg-white border border-bordercream px-2.5 py-1 rounded-md">
                    {leadArticle.tag}
                  </span>
                  <span className="flex items-center gap-1.5 text-muted tabular-nums">
                    <Calendar size={13} strokeWidth={1.5} />
                    <span>{leadArticle.date}</span>
                  </span>
                  <span className="text-muted tabular-nums">· {leadArticle.readTime}</span>
                </div>
                <h2 className="font-serif-display text-2xl sm:text-3xl md:text-4xl font-medium text-navy mb-3 leading-[1.15]">
                  {leadArticle.title}
                </h2>
                <p className="text-muted text-[15px] leading-relaxed mb-6 max-w-3xl">
                  {leadArticle.desc}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(leadArticle)}
                  className="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-navy text-white font-medium text-[13px] hover:bg-navy-light transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <span>Read full dispatch</span>
                  <ArrowRight size={14} strokeWidth={1.5} />
                </button>
              </article>
            )
          )}

          {/* Photo Feature Spotlight (Robotics Expo) */}
          {photoFeatureArticle && renderPhotoFeature(photoFeatureArticle)}

          {/* Balanced 3-Column Grid */}
          {gridArticles.length > 0 && (
            <div data-gsap="stagger" className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {gridArticles.map((item) => (
                <article
                  key={item.id}
                  data-gsap="item"
                  className="bg-white p-6 border border-bordercream rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:border-gold transition-colors duration-150 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-muted mb-3">
                      <span className="font-medium text-teal-dark">{item.tag}</span>
                      <span className="flex items-center gap-1.5 tabular-nums">
                        <Calendar size={12} strokeWidth={1.5} />
                        <span>{item.date}</span>
                      </span>
                    </div>
                    <h3 className="font-serif-display text-xl font-medium text-navy mb-2.5 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-muted text-[13px] leading-relaxed mb-6">
                      {item.desc}
                    </p>
                  </div>
                  <div className="border-t border-bordercream pt-4 flex items-center justify-between text-xs">
                    <span className="text-muted tabular-nums">{item.readTime}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedArticle(item)}
                      className="text-navy font-medium inline-flex items-center gap-1.5 hover:text-teal-dark transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-md px-1 py-0.5"
                    >
                      <span>Read dispatch</span>
                      <ArrowRight size={14} strokeWidth={1.5} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── MEDIA BANNER ── */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 md:pr-14 xl:px-8 bg-navy text-white border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h3 className="font-serif-display text-xl font-medium text-gold-light flex items-center gap-2">
              <Bell size={18} strokeWidth={1.5} />
              <span>Media &amp; Press Enquiries</span>
            </h3>
            <p className="text-white/70 text-[13px] leading-relaxed">
              For official statements, campus photography, and interview requests, contact{' '}
              <a href="mailto:media@schoolofexcellence.edu" className="text-white font-medium underline decoration-white/30 hover:decoration-gold">
                media@schoolofexcellence.edu
              </a>
              .
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center h-10 bg-gold text-navy font-medium text-[13px] px-5 rounded-lg hover:bg-gold-light transition-colors duration-150 shrink-0 self-start sm:self-center"
          >
            Contact Media Desk
          </Link>
        </div>
      </section>

      {/* ── ARTICLE READER MODAL ── */}
      <AnimatePresence>
        {selectedArticle && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="news-reader-title"
            data-lenis-prevent
            className="fixed inset-0 z-[100] flex items-start sm:items-center [@media(max-height:680px)]:items-start justify-center p-3 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedArticle(null)}
              className="fixed inset-0 bg-navy-dark/65 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 10 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative bg-offwhite w-full max-w-2xl max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] overflow-y-auto rounded-2xl border border-bordercream shadow-[0_16px_48px_rgba(11,31,58,0.22)] z-10 my-auto"
            >
              <div className="h-1 w-full bg-gold" />
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close dispatch"
                className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-cream hover:bg-bordercream/70 text-muted hover:text-navy flex items-center justify-center transition-colors duration-150"
              >
                <X size={16} strokeWidth={1.5} />
              </button>

              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center gap-3 text-xs text-muted pr-8">
                  <span className="font-medium text-teal-dark">{selectedArticle.tag}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{selectedArticle.date}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{selectedArticle.readTime}</span>
                </div>

                <h3 id="news-reader-title" className="font-serif-display text-2xl sm:text-3xl font-medium text-navy leading-tight">
                  {selectedArticle.title}
                </h3>

                <div className="space-y-4 text-sm text-charcoal leading-relaxed border-t border-bordercream pt-5">
                  {selectedArticle.body.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="pt-4 border-t border-bordercream flex justify-end">
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(null)}
                    className="h-10 px-5 rounded-lg bg-navy text-white text-[13px] font-medium hover:bg-navy-light transition-colors duration-150"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default News;
