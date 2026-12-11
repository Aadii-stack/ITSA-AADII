import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { aboutData } from '../../data/aboutData';
import './MissionValues.css';

export default function MissionValues() {
  const { values = [], pillars = [] } = aboutData;
  const [activePrinciple, setActivePrinciple] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="about-section-padding" aria-labelledby="principles-heading">
      <div className="container-wide">
        {/* Operating Principles Header */}
        <div className="about-section-header">
          <span className="about-section-label font-mono">Operating Principles</span>
          <h2 id="principles-heading" className="about-section-title">How We Build & Work</h2>
        </div>

        {/* Interactive Principles Console */}
        <div className="principles-scanner-grid">
          <div className="principles-selector-list" role="tablist" aria-label="Operating principles">
            {values.map((val, idx) => {
              const isActive = activePrinciple === idx;

              return (
                <button
                  key={val.num}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`principle-selector-item ${isActive ? 'active' : ''}`}
                  onMouseEnter={() => setActivePrinciple(idx)}
                  onFocus={() => setActivePrinciple(idx)}
                  onClick={() => setActivePrinciple(idx)}
                >
                  <span className="selector-index font-mono">{val.num}</span>
                  <span className="selector-title">{val.title}</span>
                  {isActive && (
                    <motion.span
                      layoutId="principle-active-indicator"
                      className="selector-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="principles-display-pane">
            <div className="pane-glass-inner">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePrinciple}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -12 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="pane-content"
                >
                  <span className="pane-num font-mono">
                    Principle {values[activePrinciple]?.num}
                  </span>
                  <h3 className="pane-heading">{values[activePrinciple]?.title}</h3>
                  <p className="pane-desc">{values[activePrinciple]?.description}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Core Initiatives Header */}
        <div className="about-section-header margin-top-xl">
          <span className="about-section-label font-mono">Departmental Pillars</span>
          <h2 className="about-section-title">Core Initiatives</h2>
        </div>

        {/* Spotlight Grid */}
        <div className="initiatives-spotlight-grid">
          {pillars.map((pillar, pIdx) => (
            <motion.article
              key={pillar.label}
              className="initiative-spotlight-card"
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: shouldReduceMotion ? 0.2 : 0.55,
                delay: shouldReduceMotion ? 0 : pIdx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <div className="card-ambient-light" aria-hidden="true" />
              <div className="card-top-line" aria-hidden="true" />
              <span className="initiative-index font-mono">0{pIdx + 1}</span>
              <h3 className="initiative-title">{pillar.label}</h3>
              <p className="initiative-desc">{pillar.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
