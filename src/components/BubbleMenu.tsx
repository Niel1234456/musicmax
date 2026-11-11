import type { CSSProperties, ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

type MenuItem = {
  label: string;
  href: string;
  ariaLabel?: string;
  rotation?: number;
  hoverStyles?: {
    bgColor?: string;
    textColor?: string;
  };
};

export type BubbleMenuProps = {
  logo?: ReactNode | string;
  onMenuClick?: (open: boolean) => void;
  className?: string;
  style?: CSSProperties;
  menuAriaLabel?: string;
  menuBg?: string;
  menuContentColor?: string;
  useFixedPosition?: boolean;
  items?: MenuItem[];
  animationEase?: string;
  animationDuration?: number;
  staggerDelay?: number;
};

const DEFAULT_ITEMS: MenuItem[] = [
  {
    label: 'Home',
    href: '#',
    ariaLabel: 'Home',
    rotation: -8,
    hoverStyles: { bgColor: '#f59e0b', textColor: '#ffffff' }
  },
  {
    label: 'Top 10',
    href: '#glass-page',
    ariaLabel: 'Top 10 Chart',
    rotation: 8,
    hoverStyles: { bgColor: '#ea580c', textColor: '#ffffff' }
  },
  {
    label: 'Curated',
    href: '#curated-hub',
    ariaLabel: 'Curated Playlist & Popular Artists',
    rotation: -6,
    hoverStyles: { bgColor: '#d97706', textColor: '#ffffff' }
  },
  {
    label: 'Music Map',
    href: '#ph-map',
    ariaLabel: 'Interactive Philippine Music Scene Map',
    rotation: 6,
    hoverStyles: { bgColor: '#10b981', textColor: '#ffffff' }
  }
];

export function BubbleMenu({
  logo,
  onMenuClick,
  className,
  style,
  menuAriaLabel = 'Toggle menu',
  menuBg = 'rgba(255, 255, 255, 0.12)',
  menuContentColor = '#ffffff',
  useFixedPosition = true,
  items,
  animationEase = 'back.out(1.5)',
  animationDuration = 0.5,
  staggerDelay = 0.12
}: BubbleMenuProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);

  const overlayRef = useRef<HTMLDivElement>(null);
  const bubblesRef = useRef<HTMLAnchorElement[]>([]);
  const labelRefs = useRef<HTMLSpanElement[]>([]);

  const menuItems = items?.length ? items : DEFAULT_ITEMS;

  const containerClassName = [
    'bubble-menu',
    useFixedPosition ? 'fixed' : 'absolute',
    'left-0 right-0 top-6 sm:top-8',
    'flex items-center',
    logo ? 'justify-between' : 'justify-end',
    'gap-4 px-6 sm:px-12',
    'pointer-events-none',
    'z-[1001]',
    className
  ]
    .filter(Boolean)
    .join(' ');

  const handleToggle = () => {
    const nextState = !isMenuOpen;
    if (nextState) setShowOverlay(true);
    setIsMenuOpen(nextState);
    onMenuClick?.(nextState);
  };

  useEffect(() => {
    const overlay = overlayRef.current;
    const bubbles = bubblesRef.current.filter(Boolean);
    const labels = labelRefs.current.filter(Boolean);
    if (!overlay || !bubbles.length) return;

    if (isMenuOpen) {
      // 1. Smoothly fade in backdrop overlay
      gsap.killTweensOf([overlay, ...bubbles, ...labels]);
      gsap.set(overlay, { display: 'flex', autoAlpha: 0 });
      gsap.to(overlay, { autoAlpha: 1, duration: 0.45, ease: 'power2.out' });

      // 2. Set initial positions for bubbles and labels
      gsap.set(bubbles, { scale: 0, autoAlpha: 0, y: 36, transformOrigin: '50% 50%' });
      gsap.set(labels, { y: 16, autoAlpha: 0 });

      // 3. Staggered organic pop-in for bubbles and labels
      bubbles.forEach((bubble, i) => {
        const delay = i * 0.08 + 0.05;
        const tl = gsap.timeline({ delay });

        tl.to(bubble, {
          scale: 1,
          autoAlpha: 1,
          y: 0,
          duration: 0.55,
          ease: 'back.out(1.4)'
        });

        if (labels[i]) {
          tl.to(
            labels[i],
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.45,
              ease: 'power3.out'
            },
            '-=0.4'
          );
        }
      });
    } else if (showOverlay) {
      // Smooth organic exit animation
      gsap.killTweensOf([overlay, ...bubbles, ...labels]);

      // Stagger labels and bubbles out softly
      gsap.to(labels, {
        y: 16,
        autoAlpha: 0,
        duration: 0.22,
        ease: 'power2.in'
      });

      gsap.to(bubbles, {
        scale: 0.85,
        autoAlpha: 0,
        y: 20,
        duration: 0.28,
        stagger: -0.04,
        ease: 'power2.in'
      });

      // Fade out overlay backdrop smoothly
      gsap.to(overlay, {
        autoAlpha: 0,
        duration: 0.35,
        ease: 'power2.inOut',
        delay: 0.08,
        onComplete: () => {
          gsap.set(overlay, { display: 'none' });
          setShowOverlay(false);
        }
      });
    }
  }, [isMenuOpen, showOverlay]);

  useEffect(() => {
    const handleResize = () => {
      if (isMenuOpen) {
        const bubbles = bubblesRef.current.filter(Boolean);
        const isDesktop = window.innerWidth >= 900;
        bubbles.forEach((bubble, i) => {
          const item = menuItems[i];
          if (bubble && item) {
            const rotation = isDesktop ? (item.rotation ?? 0) : 0;
            gsap.set(bubble, { rotation });
          }
        });
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMenuOpen, menuItems]);

  return (
    <>
      <style>{`
        .bubble-menu .menu-btn {
          transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease;
        }
        .bubble-menu .menu-line {
          transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.3s ease, background-color 0.3s ease;
          transform-origin: center;
        }
        .bubble-menu-items .pill-list .pill-col:nth-child(4):nth-last-child(2) {
          margin-left: calc(100% / 6);
        }
        .bubble-menu-items .pill-list .pill-col:nth-child(4):last-child {
          margin-left: calc(100% / 3);
        }
        @media (min-width: 900px) {
          .bubble-menu-items .pill-link {
            transform: rotate(var(--item-rot));
            border-top: 1.5px solid rgba(255, 255, 255, 0.5);
            border-bottom: 3px solid rgba(154, 52, 18, 0.8);
            box-shadow: 0 12px 28px rgba(234, 88, 12, 0.45), inset 0 2px 5px rgba(255, 255, 255, 0.5), inset 0 -5px 10px rgba(0, 0, 0, 0.3);
            background: linear-gradient(180deg, #fb923c 0%, #f97316 45%, #ea580c 100%) !important;
            color: #ffffff !important;
          }
          .bubble-menu-items .pill-link:hover {
            transform: rotate(var(--item-rot)) scale(1.06) translateY(-2px);
            box-shadow: 0 18px 36px rgba(234, 88, 12, 0.6), inset 0 3px 6px rgba(255, 255, 255, 0.6), inset 0 -4px 8px rgba(0, 0, 0, 0.25) !important;
            background: linear-gradient(180deg, #fdba74 0%, #f97316 40%, #c2410c 100%) !important;
            color: #ffffff !important;
          }
          .bubble-menu-items .pill-link:active {
            transform: rotate(var(--item-rot)) scale(.96) translateY(2px);
            box-shadow: 0 6px 16px rgba(234, 88, 12, 0.35), inset 0 1px 2px rgba(255, 255, 255, 0.3), inset 0 -2px 4px rgba(0, 0, 0, 0.4) !important;
          }
        }
        @media (max-width: 899px) {
          .bubble-menu-items {
            padding-top: 120px;
            align-items: flex-start;
          }
          .bubble-menu-items .pill-list {
            row-gap: 16px;
          }
          .bubble-menu-items .pill-list .pill-col {
            flex: 0 0 100% !important;
            margin-left: 0 !important;
            overflow: visible;
          }
          .bubble-menu-items .pill-link {
            font-size: clamp(1.2rem, 3vw, 4rem);
            padding: clamp(1rem, 2vw, 2rem) 0;
            min-height: 80px !important;
            border-top: 1.5px solid rgba(255, 255, 255, 0.5);
            border-bottom: 3px solid rgba(154, 52, 18, 0.8);
            box-shadow: 0 12px 28px rgba(234, 88, 12, 0.45), inset 0 2px 5px rgba(255, 255, 255, 0.5), inset 0 -5px 10px rgba(0, 0, 0, 0.3);
            background: linear-gradient(180deg, #fb923c 0%, #f97316 45%, #ea580c 100%) !important;
            color: #ffffff !important;
          }
          .bubble-menu-items .pill-link:hover {
            transform: scale(1.06);
            background: linear-gradient(180deg, #fdba74 0%, #f97316 40%, #c2410c 100%) !important;
          }
          .bubble-menu-items .pill-link:active {
            transform: scale(.94);
          }
        }
      `}</style>

      <nav className={containerClassName} style={style} aria-label="Main navigation">
        {logo && (
          <div
            className={[
              'bubble logo-bubble',
              'inline-flex items-center justify-center',
              'rounded-full',
              'bg-white/10 backdrop-blur-xl border border-white/20',
              'shadow-[0_8px_32px_rgba(0,0,0,0.25)]',
              'pointer-events-auto',
              'h-12 md:h-14',
              'px-4 md:px-8',
              'gap-2',
              'will-change-transform'
            ].join(' ')}
            aria-label="Logo"
            style={{
              minHeight: '48px',
              borderRadius: '9999px'
            }}
          >
            <span
              className={['logo-content', 'inline-flex items-center justify-center', 'w-[120px] h-full'].join(' ')}
              style={
                {
                  ['--logo-max-height']: '60%',
                  ['--logo-max-width']: '100%'
                } as CSSProperties
              }
            >
              {typeof logo === 'string' ? (
                <img src={logo} alt="Logo" className="bubble-logo max-h-[60%] max-w-full object-contain block" />
              ) : (
                logo
              )}
            </span>
          </div>
        )}

        {/* Right Hamburger Icon with Glass Type Circle Background */}
        <button
          type="button"
          className={[
            'bubble toggle-bubble menu-btn',
            isMenuOpen ? 'open' : '',
            'inline-flex flex-col items-center justify-center',
            'rounded-full',
            'bg-white/20 backdrop-blur-xl border border-white/30',
            'shadow-[0_8px_32px_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.4)]',
            'pointer-events-auto',
            'w-12 h-12 md:w-14 md:h-14',
            'border-0 cursor-pointer p-0 ml-auto',
            'will-change-transform',
            'transition-all duration-300 hover:scale-110 active:scale-95 hover:bg-white/30 hover:border-white/50'
          ].join(' ')}
          onClick={handleToggle}
          aria-label={menuAriaLabel}
          aria-pressed={isMenuOpen}
        >
          <span
            className="menu-line block mx-auto rounded-[2px]"
            style={{
              width: 22,
              height: 2,
              background: menuContentColor,
              transform: isMenuOpen ? 'translateY(4px) rotate(45deg)' : 'none'
            }}
          />
          <span
            className="menu-line short block mx-auto rounded-[2px]"
            style={{
              marginTop: '6px',
              width: 22,
              height: 2,
              background: menuContentColor,
              transform: isMenuOpen ? 'translateY(-4px) rotate(-45deg)' : 'none'
            }}
          />
        </button>
      </nav>

      {showOverlay && (
        <div
          ref={overlayRef}
          className={[
            'bubble-menu-items',
            'fixed inset-0',
            'flex items-center justify-center',
            'pointer-events-auto',
            'bg-slate-950/45 backdrop-blur-xl',
            'z-[1000]'
          ].join(' ')}
          aria-hidden={!isMenuOpen}
          onClick={() => setIsMenuOpen(false)}
        >
          <ul
            className={[
              'pill-list',
              'list-none m-0 px-6',
              'w-full max-w-[1400px] mx-auto',
              'flex flex-wrap items-center justify-center',
              'gap-x-4 gap-y-4',
              'pointer-events-auto'
            ].join(' ')}
            role="menu"
            aria-label="Menu links"
            onClick={(e) => e.stopPropagation()}
          >
            {menuItems.map((item, idx) => (
              <li
                key={idx}
                role="none"
                className={[
                  'pill-col',
                  'flex justify-center items-stretch',
                  '[flex:0_0_calc(100%/3-1rem)]',
                  'box-border'
                ].join(' ')}
              >
                <a
                  role="menuitem"
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  aria-label={item.ariaLabel || item.label}
                  className={[
                    'pill-link',
                    'w-full',
                    'rounded-[999px]',
                    'no-underline',
                    'flex items-center justify-center',
                    'relative',
                    'transition-all duration-300 ease-in-out',
                    'box-border',
                    'whitespace-nowrap overflow-hidden'
                  ].join(' ')}
                  style={
                    {
                      ['--item-rot']: `${item.rotation ?? 0}deg`,
                      minHeight: '120px',
                      padding: 'clamp(1.5rem, 3vw, 4rem) 0',
                      fontSize: 'clamp(1.5rem, 3.5vw, 3rem)',
                      fontWeight: 800,
                      willChange: 'transform'
                    } as CSSProperties
                  }
                  ref={el => {
                    if (el) bubblesRef.current[idx] = el;
                  }}
                >
                  <span
                    className="pill-label inline-block tracking-tight font-display text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]"
                    style={{
                      willChange: 'transform, opacity',
                      height: '1.2em',
                      lineHeight: 1.2
                    }}
                    ref={el => {
                      if (el) labelRefs.current[idx] = el;
                    }}
                  >
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

export default BubbleMenu;
