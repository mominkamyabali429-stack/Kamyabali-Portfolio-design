import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ProjectMockup } from './ProjectMockup';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose, onNavigate }) => {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate('next');
      if (e.key === 'ArrowLeft') onNavigate('prev');
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            key={project.id}
            className="modal-content"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <span className="font-mono" style={{ fontSize: '0.82rem', color: project.accent }}>
                {project.index} / {project.client} · {project.year}
              </span>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => onNavigate('prev')}
                  aria-label="Previous project"
                  title="Previous project"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => onNavigate('next')}
                  aria-label="Next project"
                  title="Next project"
                >
                  <ArrowRight size={16} />
                </button>
                <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
                  <X size={16} />
                </button>
              </div>
            </div>

            <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', marginBottom: 12 }}>{project.title}</h2>
            <p style={{ color: 'var(--text-muted)', margin: '0 0 22px', fontSize: '1.02rem' }}>{project.summary}</p>

            <div style={{ borderRadius: 18, overflow: 'hidden', border: '1px solid var(--border)', marginBottom: 24 }}>
              <ProjectMockup type={project.mockupType} accent={project.accent} />
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                gap: 12,
                marginBottom: 28,
              }}
            >
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  style={{
                    padding: 16,
                    borderRadius: 14,
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div className="font-display" style={{ fontSize: '1.55rem', fontWeight: 800, color: project.accent }}>
                    {metric.value}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 4 }}>{metric.label}</div>
                </div>
              ))}
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: 20,
                marginBottom: 26,
              }}
            >
              <div style={{ padding: 20, borderRadius: 16, background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                <span className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--text-subtle)' }}>
                  THE CHALLENGE
                </span>
                <p style={{ margin: '10px 0 0', color: 'var(--text-muted)', fontSize: '0.95rem' }}>{project.challenge}</p>
              </div>
              <div style={{ padding: 20, borderRadius: 16, background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                <span className="font-mono" style={{ fontSize: '0.74rem', color: project.accent }}>
                  THE SOLUTION
                </span>
                <p style={{ margin: '10px 0 0', color: 'var(--text-muted)', fontSize: '0.95rem' }}>{project.solution}</p>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 18, alignItems: 'center' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                {project.deliverables.map((del) => (
                  <span
                    key={del}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      fontSize: '0.84rem',
                      color: 'var(--text)',
                    }}
                  >
                    <CheckCircle2 size={14} style={{ color: project.accent }} />
                    {del}
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
