import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { siteConfig } from '../../data/siteConfig';
import { aboutData } from '../../data/aboutData';
import './AboutHero.css';

export default function AboutHero() {
  const [activeTab, setActiveTab] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const pillars = [
    {
      num: '01',
      label: 'Mission',
      title: 'Bridging Theory & Practice',
      desc: aboutData.mission,
    },
    {
      num: '02',
      label: 'Philosophy',
      title: 'Action Over Theory',
      desc: 'We prioritize labs, hackathons, open-source projects, and peer mentorship over passive learning. Every initiative is conceptualized and built by students.',
    },
    {
      num: '03',
      label: 'Identity',
      title: aboutData.tagline,
      desc: `Constituted under the ${siteConfig.department} at ${siteConfig.institutionShort} to provide a student-led ecosystem for continuous technical growth.`,
    },
  ];

  return (
    <section className="about-hero-section" aria-labelledby="about-hero-title">
      <div className="about-hero-aura" aria-hidden="true" />
      <div className="container-wide">
        <div className="about-hero-grid">
          <motion.div
            className="about-hero-main-content"
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.2 : 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="about-hero-kicker font-mono">
              Official Charter · {siteConfig.institutionShort}
            </span>
            <h1 id="about-hero-title" className="about-hero-title">
              Engineered by Students.{' '}
              <span className="about-title-accent">Built for Technical Craft.</span>
            </h1>

            <p className="about-hero-lead">
              The Information Technology Student Association provides a collaborative ecosystem for software engineering, peer mentorship, and hands-on technical innovation at SLRTCE.
            </p>
          </motion.div>

          <motion.div
            className="about-hero-interactive-card"
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.2 : 0.7, delay: shouldReduceMotion ? 0 : 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="about-hero-card-tabs" role="tablist" aria-label="Association charter tabs">
              {pillars.map((item, idx) => {
                const isActive = activeTab === idx;
                return (
                  <button
                    key={item.num}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`about-hero-tab-btn ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveTab(idx)}
                  >
                    <span className="tab-btn-label">{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="about-hero-tab-underline"
                        className="tab-active-underline"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="about-hero-card-body">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -10 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="about-card-content"
                >
                  <span className="about-card-index font-mono">
                    {pillars[activeTab].num} / 0{pillars.length}
                  </span>
                  <h2 className="about-card-heading">{pillars[activeTab].title}</h2>
                  <p className="about-card-desc">{pillars[activeTab].desc}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
