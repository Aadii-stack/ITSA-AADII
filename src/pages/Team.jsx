import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import FacultyCommittee from '../components/home/FacultyCommittee';
import CoreCommittee from '../components/home/CoreCommittee';
import { Users, GraduationCap } from 'lucide-react';
import { teamConfig } from '../data/teamData';
import './Team.css';

export default function Team() {
  const [activeSection, setActiveSection] = useState('team');

  useEffect(() => {
    document.title = 'Leadership & Committee — ITSA | SLRTCE';
    window.scrollTo(0, 0);
  }, []);

  const handleScrollTo = (id) => (e) => {
    e.preventDefault();
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="team-page-view">
      {/* Subtle Ambient Background Grid */}
      <div className="team-ambient-grid" aria-hidden="true" />

      {/* Hero Header Section */}
      <section className="team-hero-header">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="team-hero-inner"
          >
            <span className="team-kicker font-mono">
              Leadership &amp; Governance · {teamConfig.academicYear}
            </span>

            <h1 className="team-main-title">The Minds Guiding ITSA</h1>

            <p className="team-main-subtitle">
              Distinguished faculty mentors and elected student council leadership working together to drive technical excellence, peer collaboration, and student innovation at SLRTCE.
            </p>

            <div className="team-quick-jumps" role="navigation" aria-label="Jump to team sections">
              <a
                href="#faculty"
                onClick={handleScrollTo('faculty')}
                className={`team-jump-btn ${activeSection === 'faculty' ? 'active' : ''}`}
              >
                <GraduationCap size={16} aria-hidden="true" />
                <span>Faculty Advisors</span>
              </a>
              <a
                href="#team"
                onClick={handleScrollTo('team')}
                className={`team-jump-btn ${activeSection === 'team' ? 'active' : ''}`}
              >
                <Users size={16} aria-hidden="true" />
                <span>Core Student Committee</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 1. Faculty Leadership Section */}
      <div id="faculty" className="team-section-anchor">
        <FacultyCommittee />
      </div>

      {/* 2. Core Student Committee Section */}
      <div id="team" className="team-section-anchor">
        <CoreCommittee />
      </div>
    </div>
  );
}
