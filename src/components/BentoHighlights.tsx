import React from 'react';
import { motion } from 'framer-motion';
import {
  Component,
  GitBranch,
  Globe2,
  Layers,
  LayoutTemplate,
  MessageSquareMore,
  Monitor,
  MousePointerClick,
  Palette,
  PenTool,
  Search,
  Smartphone,
  UsersRound,
} from 'lucide-react';

const TOOL_ICONS = [
  { Icon: PenTool, label: 'UI Design' },
  { Icon: Component, label: 'Design Systems' },
  { Icon: LayoutTemplate, label: 'Wireframing' },
  { Icon: MousePointerClick, label: 'Prototyping' },
  { Icon: Palette, label: 'Visual Craft' },
  { Icon: Monitor, label: 'Web Apps' },
  { Icon: Smartphone, label: 'Mobile UX' },
  { Icon: Search, label: 'User Research' },
  { Icon: GitBranch, label: 'Iteration' },
  { Icon: Layers, label: 'Architecture' },
];

export const BentoHighlights: React.FC = () => {
  return (
    <section className="bento-section" aria-labelledby="bento-heading">
      <div className="container">
        <div className="kicker-row" style={{ borderBottomColor: 'rgba(231, 231, 219, 0.16)' }}>
          <span className="kicker-dot" style={{ color: '#e7e7db' }}>
            WHY WORK WITH ME
          </span>
        </div>

        <h2
          id="bento-heading"
          style={{
            fontSize: 'clamp(1.85rem, 3.4vw, 2.75rem)',
            marginBottom: 40,
            color: '#e7e7db',
            maxWidth: 680,
          }}
        >
          Design rigor backed by real-world product delivery.
        </h2>

        <div className="bento-master-grid">
          {/* LEFT COLUMN */}
          <div className="bento-col-left">
            {/* 1. User-Centered Design */}
            <motion.article
              className="bento-card bento-ucd"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
            >
              <div className="bento-ucd-copy">
                <span className="bento-top-icon" aria-hidden="true">
                  <UsersRound size={18} strokeWidth={1.6} />
                </span>
                <h3>User-Centered Design</h3>
                <p>
                  Designing intuitive experiences that balance user needs, usability, and business objectives.
                </p>
              </div>

              <div className="bento-ucd-badges" aria-hidden="true">
                <div className="bento-square-badge">
                  <UsersRound size={18} strokeWidth={1.6} />
                </div>
                <div className="bento-square-badge">
                  <MessageSquareMore size={18} strokeWidth={1.6} />
                </div>
              </div>
            </motion.article>

            {/* 2. 80+ Projects Delivered */}
            <motion.article
              className="bento-card bento-projects"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.06 }}
            >
              <div className="bento-icon-matrix" aria-hidden="true">
                {TOOL_ICONS.map(({ Icon, label }) => (
                  <span key={label} className="bento-matrix-tile" title={label}>
                    <Icon size={16} strokeWidth={1.6} />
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
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.12 }}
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
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.18 }}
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
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 }}
            >
              <div className="bento-industry-copy">
                <span className="bento-top-icon" aria-hidden="true">
                  <Globe2 size={18} strokeWidth={1.6} />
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
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.14 }}
            >
              <svg
                className="bento-wave-svg"
                viewBox="0 0 480 150"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="waveFillBone" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#e7e7db" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#e7e7db" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 110 C 40 35, 70 30, 110 75 C 145 112, 165 65, 195 85 C 225 105, 255 25, 290 25 C 325 25, 345 95, 395 105 L 480 120 L 480 150 L 0 150 Z"
                  fill="url(#waveFillBone)"
                />
                <path
                  d="M0 110 C 40 35, 70 30, 110 75 C 145 112, 165 65, 195 85 C 225 105, 255 25, 290 25 C 325 25, 345 95, 395 105"
                  stroke="#e7e7db"
                  strokeWidth="2"
                />
                <circle cx="290" cy="25" r="5" fill="#1e211d" stroke="#e7e7db" strokeWidth="2.5" />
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
