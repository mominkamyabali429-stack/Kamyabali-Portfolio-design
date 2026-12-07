import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

export interface ShowcaseSlide {
  id: string;
  image: string;
  baseWidth: number;
  project: ProjectItem;
  alt: string;
}

interface ProjectShowcaseReelProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

export const ProjectShowcaseReel: React.FC<ProjectShowcaseReelProps> = ({
  projects,
  onSelectProject,
}) => {
  const galleryRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const quickXRef = useRef<((v: number) => void) | null>(null);
  const quickYRef = useRef<((v: number) => void) | null>(null);

  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const slides: ShowcaseSlide[] = [
    {
      id: 'slide-uiux-1',
      image: '/images/uiux-1.webp',
      baseWidth: 380,
      project: projects[0],
      alt: `${projects[0].title} UI/UX showcase`,
    },
    {
      id: 'slide-uiux-2',
      image: '/images/uiux-2.webp',
      baseWidth: 520,
      project: projects[1] ?? projects[0],
      alt: `${(projects[1] ?? projects[0]).title} UI/UX showcase`,
    },
    {
      id: 'slide-uiux-3',
      image: '/images/uiux-3.webp',
      baseWidth: 420,
      project: projects[2] ?? projects[0],
      alt: `${(projects[2] ?? projects[0]).title} UI/UX showcase`,
    },
    {
      id: 'slide-uiux-4',
      image: '/images/uiux-4.webp',
      baseWidth: 500,
      project: projects[3] ?? projects[0],
      alt: `${(projects[3] ?? projects[0]).title} UI/UX showcase`,
    },
    {
      id: 'slide-uiux-5',
      image: '/images/uiux-5.webp',
      baseWidth: 390,
      project: projects[0],
      alt: `${projects[0].title} interface design`,
    },
    {
      id: 'slide-uiux-6',
      image: '/images/uiux-6.webp',
      baseWidth: 470,
      project: projects[3] ?? projects[0],
      alt: `${(projects[3] ?? projects[0]).title} product showcase`,
    },
  ];

  // Detect mobile & reduced motion
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // GSAP seamless marquee loop
  useEffect(() => {
    const track = trackRef.current;
    if (!track || isMobile) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const totalBaseWidth = slides.reduce((acc, s) => acc + s.baseWidth, 0);

    // Start partially offset so the first and last cards bleed off viewport edges
    gsap.set(track, { x: -110 });

    const tween = gsap.to(track, {
      x: `-=${totalBaseWidth}`,
      duration: 46,
      ease: 'none',
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize((x) => {
          const val = parseFloat(x);
          const wrapped = ((val % totalBaseWidth) - totalBaseWidth) % totalBaseWidth;
          return wrapped;
        }),
      },
    });

    tweenRef.current = tween;
    if (isManuallyPaused) {
      tween.timeScale(0);
    }

    return () => {
      tween.kill();
      tweenRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMobile]);

  // Sync manual pause/resume
  useEffect(() => {
    const tween = tweenRef.current;
    if (!tween) return;
    gsap.to(tween, {
      timeScale: isManuallyPaused ? 0 : 1,
      duration: 0.45,
      ease: 'power2.out',
    });
  }, [isManuallyPaused]);

  // Smooth magnetic custom cursor with GSAP quickTo
  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || isMobile) return;
    quickXRef.current = gsap.quickTo(cursor, 'x', { duration: 0.22, ease: 'power3.out' });
    quickYRef.current = gsap.quickTo(cursor, 'y', { duration: 0.22, ease: 'power3.out' });
  }, [isMobile]);

  const handleGalleryMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile || !galleryRef.current) return;
    const rect = galleryRef.current.getBoundingClientRect();
    quickXRef.current?.(e.clientX - rect.left);
    quickYRef.current?.(e.clientY - rect.top);
  };

  const handleCardEnter = (key: string) => {
    if (isMobile) return;
    setHoveredKey(key);
    setCursorVisible(true);
    if (tweenRef.current) {
      gsap.to(tweenRef.current, { timeScale: 0, duration: 0.45, ease: 'power2.out' });
    }
  };

  const handleCardLeave = () => {
    if (isMobile) return;
    setHoveredKey(null);
    setCursorVisible(false);
    if (tweenRef.current && !isManuallyPaused) {
      gsap.to(tweenRef.current, { timeScale: 1, duration: 0.55, ease: 'power2.out' });
    }
  };

  const duplicatedSlides = [...slides, ...slides];

  return (
    <div
      ref={galleryRef}
      className="showcase-gallery"
      onMouseMove={handleGalleryMouseMove}
      onMouseLeave={() => {
        setHoveredKey(null);
        setCursorVisible(false);
        if (tweenRef.current && !isManuallyPaused) {
          gsap.to(tweenRef.current, { timeScale: 1, duration: 0.55, ease: 'power2.out' });
        }
      }}
    >
      {/* Top-center Play / Pause control */}
      <button
        type="button"
        className="showcase-play-btn"
        onClick={() => setIsManuallyPaused((p) => !p)}
        onMouseEnter={() => setCursorVisible(false)}
        onMouseLeave={() => {
          if (hoveredKey) setCursorVisible(true);
        }}
        aria-label={isManuallyPaused ? 'Resume project gallery' : 'Pause project gallery'}
        title={isManuallyPaused ? 'Resume gallery' : 'Pause gallery'}
      >
        {isManuallyPaused ? <Play size={13} fill="currentColor" /> : <Pause size={13} fill="currentColor" />}
      </button>

      {/* Custom Magnetic Cursor */}
      {!isMobile && (
        <div
          ref={cursorRef}
          className={`showcase-cursor ${cursorVisible ? 'visible' : ''}`}
          aria-hidden="true"
        >
          <span>View</span>
          <span>Project</span>
          <ArrowUpRight size={13} />
        </div>
      )}

      {/* Seamless Edge-to-Edge Track */}
      <div className="showcase-viewport">
        <div ref={trackRef} className={`showcase-track ${isMobile ? 'mobile-scroll' : ''}`}>
        {(isMobile ? slides : duplicatedSlides).map((slide, idx) => {
          const cardKey = `${slide.id}-${idx}`;
          const isHovered = hoveredKey === cardKey;
          const hasAnyHover = hoveredKey !== null;
          const expandedWidth = Math.round(slide.baseWidth * 1.4);

          return (
            <article
              key={cardKey}
              className={`showcase-card ${isHovered ? 'is-active' : ''} ${
                hasAnyHover && !isHovered ? 'is-dimmed' : ''
              }`}
              style={
                !isMobile
                  ? { width: isHovered ? expandedWidth : slide.baseWidth }
                  : undefined
              }
              tabIndex={0}
              role="button"
              aria-label={`View ${slide.project.title}`}
              onMouseEnter={() => handleCardEnter(cardKey)}
              onMouseLeave={handleCardLeave}
              onFocus={() => handleCardEnter(cardKey)}
              onBlur={handleCardLeave}
              onClick={() => onSelectProject(slide.project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(slide.project);
                }
              }}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                loading={idx > 5 ? 'lazy' : 'eager'}
                draggable={false}
              />
            </article>
          );
        })}
        </div>
      </div>
    </div>
  );
};
