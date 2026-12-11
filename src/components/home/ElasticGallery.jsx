import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import ConcaveCarousel from '../ui/ConcaveCarousel';
import { initiativesData } from '../../data/initiativesData';
import './ElasticGallery.css';

const ElasticGallery = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="elastic-section" aria-labelledby="initiatives-heading">
      <div className="elastic-ambient-glow" aria-hidden="true" />

      <motion.div
        className="elastic-header"
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: shouldReduceMotion ? 0.2 : 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="elastic-kicker font-mono">What We Build</span>
        <h2 id="initiatives-heading">Our Core Initiatives</h2>
        <p className="elastic-sub">
          Active student-led tracks turning classroom concepts into deployed software, competitions, and community leadership.
        </p>
      </motion.div>

      <ConcaveCarousel
        images={initiativesData}
        startIndex={0}
        curvature={0.72}
        distance={4}
        tilt={0}
        autoplay="drift"
        speed={0.14}
        aspect={1.25}
        gap={20}
        radius={18}
        reflection={0.09}
        dim={0.38}
      />
    </section>
  );
};

export default ElasticGallery;
