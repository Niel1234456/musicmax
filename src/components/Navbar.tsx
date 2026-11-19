/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, MapPin, Send, X, MessageSquare, Menu } from 'lucide-react';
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
  const [showContactModal, setShowContactModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  // Subscribe modal state
  const [showSubscribeModal, setShowSubscribeModal] = useState(false);
  const [subscribeData, setSubscribeData] = useState({ name: '', email: '', agreeTerms: false });
  const [subscribeSuccess, setSubscribeSuccess] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSubmitted(true);
    setTimeout(() => {
      setContactSubmitted(false);
      setShowContactModal(false);
      setFormData({ name: '', email: '', message: '' });
    }, 2000);
  };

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
    { id: 'hero', label: 'HOME', index: 0, isLink: true },
    { id: 'card-swap-page', label: 'OPM ENCORE', index: 1, isLink: true },
    { id: 'ph-map', label: 'MAP', index: 2, isLink: true },
    { id: 'mini-games', label: 'MINI GAMES', index: 3, isLink: true },
    { id: 'contact', label: 'CONTACT US', index: -1, isLink: false },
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
        <div 
          onClick={() => {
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
        </div>

        {/* Desktop & Tablet Header Nav Items */}
        <nav className="hidden md:flex items-center gap-5 lg:gap-8">
          {navItems.map((item, idx) => {
            const isActive = activeIndex === item.index;
            const transitionDelay = showNavButtons && activeIndex === 0 ? `${idx * 110}ms` : '0ms';

            if (!item.isLink) {
              return (
                <button
                  key={item.id}
                  onClick={() => setShowContactModal(true)}
                  style={{ transitionDelay }}
                  className={`px-2.5 py-1 text-xs lg:text-sm font-[400] tracking-wider uppercase text-white/80 hover:text-white hover:scale-105 transition-all duration-700 ease-out cursor-pointer whitespace-nowrap ${
                    showNavButtons
                      ? 'opacity-100 translate-y-0 pointer-events-auto'
                      : 'opacity-0 -translate-y-3 pointer-events-none'
                  }`}
                >
                  {item.label}
                </button>
              );
            }

            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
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
              </button>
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
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (!item.isLink) {
                      setShowContactModal(true);
                    } else {
                      onNavigate(item.id);
                    }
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
                </button>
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

      {/* Contact Us Modal */}
      {showContactModal && (
        <div className="fixed inset-0 z-[1001] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-md max-h-[90dvh] overflow-y-auto bg-neutral-950 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col gap-5 text-white">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-white/5 text-orange-500 border border-white/10">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-black font-display tracking-tight text-white">GET IN TOUCH</h3>
                  <p className="text-xs text-slate-400">Connect with the Tunog Pinas & MusicMax team</p>
                </div>
              </div>

              <button
                onClick={() => setShowContactModal(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {contactSubmitted ? (
              <div className="py-8 flex flex-col items-center justify-center gap-3 text-center">
                <div className="w-12 h-12 rounded-full bg-orange-500 text-black flex items-center justify-center font-black text-xl">
                  ✓
                </div>
                <h4 className="text-base font-black text-white">Message Sent!</h4>
                <p className="text-xs text-slate-300">Maraming salamat! We will get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="flex flex-col gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-orange-500 uppercase tracking-wider mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Juan Dela Cruz"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-slate-500 text-xs font-medium focus:outline-none focus:border-orange-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-orange-500 uppercase tracking-wider mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="juan@example.ph"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-slate-500 text-xs font-medium focus:outline-none focus:border-orange-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-orange-500 uppercase tracking-wider mb-1">Message</label>
                  <textarea
                    required
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your inquiry, event, or artist feature..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-slate-500 text-xs font-medium focus:outline-none focus:border-orange-500 transition-colors resize-none"
                  />
                </div>

                <div className="pt-2 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-orange-500" />
                    contact@musicmax.ph
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-orange-500" />
                    Manila, PH
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-black font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer mt-1"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
