import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  upcomingEvents,
  pastEvents,
  eventCategories,
  eventHeroSlides,
} from '../data/events';
import EventCard from '../components/events/EventCard';
import EmptyUpcomingState from '../components/events/EmptyUpcomingState';
import {
  Calendar,
  Info,
  ArrowDown,
  ChevronRight,
  ChevronLeft,
  ArrowUpRight,
  MapPin,
  Users,
  X,
} from 'lucide-react';
import './Events.css';

const HERO_SLIDE_DURATION = 4200;
const MODAL_SLIDE_DURATION = 4000;

export default function Events() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeSlide, setActiveSlide] = useState(0);
  const [animKey, setAnimKey] = useState(0);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [modalImageIndex, setModalImageIndex] = useState(0);
  const activeThumbRef = useRef(null);

  useEffect(() => {
    document.title = 'ITSA';
    window.scrollTo(0, 0);
  }, []);

  // Preload hero slides for stutter-free transitions
  useEffect(() => {
    eventHeroSlides.forEach((slide) => {
      const img = new Image();
      img.src = slide.image;
    });
  }, []);

  // Continuous automatic hero slideshow rotation (respecting reduced motion)
  useEffect(() => {
    if (eventHeroSlides.length <= 1) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = setTimeout(() => {
      setActiveSlide((prev) => (prev + 1) % eventHeroSlides.length);
      setAnimKey((prev) => prev + 1);
    }, HERO_SLIDE_DURATION);

    return () => clearTimeout(timer);
  }, [activeSlide, animKey]);

  const handleSlideSelect = useCallback((idx) => {
    setActiveSlide(idx);
    setAnimKey((prev) => prev + 1);
  }, []);

  const handlePrevSlide = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + eventHeroSlides.length) % eventHeroSlides.length);
    setAnimKey((prev) => prev + 1);
  }, []);

  const handleNextSlide = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % eventHeroSlides.length);
    setAnimKey((prev) => prev + 1);
  }, []);

  const handleOpenDetail = useCallback((event) => {
    setSelectedEvent(event);
    setModalImageIndex(0);
  }, []);

  const handleCloseDetail = useCallback(() => {
    setSelectedEvent(null);
  }, []);

  // Automatic rotation for opened event detail gallery
  useEffect(() => {
    if (!selectedEvent || !selectedEvent.images || selectedEvent.images.length <= 1) {
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = setTimeout(() => {
      setModalImageIndex((prev) => (prev + 1) % selectedEvent.images.length);
    }, MODAL_SLIDE_DURATION);

    return () => clearTimeout(timer);
  }, [selectedEvent, modalImageIndex]);

  // Keep active thumbnail visible in horizontal strip when an event has many photos
  useEffect(() => {
    if (selectedEvent && activeThumbRef.current) {
      activeThumbRef.current.scrollIntoView({
        behavior: 'smooth',
        inline: 'nearest',
        block: 'nearest',
      });
    }
  }, [selectedEvent, modalImageIndex]);

  // Body scroll lock and keyboard controls for detail modal
  useEffect(() => {
    if (!selectedEvent) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleCloseDetail();
      } else if (e.key === 'ArrowRight' && selectedEvent.images?.length > 1) {
        setModalImageIndex((prev) => (prev + 1) % selectedEvent.images.length);
      } else if (e.key === 'ArrowLeft' && selectedEvent.images?.length > 1) {
        setModalImageIndex(
          (prev) => (prev - 1 + selectedEvent.images.length) % selectedEvent.images.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedEvent, handleCloseDetail]);

  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    const elem = document.getElementById(sectionId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filteredEvents =
    activeCategory === 'All'
      ? pastEvents
      : pastEvents.filter((e) => e.category === activeCategory);

  const currentHeroSlide = eventHeroSlides[activeSlide] || eventHeroSlides[0];

  return (
    <div className="events-page-view">
      {/* Cinematic Photography-Led Hero Section */}
      <section
        className="events-hero-section"
        aria-labelledby="events-page-title"
        style={{ '--hero-slide-duration': `${HERO_SLIDE_DURATION}ms` }}
      >
        <div className="events-hero-bg-carousel" aria-hidden="true">
          {eventHeroSlides.map((slide, index) => (
            <div
              key={slide.id}
              className={`events-hero-bg-slide ${slide.bgPosition ? 'is-custom-focus' : ''} ${index === activeSlide ? 'is-active' : ''}`}
              style={{
                backgroundImage: `url(${slide.image})`,
                ...(slide.bgPosition ? { backgroundPosition: slide.bgPosition } : {}),
              }}
            />
          ))}
          <div className="events-hero-gradient-overlay" />
          <div className="events-hero-ambient-glow" />
          <div className="events-hero-reading-scrim" />
        </div>

        {eventHeroSlides.length > 1 && (
          <>
            <button
              type="button"
              className="hero-arrow-btn hero-arrow-left"
              aria-label="Previous slide"
              onClick={handlePrevSlide}
            >
              <ChevronLeft size={22} />
            </button>

            <button
              type="button"
              className="hero-arrow-btn hero-arrow-right"
              aria-label="Next slide"
              onClick={handleNextSlide}
            >
              <ChevronRight size={22} />
            </button>
          </>
        )}

        <div className="container-wide events-hero-content-wrap">
          <div className="events-hero-header text-center">
            <h1 id="events-page-title" className="events-hero-title">
              Events
            </h1>

            <div className="hero-text-stagger-box">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentHeroSlide.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="hero-slide-copy"
                >
                  <span className="hero-supporting-kicker font-mono">
                    {currentHeroSlide.label}
                  </span>
                  <p className="events-hero-subtitle">{currentHeroSlide.subtitle}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="events-hero-actions">
              <a
                href="#past-section"
                className="events-cta-primary"
                onClick={(e) => scrollToSection(e, 'past-section')}
              >
                <span>Explore Archive</span>
                <ChevronRight size={16} aria-hidden="true" />
              </a>

              <a
                href="#upcoming-section"
                className="events-cta-secondary"
                onClick={(e) => scrollToSection(e, 'upcoming-section')}
              >
                <span>Upcoming Schedule</span>
                <ArrowDown size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="events-hero-bottom-bar">
            <div className="hero-slide-status font-mono">
              <span className="slide-counter-num">{String(activeSlide + 1).padStart(2, '0')}</span>
              <span className="slide-counter-slash">/</span>
              <span className="slide-counter-total">{String(eventHeroSlides.length).padStart(2, '0')}</span>
              <span className="slide-topic-name">· {currentHeroSlide.label}</span>
            </div>

            <div
              className="events-hero-slide-controls"
              role="tablist"
              aria-label="Hero background slides"
            >
              <div className="slide-dots-group">
                {eventHeroSlides.map((slide, idx) => {
                  const isActive = idx === activeSlide;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Switch to slide: ${slide.label}`}
                      className={`hero-dot-btn ${isActive ? 'active' : ''}`}
                      onClick={() => handleSlideSelect(idx)}
                    >
                      <span className="hero-dot-track">
                        {isActive && (
                          <span
                            key={`fill-${idx}-${animKey}`}
                            className="hero-dot-fill"
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Upcoming Events (shown above archive when events are scheduled) */}
      {upcomingEvents.length > 0 && (
        <section
          id="upcoming-section"
          className="upcoming-events-section section-py-sm"
          aria-labelledby="upcoming-heading"
        >
          <div className="container-wide">
            <div className="section-header-row">
              <div>
                <span className="events-section-kicker font-mono">Current Semester</span>
                <h2 id="upcoming-heading" className="section-title">
                  Upcoming Events
                </h2>
              </div>
              <span className="event-count-label font-mono">
                {upcomingEvents.length} Scheduled
              </span>
            </div>

            <div className="events-grid">
              {upcomingEvents.map((evt) => (
                <EventCard key={evt.id} event={evt} isUpcoming={true} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Section 2: Past Events Archive */}
      <section
        id="past-section"
        className="past-events-section section-py"
        aria-labelledby="past-heading"
      >
        <div className="container-wide">
          <div className="past-section-header">
            <div>
              <span className="events-section-kicker font-mono">Departmental Archive</span>
              <h2 id="past-heading" className="section-title">
                Past Events &amp; Completed Labs
              </h2>
              <p className="section-subtitle">
                A verified record of technical workshops, hackathons, and student programs organized under ITSA at SLRTCE.
              </p>
            </div>

            {/* Dynamically Derived Category Filter Tabs */}
            <div
              className="category-filter-bar"
              role="tablist"
              aria-label="Filter events by category"
            >
              {eventCategories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`filter-btn ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="events-active-filter-pill"
                        className="filter-btn-active-bg"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        aria-hidden="true"
                      />
                    )}
                    <span className="filter-btn-label">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {filteredEvents.length === 0 ? (
            <div className="events-empty-filter-box" role="status">
              <h3 className="empty-filter-title">No Events in This Category</h3>
              <p className="empty-filter-text">
                There are currently no recorded events under &ldquo;{activeCategory}&rdquo;.
              </p>
              <button
                type="button"
                className="events-cta-secondary"
                onClick={() => setActiveCategory('All')}
              >
                Show All Events
              </button>
            </div>
          ) : (
            <motion.div layout className="events-grid-spotlight">
              <AnimatePresence mode="popLayout">
                {filteredEvents.map((evt, idx) => (
                  <motion.article
                    key={evt.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: 0.38,
                      delay: Math.min(idx * 0.05, 0.25),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="event-spotlight-card"
                    onClick={() => handleOpenDetail(evt)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleOpenDetail(evt);
                      }
                    }}
                  >
                    <img
                      src={evt.coverImage || evt.images?.[0]}
                      alt={evt.title}
                      className="event-card-bg-image"
                      loading="lazy"
                    />

                    <div className="event-card-overlay" />

                    <div className="event-card-top-row">
                      <span className="event-card-category-text font-mono">
                        {evt.category}
                        {evt.images?.length > 1 ? ` · ${evt.images.length} Photos` : ''}
                      </span>

                      <div
                        className="event-card-calendar-badge"
                        aria-label={`Date: ${evt.dateBadge?.month || 'OCT'} ${evt.dateBadge?.day || '01'}`}
                      >
                        <span className="cal-badge-month font-mono">
                          {evt.dateBadge?.month || 'OCT'}
                        </span>
                        <span className="cal-badge-day">
                          {evt.dateBadge?.day || '01'}
                        </span>
                      </div>
                    </div>

                    <div className="event-card-bottom-content">
                      <span className="event-card-venue font-mono">{evt.venue}</span>
                      <h3 className="event-card-title">{evt.title}</h3>
                      <p className="event-card-excerpt">{evt.description}</p>

                      <div className="event-card-action-bar">
                        <span className="event-card-audience">{evt.participants}</span>
                        <span className="event-explore-btn">
                          <span>View Details</span>
                          <ArrowUpRight size={15} className="explore-arrow-icon" />
                        </span>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          <div className="events-data-footer">
            <Info size={14} className="info-icon" aria-hidden="true" />
            <span>
              Official departmental records managed via Department of Information Technology — ITSA SLRTCE.
            </span>
          </div>
        </div>
      </section>

      {/* Upcoming Events empty notice tucked cleanly below archive when none are scheduled */}
      {upcomingEvents.length === 0 && (
        <section
          id="upcoming-section"
          className="upcoming-events-section section-py-sm"
          aria-labelledby="upcoming-heading"
        >
          <div className="container-wide">
            <h2 id="upcoming-heading" className="section-title upcoming-fallback-title">
              Upcoming Events
            </h2>
            <EmptyUpcomingState />
          </div>
        </section>
      )}

      {/* Section 3: Event Detail Overlay (Modal) */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            className="event-detail-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-event-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) handleCloseDetail();
            }}
          >
            <motion.div
              className="event-detail-modal-dialog"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <button
                type="button"
                className="event-modal-close-btn"
                onClick={handleCloseDetail}
                aria-label="Close event details"
              >
                <X size={18} strokeWidth={2.2} />
              </button>

              {/* Left Column: Visual Media & Scalable Multi-Photo Gallery */}
              <div className="event-modal-media-col">
                <div className="event-modal-image-stage">
                  {selectedEvent.images && selectedEvent.images.length > 0 ? (
                    selectedEvent.images.map((imgSrc, idx) => (
                      <img
                        key={`${selectedEvent.id}-img-${idx}`}
                        src={imgSrc}
                        alt={`${selectedEvent.title} photograph ${idx + 1}`}
                        className={`event-modal-slide-img ${idx === modalImageIndex ? 'is-active' : ''}`}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                      />
                    ))
                  ) : (
                    <img
                      src={selectedEvent.coverImage}
                      alt={selectedEvent.title}
                      className="event-modal-slide-img is-active"
                    />
                  )}
                  <div className="event-modal-img-gradient" />

                  {selectedEvent.images && selectedEvent.images.length > 1 && (
                    <div className="event-modal-gallery-bar">
                      <button
                        type="button"
                        className="gallery-nav-btn"
                        aria-label="Previous image"
                        onClick={(e) => {
                          e.stopPropagation();
                          setModalImageIndex(
                            (prev) =>
                              (prev - 1 + selectedEvent.images.length) %
                              selectedEvent.images.length
                          );
                        }}
                      >
                        <ChevronLeft size={16} />
                      </button>

                      <span className="gallery-counter-text font-mono">
                        {String(modalImageIndex + 1).padStart(2, '0')} /{' '}
                        {String(selectedEvent.images.length).padStart(2, '0')}
                      </span>

                      <button
                        type="button"
                        className="gallery-nav-btn"
                        aria-label="Next image"
                        onClick={(e) => {
                          e.stopPropagation();
                          setModalImageIndex(
                            (prev) => (prev + 1) % selectedEvent.images.length
                          );
                        }}
                      >
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  )}
                </div>

                {selectedEvent.images && selectedEvent.images.length > 1 && (
                  <div className="event-modal-thumbs" role="tablist" aria-label="Event gallery thumbnails">
                    {selectedEvent.images.map((thumbSrc, idx) => (
                      <button
                        key={`thumb-${idx}`}
                        ref={idx === modalImageIndex ? activeThumbRef : null}
                        type="button"
                        role="tab"
                        aria-selected={idx === modalImageIndex}
                        aria-label={`View photo ${idx + 1}`}
                        className={`event-modal-thumb-btn ${idx === modalImageIndex ? 'is-active' : ''}`}
                        onClick={() => setModalImageIndex(idx)}
                      >
                        <img src={thumbSrc} alt="" loading="lazy" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Column: Event Details */}
              <div className="event-modal-info-col">
                <div className="event-modal-kicker font-mono">
                  <span>{selectedEvent.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>ITSA SLRTCE</span>
                </div>

                <h2 id="modal-event-title" className="event-modal-title">
                  {selectedEvent.title}
                </h2>

                <div className="event-modal-meta-list">
                  <div className="modal-meta-item">
                    <Calendar size={14} className="meta-icon" aria-hidden="true" />
                    <span>{selectedEvent.date}</span>
                  </div>
                  <div className="modal-meta-item">
                    <MapPin size={14} className="meta-icon" aria-hidden="true" />
                    <span>{selectedEvent.venue}</span>
                  </div>
                  {selectedEvent.participants && (
                    <div className="modal-meta-item">
                      <Users size={14} className="meta-icon" aria-hidden="true" />
                      <span>{selectedEvent.participants}</span>
                    </div>
                  )}
                </div>

                <div className="event-modal-desc-wrap">
                  <p className="modal-lead-desc">{selectedEvent.description}</p>
                  {selectedEvent.fullDescription && (
                    <p className="modal-full-desc">{selectedEvent.fullDescription}</p>
                  )}
                </div>

                {selectedEvent.highlights && selectedEvent.highlights.length > 0 && (
                  <div className="event-modal-highlights">
                    <h4 className="highlights-heading font-mono">Key Modules &amp; Takeaways</h4>
                    <ul className="highlights-clean-list">
                      {selectedEvent.highlights.map((item, idx) => (
                        <li key={idx} className="highlight-list-item">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="event-modal-footer">
                  <Info size={13} className="modal-info-icon" aria-hidden="true" />
                  <span>
                    {selectedEvent.organizedBy ||
                      'Department of Information Technology — ITSA SLRTCE'}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
