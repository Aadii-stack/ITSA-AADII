import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { coreCommittee, facultyAdvisors, teamConfig } from '../../data/teamData';
import './AboutRedirect.css';

const PREVIEW_LIMIT = 5;

const AboutRedirect = () => {
  const cardRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const previewMembers = coreCommittee.slice(0, PREVIEW_LIMIT);
  const extraCount = Math.max(0, coreCommittee.length - PREVIEW_LIMIT);

  const handlePointerMove = (e) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty('--cx', `${x}px`);
    cardRef.current.style.setProperty('--cy', `${y}px`);
  };

  return (
    <section id="about" className="about-redirect-section" aria-labelledby="community-heading">
      <motion.div
        ref={cardRef}
        className="about-redirect-card"
        onPointerMove={handlePointerMove}
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: shouldReduceMotion ? 0.2 : 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="about-card-spotlight" aria-hidden="true" />

        <div className="about-redirect-text">
          <span className="about-kicker font-mono">
            Department of Information Technology · SLRTCE
          </span>
          <h2 id="community-heading">The Community Behind the Code</h2>
          <p>
            ITSA brings together student engineers, faculty mentors, and builders across all academic years to run technical labs, hackathons, and campus-wide summits.
          </p>

          <div className="about-redirect-actions">
            <Link
              to="/team"
              className="about-primary-cta"
              aria-label="Meet ITSA faculty advisors and student committee leadership"
            >
              <span className="about-primary-cta-inner">
                <span>Meet Leadership</span>
                <ArrowRight size={16} className="cta-arrow" />
              </span>
            </Link>

            <Link
              to="/about"
              className="about-secondary-link"
              aria-label="Read about ITSA vision, timeline, and past batches"
            >
              <span>Read Our Charter</span>
              <ArrowRight size={15} className="secondary-arrow" />
            </Link>
          </div>
        </div>

        <div className="about-roster-preview">
          <div className="roster-avatars-row">
            {previewMembers.map((member) => (
              <div
                key={member.id || member.name}
                className="roster-avatar-frame"
                title={`${member.name} — ${member.position}`}
              >
                <img src={member.photo} alt={member.name} loading="lazy" />
              </div>
            ))}
            {extraCount > 0 && (
              <div className="roster-avatar-more font-mono">+{extraCount}</div>
            )}
          </div>
          <div className="roster-preview-caption">
            <span className="roster-caption-title">Core Council {teamConfig.shortYear}</span>
            <span className="roster-caption-meta font-mono">
              {coreCommittee.length} Student Leads · {facultyAdvisors.length} Faculty Advisors
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default AboutRedirect;
