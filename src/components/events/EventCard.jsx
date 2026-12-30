import React from 'react';
import { Calendar, MapPin, Users, ArrowUpRight } from 'lucide-react';
import { safeExternalHref } from '../../utils/urlSafety';
import './EventCard.css';

export default function EventCard({ event, isUpcoming = false }) {
  const safeRegistrationUrl = safeExternalHref(event.registrationUrl);
  return (
    <article className={`event-archive-card ${isUpcoming ? 'upcoming' : 'past'}`}>
      {event.poster && (
        <div className="event-card-poster-wrap">
          <img
            src={event.poster}
            alt={event.title}
            className="event-card-poster-img"
            loading="lazy"
          />
        </div>
      )}

      <div className="event-card-inner">
        <div className="event-card-top-bar font-mono">
          <span className="event-category-label">{event.category}</span>
          {event.status && (
            <span className={`event-status-label ${isUpcoming ? 'is-upcoming' : ''}`}>
              {event.status}
            </span>
          )}
        </div>

        <div className="event-card-body">
          <h3 className="event-title">{event.title}</h3>
          <p className="event-description">{event.description}</p>

          {event.highlights && event.highlights.length > 0 && (
            <ul className="event-highlights-list">
              {event.highlights.map((item, idx) => (
                <li key={idx} className="highlight-list-point">
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="event-card-footer">
          <div className="event-meta-items">
            {event.date && (
              <div className="meta-item">
                <Calendar size={14} className="meta-icon" aria-hidden="true" />
                <span>{event.date}</span>
              </div>
            )}
            {event.venue && (
              <div className="meta-item">
                <MapPin size={14} className="meta-icon" aria-hidden="true" />
                <span>{event.venue}</span>
              </div>
            )}
            {event.participants && (
              <div className="meta-item">
                <Users size={14} className="meta-icon" aria-hidden="true" />
                <span>{event.participants}</span>
              </div>
            )}
          </div>

          {isUpcoming && safeRegistrationUrl && (
            <a
              href={safeRegistrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="event-register-cta"
            >
              <span>Register Now</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
