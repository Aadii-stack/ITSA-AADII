import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCw, X } from 'lucide-react';
import './FacultyCommittee.css';
import placeholderImg from '../../assets/slrtce-logo.png';
import itsaLogo from '../../assets/itsa-logo.png';
import { facultyAdvisors } from '../../data/teamData';

const FacultyCommittee = ({ faculties = facultyAdvisors }) => {
  const [flippedCardId, setFlippedCardId] = useState(null);
  const [zoomedFaculty, setZoomedFaculty] = useState(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!zoomedFaculty) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setZoomedFaculty(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [zoomedFaculty]);

  const handleFlip = (e, id) => {
    if (e.target.closest('.faculty-photo-box.is-zoomable')) return;
    setFlippedCardId((prev) => (prev === id ? null : id));
  };

  const handleCardKeyDown = (e, id) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setFlippedCardId((prev) => (prev === id ? null : id));
    }
  };

  const handleImageClick = (e, faculty) => {
    if (faculty.isEmblem || faculty.photo === placeholderImg) return;
    e.stopPropagation();
    setZoomedFaculty(faculty);
  };

  return (
    <section className="faculty-section" aria-labelledby="faculty-heading">
      <div className="container-wide">
        <motion.div
          className="faculty-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="faculty-kicker font-mono">Academic Mentorship</span>
          <h2 id="faculty-heading">Our Faculty Advisors</h2>
          <p className="faculty-sub">
            Guiding the Information Technology Student Association toward academic rigor and technical leadership. Click any card to view their advisory role.
          </p>
        </motion.div>

        <div className="faculty-grid">
          {faculties.map((faculty, idx) => {
            const isFlipped = flippedCardId === faculty.id;
            const isEmblem = faculty.isEmblem || !faculty.photo || faculty.photo === placeholderImg;

            return (
              <motion.div
                key={faculty.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.06, 0.3),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`faculty-flip-card ${isFlipped ? 'is-flipped' : ''}`}
                onClick={(e) => handleFlip(e, faculty.id)}
                onKeyDown={(e) => handleCardKeyDown(e, faculty.id)}
                tabIndex={0}
                role="button"
                aria-expanded={isFlipped}
                aria-label={`${faculty.name}, ${faculty.position}. Press Enter or Space to flip card.`}
              >
                <div className="faculty-card-inner">
                  {/* FRONT FACE */}
                  <div className="faculty-card-front">
                    <div
                      className={`faculty-photo-box ${isEmblem ? 'is-emblem' : 'is-zoomable'}`}
                      onClick={(e) => handleImageClick(e, faculty)}
                    >
                      <div className="faculty-emblem-aura" aria-hidden="true" />
                      <img
                        src={faculty.photo || placeholderImg}
                        alt={faculty.name}
                        loading="lazy"
                        className={isEmblem ? 'faculty-crest-img' : 'faculty-portrait-img'}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = placeholderImg;
                        }}
                      />
                    </div>

                    <div className="faculty-info-front">
                      <span className="faculty-role-label font-mono">{faculty.position}</span>
                      <h3>{faculty.name}</h3>
                      <p>{faculty.department}</p>
                      <span className="flip-hint font-mono" aria-hidden="true">
                        <RotateCw size={11} />
                        <span>View Role</span>
                      </span>
                    </div>
                  </div>

                  {/* BACK FACE */}
                  <div className="faculty-card-back">
                    <div className="back-content">
                      <div className="back-avatar-container" aria-hidden="true">
                        <img src={itsaLogo} alt="" className="back-avatar-graphic" />
                      </div>

                      <span className="back-pos font-mono">{faculty.position}</span>
                      <h3>{faculty.name}</h3>
                      <p className="back-bio">{faculty.bio}</p>
                      <span className="flip-back-hint font-mono" aria-hidden="true">
                        <RotateCw size={11} />
                        <span>Return</span>
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* LIGHTBOX FOR PORTRAIT PHOTOS */}
      <AnimatePresence>
        {zoomedFaculty && (
          <motion.div
            className="photo-lightbox-overlay"
            onClick={() => setZoomedFaculty(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Enlarged photo of ${zoomedFaculty.name}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              className="photo-lightbox-content"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              <button
                ref={closeButtonRef}
                type="button"
                className="lightbox-close-btn"
                onClick={() => setZoomedFaculty(null)}
                aria-label="Close enlarged photo view"
              >
                <X size={18} />
              </button>
              <div className="lightbox-image-wrapper">
                <img
                  src={zoomedFaculty.photo || placeholderImg}
                  alt={zoomedFaculty.name}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = placeholderImg;
                  }}
                />
              </div>
              <div className="lightbox-info">
                <h3>{zoomedFaculty.name}</h3>
                <p className="font-mono">{zoomedFaculty.position}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default FacultyCommittee;
