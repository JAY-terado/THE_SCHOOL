import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, Bell, ChevronDown } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import { fadeInUp } from '../components/ui/motionTokens';

const News: React.FC = () => {
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const articles = [
    {
      id: 1,
      tag: 'Academic Milestone',
      date: 'October 15, 2025',
      title: 'The School of Excellence Affiliates with Cambridge Assessment International Education',
      desc: 'TSE announces full Cambridge International (IGCSE) alignment for our secondary and high school pathways at our state-of-the-art campus in Vasai West, pioneering a new benchmark for inquiry-led scholarship.',
      readTime: '4 min read',
      detail: 'Our Cambridge affiliation integrates inquiry-led coursework across sciences, mathematics, humanities, and modern languages, preparing scholars for both Indian university pathways and international admissions.',
    },
    {
      id: 2,
      tag: 'STEM & Innovation',
      date: 'November 2, 2025',
      title: 'Inaugural Computational & Robotics Exposition Celebrates Young Inventors',
      desc: 'Students from Grades 4 through 9 demonstrated self-navigating robotics, environmental sensor networks, and interactive AI models developed in our dedicated STEM Makerspace.',
      readTime: '3 min read',
      detail: 'Over forty student teams presented prototypes addressing local water conservation, traffic flow, and classroom energy efficiency before visiting engineering faculty and parents.',
    },
    {
      id: 3,
      tag: 'Campus & Ethos',
      date: 'November 20, 2025',
      title: 'Unveiling Our Institutional Crest & House Traditions',
      desc: 'Reflecting our conviction that true education lights fires rather than filling vessels, the TSE community unveiled the enduring emblem that guides our four houses and scholars.',
      readTime: '5 min read',
      detail: 'Alongside our four houses — Tagore, Ashoka, Radhakrishnan, and Raman — the crest anchors student leadership, mentorship, and assembly traditions across the academic year.',
    },
    {
      id: 4,
      tag: 'Athletics & Leadership',
      date: 'December 10, 2025',
      title: 'Inter-House Athletics Meet Fosters Composure, Grit, and Camaraderie',
      desc: 'Over 400 student-athletes competed across track, basketball, relays, and gymnastics, embodying our foundational standard of physical discipline and collective sportsmanship.',
      readTime: '3 min read',
      detail: 'Highlights included mixed-grade relay finals and the sportsmanship citation awarded jointly by house captains and athletics faculty.',
    },
    {
      id: 5,
      tag: 'Community & Dialogue',
      date: 'January 14, 2026',
      title: 'Vasai West Community Seminar: Preparing Children for an AI-Driven Century',
      desc: 'TSE leadership hosted a dialogue with leading educational researchers on balancing digital literacy with deep emotional wellbeing and philosophical ethics.',
      readTime: '6 min read',
      detail: 'Parents and educators explored practical strategies for nurturing independent judgement, deep reading habits, and healthy technology boundaries at home and in school.',
    },
  ];

  const categories = ['All', 'Academic Milestone', 'STEM & Innovation', 'Campus & Ethos', 'Athletics & Leadership', 'Community & Dialogue'];

  const featuredArticle = articles[0];
  const gridArticles =
    selectedTag === 'All'
      ? articles.slice(1)
      : articles.filter((a) => a.tag === selectedTag);

  return (
    <div>
      <PageHeader
        breadcrumb="News & Events"
        eyebrow="Institutional Chronicles"
        title={
          <>
            News, Milestones &amp;<br />
            <span className="italic text-gold-light font-normal">Campus Dialogues</span>
          </>
        }
        subtitle="Stay informed on institutional milestones, academic inquiry breakthroughs, and student achievements at The School of Excellence."
      />

      {/* ── ARTICLES LIST ── */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-offwhite">
        <div className="max-w-5xl mx-auto space-y-10">
          {/* Featured Headline */}
          <motion.article
            {...fadeInUp}
            className="bg-cream p-7 sm:p-10 md:p-12 border-l-4 border-gold rounded-card shadow-card"
          >
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold mb-3">
              <span className="bg-teal-light text-teal-dark px-3 py-1 rounded-full uppercase tracking-wider text-[11px]">
                Featured Story
              </span>
              <span className="text-muted/60" aria-hidden="true">·</span>
              <span className="flex items-center gap-1.5 text-muted tabular-figures">
                <Calendar size={13} aria-hidden="true" /> {featuredArticle.date}
              </span>
            </div>
            <h2 className="font-serif-display text-2xl md:text-3.5xl font-bold text-navy mb-4 leading-tight">
              {featuredArticle.title}
            </h2>
            <p className="text-muted text-sm md:text-base leading-relaxed mb-4">
              {featuredArticle.desc}
            </p>
            {expandedId === featuredArticle.id && (
              <p className="text-charcoal/85 text-sm leading-relaxed border-t border-bordercream pt-4 mb-4">
                {featuredArticle.detail}
              </p>
            )}
            <div className="flex items-center justify-between gap-4 pt-2">
              <span className="text-xs font-semibold text-navy uppercase tracking-wider tabular-figures">
                {featuredArticle.readTime}
              </span>
              <button
                type="button"
                aria-expanded={expandedId === featuredArticle.id}
                onClick={() => setExpandedId((prev) => (prev === featuredArticle.id ? null : featuredArticle.id))}
                className="text-teal hover:text-teal-dark font-semibold text-xs uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>{expandedId === featuredArticle.id ? 'Show Less' : 'Read Summary'}</span>
                <ChevronDown
                  size={14}
                  aria-hidden="true"
                  className={`transition-transform duration-200 ${expandedId === featuredArticle.id ? 'rotate-180' : ''}`}
                />
              </button>
            </div>
          </motion.article>

          {/* Category Filter */}
          <div className="flex flex-wrap items-center gap-2 border-b border-bordercream pb-5" role="group" aria-label="Filter news by category">
            {categories.map((cat) => {
              const isActive = selectedTag === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedTag(cat)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-control transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-navy text-white'
                      : 'bg-white text-muted border border-bordercream hover:text-navy hover:bg-cream-light'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Articles Grid */}
          {gridArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {gridArticles.map((item) => {
                const isExpanded = expandedId === item.id;
                return (
                  <motion.article
                    key={item.id}
                    {...fadeInUp}
                    className="bg-white p-7 border border-bordercream rounded-card shadow-card hover:border-gold transition-colors duration-200 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-muted mb-3">
                        <span className="text-xs font-semibold text-teal">{item.tag}</span>
                        <span className="flex items-center gap-1.5 tabular-figures">
                          <Calendar size={12} aria-hidden="true" /> {item.date}
                        </span>
                      </div>
                      <h3 className="font-serif-display text-xl font-bold text-navy mb-3 leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-muted text-xs leading-relaxed mb-4">
                        {item.desc}
                      </p>
                      {isExpanded && (
                        <p className="text-charcoal/85 text-xs leading-relaxed border-t border-bordercream pt-3 mb-4">
                          {item.detail}
                        </p>
                      )}
                    </div>
                    <div className="border-t border-bordercream pt-4 flex items-center justify-between text-xs text-muted">
                      <span className="tabular-figures">{item.readTime}</span>
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => setExpandedId(isExpanded ? null : item.id)}
                        className="text-gold-ink hover:text-navy font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <span>{isExpanded ? 'Close Dispatch' : 'Read Dispatch'}</span>
                        <ArrowRight size={13} aria-hidden="true" />
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          ) : (
            <div className="bg-white border border-bordercream rounded-card p-10 text-center space-y-3">
              <p className="font-serif-display text-xl font-bold text-navy">No dispatches in this category yet</p>
              <p className="text-muted text-xs">Select "All" to browse all institutional updates and campus stories.</p>
              <button
                type="button"
                onClick={() => setSelectedTag('All')}
                className="bg-navy text-white text-xs font-semibold px-5 py-2.5 rounded-control hover:bg-navy-dark transition-colors cursor-pointer"
              >
                View All Dispatches
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── MEDIA DESK BANNER ── */}
      <section className="py-12 px-4 md:px-8 bg-navy text-white border-t border-gold/20">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="space-y-1.5">
            <h3 className="font-serif-display text-xl font-bold text-gold-light flex items-center justify-center sm:justify-start gap-2">
              <Bell size={18} strokeWidth={1.5} aria-hidden="true" />
              <span>Media &amp; Press Enquiries</span>
            </h3>
            <p className="text-white/80 text-xs leading-relaxed">
              For official statements, campus photography, and interview requests, reach our communications desk at{' '}
              <a href="mailto:media@schoolofexcellence.edu" className="text-white font-semibold underline hover:text-gold-light">
                media@schoolofexcellence.edu
              </a>
              .
            </p>
          </div>
          <Link
            to="/contact"
            className="bg-gold text-navy font-semibold text-xs uppercase tracking-wider px-6 py-3 rounded-control hover:bg-gold-light transition-colors shrink-0"
          >
            Contact Media Desk
          </Link>
        </div>
      </section>
    </div>
  );
};

export default News;
