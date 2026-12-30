import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, RotateCw } from 'lucide-react';
import './CoreCommittee.css';
import { siteConfig } from '../../data/siteConfig';
import { coreCommittee, teamConfig } from '../../data/teamData';
import { isMeaningfulProfileUrl } from '../../utils/urlSafety';

const placeholderImg = siteConfig.slrtceLogo;
const itsaLogo = siteConfig.logo;

const CoreCommittee = ({ members = coreCommittee }) => {
  const [activeFlippedId, setActiveFlippedId] = useState(null);

  // Clean click/keyboard toggle (fixes hover flip-flop flickering bug)
  const handleCardClick = (e, id) => {
    if (e.target.closest('.social-btn')) return;
    setActiveFlippedId((prev) => (prev === id ? null : id));
  };

  const handleCardKeyDown = (e, id) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setActiveFlippedId((prev) => (prev === id ? null : id));
    }
  };

  return (
    <section className="committee-section" aria-labelledby="core-committee-heading">
      <div className="container-wide">
        <motion.div
          className="committee-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="committee-kicker font-mono">
            Student Leadership · {teamConfig.academicYear}
          </span>
          <h2 id="core-committee-heading">Meet Our Core Committee</h2>
          <p className="committee-sub">
            Select any card to view their bio and links.
          </p>
        </motion.div>

        <div className="committee-grid">
          {members.map((member, idx) => {
            const isFlipped = activeFlippedId === member.id;
            const linkedinHref = isMeaningfulProfileUrl(member.socials?.linkedin);
            const githubHref = isMeaningfulProfileUrl(member.socials?.github);
            const hasSocials = Boolean(linkedinHref || githubHref);

            return (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.48,
                  delay: Math.min((idx % 4) * 0.06, 0.24),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`popout-card-wrapper ${isFlipped ? 'is-flipped' : ''}`}
                onClick={(e) => handleCardClick(e, member.id)}
                onKeyDown={(e) => handleCardKeyDown(e, member.id)}
                tabIndex={0}
                role="button"
                aria-expanded={isFlipped}
                aria-label={`${member.name}, ${member.position}. Press Enter or Space to flip card for bio and links.`}
              >
                <div className="popout-card-inner">
                  {/* FRONT FACE */}
                  <div className="popout-card-front">
                    <div className="bg-circuit-pattern" aria-hidden="true" />

                    <div className="popout-photo-container">
                      <div className="photo-backdrop-glow" aria-hidden="true" />
                      <img
                        src={member.photo || placeholderImg}
                        alt={member.name}
                        className="popout-member-img"
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = placeholderImg;
                        }}
                      />
                    </div>

                    <div className="popout-card-body">
                      <span className="popout-role font-mono">{member.position}</span>
                      <h3 className="popout-name">{member.name}</h3>
                      <p className="popout-dept">{member.department}</p>
                      <span className="flip-prompt font-mono" aria-hidden="true">
                        <RotateCw size={11} />
                        <span>View Bio</span>
                      </span>
                    </div>
                  </div>

                  {/* BACK FACE */}
                  <div className="popout-card-back">
                    <div className="back-avatar-circle" aria-hidden="true">
                      <img src={itsaLogo} alt="" className="back-avatar-graphic" />
                    </div>

                    <span className="back-position-tag font-mono">{member.position}</span>
                    <h3 className="back-member-name">{member.name}</h3>
                    <p className="back-bio-text">{member.bio}</p>

                    <div className="social-links-row">
                      {linkedinHref && (
                        <a
                          href={linkedinHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="social-btn"
                          tabIndex={isFlipped ? 0 : -1}
                          aria-label={`${member.name} on LinkedIn (opens in new tab)`}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span>LinkedIn</span>
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      )}
                      {githubHref && (
                        <a
                          href={githubHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="social-btn"
                          tabIndex={isFlipped ? 0 : -1}
                          aria-label={`${member.name} on GitHub (opens in new tab)`}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span>GitHub</span>
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      )}
                      {!hasSocials && (
                        <span className="social-dept-label font-mono">ITSA · SLRTCE</span>
                      )}
                    </div>

                    <span className="flip-prompt back-return-prompt font-mono" aria-hidden="true">
                      <RotateCw size={11} />
                      <span>Return</span>
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CoreCommittee;
