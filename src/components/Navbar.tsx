/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Menu } from 'lucide-react';
import mxLogoImg from '../assets/images/public/MX logo - alt2 1.png';
import confirmationBg from '../assets/images/public/confirmation.jpg';

interface NavbarProps {
  activeIndex: number;
  isIntroComplete: boolean;
  headerLogoRef: React.RefObject<HTMLImageElement | null>;
  onNavigate: (sectionId: string) => void;
  onOpenSubscribe?: () => void;
  isHeaderButtonsVisible?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeIndex,
  isIntroComplete,
  headerLogoRef,
  onNavigate,
  onOpenSubscribe,
  isHeaderButtonsVisible = false,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Subscribe modal state
  const [showSubscribeModal, setShowSubscribeModal] = useState(false);
  const [subscribeData, setSubscribeData] = useState({ name: '', email: '', agreeTerms: false });
  const [subscribeSuccess, setSubscribeSuccess] = useState(false);

  const handleSubscribeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subscribeData.agreeTerms) return;
    setSubscribeSuccess(true);
  };

  const [isScrolled, setIsScrolled] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', path: '/home', label: 'HOME', index: 0 },
    { id: 'card-swap-page', path: '/opm-encore', label: 'OPM ENCORE', index: 1 },
    { id: 'ph-map', path: '/map', label: 'MAP', index: 2 },
    { id: 'mini-games', path: '/mini-games', label: 'MINI GAMES', index: 3 },
  ];

  const showNavButtons = activeIndex > 0 || isHeaderButtonsVisible;

  return (
    <>
      {/* Top Header Navigation Bar */}
      <header className={`fixed top-0 left-0 right-0 z-[999] px-4 sm:px-6 md:px-10 py-3 sm:py-4 flex items-center justify-between transition-all duration-300 ${
        isScrolled || mobileMenuOpen
          ? 'bg-neutral-950/90 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/40'
          : 'bg-transparent'
      }`}>
        {/* Brand Logo */}
        <a
          href="/home"
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            onNavigate('hero');
          }}
          className="flex items-center gap-3 cursor-pointer group select-none shrink-0"
        >
          <img
            ref={headerLogoRef}
            src={mxLogoImg}
            alt="MX MusicMax Logo"
            className={`h-7 sm:h-8 md:h-9 w-auto object-contain drop-shadow-xl transition-opacity duration-300 ${
              !isIntroComplete ? 'opacity-0' : 'opacity-100'
            }`}
          />
        </a>

        {/* Desktop & Tablet Header Nav Items */}
        <nav className="hidden md:flex items-center gap-5 lg:gap-8">
          {navItems.map((item, idx) => {
            const isActive = activeIndex === item.index;
            const transitionDelay = showNavButtons && activeIndex === 0 ? `${idx * 110}ms` : '0ms';

            return (
              <a
                key={item.id}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                style={{ transitionDelay }}
                className={`relative px-2.5 py-1 text-xs lg:text-sm font-[400] tracking-wider uppercase transition-all duration-700 ease-out cursor-pointer whitespace-nowrap ${
                  showNavButtons
                    ? 'opacity-100 translate-y-0 pointer-events-auto'
                    : 'opacity-0 -translate-y-3 pointer-events-none'
                } ${
                  isActive
                    ? 'text-orange-500 drop-shadow-[0_0_12px_rgba(249,115,22,0.6)] scale-105 font-[500]'
                    : 'text-white/80 hover:text-white hover:scale-105'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4/5 h-[2px] bg-gradient-to-r from-amber-400 to-orange-500 rounded-full shadow-[0_0_8px_rgba(249,115,22,0.9)]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          className={`md:hidden p-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-all duration-500 cursor-pointer ${
            showNavButtons
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 -translate-y-3 pointer-events-none'
          }`}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Mobile Slide-Down Navigation Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-neutral-950/95 backdrop-blur-2xl border-b border-white/15 shadow-2xl px-4 py-4 flex flex-col gap-1.5">
            {navItems.map((item) => {
              const isActive = activeIndex === item.index;
              return (
                <a
                  key={item.id}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileMenuOpen(false);
                    onNavigate(item.id);
                  }}
                  className={`w-full px-4 py-3 rounded-xl text-left text-sm font-bold tracking-wider uppercase transition-colors flex items-center justify-between cursor-pointer ${
                    isActive
                      ? 'bg-orange-500/20 text-orange-400 border border-orange-500/40'
                      : 'text-white/85 hover:bg-white/10 hover:text-white border border-transparent'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.9)]" />
                  )}
                </a>
              );
            })}
          </div>
        )}
      </header>

      {/* Subscribe Modal Form */}
      {showSubscribeModal && (
        <div className="fixed inset-0 z-[1001] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div 
            className={`relative w-full max-w-md max-h-[90dvh] overflow-y-auto border border-orange-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col gap-5 text-white ${
              subscribeSuccess ? 'bg-cover bg-center' : 'bg-neutral-950'
            }`}
            style={subscribeSuccess ? { backgroundImage: `url(${confirmationBg})` } : undefined}
          >
            {/* Modal Header (Only shown before success) */}
            {!subscribeSuccess && (
              <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-lg font-black font-display tracking-tight text-white">JOIN MUSICMAX</h3>
                  <p className="text-xs text-slate-400">Be among the first to experience the app</p>
                </div>

                <button
                  onClick={() => setShowSubscribeModal(false)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {subscribeSuccess ? (
              <div className="relative z-15 py-8 px-2 flex flex-col items-center justify-center gap-4 text-center">
                <h4 className="text-2xl sm:text-3xl font-black font-display text-slate-900 uppercase tracking-wide drop-shadow-md">Congratulations!</h4>
                <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-bold px-2 drop-shadow">
                  You will be receiving updates on what's happening to MusicMax and a chance to be one of the first users of the MusicMax app soon!
                </p>
                <button
                  onClick={() => setShowSubscribeModal(false)}
                  className="mt-4 px-6 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-black font-black text-xs uppercase tracking-wider transition-all cursor-pointer shadow-lg"
                >
                  Got It, Thanks!
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubscribeSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="block text-xs font-bold text-orange-400 uppercase tracking-wider mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={subscribeData.name}
                    onChange={(e) => setSubscribeData({ ...subscribeData, name: e.target.value })}
                    placeholder="Juan Dela Cruz"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-slate-500 text-xs font-medium focus:outline-none focus:border-orange-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-orange-400 uppercase tracking-wider mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={subscribeData.email}
                    onChange={(e) => setSubscribeData({ ...subscribeData, email: e.target.value })}
                    placeholder="juan@example.ph"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-slate-500 text-xs font-medium focus:outline-none focus:border-orange-500 transition-colors"
                  />
                </div>

                {/* Terms and Conditions Checkbox */}
                <div className="flex items-start gap-2.5 pt-1">
                  <input
                    type="checkbox"
                    id="terms"
                    required
                    checked={subscribeData.agreeTerms}
                    onChange={(e) => setSubscribeData({ ...subscribeData, agreeTerms: e.target.checked })}
                    className="mt-0.5 w-4 h-4 rounded accent-orange-500 cursor-pointer"
                  />
                  <label htmlFor="terms" className="text-[11px] text-slate-300 leading-relaxed cursor-pointer select-none">
                    I agree to the <span className="text-orange-400 font-bold underline">Terms and Conditions</span> and consent to receive updates and early access announcements from MusicMax.
                  </label>
                </div>

                <div className="pt-2 flex justify-center">
                  <button
                    type="submit"
                    className="px-7 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-orange-950/40 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                  >
                    Subscribe Now
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </>
  );
};

export default Navbar;
