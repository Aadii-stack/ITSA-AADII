import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { homeRecentEvents } from '../../data/events';
import './RecentEvents.css';

const RecentEvents = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="events" className="recent-events-section" aria-labelledby="recent-events-heading">
      <div className="recent-events-container">
        <div className="events-header-split">
          <div className="events-header-left">
            <span className="events-kicker font-mono">Departmental Highlights</span>
            <h2 id="recent-events-heading">Recent Events &amp; Labs</h2>
            <p className="events-subtext">
              Verified hackathons, hands-on technical workshops, and leadership sessions hosted by ITSA at SLRTCE.
            </p>
          </div>

          <Link to="/events" className="events-archive-link">
            <span>View Full Archive</span>
            <ArrowRight size={16} className="archive-arrow" />
          </Link>
        </div>

        <div className="events-photo-grid">
          {homeRecentEvents.map((event, idx) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: shouldReduceMotion ? 0.2 : 0.6,
                delay: shouldReduceMotion ? 0 : idx * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <Link
                to="/events"
                className="photo-event-card"
                aria-label={`Explore ${event.homeTitle || event.title} in Events Archive`}
              >
                <img
                  src={event.coverImage}
                  alt={event.homeTitle || event.title}
                  className="card-bg-image"
                  loading="lazy"
                />
                <div className="card-dark-overlay" />

                <div className="card-top-row font-mono">
                  <span>{event.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{event.homeDate || event.datePreview}</span>
                </div>

                <div className="card-bottom-info">
                  <h3 className="card-event-title">{event.homeTitle || event.title}</h3>
                  <p className="card-event-desc">{event.homeDescription || event.description}</p>
                  <div className="card-meta-footer">
                    <span className="card-venue font-mono">{event.homeVenue || event.venue}</span>
                    <span className="card-open-hint">
                      <span>Details</span>
                      <ArrowUpRight size={15} className="open-hint-icon" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentEvents;
