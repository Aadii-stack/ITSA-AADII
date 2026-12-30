import React, { useEffect, useMemo, useState } from 'react';
import { pastEvents } from '../data/events';
import { initiativesData } from '../data/initiativesData';
import {
  buildGalleryItems,
  deriveGalleryCategories,
  filterGalleryItems,
} from '../utils/galleryHelpers';
import PhotoGrid from '../components/gallery/PhotoGrid';
import './Gallery.css';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    document.title = 'Gallery — ITSA Visual Archive | SLRTCE';
    window.scrollTo(0, 0);
  }, []);

  const allItems = useMemo(() => buildGalleryItems(pastEvents, initiativesData), []);
  const categories = useMemo(() => deriveGalleryCategories(allItems), [allItems]);
  const filteredItems = useMemo(
    () => filterGalleryItems(allItems, selectedCategory),
    [allItems, selectedCategory]
  );

  return (
    <div className="gallery-page-view">
      <div className="gallery-ambient-aura" aria-hidden="true" />
      <div className="gallery-ambient-grid" aria-hidden="true" />

      <section className="gallery-header-strip" aria-labelledby="gallery-heading">
        <div className="container-wide">
          <p className="gallery-kicker font-mono">Visual Archive · SLRTCE</p>
          <h1 id="gallery-heading" className="gallery-main-title">
            Departmental Moments in Motion
          </h1>
          <p className="gallery-main-subtitle">
            A visual archive of workshops, hackathons, and campus sessions led by ITSA at SLRTCE.
          </p>

          <div className="gallery-toolbar">
            <div
              className="gallery-filter-bar"
              role="tablist"
              aria-label="Filter gallery photos by category"
            >
              {categories.map((category) => {
                const isActive = category === selectedCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`gallery-filter-btn ${isActive ? 'is-active' : ''}`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="gallery-count-line font-mono" aria-live="polite">
            {filteredItems.length} {filteredItems.length === 1 ? 'photo' : 'photos'} ·{' '}
            {selectedCategory}
          </p>
        </div>
      </section>

      <section className="gallery-stage-section" aria-label="Photo gallery viewer">
        <div className="container-wide">
          <PhotoGrid items={filteredItems} />
        </div>
      </section>
    </div>
  );
}
