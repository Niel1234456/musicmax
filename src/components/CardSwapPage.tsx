/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect } from 'react';
import RotatingText, { RotatingTextRef } from './RotatingText';

interface CardSwapPageProps {
  isActivePage?: boolean;
  onGoToNext?: () => void;
  onGoToPrev?: () => void;
}

export interface OpmCardItem {
  title: string;
  artist: string;
  genre: string;
  tagline: string;
  year?: string;
  streams?: string;
  image: string;
}

const CATEGORY_CARDS_MAP: Record<string, OpmCardItem[]> = {
  'HIP-HOP': [
    { title: 'Walang Alam', artist: 'Hev Abi', genre: 'Hip-Hop / Rap', tagline: 'Phenomenal OPM hip-hop hitmaker dominating street culture charts.', year: '2023', streams: '240M', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=85&auto=format&fit=crop' },
    { title: 'High Grade', artist: 'Flow G', genre: 'Hip-Hop / Trap', tagline: 'Ex-Battalion icon delivering massive trap anthems.', year: '2022', streams: '310M', image: 'https://images.unsplash.com/photo-1509773896068-7fd415d91e2e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Pa-Umaga', artist: 'Al James', genre: 'Hip-Hop / R&B', tagline: 'Smooth laid-back late-night chill rap pioneer.', year: '2018', streams: '280M', image: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Sirena', artist: 'Gloc-9', genre: 'Pinoy Rap Legend', tagline: 'Master storyteller and undisputed pioneer of Philippine hip-hop.', year: '2012', streams: '520M', image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Nadarang', artist: 'Shanti Dope', genre: 'Hip-Hop / Pop', tagline: 'Prodigal lyricist with unstoppable flow.', year: '2017', streams: '410M', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&q=85&auto=format&fit=crop' }
  ],
  'P-POP': [
    { title: 'GENTO Arena', artist: 'SB19', genre: 'P-Pop', tagline: 'P-Pop Kings pioneering global Pinoy music standards.', year: '2023', streams: '95M', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Pantropiko', artist: 'BINI', genre: 'P-Pop', tagline: 'Nation’s Girl Group with infectious summer pop energy.', year: '2024', streams: '110M', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Maharani', artist: 'ALAMAT', genre: 'P-Pop', tagline: 'Neo-cultural P-Pop blending regional Philippine languages.', year: '2022', streams: '45M', image: 'https://images.unsplash.com/photo-1509773896068-7fd415d91e2e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'It’s You', artist: 'VXON', genre: 'P-Pop', tagline: 'Monster rookies with sharp urban choreography.', year: '2023', streams: '28M', image: 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=1200&q=85&auto=format&fit=crop' },
    { title: 'BANG', artist: 'G22', genre: 'P-Pop', tagline: 'Female Alpha powerhouse trio dominating live stages.', year: '2022', streams: '32M', image: 'https://images.unsplash.com/photo-1514519334989-3d5c8b1a9f91?w=1200&q=85&auto=format&fit=crop' }
  ],
  'INDIE FOLK': [
    { title: 'Tingin', artist: 'Cup of Joe', genre: 'Indie Folk', tagline: 'Baguio acoustic indie folk with soaring romantic harmonies.', year: '2023', streams: '185M', image: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Pasilyo', artist: 'SunKissed Lola', genre: 'Indie Folk', tagline: 'Warm wedding anthem draped in acoustic guitar tones.', year: '2023', streams: '210M', image: 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Araw-Araw', artist: 'Ben&Ben', genre: 'Indie Folk', tagline: 'Nine-piece orchestral folk pop harmonizing devotion.', year: '2019', streams: '310M', image: 'https://images.unsplash.com/photo-1526478806334-5fd488fcaabc?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Sa Hindi Pag-alala', artist: 'Munimuni', genre: 'Indie Folk', tagline: 'Makata pop with haunting flute melodies and acoustic depth.', year: '2019', streams: '72M', image: 'https://images.unsplash.com/photo-1509773896068-7fd415d91e2e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Parallel Universe', artist: 'Clara Benin', genre: 'Indie Folk', tagline: 'Intimate acoustic storyteller with ethereal vocals.', year: '2023', streams: '48M', image: 'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=1200&q=85&auto=format&fit=crop' }
  ],
  'ROCK': [
    { title: 'Raining in Manila', artist: 'Lola Amour', genre: 'Rock', tagline: 'Brass rock powerhouse with infectious funky grooves.', year: '2023', streams: '200M', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Uhaw', artist: 'Dilaw', genre: 'Rock', tagline: 'Visceral alternative rock with soaring electric guitar solos.', year: '2023', streams: '190M', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Huling El Bimbo', artist: 'Eraserheads', genre: 'Rock', tagline: 'The legendary national anthem of Pinoy rock culture.', year: '1995', streams: '850M', image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Halaga', artist: 'Parokya ni Edgar', genre: 'Rock', tagline: 'Classic OPM rock icons bringing timeless brotherhood jams.', year: '1999', streams: '700M', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=1200&q=85&auto=format&fit=crop' },
    { title: '214', artist: 'Rivermaya', genre: 'Rock', tagline: 'Alternative rock royalty with iconic guitar leads.', year: '1994', streams: '650M', image: 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=1200&q=85&auto=format&fit=crop' }
  ],
  'BALLAD': [
    { title: 'Tagpuan', artist: 'Moira Dela Torre', genre: 'Ballad', tagline: 'Heartbreak queen delivering tear-stained acoustic prayers.', year: '2018', streams: '1.5B', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&q=85&auto=format&fit=crop' },
    { title: 'PADAYON', artist: 'The Juans', genre: 'Ballad', tagline: 'Nocturnal pop balladeers guiding weary souls.', year: '2021', streams: '280M', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Palagi', artist: 'TJ Monterde', genre: 'Ballad', tagline: 'Vispop acoustic master with tender love vows.', year: '2023', streams: '160M', image: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Mahika', artist: 'Adie & Janine Berdin', genre: 'Ballad', tagline: 'Soulful duet capturing magical instant attraction.', year: '2022', streams: '230M', image: 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Ikaw Lang', artist: 'Nobita', genre: 'Ballad', tagline: 'Bittersweet romantic ballads of devoted promise.', year: '2021', streams: '290M', image: 'https://images.unsplash.com/photo-1509773896068-7fd415d91e2e?w=1200&q=85&auto=format&fit=crop' }
  ],
  'POP': [
    { title: 'Pantropiko', artist: 'BINI', genre: 'Pop', tagline: 'Nation’s girl group with tropical viral pop fever.', year: '2024', streams: '250M', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200&q=85&auto=format&fit=crop' },
    { title: 'GENTO', artist: 'SB19', genre: 'Pop', tagline: 'Global P-Pop phenomenon leading modern Pinoy pop.', year: '2023', streams: '215M', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Pano', artist: 'Zack Tabudlo', genre: 'Pop', tagline: 'Record-shattering heartbreak pop anthem.', year: '2021', streams: '480M', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Ikaw', artist: 'Yeng Constantino', genre: 'Pop', tagline: 'Heartfelt OPM pop classic of devotion.', year: '2014', streams: '350M', image: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Dying Inside', artist: 'Darren Espanto', genre: 'Pop', tagline: 'Vocal pop powerhouse with energetic dance routines.', year: '2017', streams: '180M', image: 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=1200&q=85&auto=format&fit=crop' }
  ]
};

const ROTATING_CATEGORIES = [
  'P-POP',
  'INDIE FOLK',
  'ROCK / ALT',
  'HIP-HOP',
  'R&B / SOUL',
  'OPM BALLAD',
  'CITY POP',
  'PINOY ROCK',
  'VISPOP',
  'CATEGORY'
];

const CATEGORY_TABS = ['P-POP', 'INDIE FOLK', 'ROCK', 'BALLAD', 'POP', 'HIP-HOP'];

export const CardSwapPage: React.FC<CardSwapPageProps> = ({ isActivePage = true }) => {
  const rotatingTextRef = useRef<RotatingTextRef>(null);
  const [activeTab, setActiveTab] = useState('P-POP');
  const [currentIndex, setCurrentIndex] = useState(2); // Card index 2 starts at the center as TOP 01

  const cards = CATEGORY_CARDS_MAP[activeTab] || CATEGORY_CARDS_MAP['P-POP'];

  useEffect(() => {
    if (isActivePage) {
      setActiveTab('P-POP');
      setCurrentIndex(2);
      rotatingTextRef.current?.reset?.();
    }
  }, [isActivePage]);

  const handleCategorySelect = (category: string) => {
    setActiveTab(category);
    setCurrentIndex(2);
  };

  const handleCardClick = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div 
      id="card-swap-container"
      className="w-full min-h-screen relative flex flex-col items-center justify-between p-4 sm:p-5 overflow-hidden select-none bg-transparent"
    >
      {/* Reduced white glassmorphism background inset by 15px on all sides with sharper corners */}
      <div className="absolute inset-[15px] sm:inset-[18px] rounded-[12px] bg-white/15 backdrop-blur-2xl border border-white/25 shadow-[inset_0_0_140px_rgba(255,255,255,0.25)] pointer-events-none z-0" />

      {/* Ambient white glass reflection highlights */}
      <div className="absolute top-10 left-10 w-[500px] h-[500px] bg-white/20 blur-3xl rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-white/15 blur-3xl rounded-full pointer-events-none z-0" />

      {/* Main Header Area */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto pt-6">
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white font-display drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)] uppercase flex flex-wrap items-center justify-center gap-3">
          <span>TOP 25 ARTIST PER</span>
          <RotatingText
            ref={rotatingTextRef}
            texts={ROTATING_CATEGORIES}
            effect="flip"
            direction="up"
            loop={true}
            highlight={true}
            highlightColor="#f97316"
            style={{ color: '#ffffff' }}
            rotationInterval={1800}
            staggerDuration={0.02}
            staggerFrom="first"
            splitBy="characters"
            elementLevelClassName="text-white font-black font-display tracking-tight"
            mainClassName="inline-flex items-center justify-center text-white font-black font-display text-2xl sm:text-4xl lg:text-5xl tracking-tight uppercase shadow-[0_0_24px_rgba(249,115,22,0.75)] border border-orange-400 rounded-xl px-2.5 sm:px-3.5 py-0.5"
          />
        </h2>
        
        <p className="text-sm sm:text-base lg:text-lg text-white/90 max-w-xl mt-3 font-normal drop-shadow-md leading-relaxed">
          Definitive spotlight rankings across Filipino music categories and stages
        </p>

        {/* Category Tab Text Bar */}
        <div className="flex items-center justify-center gap-3 sm:gap-5 md:gap-6 lg:gap-8 flex-wrap max-w-5xl mx-auto mt-5 px-3 py-1">
          <span className="text-xs sm:text-sm md:text-base font-[300] text-white font-display tracking-widest uppercase px-1 sm:px-2">
            CATEGORY:
          </span>
          {CATEGORY_TABS.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategorySelect(cat)}
              className={`px-2 sm:px-3 py-1 text-sm sm:text-base md:text-lg font-[300] tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                activeTab === cat
                  ? 'text-orange-500 drop-shadow-[0_0_14px_rgba(249,115,22,0.7)] scale-110'
                  : 'text-white/70 hover:text-white hover:scale-105'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Horizontal Carousel Cover Flow Layout */}
      <div className="relative z-20 w-full max-w-7xl mx-auto flex items-center justify-center py-6 sm:py-10 px-4 min-h-[440px] sm:min-h-[500px]">
        <div className="relative flex items-center justify-center w-full h-[400px] sm:h-[460px]">
          {cards.map((card, idx) => {
            const offset = idx - currentIndex; // -2, -1, 0, 1, 2
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;

            const translateX = offset * 210;
            const scale = isCenter ? 1.05 : absOffset === 1 ? 0.88 : 0.75;
            const zIndex = 50 - absOffset * 10;
            const opacity = absOffset > 2 ? 0 : isCenter ? 1 : absOffset === 1 ? 0.85 : 0.6;
            const blur = absOffset === 0 ? 'blur-0' : absOffset === 1 ? 'blur-[1px]' : 'blur-[3px]';

            // Fixed absolute numbering tied to each card's permanent array index (0 to 4 -> TOP 01 to TOP 05)
            // As cards slide/rotate into the center, their permanent number is displayed regardless of position.
            const rankLabel = `TOP ${String(idx + 1).padStart(2, '0')}`;

            return (
              <div
                key={`${activeTab}-${idx}`}
                onClick={() => handleCardClick(idx)}
                className={`absolute transition-all duration-500 ease-out cursor-pointer rounded-[28px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/20 bg-neutral-900 flex flex-col justify-between ${blur}`}
                style={{
                  width: 280,
                  height: 420,
                  transform: `translateX(${translateX}px) scale(${scale})`,
                  zIndex,
                  opacity
                }}
              >
                {/* Background Image */}
                <div className="absolute inset-0 w-full h-full">
                  <img
                    src={card.image}
                    alt={card.artist}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                </div>

                {/* Top Badge (Artist Name & Fixed Permanent Rank Number TOP 01 to TOP 05) */}
                <div className="relative z-10 p-5 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-xs font-bold text-white tracking-wider border border-white/20">
                    {card.artist}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-orange-500/80 backdrop-blur-md text-[11px] font-extrabold text-white tracking-wider">
                    {rankLabel}
                  </span>
                </div>

                <div className="relative z-10 p-5" />
              </div>
            );
          })}
        </div>
      </div>

      <div className="h-4" />
    </div>
  );
};

export default CardSwapPage;
