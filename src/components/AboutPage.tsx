import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ArrowRight, Download, ExternalLink, GraduationCap, Sparkles } from 'lucide-react';
import { EDUCATION, EXPERIENCES, PROFILE } from '../data/portfolio';
import '../about.css';

gsap.registerPlugin(ScrollTrigger);

interface AboutPageProps {
  onNavigateHome: (sectionId?: string) => void;
}

const PHILOSOPHY_ITEMS = [
  {
    num: '01',
    title: 'Human-Centered Design',
    description: 'Designing around real user needs — prioritizing clarity, accessibility, and empathy at every touchpoint.',
  },
  {
    num: '02',
    title: 'Problem Solving',
    description: 'Simplifying complex digital challenges into structured, intuitive flows that reduce friction.',
  },
  {
    num: '03',
    title: 'Visual Excellence',
    description: 'Balancing aesthetics and functionality through intentional typography, hierarchy, and design systems.',
  },
  {
    num: '04',
    title: 'Continuous Improvement',
    description: 'Learning through feedback and iteration to ship measurable, user-validated product experiences.',
  },
];

const JOURNEY_NUMBERS = [
  { value: 4, suffix: '+', label: 'Years of Design Experience' },
  { value: 80, suffix: '+', label: 'Verified Completed Projects' },
  { value: 10, suffix: '+', label: 'Digital Products Designed' },
  { value: 8, suffix: '+', label: 'Industries Explored' },
];

const EXPERTISE_LIST = [
  {
    title: 'UI/UX Design',
    summary: 'End-to-end user research, information architecture, and high-craft interface systems built for clarity.',
    image: '/images/uiux-1.webp',
  },
  {
    title: 'Website Design',
    summary: 'Responsive editorial and conversion-focused marketing websites with modern typography and motion.',
    image: '/images/uiux-2.webp',
  },
  {
    title: 'Mobile App Design',
    summary: 'Mobile-first iOS and Android experiences engineered for effortless thumb-zone navigation and speed.',
    image: '/images/uiux-3.webp',
  },
  {
    title: 'SaaS & Dashboard Design',
    summary: 'Data-dense workspaces, telemetry views, and multi-role SaaS dashboards that turn data into decisions.',
    image: '/images/uiux-4.webp',
  },
  {
    title: 'Enterprise Applications',
    summary: 'Scalable CRM systems, admin panels, recruitment portals, and finance platforms for global teams.',
    image: '/images/uiux-5.webp',
  },
  {
    title: 'Design Systems',
    summary: 'Tokenized component ecosystems in Figma and code guidelines that keep product teams aligned.',
    image: '/images/uiux-6.webp',
  },
  {
    title: 'Wireframing',
    summary: 'Rapid low-fidelity exploration and user flow mapping to validate structure before visual polish.',
    image: '/images/studio-1.jpg',
  },
  {
    title: 'Interactive Prototyping',
    summary: 'Realistic clickable prototypes for stakeholder walkthroughs, usability testing, and developer handoff.',
    image: '/images/studio-2.jpg',
  },
];

const TOOLKIT = [
  'Figma',
  'Framer',
  'Adobe XD',
  'FigJam',
  'Miro',
  'Notion',
  'Jira',
  'Zeplin',
  'Webflow',
  'ChatGPT',
  'Design Tokens',
  'Prototyping',
];

const BEYOND_GALLERY = [
  { src: '/images/studio-1.jpg', alt: 'UI/UX sketching and wireframe exploration' },
  { src: '/images/uiux-1.webp', alt: 'SaaS interface design exploration' },
  { src: '/images/studio-2.jpg', alt: 'Mobile app layout and prototyping' },
  { src: '/images/uiux-4.webp', alt: 'Dashboard and web application layout' },
  { src: '/images/studio-3.jpg', alt: 'Creative studio design process' },
  { src: '/images/uiux-2.webp', alt: 'Digital product showcase' },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigateHome }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const timelineProgressRef = useRef<HTMLDivElement | null>(null);
  const toolsTrackRef = useRef<HTMLDivElement | null>(null);
  const beyondTrackRef = useRef<HTMLDivElement | null>(null);

  const [activePhilosophy, setActivePhilosophy] = useState(0);
  const [activeExpertise, setActiveExpertise] = useState(0);

  // SEO Title, Meta Description, Canonical, Open Graph & Person JSON-LD
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'About Kamyabali Momin | UI/UX & Digital Product Designer';

    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') ?? '';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Meet Kamyabali Momin, a UI/UX Designer in India with 4+ years of experience designing enterprise applications, SaaS dashboards, websites, and mobile products.',
      );
    }

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'about-person-schema';
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Kamyabali Momin',
      jobTitle: 'UI/UX & Digital Product Designer',
      url: window.location.href,
      email: PROFILE.email,
      telephone: PROFILE.phone,
      address: {
        '@type': 'PostalAddress',
        addressRegion: 'Gujarat',
        addressCountry: 'IN',
      },
      worksFor: {
        '@type': 'Organization',
        name: 'Kombee Technologies (I) Pvt. Ltd.',
      },
      knowsAbout: [
        'UI/UX Design',
        'SaaS Dashboard Design',
        'Enterprise Applications',
        'Design Systems',
        'Mobile App Design',
        'Interactive Prototyping',
      ],
    });
    document.head.appendChild(script);

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
      document.getElementById('about-person-schema')?.remove();
    };
  }, []);

  // Lenis Smooth Scroll + GSAP ScrollTrigger Animations
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis: Lenis | null = null;
    let rafId = 0;

    if (!prefersReducedMotion) {
      lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
      const raf = (time: number) => {
        lenis?.raf(time);
        ScrollTrigger.update();
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    }

    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        // 1. Hero Staggered Reveal
        gsap.from('.hero-reveal-item', {
          y: 34,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
        });

        // Portrait clip-path mask reveal
        if (portraitRef.current) {
          gsap.fromTo(
            portraitRef.current,
            { clipPath: 'inset(14% 0% 14% 0%)', scale: 1.04 },
            { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1, ease: 'power3.out', delay: 0.15 },
          );
        }

        // 2. Animated Counters
        gsap.utils.toArray<HTMLElement>('.counter-num').forEach((el) => {
          const target = Number(el.dataset.target ?? 0);
          const suffix = el.dataset.suffix ?? '';
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 1.6,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 86%', once: true },
            onUpdate: () => {
              el.textContent = `${Math.round(obj.val)}${suffix}`;
            },
          });
        });

        // 3. Timeline vertical progress line
        if (timelineProgressRef.current) {
          gsap.fromTo(
            timelineProgressRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: '.timeline-wrap',
                start: 'top 75%',
                end: 'bottom 70%',
                scrub: true,
              },
            },
          );
        }

        // 4. Tools Marquee
        if (toolsTrackRef.current) {
          const track = toolsTrackRef.current;
          const halfWidth = track.scrollWidth / 2;
          gsap.to(track, {
            x: -halfWidth,
            duration: 28,
            ease: 'none',
            repeat: -1,
          });
        }

        // 5. Beyond Design Gallery Auto-Scroll
        if (beyondTrackRef.current) {
          const track = beyondTrackRef.current;
          const halfWidth = track.scrollWidth / 2;
          gsap.to(track, {
            x: -halfWidth,
            duration: 34,
            ease: 'none',
            repeat: -1,
          });
        }
      }
    }, rootRef);

    return () => {
      ctx.revert();
      if (rafId) cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, []);

  // Mouse 3D parallax on portrait
  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!portraitRef.current || window.innerWidth < 960) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    gsap.to(portraitRef.current, { rotateX: rx, rotateY: ry, duration: 0.4, ease: 'power2.out' });
  };

  const handlePortraitLeave = () => {
    if (!portraitRef.current) return;
    gsap.to(portraitRef.current, { rotateX: 0, rotateY: 0, duration: 0.5, ease: 'power3.out' });
  };

  const handleDownloadResume = () => {
    const resumeText = [
      'KAMYABALI MOMIN — UI/UX & Digital Product Designer',
      `Email: ${PROFILE.email} | Phone: ${PROFILE.phone}`,
      'Location: Gujarat, India',
      '',
      'SUMMARY',
      'UI/UX Designer with 4+ years of experience creating intuitive digital products, enterprise applications, SaaS dashboards, responsive websites, and mobile experiences.',
      '',
      'EXPERIENCE',
      ...EXPERIENCES.map(
        (e) => `- ${e.role} | ${e.company} (${e.period})\n  ${e.highlights.join(', ')}`,
      ),
      '',
      'EDUCATION',
      ...EDUCATION.map((ed) => `- ${ed.degree} (${ed.year}) — ${ed.institution}`),
    ].join('\n');

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Kamyabali-Momin-UIUX-Resume.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const currentExpertise = EXPERTISE_LIST[activeExpertise] ?? EXPERTISE_LIST[0];

  return (
    <div ref={rootRef} className="about-page">
      {/* 01. ABOUT HERO */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-grid">
            <div>
              <span className="about-label hero-reveal-item">A LITTLE ABOUT ME</span>
              <h1 className="about-h1 hero-reveal-item">
                Designer by Passion.{' '}
                <span className="about-h1-muted">Problem Solver by Mindset.</span>
              </h1>
              <p className="about-lead hero-reveal-item">
                I&apos;m Kamyabali Momin, a UI/UX Designer with 4+ years of experience creating intuitive digital
                products, enterprise applications, SaaS dashboards, responsive websites, and mobile experiences. I
                combine user-centered thinking, business strategy, and visual design to solve complex problems.
              </p>

              <div className="about-cta-row hero-reveal-item">
                <button type="button" className="manna-btn-dark" onClick={handleDownloadResume}>
                  <span>Download Resume</span>
                  <span className="arrow-box">
                    <Download size={14} />
                  </span>
                </button>

                <button
                  type="button"
                  className="about-btn-outline"
                  onClick={() => onNavigateHome('projects')}
                >
                  <span>Explore My Work</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>

            <div onMouseMove={handlePortraitMove} onMouseLeave={handlePortraitLeave}>
              <div ref={portraitRef} className="about-portrait-frame">
                <img
                  src="/images/kamyab-avatar.jpg"
                  alt="Kamyabali Momin — UI/UX and Digital Product Designer portrait"
                />
              </div>
              <div className="about-portrait-meta">
                <span>Kamyabali Momin</span>
                <span>Gujarat, India · Global</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02. MY DESIGN PHILOSOPHY */}
      <section className="about-section-dark">
        <div className="container">
          <div className="kicker-row">
            <span className="kicker-dot">MY DESIGN PHILOSOPHY</span>
          </div>
          <h2 className="about-h2">Good Design Starts with Understanding.</h2>

          <div className="philosophy-list">
            {PHILOSOPHY_ITEMS.map((item, idx) => (
              <article
                key={item.num}
                className={`philosophy-item ${activePhilosophy === idx ? 'active' : ''}`}
                onMouseEnter={() => setActivePhilosophy(idx)}
                onClick={() => setActivePhilosophy(idx)}
              >
                <div className="philosophy-header">
                  <div className="philosophy-title-wrap">
                    <span className="philosophy-num">{item.num}</span>
                    <h3 className="philosophy-title">{item.title}</h3>
                  </div>
                  <ArrowRight size={18} style={{ opacity: activePhilosophy === idx ? 1 : 0.45 }} />
                </div>
                <p className="philosophy-desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 03. MY JOURNEY IN NUMBERS */}
      <section className="about-section">
        <div className="container">
          <div className="kicker-row">
            <span className="kicker-dot">MY JOURNEY IN NUMBERS</span>
          </div>

          <div className="numbers-grid">
            {JOURNEY_NUMBERS.map((stat) => (
              <div key={stat.label} className="number-cell">
                <div
                  className="number-value counter-num"
                  data-target={stat.value}
                  data-suffix={stat.suffix}
                >
                  {stat.value}
                  {stat.suffix}
                </div>
                <div className="number-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04. MY DESIGN EXPERTISE (Sticky Split-Screen + 3D Card) */}
      <section className="about-section-dark">
        <div className="container">
          <div className="kicker-row">
            <span className="kicker-dot">MY DESIGN EXPERTISE</span>
          </div>
          <h2 className="about-h2">Turning Ideas into Meaningful Experiences.</h2>

          <div className="expertise-split">
            <div className="expertise-nav" role="tablist" aria-label="Design expertise categories">
              {EXPERTISE_LIST.map((exp, idx) => {
                const isActive = activeExpertise === idx;
                return (
                  <button
                    key={exp.title}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`expertise-btn ${isActive ? 'active' : ''}`}
                    onMouseEnter={() => setActiveExpertise(idx)}
                    onClick={() => setActiveExpertise(idx)}
                  >
                    <span>{exp.title}</span>
                    {isActive && <ArrowRight size={17} />}
                  </button>
                );
              })}
            </div>

            <div className="expertise-sticky-visual">
              <div className="expertise-3d-card">
                <img
                  src={currentExpertise.image}
                  alt={`${currentExpertise.title} UI/UX showcase`}
                  loading="lazy"
                />
                <div className="expertise-visual-caption">
                  <h3 style={{ fontSize: '1.2rem', marginBottom: 8 }}>{currentExpertise.title}</h3>
                  <p style={{ margin: 0, color: 'var(--dark-muted)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                    {currentExpertise.summary}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05. PROFESSIONAL EXPERIENCE (Vertical Timeline) */}
      <section className="about-section">
        <div className="container">
          <div className="kicker-row">
            <span className="kicker-dot">PROFESSIONAL EXPERIENCE</span>
          </div>
          <h2 className="about-h2">My Professional Journey.</h2>

          <div className="timeline-wrap">
            <div className="timeline-track">
              <div ref={timelineProgressRef} className="timeline-progress" />
            </div>

            {EXPERIENCES.map((exp) => (
              <article key={exp.id} className="timeline-node">
                <span className="timeline-dot" aria-hidden="true" />
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                  <div>
                    <span className="font-mono" style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                      {exp.period} · {exp.type}
                    </span>
                    <h3 style={{ fontSize: '1.35rem', marginTop: 6 }}>{exp.role}</h3>
                    <div style={{ fontSize: '0.95rem', color: 'var(--ink-muted)', marginTop: 4 }}>
                      {exp.company} — {exp.location}
                    </div>
                  </div>
                </div>
                <p style={{ margin: '14px 0 12px', color: 'var(--ink-muted)', fontSize: '0.95rem' }}>{exp.summary}</p>
                <ul style={{ margin: 0, paddingLeft: 20, color: 'var(--ink)' }}>
                  {exp.highlights.map((item) => (
                    <li key={item} style={{ marginBottom: 6, fontSize: '0.92rem' }}>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 06. TOOLS & TECHNOLOGIES */}
      <section className="about-section-dark">
        <div className="container">
          <div className="kicker-row">
            <span className="kicker-dot">TOOLS &amp; TECHNOLOGIES</span>
          </div>
          <h2 className="about-h2">My Creative Toolkit.</h2>
        </div>

        <div className="tools-marquee-wrap">
          <div ref={toolsTrackRef} className="tools-marquee-track">
            {[...TOOLKIT, ...TOOLKIT].map((tool, i) => (
              <span key={`${tool}-${i}`} className="tool-pill">
                <Sparkles size={14} />
                <span>{tool}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 07. EDUCATION & CERTIFICATIONS */}
      <section className="about-section">
        <div className="container">
          <div className="kicker-row">
            <span className="kicker-dot">EDUCATION &amp; TRAINING</span>
          </div>
          <h2 className="about-h2">Always Learning. Always Evolving.</h2>

          <div className="edu-grid">
            {EDUCATION.map((edu) => (
              <article key={edu.id} className="edu-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <GraduationCap size={18} />
                  <span className="font-mono" style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                    {edu.year}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: 6 }}>{edu.degree}</h3>
                <p style={{ margin: 0, color: 'var(--ink-muted)', fontSize: '0.94rem' }}>{edu.institution}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 08. BEYOND DESIGN */}
      <section className="about-section-dark">
        <div className="container">
          <div className="kicker-row">
            <span className="kicker-dot">BEYOND DESIGN</span>
          </div>
          <h2 className="about-h2" style={{ marginBottom: 18 }}>
            Curiosity Fuels Creativity.
          </h2>
          <p style={{ margin: 0, maxWidth: 640, color: 'var(--dark-muted)', fontSize: '1.02rem', lineHeight: 1.7 }}>
            I enjoy exploring emerging technologies, experimenting with creative ideas, and discovering better ways to
            solve problems through thoughtful design.
          </p>
        </div>

        <div className="beyond-gallery-wrap">
          <div ref={beyondTrackRef} className="beyond-track">
            {[...BEYOND_GALLERY, ...BEYOND_GALLERY].map((item, idx) => (
              <div key={`${item.src}-${idx}`} className="beyond-card">
                <img src={item.src} alt={item.alt} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 09. CONTACT CTA */}
      <section className="about-section">
        <div className="container">
          <div className="about-cta-box">
            <div style={{ maxWidth: 620 }}>
              <span className="about-label" style={{ marginBottom: 14 }}>
                NEXT CHAPTER
              </span>
              <h2 className="about-h2" style={{ marginBottom: 14 }}>
                Let&apos;s Create Something Meaningful Together.
              </h2>
              <p style={{ margin: 0, color: 'var(--ink-muted)', fontSize: '1.02rem' }}>
                Open to creative collaborations, exciting digital products, and new professional opportunities.
              </p>
            </div>

            <div className="about-cta-row">
              <button
                type="button"
                className="manna-btn-dark"
                onClick={() => onNavigateHome('contact')}
              >
                <span>Let&apos;s Talk</span>
                <span className="arrow-box">
                  <ExternalLink size={14} />
                </span>
              </button>

              <button type="button" className="about-btn-outline" onClick={handleDownloadResume}>
                <span>Download Resume</span>
                <Download size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
