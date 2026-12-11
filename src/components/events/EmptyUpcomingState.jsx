import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CalendarClock, ArrowRight } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import './EmptyUpcomingState.css';

export default function EmptyUpcomingState() {
  const handleJumpArchive = (e) => {
    e.preventDefault();
    const target = document.getElementById('past-section');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.div
      className="empty-upcoming-box"
      role="status"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="empty-icon-wrapper" aria-hidden="true">
        <CalendarClock size={28} className="empty-clock-icon" />
      </div>

      <div className="empty-text-group">
        <span className="empty-kicker font-mono">Schedule In Preparation</span>
        <h3 className="empty-heading">No Upcoming Events Currently Scheduled</h3>
        <p className="empty-subtext">
          Session schedules for the upcoming semester are being finalized by the ITSA working committee.
          Workshops, hackathons, and guest sessions will be published here once approved by the Department of IT.
        </p>
      </div>

      <div className="empty-actions">
        <a href="#past-section" onClick={handleJumpArchive} className="empty-link-secondary">
          <span>Browse Past Archive</span>
        </a>
        <Link to={siteConfig.links.metaSummit} className="empty-link-primary">
          <span>Explore Meta Summit</span>
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </motion.div>
  );
}
