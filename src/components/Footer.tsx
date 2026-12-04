/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ArrowUp, X } from 'lucide-react';
import mxLogoImg from '../assets/images/public/MX logo - alt2 1.png';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

type LegalDocType = 'privacy' | 'terms' | null;

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocType>(null);

  const navLinks = [
    { id: 'hero', path: '/home', label: 'Home' },
    { id: 'card-swap-page', path: '/opm-encore', label: 'OPM Encore' },
    { id: 'ph-map', path: '/map', label: 'OPM Map' },
    { id: 'mini-games', path: '/mini-games', label: 'Mini Games' },
  ];

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="relative z-10 w-full bg-[#180803] border-t border-white/10 text-slate-200 overflow-hidden">
        {/* Homepage background image + black overlay */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
          <img
            src="/background (2).webp"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center brightness-105"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-12 py-10 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
            {/* Brand & Identity */}
            <div className="md:col-span-5 flex flex-col gap-4">
              <button
                type="button"
                onClick={handleScrollTop}
                className="flex items-center w-fit cursor-pointer group text-left"
                aria-label="Scroll back to top"
              >
                <img
                  src={mxLogoImg}
                  alt="MX Logo"
                  className="h-8 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                />
              </button>

              <p className="text-sm text-white/70 leading-relaxed max-w-md">
                A dedicated stage for Filipino music. Discover top-ranked OPM artists, interactive music games, and concert city histories across Luzon, Visayas, and Mindanao.
              </p>
            </div>

            {/* Section Navigation Mirror */}
            <div className="md:col-span-3 flex flex-col gap-3">
              <h3 className="text-sm font-bold text-white tracking-tight font-display">
                Explore
              </h3>
              <nav aria-label="Footer navigation" className="flex flex-col gap-2.5">
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="w-fit text-sm text-white/70 hover:text-orange-400 transition-colors cursor-pointer whitespace-nowrap shrink-0 text-left"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            {/* Quick Return */}
            <div className="md:col-span-4 flex flex-col gap-3.5">
              <h3 className="text-sm font-bold text-white tracking-tight font-display">
                Back to Stage
              </h3>
              <p className="text-sm text-white/70 leading-relaxed max-w-sm">
                Return to the opening stage or jump back to any featured OPM showcase above.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleScrollTop}
                  className="px-5 py-2.5 rounded-lg bg-white hover:bg-orange-500 text-slate-950 hover:text-white font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                  <span>Back to Top</span>
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Legal & Copyright Strip */}
          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
            <p className="text-center sm:text-left">
              &copy; {new Date().getFullYear()} MusicMax. Celebrating Original Pilipino Music.
            </p>

            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setActiveLegalDoc('privacy')}
                className="hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Privacy Policy
              </button>
              <span aria-hidden="true" className="text-white/25">
                &middot;
              </span>
              <button
                type="button"
                onClick={() => setActiveLegalDoc('terms')}
                className="hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Terms of Use
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Legal Info Modal */}
      {activeLegalDoc && (
        <div
          className="fixed inset-0 z-[1001] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveLegalDoc(null);
          }}
        >
          <div className="relative w-full max-w-md max-h-[90dvh] overflow-y-auto rounded-2xl bg-neutral-950 border border-white/15 p-5 sm:p-7 text-white shadow-2xl flex flex-col gap-4 my-auto">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h4 className="text-lg font-extrabold font-display tracking-tight">
                {activeLegalDoc === 'privacy' ? 'Privacy Policy' : 'Terms of Use'}
              </h4>
              <button
                type="button"
                onClick={() => setActiveLegalDoc(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close legal dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {activeLegalDoc === 'privacy' ? (
              <p className="text-sm text-white/75 leading-relaxed">
                MusicMax collects only the name and email address you voluntarily submit when subscribing for early-access launch announcements. We do not sell personal information to third parties, and you may request removal anytime via{' '}
                <a href="mailto:contact@musicmax.ph" className="text-orange-400 underline">
                  contact@musicmax.ph
                </a>
                .
              </p>
            ) : (
              <p className="text-sm text-white/75 leading-relaxed">
                MusicMax showcases curated OPM artist rankings, regional performance directories, and interactive music trivia for cultural discovery and entertainment. Artist photographs and trademarks belong to their respective owners.
              </p>
            )}

            <div className="pt-1 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveLegalDoc(null)}
                className="px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-400 text-slate-950 font-bold text-xs cursor-pointer transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Footer;
