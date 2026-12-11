import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import AboutHero from '../components/about/AboutHero';
import MissionValues from '../components/about/MissionValues';
import Timeline from '../components/about/Timeline';
import BatchArchive from '../components/about/BatchArchive';
import { ArrowRight, Calendar } from 'lucide-react';
import './About.css';

export default function About() {
  useEffect(() => {
    document.title = 'About ITSA — Vision, Charter & Legacy | SLRTCE';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="about-page-view">
      {/* Subtle Ambient Background Grid */}
      <div className="about-ambient-grid" aria-hidden="true" />

      {/* 1. Hero Charter Section */}
      <AboutHero />

      {/* 2. Core Mission & Operating Principles */}
      <MissionValues />

      {/* 3. Interactive Milestones Progression */}
      <Timeline />

      {/* 4. Historical Student Council Archive (2022 - Present) */}
      <BatchArchive />

      {/* 5. Bottom Navigation Banner */}
      <section className="about-bottom-cta-section" aria-label="Explore more of ITSA">
        <div className="container-wide">
          <motion.div
            className="about-cta-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="cta-ambient-glow" aria-hidden="true" />

            <div className="cta-card-left">
              <span className="about-cta-kicker font-mono">Explore Further</span>
              <h2 className="about-cta-title">Experience ITSA in Action</h2>
              <p className="about-cta-sub">
                Browse our technical workshop archives or step into the dedicated portal for our flagship convention, Meta Summit.
              </p>
            </div>

            <div className="cta-card-buttons">
              <Link to={siteConfig.links.events} className="about-cta-secondary">
                <Calendar size={16} aria-hidden="true" />
                <span>Events Archive</span>
              </Link>
              <Link to={siteConfig.links.metaSummit} className="about-cta-primary">
                <span>Meta Summit Portal</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
