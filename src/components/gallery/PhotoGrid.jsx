import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ArrowUpRight } from 'lucide-react';
import './PhotoGrid.css';

function GalleryImage({ src, alt, className = '', style }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={`gallery-img-fallback ${className}`} role="img" aria-label={alt}>
        <span className="gallery-img-fallback-label">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      loading="lazy"
      draggable={false}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}

export default function PhotoGrid({ items = [] }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const openerRef = useRef(null);
  const closeBtnRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (activeIndex === null) return undefined;

    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight' && items.length > 1) {
        e.preventDefault();
        setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % items.length));
      } else if (e.key === 'ArrowLeft' && items.length > 1) {
        e.preventDefault();
        setActiveIndex((prev) => (prev === null ? 0 : (prev - 1 + items.length) % items.length));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      openerRef.current?.focus?.();
    };
  }, [activeIndex, items.length]);

  const handleOpen = (idx, event) => {
    openerRef.current = event.currentTarget;
    setActiveIndex(idx);
  };

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  if (items.length === 0) {
    return (
      <div className="gallery-empty-state">
        <p className="gallery-empty-title">No archive photos in this category yet.</p>
        <p className="gallery-empty-desc">
          Select another filter or add photos to any folder under <code>src/assets/events/</code>.
        </p>
      </div>
    );
  }

  return (
    <div className="photo-grid-root">
      <div className="gallery-masonry-grid" data-testid="gallery-grid-view">
        {items.map((item, idx) => (
          <motion.button
            key={item.id}
            type="button"
            className="gallery-grid-card"
            onClick={(e) => handleOpen(idx, e)}
            aria-label={`Inspect photo: ${item.alt}`}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.35,
              delay: Math.min(idx * 0.03, 0.25),
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <div className="gallery-grid-media">
              <GalleryImage
                src={item.src}
                alt={item.alt}
                className="gallery-grid-img"
                style={item.imagePosition ? { objectPosition: item.imagePosition } : undefined}
              />
              <span className="gallery-grid-scrim" aria-hidden="true" />
              <span className="gallery-grid-expand" aria-hidden="true">
                <ArrowUpRight size={16} />
              </span>
            </div>
            <div className="gallery-grid-info">
              <span className="gallery-grid-meta font-mono">
                {item.category}
                {item.date ? ` · ${item.date}` : ''}
              </span>
              <span className="gallery-grid-title">{item.title}</span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Fullscreen accessible lightbox rendered in document.body above the Navbar */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeItem && (
              <motion.div
                className="gallery-lightbox"
                role="dialog"
                aria-modal="true"
                aria-label={activeItem.alt}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setActiveIndex(null)}
              >
                <motion.div
                  className="lightbox-dialog"
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97, y: 8 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="lightbox-header">
                    <div className="lightbox-meta font-mono">
                      <span>
                        {String(activeIndex + 1).padStart(2, '0')} /{' '}
                        {String(items.length).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{activeItem.category}</span>
                      {activeItem.date && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{activeItem.date}</span>
                        </>
                      )}
                    </div>

                    <button
                      ref={closeBtnRef}
                      type="button"
                      className="lightbox-close-btn"
                      onClick={() => setActiveIndex(null)}
                      aria-label="Close photo viewer"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <div className="lightbox-media-wrap">
                    {items.length > 1 && (
                      <button
                        type="button"
                        className="lightbox-nav-btn is-prev"
                        onClick={() =>
                          setActiveIndex((prev) => (prev - 1 + items.length) % items.length)
                        }
                        aria-label="Previous photo"
                      >
                        <ChevronLeft size={20} />
                      </button>
                    )}

                    <GalleryImage src={activeItem.src} alt={activeItem.alt} className="lightbox-img" />

                    {items.length > 1 && (
                      <button
                        type="button"
                        className="lightbox-nav-btn is-next"
                        onClick={() => setActiveIndex((prev) => (prev + 1) % items.length)}
                        aria-label="Next photo"
                      >
                        <ChevronRight size={20} />
                      </button>
                    )}
                  </div>

                  <div className="lightbox-footer">
                    <h3 className="lightbox-title">{activeItem.title}</h3>
                    {activeItem.venue && <p className="lightbox-venue">{activeItem.venue}</p>}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
