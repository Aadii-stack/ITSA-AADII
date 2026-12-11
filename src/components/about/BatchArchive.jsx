import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { aboutData } from '../../data/aboutData';
import './BatchArchive.css';

export default function BatchArchive() {
  const { batchArchiveData = [] } = aboutData;
  const [selectedBatchIndex, setSelectedBatchIndex] = useState(0);

  const currentBatch = batchArchiveData[selectedBatchIndex] || batchArchiveData[0];

  if (!currentBatch) return null;

  return (
    <section className="about-section-padding batch-archive-section" aria-labelledby="batch-archive-heading">
      <div className="container-wide">
        <motion.div
          className="about-section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="about-section-label font-mono">Archival Records</span>
          <h2 id="batch-archive-heading" className="about-section-title">
            Past &amp; Present Student Committees
          </h2>
          <p className="about-section-sub">
            Executive leadership teams driving ITSA operations at SLRTCE across academic batches.
          </p>
        </motion.div>

        {/* Year Filter Tabs */}
        <div className="roster-year-bar" role="tablist" aria-label="Select committee academic batch">
          {batchArchiveData.map((batch, idx) => {
            const isActive = selectedBatchIndex === idx;
            return (
              <button
                key={batch.year}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`year-filter-btn ${isActive ? 'active' : ''}`}
                onClick={() => setSelectedBatchIndex(idx)}
              >
                {isActive && (
                  <motion.span
                    layoutId="batch-active-tab-bg"
                    className="year-filter-active-bg"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                  />
                )}
                <span className="year-title font-mono">{batch.year}</span>
                <span className="year-label">{batch.label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Member Roster Display */}
        <div className="roster-board">
          <div className="board-top-bar font-mono">
            <span className="board-batch-heading">
              Committee Roster · {currentBatch.year}
            </span>
            <span className="board-member-count">
              {String(currentBatch.members.length).padStart(2, '0')} Members
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentBatch.year}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="board-members-grid"
            >
              {currentBatch.members.map((member, mIdx) => (
                <motion.div
                  key={`${currentBatch.year}-${member.name}-${mIdx}`}
                  className="board-member-card"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.32,
                    delay: Math.min(mIdx * 0.035, 0.28),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <div className="board-member-top">
                    <span className="member-position font-mono">{member.position}</span>
                    <span className="member-ordinal font-mono" aria-hidden="true">
                      {String(mIdx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h4 className="member-fullname">{member.name}</h4>
                  <span className="member-department">{member.department}</span>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
