import React, { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import './BigTitleBanner.css';

const IMPACT_METRICS = [
  { value: '4+', label: 'Active Academic Years', detail: 'SLRTCE IT Dept' },
  { value: '10+', label: 'Core Council Leads', detail: 'Student Elected' },
  { value: '05', label: 'Technical Pillars', detail: 'Labs to Hackathons' },
  { value: '100%', label: 'Student-Engineered', detail: 'Peer-Led Ecosystem' },
];

const BigTitleBanner = () => {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const handlePointerMove = (e) => {
    if (shouldReduceMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    sectionRef.current.style.setProperty('--mx', `${x}%`);
    sectionRef.current.style.setProperty('--my', `${y}%`);
  };

  const wordTransition = (delay) => ({
    duration: shouldReduceMotion ? 0.2 : 0.85,
    delay: shouldReduceMotion ? 0 : delay,
    ease: [0.16, 1, 0.3, 1],
  });

  return (
    <section
      id="make-it-happen"
      className="big-title-section"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
    >
      <div className="big-title-spotlight" aria-hidden="true" />
      <div className="big-title-top-rule" aria-hidden="true" />

      <div className="big-title-container">
        <motion.span
          className="manifesto-kicker font-mono"
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={wordTransition(0)}
        >
          Association Manifesto · Department of Information Technology
        </motion.span>

        <h2 className="aesthetic-big-heading" aria-label="Make IT Happen.">
          <span className="title-line title-line-1">
            <motion.span
              className="word"
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 38 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={wordTransition(0.08)}
            >
              MAKE
            </motion.span>{' '}
            <motion.span
              className="word lavender-stroke"
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 38 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={wordTransition(0.18)}
            >
              IT
            </motion.span>
          </span>
          <span className="title-line title-line-2">
            <motion.span
              className="word"
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 38 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={wordTransition(0.28)}
            >
              HAPPEN<span className="accent-dot">.</span>
            </motion.span>
          </span>
        </h2>

        <motion.p
          className="aesthetic-subtext"
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={wordTransition(0.38)}
        >
          Ideas become events. Events become experiences. Experiences become the ITSA story at SLRTCE.
        </motion.p>

        {/* Architectural Impact Strip */}
        <motion.div
          className="manifesto-metrics-strip"
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={wordTransition(0.46)}
        >
          {IMPACT_METRICS.map((item) => (
            <div key={item.label} className="manifesto-metric-cell">
              <span className="manifesto-metric-val font-mono">{item.value}</span>
              <span className="manifesto-metric-label">{item.label}</span>
              <span className="manifesto-metric-detail">{item.detail}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default BigTitleBanner;
