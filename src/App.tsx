import React, { useState, useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';

import mxLogoImg from './assets/images/public/MX logo - alt2 1.png';
import { PhilippineMapPage } from './components/PhilippineMapPage';
import { CardSwapPage, preloadOpmEncoreImages } from './components/CardSwapPage';
import { MiniGamesPage } from './components/MiniGamesPage';
import { Navbar } from './components/Navbar';
import { StrokeText } from './components/StrokeText';
import { FoldText } from './components/FoldText';
import { Footer } from './components/Footer';
import { AdminPage } from './components/AdminPage';

const SECTION_IDS = ['hero', 'card-swap-page', 'ph-map', 'mini-games'];
const SECTION_PAGE_KEYS = ['home', 'opm-encore', 'opm-map', 'mini-games'] as const;

function isAdminRoutePath(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return normalized === '/admin';
}

function getOrCreateVisitorId(): string {
  const storageKey = 'musicmax_visitor_id';
  try {
    const existing = window.localStorage.getItem(storageKey);
    if (existing && /^[a-zA-Z0-9_-]{8,64}$/.test(existing)) {
      return existing;
    }
    const generated =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `mx_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
    window.localStorage.setItem(storageKey, generated);
    return generated;
  } catch {
    return `mx_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
  }
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const isAdminRoute = isAdminRoutePath(pathname);

  // Active section index for navigation indicator (0 = Hero, 1 = CardSwap, 2 = Map, 3 = MiniGames)
  const [activeIndex, setActiveIndex] = useState(0);

  const [showIntroOverlay, setShowIntroOverlay] = useState(true);
  const [isIntroComplete, setIsIntroComplete] = useState(false);
  const [isSentenceOneComplete, setIsSentenceOneComplete] = useState(false);
  const [isSentenceTwoComplete, setIsSentenceTwoComplete] = useState(false);
  const headerLogoRef = useRef<HTMLImageElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const introLogoRef = useRef<HTMLImageElement>(null);
  const trackedPagesInSessionRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateBackToSite = useCallback(() => {
    window.history.pushState({}, '', '/');
    setPathname('/');
    window.scrollTo({ top: 0 });
  }, []);

  const handleSentenceTwoComplete = useCallback(() => {
    setIsSentenceTwoComplete(true);
  }, []);

  // Safety timer to guarantee second sentence completion signal after sentence one unfolds
  useEffect(() => {
    if (isSentenceOneComplete && !isSentenceTwoComplete) {
      const timer = setTimeout(() => {
        setIsSentenceTwoComplete(true);
      }, 1800);
      return () => clearTimeout(timer);
    }
  }, [isSentenceOneComplete, isSentenceTwoComplete]);

  useEffect(() => {
    // 3-second timer before initiating smooth glide transition to upper-left header logo
    const timer = setTimeout(() => {
      const targetEl = headerLogoRef.current;
      const overlayEl = overlayRef.current;
      const logoEl = introLogoRef.current;

      if (targetEl && overlayEl && logoEl) {
        const targetRect = targetEl.getBoundingClientRect();
        const logoRect = logoEl.getBoundingClientRect();

        const deltaX = targetRect.left - logoRect.left;
        const deltaY = targetRect.top - logoRect.top;
        const targetScale = targetRect.height / logoRect.height;

        // 1. Silky-smooth 1.2-second GSAP FLIP transition moving logo to upper-left header target position
        gsap.to(logoEl, {
          x: deltaX,
          y: deltaY,
          scale: targetScale,
          transformOrigin: 'top left',
          duration: 1.2,
          ease: 'power3.inOut'
        });

        // 2. Smooth 1.2-second fade out of dark backdrop overlay
        gsap.to(overlayEl, {
          opacity: 0,
          duration: 1.2,
          ease: 'power2.inOut',
          onComplete: () => {
            setShowIntroOverlay(false);
            setIsIntroComplete(true);
          }
        });
      } else {
        setShowIntroOverlay(false);
        setIsIntroComplete(true);
      }
    }, 3000); // 3 seconds centered

    return () => clearTimeout(timer);
  }, []);

  // Silently preload OPM Encore covers and regional posters during idle time once intro completes
  useEffect(() => {
    if (isAdminRoute || !isIntroComplete) return;

    type IdleWindow = Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (handle: number) => void;
    };
    const win = window as IdleWindow;

    if (typeof win.requestIdleCallback === 'function') {
      const idleId = win.requestIdleCallback(() => {
        preloadOpmEncoreImages();
      }, { timeout: 1200 });
      return () => {
        if (typeof win.cancelIdleCallback === 'function') {
          win.cancelIdleCallback(idleId);
        }
      };
    }

    const timer = window.setTimeout(() => {
      preloadOpmEncoreImages();
    }, 400);
    return () => window.clearTimeout(timer);
  }, [isAdminRoute, isIntroComplete]);

  // Smooth scroll to target section
  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const goToSectionIndex = useCallback((index: number) => {
    const targetId = SECTION_IDS[index];
    if (targetId) {
      scrollToSection(targetId);
    }
  }, [scrollToSection]);

  // Track active section based on scroll position
  useEffect(() => {
    if (isAdminRoute) return;

    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.4;
      let currentIdx = 0;

      for (let i = 0; i < SECTION_IDS.length; i++) {
        const el = document.getElementById(SECTION_IDS[i]);
        if (el) {
          const top = el.offsetTop;
          if (scrollPos >= top) {
            currentIdx = i;
          }
        }
      }
      setActiveIndex(currentIdx);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isAdminRoute]);

  // Record website visit & active section page views for analytics (public site only)
  useEffect(() => {
    if (isAdminRoute) return;

    const pageKey = SECTION_PAGE_KEYS[activeIndex] ?? 'home';
    const isFirstSessionLoad = (() => {
      try {
        return window.sessionStorage.getItem('musicmax_visit_counted') !== '1';
      } catch {
        return trackedPagesInSessionRef.current.size === 0;
      }
    })();

    if (trackedPagesInSessionRef.current.has(pageKey) && !isFirstSessionLoad) {
      return;
    }

    const delayMs = isFirstSessionLoad ? 0 : 1200;
    const timer = setTimeout(() => {
      const visitorId = getOrCreateVisitorId();
      const shouldCountVisitor = (() => {
        try {
          if (window.sessionStorage.getItem('musicmax_visit_counted') === '1') {
            return false;
          }
          window.sessionStorage.setItem('musicmax_visit_counted', '1');
          return true;
        } catch {
          return trackedPagesInSessionRef.current.size === 0;
        }
      })();

      if (trackedPagesInSessionRef.current.has(pageKey) && !shouldCountVisitor) {
        return;
      }
      trackedPagesInSessionRef.current.add(pageKey);

      void fetch('/api/track-visit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        keepalive: true,
        body: JSON.stringify({
          visitorId,
          pageKey,
          countVisitor: shouldCountVisitor,
        }),
      }).catch(() => {
        // Ignore silent analytics failures so public experience is uninterrupted
      });
    }, delayMs);

    return () => clearTimeout(timer);
  }, [activeIndex, isAdminRoute]);

  if (isAdminRoute) {
    return <AdminPage onBackToSite={navigateBackToSite} />;
  }

  return (
    <div className="min-h-screen w-full bg-[#180803] text-slate-100 flex flex-col selection:bg-amber-500 selection:text-white relative">
      {/* Primary Global Background Image */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none bg-[#180803]">
        <img 
          src="/background (2).webp" 
          alt="" 
          aria-hidden="true" 
          className="absolute inset-0 w-full h-full object-cover brightness-105" 
        />
        <div className="absolute inset-0 bg-black/5 pointer-events-none" />
      </div>

      {/* Intro Overlay */}
      {showIntroOverlay && (
        <div 
          ref={overlayRef}
          className="fixed inset-0 z-[1002] bg-white/20 backdrop-blur-3xl border border-white/25 shadow-[inset_0_0_90px_rgba(255,255,255,0.28)] flex items-center justify-center pointer-events-auto"
        >
          <div className="relative flex items-center justify-center">
            <img 
              ref={introLogoRef}
              src={mxLogoImg} 
              alt="MX MusicMax Logo" 
              className="h-12 sm:h-16 md:h-20 w-auto object-contain drop-shadow-[0_12px_28px_rgba(0,0,0,0.25)] will-change-transform" 
            />
          </div>
        </div>
      )}

      {/* Top Header Navigation Bar (Persistent on all pages) */}
      <Navbar 
        activeIndex={activeIndex} 
        isIntroComplete={isIntroComplete}
        isHeaderButtonsVisible={isSentenceTwoComplete}
        headerLogoRef={headerLogoRef}
        onNavigate={(id) => scrollToSection(id)} 
      />

      {/* Static Natural Scrolling Document Flow */}
      <main className="relative w-full flex flex-col bg-transparent">
        {/* Section 0: Hero Section (Home Page) */}
        <section 
          id="hero" 
          className="min-h-[100dvh] w-full flex flex-col justify-between px-4 sm:px-6 lg:px-12 pt-4 pb-10 sm:pt-6 sm:pb-16 text-slate-900 bg-transparent relative overflow-x-clip"
        >
          {/* Spacer for top fixed navbar */}
          <div className="w-full max-w-7xl mx-auto pt-16 sm:pt-20" />

            {/* Main Hero Content - Centered */}
            <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col items-center text-center gap-5 sm:gap-7 my-auto pb-6 sm:pb-12 px-2">
              <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight text-white font-display leading-[1.1] drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)] uppercase w-full flex flex-col items-center">
                <StrokeText
                  text="OPM DESERVES ITS OWN STAGE."
                  strokeColor="#ffffff"
                  fillColor="#ffffff"
                  strokeWidth={2.8}
                  drawDuration={1.5}
                  fillDelay={0.05}
                  stagger={0.035}
                  fillMode="fade"
                  fontSize={88}
                  fontWeight={800}
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing={-1}
                  shadow={true}
                  shadowColor="#ffffff"
                  trigger="mount"
                  enabled={isIntroComplete}
                  onComplete={() => setIsSentenceOneComplete(true)}
                  className="mb-2"
                />
                <FoldText
                  text="We’re Building It."
                  splitBy="char"
                  foldStyle="paper"
                  hinge="top"
                  duration={0.7}
                  stagger={0.045}
                  fontSize="clamp(2.1rem, 7.6vw, 5.5rem)"
                  fontWeight={800}
                  color="#ffffff"
                  trigger="mount"
                  enabled={isSentenceOneComplete}
                  onComplete={handleSentenceTwoComplete}
                  className="mt-1 font-display text-white uppercase drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)] max-w-full"
                />
              </h1>

              {/* Action Button directly after second title sentence */}
              <div className={`flex flex-wrap items-center justify-center gap-4 sm:gap-5 mt-2 sm:mt-4 transition-all duration-1000 delay-300 ${
                isSentenceOneComplete ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}>
                <button
                  onClick={() => scrollToSection('card-swap-page')}
                  className="px-8 py-3.5 rounded-full font-extrabold text-xs sm:text-sm tracking-wider uppercase bg-white hover:bg-[#c2410c] text-[#c2410c] hover:text-white border border-white hover:border-[#c2410c] shadow-[0_10px_25px_rgba(0,0,0,0.3)] hover:shadow-[0_12px_30px_rgba(194,65,12,0.45)] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
                >
                  CHECK OUR STUDY
                </button>
              </div>

              <p className={`text-sm sm:text-base md:text-lg lg:text-xl text-white/90 max-w-md sm:max-w-3xl lg:max-w-4xl text-balance px-2 font-medium leading-relaxed drop-shadow-md mx-auto transition-all duration-1000 delay-500 ${
                isSentenceOneComplete ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}>
                A study-based ranking of OPM artists’ live performances, in partnership with The Fourth Wall.
              </p>
            </div>
          </section>

          {/* Section 1: OPM Encore (Spotlight Rankings) Page */}
          <section id="card-swap-page" className="min-h-screen w-full relative bg-transparent border-t border-white/10">
            <CardSwapPage 
              isActivePage={activeIndex === 1}
              onGoToNext={() => scrollToSection('ph-map')} 
              onGoToPrev={() => scrollToSection('hero')} 
            />
          </section>

          {/* Section 2: Interactive Philippine Music Scene Map (OPM Map) */}
          <section id="ph-map" className="h-[100dvh] min-h-[540px] w-full max-w-full relative bg-transparent border-t border-white/10 overflow-hidden">
            <PhilippineMapPage
              isEmbedded={true}
              isActivePage={activeIndex === 2}
              onBackToHome={() => scrollToSection('hero')}
            />
          </section>

          {/* Section 3: Interactive OPM Mini Games Page */}
          <section id="mini-games" className="min-h-screen w-full max-w-full relative bg-transparent border-t border-white/10 overflow-x-hidden">
            <MiniGamesPage 
              isActivePage={activeIndex === 3}
              onGoToNext={() => scrollToSection('hero')} 
              onGoToPrev={() => scrollToSection('ph-map')} 
            />
          </section>
      </main>

      {/* Site Footer */}
      <Footer onNavigate={(id) => scrollToSection(id)} />
    </div>
  );
}
