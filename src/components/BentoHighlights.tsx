import React from 'react';
import { motion } from 'framer-motion';
import {
  Compass,
  Component,
  Layers,
  LayoutGrid,
  MessageSquare,
  PenTool,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  Zap,
} from 'lucide-react';

const MINI_ICONS = [Component, Layers, Compass, Sparkles, Zap, LayoutGrid, PenTool, ShieldCheck, Users, MessageSquare];

export const BentoHighlights: React.FC = () => {
  return (
    <section className="bento-section" aria-label="Design highlights bento grid">
      <div className="container">
        <div className="kicker-row" style={{ borderBottomColor: 'rgba(231, 231, 219, 0.14)' }}>
          <span className="kicker-dot" style={{ color: '#e7e7db' }}>
            WHY WORK WITH ME
          </span>
        </div>

        <div className="bento-master-grid">
          {/* LEFT COLUMN */}
          <div className="bento-col-left">
            {/* 1. User-Centered Design */}
            <motion.article
              className="bento-card bento-ucd"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
            >
              <div className="bento-ucd-copy">
                <span className="bento-top-icon">
                  <LayoutGrid size={16} />
                </span>
                <h3>User-Centered Design</h3>
                <p>
                  Designing intuitive experiences that balance user needs, usability, and business objectives.
                </p>
              </div>

              <div className="bento-ucd-badges" aria-hidden="true">
                <div className="bento-square-badge">
                  <Users size={18} />
                </div>
                <div className="bento-square-badge">
                  <MessageSquare size={18} />
                </div>
              </div>
            </motion.article>

            {/* 2. 80+ Projects Delivered */}
            <motion.article
              className="bento-card bento-projects"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <div className="bento-icon-matrix" aria-hidden="true">
                {MINI_ICONS.map((Icon, idx) => (
                  <span key={idx} className="bento-matrix-tile">
                    <Icon size={15} />
                  </span>
                ))}
              </div>

              <div className="bento-projects-stat">
                <div className="bento-big-num">80+</div>
                <div className="bento-stat-caption">Projects Delivered</div>
              </div>
            </motion.article>

            {/* 3. Bottom Split: 3+ Years & Strong Collaboration */}
            <div className="bento-bottom-split">
              <motion.article
                className="bento-card bento-years"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: 0.14 }}
              >
                <div>
                  <div className="bento-big-num">3+</div>
                  <div className="bento-stat-caption">Years Experience</div>
                </div>

                <div className="bento-bars" aria-hidden="true">
                  <span style={{ height: '38%' }} />
                  <span style={{ height: '62%' }} />
                  <span style={{ height: '48%' }} />
                  <span style={{ height: '78%' }} />
                  <span className="bento-bar-highlight" style={{ height: '96%' }} />
                </div>
              </motion.article>

              <motion.article
                className="bento-card bento-collab"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <img
                  src="/images/studio-1.jpg"
                  alt="Strong collaboration during UI/UX wireframing and product design"
                  loading="lazy"
                />
                <div className="bento-collab-overlay">
                  <span>Strong Collaboration</span>
                </div>
              </motion.article>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="bento-col-right">
            {/* 4. Industry Experience */}
            <motion.article
              className="bento-card bento-industry"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="bento-industry-copy">
                <span className="bento-top-icon">
                  <Sun size={16} />
                </span>
                <h3>Industry Experience</h3>
                <p>
                  Designed digital products across Real Estate, E-commerce, Recruitment, Admin Panels, CRM Systems,
                  Finance, AI-powered Applications, and Business Solutions for clients in India and International
                  markets.
                </p>
              </div>

              <div className="bento-globe-ring" aria-hidden="true">
                <div className="bento-globe-dots" />
              </div>
            </motion.article>

            {/* 5. Design Thinking */}
            <motion.article
              className="bento-card bento-thinking"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.18 }}
            >
              <svg
                className="bento-wave-svg"
                viewBox="0 0 480 150"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="waveFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.34" />
                    <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 110 C 40 35, 70 30, 110 75 C 145 112, 165 65, 195 85 C 225 105, 255 25, 290 25 C 325 25, 345 95, 395 105 L 480 120 L 480 150 L 0 150 Z"
                  fill="url(#waveFill)"
                />
                <path
                  d="M0 110 C 40 35, 70 30, 110 75 C 145 112, 165 65, 195 85 C 225 105, 255 25, 290 25 C 325 25, 345 95, 395 105"
                  stroke="#a78bfa"
                  strokeWidth="2.4"
                />
                <circle cx="290" cy="25" r="5.5" fill="#f5f3ff" stroke="#a78bfa" strokeWidth="2.5" />
              </svg>

              <div className="bento-thinking-copy">
                <h3>Design Thinking</h3>
                <p>Transforming complex requirements into simple, scalable, and user-friendly digital solutions.</p>
              </div>
            </motion.article>
          </div>
        </div>
      </div>
    </section>
  );
};
