import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  GraduationCap,
  Phone,
  Send,
} from 'lucide-react';
import {
  CAPABILITY_GROUPS,
  EDUCATION,
  EXPERIENCES,
  PROCESS_STAGES,
  PROFILE,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from './data/portfolio';
import { ProjectMockup } from './components/ProjectMockup';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ProjectShowcaseReel } from './components/ProjectShowcaseReel';
import { AboutPage } from './components/AboutPage';
import { BentoHighlights } from './components/BentoHighlights';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Productivity & SaaS',
  'Web3 & Marketplace',
  'Mobile & Delivery',
];

const INQUIRY_TOPICS = ['Project', 'Service'];
const CURRENT_YEAR = new Date().getFullYear();

const OFFER_VISUALS = [
  { bg: '#9ec8d6', image: '/images/studio-1.jpg', alt: 'Product Strategy & Wireframe Sketching' },
  { bg: '#c9d6b8', image: '/images/studio-2.jpg', alt: 'Mobile Experiences & App Prototyping' },
  { bg: '#d6c4b0', image: '/images/studio-3.jpg', alt: 'Data Visualization & UI Architecture' },
  { bg: '#b8c9d6', image: '/images/studio-1.jpg', alt: 'User Journeys & Information Architecture' },
  { bg: '#c8c2d6', image: '/images/studio-2.jpg', alt: 'Scalable Design Systems & Components' },
  { bg: '#d5d4c2', image: '/images/studio-3.jpg', alt: 'Interactive Product Prototyping' },
];

const ABOUT_SLIDES = [
  {
    stat: '80+',
    title: 'Projects delivered',
    description:
      'Real Estate, E-commerce, Recruitment, Admin Panels, CRM Systems, Finance, AI-powered Applications, and Business Solutions.',
  },
  {
    stat: '3+',
    title: 'Years of UI/UX expertise',
    description:
      'Hands-on product design across web, mobile, scalable design systems, developer handoff, and client collaboration.',
  },
  {
    stat: 'Global',
    title: 'India & International markets',
    description:
      'Transforming complex requirements into simple, scalable, and user-friendly digital solutions for growing businesses.',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: i * 0.08,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'about'>(() =>
    window.location.pathname === '/about' ? 'about' : 'home',
  );
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeOfferIdx, setActiveOfferIdx] = useState<number>(0);
  const [aboutSlideIdx, setAboutSlideIdx] = useState<number>(0);
  const [expandedExp, setExpandedExp] = useState<string>(EXPERIENCES[0].id);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(window.location.pathname === '/about' ? 'about' : 'home');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateToAbout = (e?: React.MouseEvent) => {
    e?.preventDefault();
    if (window.location.pathname !== '/about') {
      window.history.pushState({}, '', '/about');
    }
    setCurrentPage('about');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = (sectionId?: string) => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    setCurrentPage('home');
    if (sectionId) {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const [inquiryTopic, setInquiryTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  const allServices = useMemo(
    () => CAPABILITY_GROUPS.flatMap((group) => group.items),
    [],
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const activeOffer = allServices[activeOfferIdx] ?? allServices[0];
  const activeVisual = OFFER_VISUALS[activeOfferIdx % OFFER_VISUALS.length];
  const activeSlide = ABOUT_SLIDES[aboutSlideIdx];

  const handleModalNavigate = (dir: 'prev' | 'next') => {
    if (!selectedProject) return;
    const list = filteredProjects.length > 0 ? filteredProjects : PROJECTS;
    const idx = list.findIndex((p) => p.id === selectedProject.id);
    if (idx === -1) return;
    const nextIdx = dir === 'next' ? (idx + 1) % list.length : (idx - 1 + list.length) % list.length;
    setSelectedProject(list[nextIdx]);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      setFormState({ name: '', email: '', message: '' });
    }, 300);
  };

  return (
    <div>
      {/* Scroll Progress */}
      <motion.div className="scroll-progress" style={{ scaleX }} />

      {/* Manna-style Minimal Header */}
      <header className="manna-header">
        <div className="container manna-nav">
          <a
            href="/"
            className="manna-brand"
            onClick={(e) => {
              e.preventDefault();
              navigateToHome();
            }}
          >
            KAMYABALI
          </a>

          <div className="manna-nav-right">
            <nav className="manna-nav-links" aria-label="Primary navigation">
              <a href="/about" className="manna-nav-link" onClick={navigateToAbout}>
                About
              </a>
              <a
                href="#offer"
                className="manna-nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToHome('offer');
                }}
              >
                Services
              </a>
              <a
                href="#process"
                className="manna-nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToHome('process');
                }}
              >
                Process
              </a>
              <a
                href="#projects"
                className="manna-nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToHome('projects');
                }}
              >
                Work
              </a>
              <a
                href="#resume"
                className="manna-nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToHome('resume');
                }}
              >
                Resume
              </a>
            </nav>

            <a
              href="#contact"
              className="manna-btn-dark"
              onClick={(e) => {
                e.preventDefault();
                navigateToHome('contact');
              }}
            >
              <span>Let&apos;s Talk</span>
              <span className="arrow-box">
                <ArrowRight size={14} />
              </span>
            </a>
          </div>
        </div>
      </header>

      {currentPage === 'about' ? (
        <main id="top">
          <AboutPage onNavigateHome={navigateToHome} />
        </main>
      ) : (
        <main id="top">
        {/* 1. HERO SECTION (Exact Manna bone #e7e7db + monumental left headline + bottom-right intro & CTA) */}
        <section className="surface-bone manna-hero" style={{ paddingBottom: 0 }}>
          <div className="container">
            <div className="manna-hero-grid">
              <motion.h1
                className="manna-hero-title"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                Research.
                <br />
                Design.{' '}
                <span className="manna-hero-muted">Improve.</span>
              </motion.h1>

              <motion.div
                className="manna-hero-aside"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              >
                <p>{PROFILE.subheadline}</p>
                <a href="#contact" className="manna-btn-dark">
                  <span>Have a project in mind?</span>
                  <span className="arrow-box">
                    <ArrowRight size={14} />
                  </span>
                </a>
              </motion.div>
            </div>
          </div>

          {/* Divided Industry & Client Strip */}
          <div className="marquee-wrap" aria-label="Industries and companies">
            <div className="marquee-track">
              {[
                'Kombee Technologies',
                'Letmegrab',
                'QalbIT Infotech',
                ...PROFILE.industries,
                'Kombee Technologies',
                'Letmegrab',
                'QalbIT Infotech',
                ...PROFILE.industries,
              ].map((item, idx) => (
                <span key={`${item}-${idx}`} className="marquee-item">
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Full-Width Interactive GSAP Project Showcase Reel */}
          <ProjectShowcaseReel
            projects={PROJECTS}
            onSelectProject={(project) => setSelectedProject(project)}
          />
        </section>

        {/* 2. WHERE YOU ARE NOW / ABOUT SECTION (Exact Manna dark #161815 two-column split) */}
        <section id="about" className="surface-ink where-section">
          <div className="container">
            <div className="where-grid">
              {/* Left Column */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
              >
                <div className="kicker-row">
                  <span className="kicker-dot">WHERE YOU ARE NOW</span>
                </div>

                <p className="where-statement">
                  Designing intuitive experiences that balance user needs, usability, and{' '}
                  <span className="where-statement-muted">business objectives.</span>
                </p>

                <p className="where-statement">
                  Transforming complex requirements into simple, scalable, and{' '}
                  <span className="where-statement-muted">user-friendly digital solutions.</span>
                </p>

                <div style={{ marginTop: 40, color: 'var(--dark-muted)' }}>
                  <ArrowDown size={28} strokeWidth={1.25} />
                </div>
              </motion.div>

              {/* Right Column: ABOUT KAMYAB + Carousel + Profile */}
              <motion.div
                custom={1}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
              >
                <div className="kicker-row" style={{ marginBottom: 14, borderBottom: 'none', paddingBottom: 0 }}>
                  <span className="kicker-dot">ABOUT KAMYAB</span>
                </div>

                <div className="about-progress-track">
                  <div
                    className="about-progress-fill"
                    style={{ width: `${((aboutSlideIdx + 1) / ABOUT_SLIDES.length) * 100}%` }}
                  />
                </div>

                <div className="carousel-controls">
                  <button
                    type="button"
                    className="carousel-btn"
                    aria-label="Previous highlight"
                    onClick={() => setAboutSlideIdx((i) => (i - 1 + ABOUT_SLIDES.length) % ABOUT_SLIDES.length)}
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    className="carousel-btn"
                    aria-label="Next highlight"
                    onClick={() => setAboutSlideIdx((i) => (i + 1) % ABOUT_SLIDES.length)}
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSlide.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="stat-hero-number">{activeSlide.stat}</div>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: 8 }}>{activeSlide.title}</h3>
                    <p style={{ margin: 0, color: 'var(--dark-muted)', fontSize: '0.88rem', lineHeight: 1.55 }}>
                      {activeSlide.description}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="director-card">
                  <div className="director-avatar">{PROFILE.initials}</div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '1.05rem' }}>{PROFILE.name}</div>
                    <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--dark-muted)', marginTop: 2 }}>
                      UI/UX DESIGNER · INDIA &amp; INTERNATIONAL
                    </div>
                  </div>
                  <p style={{ margin: 0, color: 'var(--dark-muted)', fontSize: '0.86rem' }}>
                    Strong collaboration across web, mobile, and design systems — from user research to developer handoff.
                  </p>
                  <div style={{ marginTop: 6 }}>
                    <a href="#contact" className="manna-btn-light">
                      <span>Let&apos;s Talk</span>
                      <span className="arrow-box">
                        <ArrowRight size={14} />
                      </span>
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 3. WHAT WE OFFER / SERVICES SECTION (Exact Manna light #e7e7db interactive list + visual) */}
        <section id="offer" className="surface-bone offer-section">
          <div className="container">
            <div className="kicker-row">
              <span className="kicker-dot">WHAT I OFFER</span>
            </div>

            <div className="offer-grid">
              <div className="offer-list">
                {allServices.map((service, idx) => {
                  const isActive = activeOfferIdx === idx;
                  return (
                    <button
                      key={service.name}
                      type="button"
                      className={`offer-row ${isActive ? 'active' : ''}`}
                      onClick={() => setActiveOfferIdx(idx)}
                      onMouseEnter={() => setActiveOfferIdx(idx)}
                    >
                      <span>{service.name}</span>
                      {isActive && <ArrowRight size={20} />}
                    </button>
                  );
                })}
              </div>

              <div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeOffer.name}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="offer-preview-card" style={{ backgroundColor: activeVisual.bg, padding: 24 }}>
                      <div
                        style={{
                          width: '100%',
                          height: 310,
                          overflow: 'hidden',
                          border: '1px solid rgba(22, 24, 21, 0.12)',
                          boxShadow: '0 16px 36px rgba(22, 24, 21, 0.12)',
                        }}
                      >
                        <img
                          src={activeVisual.image}
                          alt={activeVisual.alt}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            display: 'block',
                          }}
                        />
                      </div>
                    </div>

                    <p style={{ marginTop: 16, fontSize: '0.95rem', color: 'var(--ink)' }}>{activeOffer.note}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* 4. OUR PROCESS SECTION (Exact Manna dark #161815 layout) */}
        <section id="process" className="surface-ink process-section">
          <div className="container">
            <div className="process-top-grid">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
              >
                <h2 className="process-headline">
                  How I approach
                  <br />
                  our work together.
                </h2>
                <p className="process-subcopy">
                  No added complexity. Just a clear, user-centered process that turns complex ideas into{' '}
                  <span style={{ color: 'var(--dark-muted)' }}>simple, scalable digital experiences.</span>
                </p>
              </motion.div>

              <motion.div
                custom={1}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                className="process-quote"
              >
                <p style={{ margin: '0 0 16px' }}>
                  &ldquo;Transforming user insights into intuitive digital experiences that balance business goals and
                  user needs — from discovery and wireframing through to design systems and developer handoff.&rdquo;
                </p>
                <div style={{ fontWeight: 600 }}>{PROFILE.name}</div>
                <div style={{ color: 'var(--dark-muted)', fontSize: '0.84rem' }}>
                  Mid-Level UI/UX Designer · 80+ Projects Delivered
                </div>
              </motion.div>
            </div>

            <div className="process-steps-grid">
              {PROCESS_STAGES.map((stage, i) => (
                <motion.article
                  key={stage.step}
                  className="process-step-card"
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                >
                  <div className="process-step-num">{stage.step}.</div>
                  <h3 style={{ fontSize: '1.15rem' }}>{stage.title}</h3>
                  <p style={{ margin: 0, color: 'var(--dark-muted)', fontSize: '0.9rem', lineHeight: 1.55 }}>
                    {stage.description}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. SELECTED PROJECTS (Light #e7e7db) */}
        <section id="projects" className="surface-bone work-section">
          <div className="container">
            <div className="kicker-row">
              <span className="kicker-dot">SELECTED PROJECTS</span>
            </div>

            <div className="section-header">
              <h2 style={{ fontSize: 'clamp(2rem, 3.6vw, 2.9rem)' }}>
                Explore the work we&apos;ve done and the ideas behind it.
              </h2>

              <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
                {CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`filter-pill ${isActive ? 'active' : ''}`}
                      onClick={() => setActiveCategory(cat)}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="projectFilterPill"
                          className="filter-pill-bg"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <motion.div layout className="projects-grid">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, i) => (
                  <motion.button
                    layout
                    key={project.id}
                    type="button"
                    className="project-card"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.32, delay: i * 0.05 }}
                    whileHover={{ y: -4 }}
                    onClick={() => setSelectedProject(project)}
                  >
                    <ProjectMockup type={project.mockupType} accent="#161815" />

                    <div className="project-body">
                      <div className="project-meta">
                        <span className="font-mono">
                          {project.index} / {project.category}
                        </span>
                        <ArrowRight size={16} />
                      </div>

                      <h3 style={{ fontSize: '1.35rem' }}>{project.title}</h3>
                      <p style={{ margin: 0, color: 'var(--ink-muted)', fontSize: '0.93rem' }}>{project.summary}</p>

                      <div className="tag-row">
                        {project.tags.map((tag) => (
                          <span key={tag} className="tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.button>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* 5B. BENTO HIGHLIGHTS GRID */}
        <BentoHighlights />

        {/* 6. RESUME SNAPSHOT: EDUCATION & EXPERIENCE (Light #e7e7db) */}
        <section id="resume" className="surface-bone resume-section">
          <div className="container">
            <div className="kicker-row">
              <span className="kicker-dot">RESUME SNAPSHOT</span>
            </div>

            <div className="section-header">
              <h2 style={{ fontSize: 'clamp(2rem, 3.6vw, 2.9rem)' }}>Education &amp; Experience.</h2>
              <p style={{ color: 'var(--ink-muted)', maxWidth: 460, margin: 0 }}>
                A concise view of my academic foundation and hands-on product design experience across web, mobile,
                design systems, and collaboration.
              </p>
            </div>

            <div className="exp-list">
              {EXPERIENCES.map((exp, i) => {
                const isOpen = expandedExp === exp.id;
                return (
                  <motion.article
                    key={exp.id}
                    className="exp-card-light"
                    custom={i}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedExp(isOpen ? '' : exp.id)}
                      style={{
                        width: '100%',
                        background: 'transparent',
                        border: 'none',
                        padding: 0,
                        color: 'inherit',
                        textAlign: 'left',
                      }}
                      aria-expanded={isOpen}
                    >
                      <div className="exp-header">
                        <div>
                          <span className="font-mono" style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                            {exp.index} / {exp.period} · {exp.type}
                          </span>
                          <h3 style={{ fontSize: '1.3rem', marginTop: 6 }}>{exp.role}</h3>
                          <div style={{ color: 'var(--ink-muted)', fontSize: '0.94rem', marginTop: 4 }}>
                            {exp.company} — {exp.location}
                          </div>
                        </div>
                        <ChevronDown
                          size={20}
                          style={{
                            color: 'var(--ink-muted)',
                            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                            transition: 'transform 0.25s ease',
                          }}
                        />
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28 }}
                          style={{ overflow: 'hidden' }}
                        >
                          <div style={{ marginTop: 18, paddingTop: 18, borderTop: '1px solid var(--bone-border)' }}>
                            <p style={{ margin: '0 0 12px', color: 'var(--ink-muted)' }}>{exp.summary}</p>
                            <ul style={{ margin: '0 0 16px', paddingLeft: 20, color: 'var(--ink-muted)' }}>
                              {exp.highlights.map((item) => (
                                <li key={item} style={{ marginBottom: 6 }}>
                                  {item}
                                </li>
                              ))}
                            </ul>
                            <div className="tag-row">
                              {exp.stack.map((tech) => (
                                <span key={tech} className="tag">
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.article>
                );
              })}
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: 16,
                marginTop: 20,
              }}
            >
              {EDUCATION.map((edu) => (
                <div key={edu.id} className="exp-card-light" style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <GraduationCap size={20} style={{ color: 'var(--ink)', flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <span className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                      EDUCATION · {edu.year}
                    </span>
                    <h3 style={{ fontSize: '1.12rem', marginTop: 4 }}>{edu.degree}</h3>
                    <p style={{ margin: '4px 0 0', color: 'var(--ink-muted)', fontSize: '0.88rem' }}>
                      {edu.institution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. GET IN TOUCH (Dark #161815) */}
        <section id="contact" className="surface-ink contact-section">
          <div className="container">
            <div className="kicker-row">
              <span className="kicker-dot">GET IN TOUCH</span>
            </div>

            <div className="contact-box-dark">
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 24 }}>
                <div>
                  <h2 style={{ fontSize: 'clamp(2rem, 3.6vw, 2.9rem)', marginBottom: 14 }}>Have a project in mind?</h2>
                  <p style={{ color: 'var(--dark-muted)', margin: 0 }}>
                    Let&apos;s collaborate to turn your complex requirements into simple, scalable, and user-friendly
                    digital products.
                  </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 10,
                      width: 'fit-content',
                      padding: '10px 16px',
                      border: '1px solid var(--dark-border)',
                      background: 'var(--ink)',
                      color: 'var(--bone)',
                      fontSize: '0.9rem',
                    }}
                  >
                    {copiedEmail ? <Check size={16} /> : <Copy size={16} />}
                    {copiedEmail ? 'Email copied to clipboard' : PROFILE.email}
                  </button>

                  <a
                    href={PROFILE.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 10,
                      width: 'fit-content',
                      padding: '10px 16px',
                      border: '1px solid var(--dark-border)',
                      background: 'var(--ink)',
                      color: 'var(--bone)',
                      fontSize: '0.9rem',
                    }}
                  >
                    <Phone size={16} />
                    {PROFILE.phone} (WhatsApp)
                  </a>
                </div>
              </div>

              <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div>
                  <div className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--dark-muted)', marginBottom: 8 }}>
                    TOPIC
                  </div>
                  <div className="filter-bar">
                    {INQUIRY_TOPICS.map((topic) => {
                      const isActive = inquiryTopic === topic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          className={`filter-pill-dark ${isActive ? 'active' : ''}`}
                          onClick={() => setInquiryTopic(topic)}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="topicFilterPill"
                              className="filter-pill-bg-light"
                              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                            />
                          )}
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <input
                  type="text"
                  required
                  placeholder="Name"
                  className="input-field-dark"
                  value={formState.name}
                  onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                />
                <input
                  type="email"
                  required
                  placeholder="Email"
                  className="input-field-dark"
                  value={formState.email}
                  onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                />
                <textarea
                  rows={4}
                  placeholder="Message"
                  className="input-field-dark"
                  value={formState.message}
                  onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                />

                {submitted ? (
                  <div
                    style={{
                      padding: '14px 18px',
                      background: 'var(--ink)',
                      border: '1px solid var(--bone)',
                      fontSize: '0.92rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                    }}
                  >
                    <Check size={17} />
                    <span>
                      Message received for <strong>{inquiryTopic}</strong>. Thank you for reaching out!
                    </span>
                  </div>
                ) : (
                  <button type="submit" className="manna-btn-light" style={{ width: 'fit-content' }}>
                    <span>Submit</span>
                    <span className="arrow-box">
                      <Send size={14} />
                    </span>
                  </button>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>
      )}

      <footer className="surface-bone" style={{ padding: '32px 0', borderTop: '1px solid var(--bone-border)' }}>
        <div
          className="container"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 16,
            fontSize: '0.86rem',
            color: 'var(--ink-muted)',
          }}
        >
          <span>© {CURRENT_YEAR} Created by Kamyabali. All rights reserved.</span>
          <span className="font-mono" style={{ fontSize: '0.76rem' }}>
            {PROFILE.location}
          </span>
        </div>
      </footer>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigate={handleModalNavigate}
      />
    </div>
  );
}

export default App;
