import React, { useState, useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import { ArrowRight } from 'lucide-react';

import mxLogoImg from './assets/images/public/MX logo - alt2 1.png';
import { PhilippineMapPage } from './components/PhilippineMapPage';
import { CardSwapPage } from './components/CardSwapPage';
import { MiniGamesPage } from './components/MiniGamesPage';
import { Navbar } from './components/Navbar';
import { StrokeText } from './components/StrokeText';
import { FoldText } from './components/FoldText';
import { SubscribeModal } from './components/SubscribeModal';

const SECTION_IDS = ['hero', 'card-swap-page', 'mini-games', 'ph-map'];

export default function App() {
  // Active section index for dynamic vertical page scrolling up and down (0 = Hero, 1 = CardSwap, 2 = Map)
  const [activeIndex, setActiveIndex] = useState(0);
  const isAnimatingRef = useRef(false);
  const touchStartYRef = useRef(0);

  // Subscribe modal control state
  const [showSubscribeModal, setShowSubscribeModal] = useState(false);

  // Intro splash overlay state (centered pure logo for 3s, then ultra-smooth transition to top-left)
  const [showIntroOverlay, setShowIntroOverlay] = useState(true);
  const [isIntroComplete, setIsIntroComplete] = useState(false);
  const [isSentenceOneComplete, setIsSentenceOneComplete] = useState(false);
  const headerLogoRef = useRef<HTMLImageElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const introLogoRef = useRef<HTMLImageElement>(null);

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

  // Jump to section index
  const goToSectionIndex = useCallback((index: number) => {
    const nextIndex = Math.max(0, Math.min(SECTION_IDS.length - 1, index));
    if (nextIndex === activeIndex) return;
    
    isAnimatingRef.current = true;
    setActiveIndex(nextIndex);
    
    setTimeout(() => {
      isAnimatingRef.current = false;
    }, 750);
  }, [activeIndex]);

  const scrollToSection = useCallback((id: string) => {
    const idx = SECTION_IDS.indexOf(id);
    if (idx !== -1) {
      goToSectionIndex(idx);
    }
  }, [goToSectionIndex]);

  // Dynamic Vertical Scroll Controller (Wheel, Touch Swipe, Keyboard Arrows)
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      const target = e.target as HTMLElement | null;
      if (target) {
        const scrollableParent = target.closest('.custom-orange-scroll, .custom-scroll, [role="dialog"], input, textarea');
        if (scrollableParent) {
          const { scrollTop, scrollHeight, clientHeight } = scrollableParent;
          const isAtTop = scrollTop <= 0;
          const isAtBottom = scrollTop + clientHeight >= scrollHeight - 2;

          if ((e.deltaY > 0 && !isAtBottom) || (e.deltaY < 0 && !isAtTop)) {
            return;
          }
        }
      }

      e.preventDefault();

      if (isAnimatingRef.current) return;

      if (e.deltaY > 20) {
        // Scroll DOWN -> Next Section
        if (activeIndex < SECTION_IDS.length - 1) {
          goToSectionIndex(activeIndex + 1);
        }
      } else if (e.deltaY < -20) {
        // Scroll UP -> Previous Section
        if (activeIndex > 0) {
          goToSectionIndex(activeIndex - 1);
        }
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.closest('.custom-orange-scroll, [role="dialog"], #card-swap-page')) {
        return;
      }

      const touchEndY = e.changedTouches[0].clientY;
      const deltaY = touchStartYRef.current - touchEndY;

      if (Math.abs(deltaY) > 40 && !isAnimatingRef.current) {
        if (deltaY > 0 && activeIndex < SECTION_IDS.length - 1) {
          goToSectionIndex(activeIndex + 1);
        } else if (deltaY < 0 && activeIndex > 0) {
          goToSectionIndex(activeIndex - 1);
        }
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowDown', 'PageDown'].includes(e.key)) {
        e.preventDefault();
        goToSectionIndex(activeIndex + 1);
      } else if (['ArrowUp', 'PageUp'].includes(e.key)) {
        e.preventDefault();
        goToSectionIndex(activeIndex - 1);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, goToSectionIndex]);

  return (
    <div className="h-screen w-full bg-[#180803] text-slate-100 flex flex-col selection:bg-amber-500 selection:text-white overflow-hidden relative">
      {/* Primary Global Background Image */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none bg-[#180803]">
        <img 
          src="/background (2).png" 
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
          className="fixed inset-0 z-[1002] bg-white/20 backdrop-blur-3xl border border-white/30 shadow-[inset_0_0_120px_rgba(255,255,255,0.4)] flex items-center justify-center pointer-events-auto transition-opacity"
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

      {/* Subscribe Modal Dialog */}
      <SubscribeModal 
        isOpen={showSubscribeModal} 
        onClose={() => setShowSubscribeModal(false)} 
      />

      {/* Top Header Navigation Bar (Only on Home Page) */}
      {activeIndex === 0 && (
        <Navbar 
          activeIndex={activeIndex} 
          isIntroComplete={isIntroComplete}
          headerLogoRef={headerLogoRef}
          onNavigate={(id) => scrollToSection(id)} 
          onOpenSubscribe={() => setShowSubscribeModal(true)}
        />
      )}

      {/* Full-Page Dynamic Vertical Scroll Viewport */}
      <main className="relative flex-1 w-full h-screen overflow-hidden bg-transparent">
        <div 
          className="w-full h-full transition-transform duration-700 cubic-bezier(0.65, 0, 0.35, 1) will-change-transform flex flex-col"
          style={{ transform: `translate3d(0, -${activeIndex * 100}vh, 0)` }}
        >
          {/* Section 0: Hero Section (Home Page) */}
          <section 
            id="hero" 
            className="h-screen w-full shrink-0 flex flex-col justify-between px-6 lg:px-12 pt-4 pb-8 sm:pt-6 sm:pb-12 text-slate-900 bg-transparent relative"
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
                  fontSize={88}
                  fontWeight={800}
                  color="#ffffff"
                  trigger="mount"
                  enabled={isSentenceOneComplete}
                  className="mt-1 font-display text-white uppercase drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
                />
              </h1>

              <p className={`text-base sm:text-lg lg:text-xl text-white/90 max-w-3xl font-medium leading-relaxed drop-shadow-md mx-auto transition-all duration-1000 delay-300 ${
                isSentenceOneComplete ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}>
                A new home for Filipino music. Discover rising artists, unforgettable live experiences, regional sounds, and everything happening across the Philippine music landscape.
              </p>

              {/* Action Buttons Group (SUBSCRIBE & EXPLORE) directly after second title sentence */}
              <div className={`flex flex-wrap items-center justify-center gap-4 sm:gap-5 mt-2 sm:mt-4 transition-all duration-1000 delay-500 ${
                isSentenceOneComplete ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}>
                <button
                  onClick={() => setShowSubscribeModal(true)}
                  className="px-8 py-3.5 rounded-full font-extrabold text-xs sm:text-sm tracking-wider uppercase bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-slate-950 shadow-[0_0_25px_rgba(249,115,22,0.5)] hover:shadow-[0_0_35px_rgba(249,115,22,0.8)] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer border border-white/50 flex items-center gap-2"
                >
                  <span>SUBSCRIBE</span>
                </button>

                <button
                  onClick={() => goToSectionIndex(1)}
                  className="px-8 py-3.5 rounded-full font-extrabold text-xs sm:text-sm tracking-wider uppercase bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/30 hover:border-white/60 shadow-lg hover:shadow-white/20 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-2.5 group"
                >
                  <span>EXPLORE</span>
                  <ArrowRight className="w-4 h-4 text-orange-400 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </section>

          {/* Section 1: Interactive 3D CardSwap Spotlight Page */}
          <section id="card-swap-page" className="h-screen w-full shrink-0 relative overflow-hidden bg-black border-t border-orange-500/20">
            <CardSwapPage 
              isActivePage={activeIndex === 1}
              onGoToNext={() => goToSectionIndex(2)} 
              onGoToPrev={() => goToSectionIndex(0)} 
            />
          </section>

          {/* Section 2: Interactive OPM Mini Games Page */}
          <section id="mini-games" className="h-screen w-full shrink-0 relative overflow-hidden bg-black border-t border-orange-500/30">
            <MiniGamesPage 
              isActivePage={activeIndex === 2}
              onGoToNext={() => goToSectionIndex(3)} 
              onGoToPrev={() => goToSectionIndex(1)} 
            />
          </section>

          {/* Section 3: Interactive Philippine Music Scene Map */}
          <section id="ph-map" className="h-screen w-full shrink-0 relative overflow-hidden bg-slate-950 border-t border-orange-500/30">
            <PhilippineMapPage isEmbedded={true} onBackToHome={() => goToSectionIndex(0)} />
          </section>
        </div>
      </main>
    </div>
  );
}
