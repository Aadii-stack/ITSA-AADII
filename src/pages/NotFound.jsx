import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { ArrowLeft } from 'lucide-react';
import './NotFound.css';

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page Not Found — ITSA | SLRTCE';
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="not-found-section">
      <div className="not-found-glow" aria-hidden="true" />
      <div className="not-found-card">
        <span className="not-found-code font-mono">404 · Page Not Found</span>
        <h1 className="not-found-title">This page doesn’t exist.</h1>
        <p className="not-found-desc">
          The link you followed may have moved or been updated. Return to the ITSA home page to continue exploring events, leadership, and initiatives.
        </p>
        <Link to={siteConfig.links.home} className="not-found-cta">
          <span className="not-found-cta-inner">
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </span>
        </Link>
      </div>
    </section>
  );
}
