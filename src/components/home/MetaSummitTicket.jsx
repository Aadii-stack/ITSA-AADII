import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import './MetaSummitTicket.css';

const MetaSummitTicket = () => {
  const cardRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const handlePointerMove = (e) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateX = (0.5 - py) * 7;
    const rotateY = (px - 0.5) * 9;
    cardRef.current.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`);
    cardRef.current.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`);
    cardRef.current.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
    cardRef.current.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
  };

  const handlePointerLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty('--rx', '0deg');
    cardRef.current.style.setProperty('--ry', '0deg');
  };

  return (
    <section id="meta-summit" className="ticket-section" aria-labelledby="summit-ticket-heading">
      <div className="ticket-stage">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          <Link
            to="/meta-summit"
            ref={cardRef}
            className="cyber-ticket-container"
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            aria-label="Enter the Meta Summit flagship convention portal"
          >
            <div className="ticket-holo-sheen" aria-hidden="true" />
            <div className="ticket-grain-texture" aria-hidden="true" />

            <div className="ticket-body">
              <div className="ticket-top-meta">
                <span className="cyber-edition font-mono">
                  Annual Flagship Convention · Edition 2026–2027
                </span>
                <span className="ticket-enter-cue font-mono">
                  <span>Enter Portal</span>
                  <ArrowUpRight size={15} className="ticket-enter-arrow" />
                </span>
              </div>

              <div className="ticket-main-title">
                <h2 id="summit-ticket-heading">META SUMMIT</h2>
                <p className="ticket-tagline">
                  Where Technology Meets Possibility — SLRTCE’s premier student-led technical convention.
                </p>
              </div>

              <div className="ticket-footer-meta">
                <div>
                  <span className="meta-lbl font-mono">Venue</span>
                  <span className="meta-val">SLRTCE Auditorium</span>
                </div>
                <div>
                  <span className="meta-lbl font-mono">Session</span>
                  <span className="meta-val">2026–2027</span>
                </div>
                <div>
                  <span className="meta-lbl font-mono">Access</span>
                  <span className="meta-val">All-Access Pass</span>
                </div>
              </div>
            </div>

            <div className="ticket-perforation" aria-hidden="true">
              <div className="notch top-notch" />
              <div className="dashed-divider" />
              <div className="notch bottom-notch" />
            </div>

            <div className="ticket-stub-vertical" aria-hidden="true">
              <span className="vip-text">VIP PASS</span>
              <div className="barcode-container">
                <div className="barcode-bars" />
                <span className="barcode-code font-mono">ITSA-2026</span>
              </div>
            </div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default MetaSummitTicket;
