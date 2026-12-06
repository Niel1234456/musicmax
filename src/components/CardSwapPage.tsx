/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect, useLayoutEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Layers, LayoutGrid, Lock, X } from 'lucide-react';
import RotatingText, { RotatingTextRef } from './RotatingText';
import { getArtistAvatar } from '../utils/artistAvatars';
import {
  isImagePreloaded,
  markImageLoaded,
  preloadImageBatch,
} from '../utils/imagePreloader';
import fourthWallLogoImg from '../assets/images/public/1794575881440531.png';
import coverEmergingImg from '../assets/images/public/Cover.png';
import coverEstablishedImg from '../assets/images/public/Cover 1.png';
import coverRegionalImg from '../assets/images/public/Regional & Indie Standouts.png';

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
  rankNumber?: number;
  isPosterCard?: boolean;
}

const DEFAULT_CATEGORY = 'Regional & Indie Standouts';

const CATEGORY_TABS = [
  'Regional & Indie Standouts',
  'Established Touring Artists',
  'Emerging Touring Artists'
] as const;

type CategoryId = (typeof CATEGORY_TABS)[number];

interface CategoryCardMeta {
  id: CategoryId;
  coverImage: string;
}

interface CategoryReleaseSchedule {
  label: string;
  unlockMs: number;
}

const CATEGORY_RELEASE_DATES: Partial<Record<CategoryId, CategoryReleaseSchedule>> = {
  'Established Touring Artists': {
    label: 'December 11, 2026',
    unlockMs: new Date(2026, 11, 11, 0, 0, 0, 0).getTime(),
  },
  'Emerging Touring Artists': {
    label: 'December 7, 2026',
    unlockMs: new Date(2026, 11, 7, 0, 0, 0, 0).getTime(),
  },
};

const CATEGORY_CARDS_META: CategoryCardMeta[] = [
  { id: 'Regional & Indie Standouts', coverImage: coverRegionalImg },
  { id: 'Established Touring Artists', coverImage: coverEstablishedImg },
  { id: 'Emerging Touring Artists', coverImage: coverEmergingImg }
];

const ROTATING_CATEGORIES = [
  'REGIONAL & INDIE STANDOUTS',
  'ESTABLISHED TOURING ARTISTS',
  'EMERGING TOURING ARTISTS',
  'CATEGORY'
];

const REGIONAL_TABS = [
  'North Luzon',
  'South Luzon',
  'Visayas',
  'Mindanao'
] as const;

type RegionalTabId = (typeof REGIONAL_TABS)[number];

const DEFAULT_REGIONAL_TAB: RegionalTabId = 'North Luzon';
const LOCKED_REGIONAL_TABS: ReadonlySet<RegionalTabId> = new Set();

// South Luzon scheduled staggered release (Philippine Standard Time, UTC+8)
// - Before 12:00 PM PHT: South Luzon tab stays locked
// - At 12:00 PM PHT: Automatically unlocks and reveals Top 16 - Top 25
// - At 6:00 PM PHT: Automatically reveals Top 6 - Top 15 alongside Top 16 - Top 25
const SOUTH_LUZON_WAVE_1_UNLOCK_MS = new Date('2026-11-27T12:00:00+08:00').getTime();
const SOUTH_LUZON_WAVE_2_UNLOCK_MS = new Date('2026-11-27T18:00:00+08:00').getTime();
const VISAYAS_WAVE_2_UNLOCK_MS = new Date('2026-11-30T18:00:00+08:00').getTime();
const MINDANAO_WAVE_2_UNLOCK_MS = new Date('2026-12-04T18:00:00+08:00').getTime();

const isRegionalTabCurrentlyLocked = (region: RegionalTabId, nowMs: number): boolean => {
  if (LOCKED_REGIONAL_TABS.has(region)) return true;
  if (region === 'South Luzon') {
    return nowMs < SOUTH_LUZON_WAVE_1_UNLOCK_MS;
  }
  return false;
};

const REGIONAL_INDIE_CARDS_MAP: Record<RegionalTabId, OpmCardItem[]> = {
  'North Luzon': [
    { rankNumber: 1, isPosterCard: true, title: 'Regional & Indie Standouts: North Luzon', artist: 'Dionela', genre: 'North Luzon · #1', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: North Luzon #1.', image: '/assets/aistudio/1_6e3551c0.png' },
    { rankNumber: 2, isPosterCard: true, title: 'Regional & Indie Standouts: North Luzon', artist: 'Skusta Clee', genre: 'North Luzon · #2', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: North Luzon #2.', image: '/assets/aistudio/2_27e02342.png' },
    { rankNumber: 3, isPosterCard: true, title: 'Regional & Indie Standouts: North Luzon', artist: 'IV of Spades', genre: 'North Luzon · #3', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: North Luzon #3.', image: '/assets/aistudio/3_743bb8c2.png' },
    { rankNumber: 4, isPosterCard: true, title: 'Regional & Indie Standouts: North Luzon', artist: 'NOBITA', genre: 'North Luzon · #4', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: North Luzon #4.', image: '/assets/aistudio/4_05897574.png' },
    { rankNumber: 5, isPosterCard: true, title: 'Regional & Indie Standouts: North Luzon', artist: 'I Belong to the Zoo', genre: 'North Luzon · #5', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: North Luzon #5.', image: '/assets/aistudio/5_971fd80b.png' },
    { rankNumber: 6, isPosterCard: true, title: 'Regional & Indie Standouts: North Luzon', artist: 'Rob Deniel', genre: 'North Luzon · #6', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: North Luzon #6.', image: '/assets/aistudio/6_7562d2b6.png' },
    { rankNumber: 7, isPosterCard: true, title: 'Regional & Indie Standouts: North Luzon', artist: 'Alamat', genre: 'North Luzon · #7', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: North Luzon #7.', image: '/assets/aistudio/7_29982c5e.png' },
    { rankNumber: 8, isPosterCard: true, title: 'Regional & Indie Standouts: North Luzon', artist: 'fitterkarma', genre: 'North Luzon · #8', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: North Luzon #8.', image: '/assets/aistudio/8_de09ab83.png' },
    { rankNumber: 9, isPosterCard: true, title: 'Regional & Indie Standouts: North Luzon', artist: 'Silent Sanctuary', genre: 'North Luzon · #9', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: North Luzon #9.', image: '/assets/aistudio/9_bb974bad.png' },
    { rankNumber: 10, isPosterCard: true, title: 'Regional & Indie Standouts: North Luzon', artist: 'Al James', genre: 'North Luzon · #10', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: North Luzon #10.', image: '/assets/aistudio/10_fd741fb7.png' },
    { rankNumber: 11, isPosterCard: true, title: 'Regional & Indie Standouts: North Luzon', artist: 'Magnus Haven', genre: 'North Luzon · #11', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: North Luzon #11.', image: '/assets/aistudio/11_24fcfa29.png' },
    { rankNumber: 12, isPosterCard: true, title: 'Regional & Indie Standouts: North Luzon', artist: 'Dilaw', genre: 'North Luzon · #12', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: North Luzon #12.', image: '/assets/aistudio/12_56889ef1.png' },
    { rankNumber: 13, isPosterCard: true, title: 'Regional & Indie Standouts: North Luzon', artist: 'G22', genre: 'North Luzon · #13', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: North Luzon #13.', image: '/assets/aistudio/13_abcc82d5.png' },
    { rankNumber: 14, isPosterCard: true, title: 'Regional & Indie Standouts: North Luzon', artist: 'Illest Morena', genre: 'North Luzon · #14', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: North Luzon #14.', image: '/assets/aistudio/14_7cf08711.png' },
    { rankNumber: 15, isPosterCard: true, title: 'Regional & Indie Standouts: North Luzon', artist: 'Hale', genre: 'North Luzon · #15', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: North Luzon #15.', image: '/assets/aistudio/15_7ad35fc2.png' },
    { rankNumber: 16, isPosterCard: true, title: 'Regional & Indie Standouts: North Luzon', artist: 'Orange & Lemons', genre: 'North Luzon · #16', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: North Luzon #16.', image: '/assets/aistudio/16_4c666f5e.png' },
    { rankNumber: 17, isPosterCard: true, title: 'Regional & Indie Standouts: North Luzon', artist: 'The Ridleys', genre: 'North Luzon · #17', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: North Luzon #17.', image: '/assets/aistudio/17_8f2ea8a0.png' },
    { rankNumber: 18, isPosterCard: true, title: 'Regional & Indie Standouts: North Luzon', artist: 'KAIA', genre: 'North Luzon · #18', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: North Luzon #18.', image: '/assets/aistudio/18_0182a4eb.png' },
    { rankNumber: 19, isPosterCard: true, title: 'Regional & Indie Standouts: North Luzon', artist: 'Yden', genre: 'North Luzon · #19', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: North Luzon #19.', image: '/assets/aistudio/19_d90362de.png' },
    { rankNumber: 20, isPosterCard: true, title: 'Regional & Indie Standouts: North Luzon', artist: 'The Itchyworms', genre: 'North Luzon · #20', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: North Luzon #20.', image: '/assets/aistudio/20_60d75639.png' },
    { rankNumber: 21, isPosterCard: true, title: 'Regional & Indie Standouts: North Luzon', artist: 'Angela Ken', genre: 'North Luzon · #21', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: North Luzon #21.', image: '/assets/aistudio/21_ba0664bb.png' },
    { rankNumber: 22, isPosterCard: true, title: 'Regional & Indie Standouts: North Luzon', artist: 'Autotelic', genre: 'North Luzon · #22', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: North Luzon #22.', image: '/assets/aistudio/22_ee9932eb.png' },
    { rankNumber: 23, isPosterCard: true, title: 'Regional & Indie Standouts: North Luzon', artist: 'Kiyo', genre: 'North Luzon · #23', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: North Luzon #23.', image: '/assets/aistudio/23_36432adc.png' },
    { rankNumber: 24, isPosterCard: true, title: 'Regional & Indie Standouts: North Luzon', artist: 'Earl Agustin', genre: 'North Luzon · #24', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: North Luzon #24.', image: '/assets/aistudio/24_7f409685.png' },
    { rankNumber: 25, isPosterCard: true, title: 'Regional & Indie Standouts: North Luzon', artist: 'HEY JUNE!', genre: 'North Luzon · #25', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: North Luzon #25.', image: '/assets/aistudio/25_f1169735.png' }
  ],
  'South Luzon': [
    { rankNumber: 1, isPosterCard: true, title: 'Regional & Indie Standouts: South Luzon', artist: 'Dionela', genre: 'South Luzon · #1', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: South Luzon #1.', image: '/assets/aistudio/1_847a79d0.png' },
    { rankNumber: 2, isPosterCard: true, title: 'Regional & Indie Standouts: South Luzon', artist: 'Skusta Clee', genre: 'South Luzon · #2', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: South Luzon #2.', image: '/assets/aistudio/2_26b96e02.png' },
    { rankNumber: 3, isPosterCard: true, title: 'Regional & Indie Standouts: South Luzon', artist: 'Rico Blanco', genre: 'South Luzon · #3', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: South Luzon #3.', image: '/assets/aistudio/3_f886868b.png' },
    { rankNumber: 4, isPosterCard: true, title: 'Regional & Indie Standouts: South Luzon', artist: 'Janine Berdin', genre: 'South Luzon · #4', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: South Luzon #4.', image: '/assets/aistudio/4_e29a0513.png' },
    { rankNumber: 5, isPosterCard: true, title: 'Regional & Indie Standouts: South Luzon', artist: 'IV of Spades', genre: 'South Luzon · #5', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: South Luzon #5.', image: '/assets/aistudio/5_eb831fbf.png' },
    { rankNumber: 6, isPosterCard: true, title: 'Regional & Indie Standouts: South Luzon', artist: 'NOBITA', genre: 'South Luzon · #6', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: South Luzon #6.', image: '/assets/aistudio/6_41c9f81a.png' },
    { rankNumber: 7, isPosterCard: true, title: 'Regional & Indie Standouts: South Luzon', artist: 'I Belong to the Zoo', genre: 'South Luzon · #7', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: South Luzon #7.', image: '/assets/aistudio/7_e7489b64.png' },
    { rankNumber: 8, isPosterCard: true, title: 'Regional & Indie Standouts: South Luzon', artist: 'BGYO', genre: 'South Luzon · #8', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: South Luzon #8.', image: '/assets/aistudio/8_bc2aac52.png' },
    { rankNumber: 9, isPosterCard: true, title: 'Regional & Indie Standouts: South Luzon', artist: 'Rob Deniel', genre: 'South Luzon · #9', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: South Luzon #9.', image: '/assets/aistudio/9_0d80393a.png' },
    { rankNumber: 10, isPosterCard: true, title: 'Regional & Indie Standouts: South Luzon', artist: 'Tanya Markova', genre: 'South Luzon · #10', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: South Luzon #10.', image: '/assets/aistudio/10_b2f949e9.png' },
    { rankNumber: 11, isPosterCard: true, title: 'Regional & Indie Standouts: South Luzon', artist: 'fitterkarma', genre: 'South Luzon · #11', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: South Luzon #11.', image: '/assets/aistudio/11_9eabff2d.png' },
    { rankNumber: 12, isPosterCard: true, title: 'Regional & Indie Standouts: South Luzon', artist: 'Al James', genre: 'South Luzon · #12', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: South Luzon #12.', image: '/assets/aistudio/12_be3ba3dd.png' },
    { rankNumber: 13, isPosterCard: true, title: 'Regional & Indie Standouts: South Luzon', artist: 'Magnus Haven', genre: 'South Luzon · #13', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: South Luzon #13.', image: '/assets/aistudio/13_a80ba30f.png' },
    { rankNumber: 14, isPosterCard: true, title: 'Regional & Indie Standouts: South Luzon', artist: 'Dilaw', genre: 'South Luzon · #14', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: South Luzon #14.', image: '/assets/aistudio/14_e7814601.png' },
    { rankNumber: 15, isPosterCard: true, title: 'Regional & Indie Standouts: South Luzon', artist: 'mrld', genre: 'South Luzon · #15', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: South Luzon #15.', image: '/assets/aistudio/15_8b71f848.png' },
    { rankNumber: 16, isPosterCard: true, title: 'Regional & Indie Standouts: South Luzon', artist: 'Amiel Sol', genre: 'South Luzon · #16', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: South Luzon #16.', image: '/assets/aistudio/16_db27e7c9.png' },
    { rankNumber: 17, isPosterCard: true, title: 'Regional & Indie Standouts: South Luzon', artist: 'Zild Benitez', genre: 'South Luzon · #17', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: South Luzon #17.', image: '/assets/aistudio/17_a55047a3.png' },
    { rankNumber: 18, isPosterCard: true, title: 'Regional & Indie Standouts: South Luzon', artist: 'VXON', genre: 'South Luzon · #18', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: South Luzon #18.', image: '/assets/aistudio/18_d331f2ef.png' },
    { rankNumber: 19, isPosterCard: true, title: 'Regional & Indie Standouts: South Luzon', artist: 'Hale', genre: 'South Luzon · #19', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: South Luzon #19.', image: '/assets/aistudio/19_9707b6a6.png' },
    { rankNumber: 20, isPosterCard: true, title: 'Regional & Indie Standouts: South Luzon', artist: 'Syd Hartha', genre: 'South Luzon · #20', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: South Luzon #20.', image: '/assets/aistudio/20_b6b00342.png' },
    { rankNumber: 21, isPosterCard: true, title: 'Regional & Indie Standouts: South Luzon', artist: 'Orange & Lemons', genre: 'South Luzon · #21', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: South Luzon #21.', image: '/assets/aistudio/21_1f2c5d55.png' },
    { rankNumber: 22, isPosterCard: true, title: 'Regional & Indie Standouts: South Luzon', artist: 'TONEEJAY', genre: 'South Luzon · #22', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: South Luzon #22.', image: '/assets/aistudio/22_9bfdf616.png' },
    { rankNumber: 23, isPosterCard: true, title: 'Regional & Indie Standouts: South Luzon', artist: 'The Ridleys', genre: 'South Luzon · #23', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: South Luzon #23.', image: '/assets/aistudio/23_7c0af578.png' },
    { rankNumber: 24, isPosterCard: true, title: 'Regional & Indie Standouts: South Luzon', artist: 'Blaster', genre: 'South Luzon · #24', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: South Luzon #24.', image: '/assets/aistudio/24_20628c86.png' },
    { rankNumber: 25, isPosterCard: true, title: 'Regional & Indie Standouts: South Luzon', artist: 'Unique Salonga', genre: 'South Luzon · #25', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: South Luzon #25.', image: '/assets/aistudio/25_a2ddec54.png' }
  ],
  Visayas: [
    { rankNumber: 1, isPosterCard: true, title: 'Regional & Indie Standouts: Visayas', artist: 'Skusta Clee', genre: 'Visayas · #1', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Visayas #1.', image: '/assets/aistudio/1_77bd55ab.png' },
    { rankNumber: 2, isPosterCard: true, title: 'Regional & Indie Standouts: Visayas', artist: 'NOBITA', genre: 'Visayas · #2', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Visayas #2.', image: '/assets/aistudio/2_58e25f4c.png' },
    { rankNumber: 3, isPosterCard: true, title: 'Regional & Indie Standouts: Visayas', artist: 'I Belong to the Zoo', genre: 'Visayas · #3', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Visayas #3.', image: '/assets/aistudio/3_13b89622.png' },
    { rankNumber: 4, isPosterCard: true, title: 'Regional & Indie Standouts: Visayas', artist: 'BGYO', genre: 'Visayas · #4', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Visayas #4.', image: '/assets/aistudio/4_4d496614.png' },
    { rankNumber: 5, isPosterCard: true, title: 'Regional & Indie Standouts: Visayas', artist: 'Rob Deniel', genre: 'Visayas · #5', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Visayas #5.', image: '/assets/aistudio/5_4f0b72a7.png' },
    { rankNumber: 6, isPosterCard: true, title: 'Regional & Indie Standouts: Visayas', artist: 'Alamat', genre: 'Visayas · #6', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Visayas #6.', image: '/assets/aistudio/6_1e475e61.png' },
    { rankNumber: 7, isPosterCard: true, title: 'Regional & Indie Standouts: Visayas', artist: 'fitterkarma', genre: 'Visayas · #7', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Visayas #7.', image: '/assets/aistudio/7_5bd57cfb.png' },
    { rankNumber: 8, isPosterCard: true, title: 'Regional & Indie Standouts: Visayas', artist: 'Silent Sanctuary', genre: 'Visayas · #8', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Visayas #8.', image: '/assets/aistudio/8_76094bbe.png' },
    { rankNumber: 9, isPosterCard: true, title: 'Regional & Indie Standouts: Visayas', artist: 'Al James', genre: 'Visayas · #9', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Visayas #9.', image: '/assets/aistudio/9_d3dd4f3c.png' },
    { rankNumber: 10, isPosterCard: true, title: 'Regional & Indie Standouts: Visayas', artist: 'Magnus Haven', genre: 'Visayas · #10', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Visayas #10.', image: '/assets/aistudio/10_79977a1c.png' },
    { rankNumber: 11, isPosterCard: true, title: 'Regional & Indie Standouts: Visayas', artist: 'G22', genre: 'Visayas · #11', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Visayas #11.', image: '/assets/aistudio/11_123dc554.png' },
    { rankNumber: 12, isPosterCard: true, title: 'Regional & Indie Standouts: Visayas', artist: 'Amiel Sol', genre: 'Visayas · #12', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Visayas #12.', image: '/assets/aistudio/12_38349665.png' },
    { rankNumber: 13, isPosterCard: true, title: 'Regional & Indie Standouts: Visayas', artist: 'Zild Benitez', genre: 'Visayas · #13', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Visayas #13.', image: '/assets/aistudio/13_ce96da04.png' },
    { rankNumber: 14, isPosterCard: true, title: 'Regional & Indie Standouts: Visayas', artist: 'Janine Teñoso', genre: 'Visayas · #14', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Visayas #14.', image: '/assets/aistudio/14_77e11b3f.png' },
    { rankNumber: 15, isPosterCard: true, title: 'Regional & Indie Standouts: Visayas', artist: 'Hale', genre: 'Visayas · #15', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Visayas #15.', image: '/assets/aistudio/15_87f59fa9.png' },
    { rankNumber: 16, isPosterCard: true, title: 'Regional & Indie Standouts: Visayas', artist: 'Orange & Lemons', genre: 'Visayas · #16', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Visayas #16.', image: '/assets/aistudio/16_772639f4.png' },
    { rankNumber: 17, isPosterCard: true, title: 'Regional & Indie Standouts: Visayas', artist: 'KAIA', genre: 'Visayas · #17', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Visayas #17.', image: '/assets/aistudio/17_e5b31d99.png' },
    { rankNumber: 18, isPosterCard: true, title: 'Regional & Indie Standouts: Visayas', artist: 'The Itchyworms', genre: 'Visayas · #18', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Visayas #18.', image: '/assets/aistudio/18_b9e604d1.png' },
    { rankNumber: 19, isPosterCard: true, title: 'Regional & Indie Standouts: Visayas', artist: "Any Name's Okay", genre: 'Visayas · #19', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Visayas #19.', image: '/assets/aistudio/19_56b11b6d.png' },
    { rankNumber: 20, isPosterCard: true, title: 'Regional & Indie Standouts: Visayas', artist: 'Kiyo', genre: 'Visayas · #20', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Visayas #20.', image: '/assets/aistudio/20_314ddf71.png' },
    { rankNumber: 21, isPosterCard: true, title: 'Regional & Indie Standouts: Visayas', artist: 'juan karlos', genre: 'Visayas · #21', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Visayas #21.', image: '/assets/aistudio/21_9afcd272.png' },
    { rankNumber: 22, isPosterCard: true, title: 'Regional & Indie Standouts: Visayas', artist: 'Carmelle', genre: 'Visayas · #22', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Visayas #22.', image: '/assets/aistudio/22_eabc0261.png' },
    { rankNumber: 23, isPosterCard: true, title: 'Regional & Indie Standouts: Visayas', artist: 'Earl Agustin', genre: 'Visayas · #23', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Visayas #23.', image: '/assets/aistudio/23_28fd5466.png' },
    { rankNumber: 24, isPosterCard: true, title: 'Regional & Indie Standouts: Visayas', artist: 'Ena Mori', genre: 'Visayas · #24', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Visayas #24.', image: '/assets/aistudio/24_b2f96868.png' },
    { rankNumber: 25, isPosterCard: true, title: 'Regional & Indie Standouts: Visayas', artist: 'Kurt Fick', genre: 'Visayas · #25', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Visayas #25.', image: '/assets/aistudio/25_ab0a0360.png' }
  ],
  Mindanao: [
    { rankNumber: 1, isPosterCard: true, title: 'Regional & Indie Standouts: Mindanao', artist: 'Skusta Clee', genre: 'Mindanao · #1', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Mindanao #1.', image: '/assets/aistudio/1_1bc4584a.png' },
    { rankNumber: 2, isPosterCard: true, title: 'Regional & Indie Standouts: Mindanao', artist: 'IV of Spades', genre: 'Mindanao · #2', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Mindanao #2.', image: '/assets/aistudio/2_142e7930.png' },
    { rankNumber: 3, isPosterCard: true, title: 'Regional & Indie Standouts: Mindanao', artist: 'I Belong to the Zoo', genre: 'Mindanao · #3', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Mindanao #3.', image: '/assets/aistudio/3_94aae707.png' },
    { rankNumber: 4, isPosterCard: true, title: 'Regional & Indie Standouts: Mindanao', artist: 'BGYO', genre: 'Mindanao · #4', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Mindanao #4.', image: '/assets/aistudio/4_097672b0.png' },
    { rankNumber: 5, isPosterCard: true, title: 'Regional & Indie Standouts: Mindanao', artist: 'Rob Deniel', genre: 'Mindanao · #5', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Mindanao #5.', image: '/assets/aistudio/5_52815e62.png' },
    { rankNumber: 6, isPosterCard: true, title: 'Regional & Indie Standouts: Mindanao', artist: 'Silent Sanctuary', genre: 'Mindanao · #6', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Mindanao #6.', image: '/assets/aistudio/6_42a3fb70.png' },
    { rankNumber: 7, isPosterCard: true, title: 'Regional & Indie Standouts: Mindanao', artist: 'Zild Benitez', genre: 'Mindanao · #7', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Mindanao #7.', image: '/assets/aistudio/7_b6a8f0f0.png' },
    { rankNumber: 8, isPosterCard: true, title: 'Regional & Indie Standouts: Mindanao', artist: 'Illest Morena', genre: 'Mindanao · #8', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Mindanao #8.', image: '/assets/aistudio/8_aaa907c0.png' },
    { rankNumber: 9, isPosterCard: true, title: 'Regional & Indie Standouts: Mindanao', artist: 'Hale', genre: 'Mindanao · #9', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Mindanao #9.', image: '/assets/aistudio/9_9485b23d.png' },
    { rankNumber: 10, isPosterCard: true, title: 'Regional & Indie Standouts: Mindanao', artist: 'Orange & Lemons', genre: 'Mindanao · #10', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Mindanao #10.', image: '/assets/aistudio/10_6dac8b15.png' },
    { rankNumber: 11, isPosterCard: true, title: 'Regional & Indie Standouts: Mindanao', artist: 'The Ridleys', genre: 'Mindanao · #11', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Mindanao #11.', image: '/assets/aistudio/11_dd7274d7.png' },
    { rankNumber: 12, isPosterCard: true, title: 'Regional & Indie Standouts: Mindanao', artist: 'The Itchyworms', genre: 'Mindanao · #12', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Mindanao #12.', image: '/assets/aistudio/12_f0260a88.png' },
    { rankNumber: 13, isPosterCard: true, title: 'Regional & Indie Standouts: Mindanao', artist: 'Blaster', genre: 'Mindanao · #13', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Mindanao #13.', image: '/assets/aistudio/13_7595a395.png' },
    { rankNumber: 14, isPosterCard: true, title: 'Regional & Indie Standouts: Mindanao', artist: 'Unique Salonga', genre: 'Mindanao · #14', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Mindanao #14.', image: '/assets/aistudio/14_a35a33e4.png' },
    { rankNumber: 15, isPosterCard: true, title: 'Regional & Indie Standouts: Mindanao', artist: "Any Name's Okay", genre: 'Mindanao · #15', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Mindanao #15.', image: '/assets/aistudio/15_8bb1855c.png' },
    { rankNumber: 16, isPosterCard: true, title: 'Regional & Indie Standouts: Mindanao', artist: 'Moonstar88', genre: 'Mindanao · #16', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Mindanao #16.', image: '/assets/aistudio/16_50d925c1.png' },
    { rankNumber: 17, isPosterCard: true, title: 'Regional & Indie Standouts: Mindanao', artist: 'juan karlos', genre: 'Mindanao · #17', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Mindanao #17.', image: '/assets/aistudio/17_7161415c.png' },
    { rankNumber: 18, isPosterCard: true, title: 'Regional & Indie Standouts: Mindanao', artist: 'ALLMO$T', genre: 'Mindanao · #18', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Mindanao #18.', image: '/assets/aistudio/18_eb851830.png' },
    { rankNumber: 19, isPosterCard: true, title: 'Regional & Indie Standouts: Mindanao', artist: 'Carmelle', genre: 'Mindanao · #19', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Mindanao #19.', image: '/assets/aistudio/19_e7b616bd.png' },
    { rankNumber: 20, isPosterCard: true, title: 'Regional & Indie Standouts: Mindanao', artist: 'Earl Agustin', genre: 'Mindanao · #20', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Mindanao #20.', image: '/assets/aistudio/20_8aa0c895.png' },
    { rankNumber: 21, isPosterCard: true, title: 'Regional & Indie Standouts: Mindanao', artist: 'HEY JUNE!', genre: 'Mindanao · #21', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Mindanao #21.', image: '/assets/aistudio/21_3363f35b.png' },
    { rankNumber: 22, isPosterCard: true, title: 'Regional & Indie Standouts: Mindanao', artist: 'Missing Filemon', genre: 'Mindanao · #22', tagline: 'OPM Encore 2026 — Regional & Indie Standouts: Mindanao #22.', image: '/assets/aistudio/22_b1b2aa10.png' }
  ]
};

const CATEGORY_CARDS_MAP: Record<string, OpmCardItem[]> = {
  'Regional & Indie Standouts': [
    { title: 'Tingin', artist: 'Cup of Joe', genre: 'Baguio Indie Pop', tagline: 'Cordillera hitmakers blending bright guitars with soaring romantic harmonies.', year: '2023', streams: '185M', image: getArtistAvatar('cup-of-joe', 'Cup of Joe', 'Group') },
    { title: 'Sine-Sine', artist: 'Missing Filemon', genre: 'Bisrock / Cebu', tagline: 'Beloved Cebuano rock storytellers who championed Visayan anthem writing.', year: '2003', streams: '28M', image: getArtistAvatar('missing-filemon', 'Missing Filemon', 'Group') },
    { title: 'Lahi Ra', artist: 'Jerika Teodorico', genre: 'Vispop / Cebu', tagline: 'Award-winning Cebuano singer-songwriter bringing Bisaya stories nationwide.', year: '2016', streams: '18M', image: getArtistAvatar('jerika-teodorico', 'Jerika Teodorico', 'Solo') },
    { title: 'HAHAHAHasula', artist: 'Kurt Fick', genre: 'Vispop / Cebu', tagline: 'Regional chart-topper behind one of the biggest Visayan viral anthems.', year: '2015', streams: '36M', image: getArtistAvatar('kurt-fick', 'Kurt Fick', 'Solo') },
    { title: 'Padaba Taka', artist: 'dwta', genre: 'Bicolano Indie Folk', tagline: 'Proud Bicolana singer-songwriter enchanting listeners with Bikol folk warmth.', year: '2023', streams: '52M', image: getArtistAvatar('dwta', 'dwta', 'Solo') },
    { title: 'Palagi', artist: 'TJ Monterde', genre: 'CDO Acoustic', tagline: 'Cagayan de Oro balladeer crafting timeless acoustic wedding vows.', year: '2023', streams: '160M', image: getArtistAvatar('tj-monterde', 'TJ Monterde', 'Solo') },
    { title: 'Pagsamo', artist: 'Arthur Nery', genre: 'CDO Soul / R&B', tagline: 'Mindanao vocal powerhouse with silky neo-soul and nocturnal melodies.', year: '2021', streams: '240M', image: getArtistAvatar('arthur-nery', 'Arthur Nery', 'Solo') },
    { title: 'Pahintulot', artist: 'Shirebound', genre: 'Indie Folk', tagline: 'Poetic Makata indie folk crafting tender heartfelt serenades.', year: '2017', streams: '78M', image: getArtistAvatar('shirebound', 'Shirebound', 'Group') },
    { title: 'Sa Hindi Pag-alala', artist: 'Munimuni', genre: 'Makata Pop', tagline: 'Flute-laced indie folk collective rooted in deep Filipino lyricism.', year: '2019', streams: '72M', image: getArtistAvatar('munimuni', 'Munimuni', 'Group') },
    { title: 'Parallel Universe', artist: 'Clara Benin', genre: 'Indie Folk', tagline: 'Intimate acoustic storyteller known for hushed ethereal harmonies.', year: '2023', streams: '48M', image: getArtistAvatar('clara-benin', 'Clara Benin', 'Solo') },
    { title: 'Aphrodite', artist: 'The Ridleys', genre: 'Indie Folk Rock', tagline: 'Cult-favorite Quezon City indie band delivering radiant love anthems.', year: '2019', streams: '64M', image: getArtistAvatar('the-ridleys', 'The Ridleys', 'Group') },
    { title: 'Ikot', artist: 'Over October', genre: 'Indie Pop Rock', tagline: 'Melodic indie quintet soundtracking sunlit drives and campus nights.', year: '2023', streams: '62M', image: getArtistAvatar('over-october', 'Over October', 'Group') },
    { title: 'Home', artist: 'Reese Lansangan', genre: 'Indie Folk', tagline: 'Whimsical acoustic songwriter celebrated across independent festival stages.', year: '2016', streams: '55M', image: getArtistAvatar('reese-lansangan', 'Reese Lansangan', 'Solo') },
    { title: 'Laro', artist: 'Autotelic', genre: 'Indie Rock', tagline: 'Infectious synth-driven Manila indie rock dance-floor favorites.', year: '2016', streams: '74M', image: getArtistAvatar('autotelic', 'Autotelic', 'Group') },
    { title: 'Fools', artist: 'The Ransom Collective', genre: 'Indie Folk', tagline: 'Wanderlust indie folk ensemble blending violin, banjo, and anthemic hooks.', year: '2014', streams: '44M', image: getArtistAvatar('the-ransom-collective', 'The Ransom Collective', 'Group') },
    { title: 'Yakap', artist: 'Any Name’s Okay', genre: 'Indie Pop', tagline: 'Youthful nostalgic indie band beloved at university and gig circuits.', year: '2022', streams: '34M', image: getArtistAvatar('any-name-s-okay', 'Any Name’s Okay', 'Group') },
    { title: 'June', artist: 'Oh, Flamingo!', genre: 'Math Indie Rock', tagline: 'Tight, dynamic Metro Manila indie rock quartet with bright guitar riffs.', year: '2015', streams: '22M', image: getArtistAvatar('oh-flamingo', 'Oh, Flamingo!', 'Group') },
    { title: 'Drunk', artist: 'Cheats', genre: 'Indie Rock', tagline: 'High-energy Philippine indie rock staple tearing up regional gigs.', year: '2015', streams: '26M', image: getArtistAvatar('cheats', 'Cheats', 'Group') },
    { title: 'ghosts', artist: 'Megumi Acorda', genre: 'Dream Pop', tagline: 'Hazy shoegaze and bedroom dream-pop standout from Manila.', year: '2018', streams: '14M', image: getArtistAvatar('megumi-acorda', 'Megumi Acorda', 'Solo') },
    { title: 'Hiwaga', artist: 'Syd Hartha', genre: 'Indie Folk', tagline: 'Vulnerable acoustic poet with piercing vocal intimacy.', year: '2021', streams: '29M', image: getArtistAvatar('syd-hartha', 'Syd Hartha', 'Solo') },
    { title: 'SOS', artist: 'Ena Mori', genre: 'Art Pop / Indie', tagline: 'Genre-bending avant-pop performer electrifying local and global showcases.', year: '2022', streams: '19M', image: getArtistAvatar('ena-mori', 'Ena Mori', 'Solo') },
    { title: 'Again', artist: 'Leanne and Naara', genre: 'Indie Soul', tagline: 'Lush vocal harmonies and R&B-tinged acoustic songwriting.', year: '2016', streams: '38M', image: getArtistAvatar('leanne-and-naara', 'Leanne and Naara', 'Group') },
    { title: 'Sisikat Ka Iha', artist: 'Bita and the Botflies', genre: 'Indie Art Rock', tagline: 'Theatrical, darkly witty indie rock band with gripping storytelling.', year: '2019', streams: '21M', image: getArtistAvatar('bita-and-the-botflies', 'Bita and the Botflies', 'Group') },
    { title: 'Kalapastangan', artist: 'fitterkarma', genre: 'Indie Alternative', tagline: 'Surging regional gig favorite commanding loud nationwide crowds.', year: '2024', streams: '84M', image: getArtistAvatar('fitterkarma', 'fitterkarma', 'Group') },
    { title: 'Palad', artist: 'Martti Franca', genre: 'Regional Soul / Pop', tagline: 'Southern Philippines songwriter blending acoustic craft with warm groove.', year: '2022', streams: '12M', image: getArtistAvatar('martti-franca', 'Martti Franca', 'Solo') }
  ],
  'Established Touring Artists': [
    { title: 'Jopay', artist: 'Mayonnaise', genre: 'Alt Rock · 56 Cities', tagline: 'Unstoppable Pinoy rock road warriors tearing across 56 cities nationwide.', year: '2004', streams: '390M', image: getArtistAvatar('mayonnaise', 'Mayonnaise', 'Group') },
    { title: 'Pinoy Ako', artist: 'Orange & Lemons', genre: 'Pop Rock · 55 Cities', tagline: 'Iconic retro-pop rock band touring 55 cities from Luzon to Mindanao.', year: '2005', streams: '320M', image: getArtistAvatar('orange-and-lemons', 'Orange & Lemons', 'Group') },
    { title: 'Jeepney', artist: 'Sponge Cola', genre: 'Arena Rock · 50 Cities', tagline: 'Stadium rock stalwarts uniting crowds across 50 Philippine cities.', year: '2004', streams: '340M', image: getArtistAvatar('sponge-cola', 'Sponge Cola', 'Group') },
    { title: 'Ikaw Lang', artist: 'NOBITA', genre: 'Pop Ballad · 49 Cities', tagline: 'Relentless touring balladeers lighting up 49 regional festival stages.', year: '2021', streams: '290M', image: getArtistAvatar('nobita', 'NOBITA', 'Group') },
    { title: 'Kung \'Di Rin Lang Ikaw', artist: 'December Avenue', genre: 'Alt Rock · 44 Cities', tagline: 'Record-breaking heartbreak rock giants with 44 cities on their tour map.', year: '2018', streams: '900M', image: getArtistAvatar('december-avenue', 'December Avenue', 'Group') },
    { title: 'Kundiman', artist: 'Silent Sanctuary', genre: 'String Rock · 40 Cities', tagline: 'Violin-and-cello rock veterans captivating 40 cities across the archipelago.', year: '2007', streams: '310M', image: getArtistAvatar('silent-sanctuary', 'Silent Sanctuary', 'Group') },
    { title: 'Hindi Tayo Pwede', artist: 'The Juans', genre: 'Pop Rock · 39 Cities', tagline: 'Acoustic-rock hugot favorites filling town plazas across 39 cities.', year: '2019', streams: '280M', image: getArtistAvatar('the-juans', 'The Juans', 'Group') },
    { title: 'High Grade', artist: 'Flow G', genre: 'Hip-Hop · 31 Cities', tagline: 'Heavyweight Pinoy rap headliner commanding 31 provincial arenas.', year: '2022', streams: '310M', image: getArtistAvatar('flow-g', 'Flow G', 'Solo') },
    { title: 'The Day You Said Goodnight', artist: 'Hale', genre: 'Alt Rock · 29 Cities', tagline: 'Noughties OPM rock legends still packing 29 cities nationwide.', year: '2005', streams: '260M', image: getArtistAvatar('hale', 'Hale', 'Group') },
    { title: 'Araw-Araw', artist: 'Ben&Ben', genre: 'Folk Pop · 28 Cities', tagline: 'Nine-piece folk phenomenon drawing massive sing-alongs in 28 cities.', year: '2019', streams: '420M', image: getArtistAvatar('ben-and-ben', 'Ben and Ben', 'Group') },
    { title: 'Pasilyo', artist: 'SunKissed Lola', genre: 'OPM Groove · 28 Cities', tagline: 'Olongapo-born chart juggernauts touring 28 Philippine cities.', year: '2023', streams: '250M', image: getArtistAvatar('sunkissed-lola', 'Sunkissed Lola', 'Group') },
    { title: 'Sandalan', artist: '6cyclemind', genre: 'Pop Rock · 26 Cities', tagline: 'Classic brotherhood rock band bringing timeless hits to 26 cities.', year: '2005', streams: '210M', image: getArtistAvatar('6cyclemind', '6cyclemind', 'Group') },
    { title: 'Picture Picture', artist: 'Tanya Markova', genre: 'Alt Pop Rock · 25 Cities', tagline: 'High-theatrics festival crowd favorites rocking 25 cities.', year: '2010', streams: '95M', image: getArtistAvatar('tanya-markova', 'Tanya Markova', 'Group') },
    { title: 'Mundo', artist: 'IV of Spades', genre: 'Funk Rock · 24 Cities', tagline: 'Psychedelic funk-rock trailblazers remembered across 24 tour stops.', year: '2018', streams: '380M', image: getArtistAvatar('iv-of-spades', 'IV of Spades', 'Group') },
    { title: 'Halaga', artist: 'Parokya ni Edgar', genre: 'Pinoy Rock · 23 Cities', tagline: 'Enduring icons of Pinoy rock comedy and camaraderie across 23 cities.', year: '1999', streams: '700M', image: getArtistAvatar('parokya-ni-edgar', 'Parokya Ni Edgar', 'Group') },
    { title: 'Alipin', artist: 'Shamrock', genre: 'Acoustic Rock · 23 Cities', tagline: 'Acoustic rock hitmakers serenading audiences across 23 cities.', year: '2005', streams: '185M', image: getArtistAvatar('shamrock', 'Shamrock', 'Group') },
    { title: 'Raining in Manila', artist: 'Lola Amour', genre: 'Brass Rock · 22 Cities', tagline: 'Horn-driven funk rock powerhouse igniting 22 cities nationwide.', year: '2023', streams: '230M', image: getArtistAvatar('lola-amour', 'Lola Amour', 'Group') },
    { title: 'Akin Ka Na Lang', artist: 'The Itchyworms', genre: 'Power Pop Rock · 20 Cities', tagline: 'Witty songwriting masters delivering crowd classics in 20 cities.', year: '2006', streams: '280M', image: getArtistAvatar('the-itchyworms', 'The Itchyworms', 'Group') },
    { title: 'Torete', artist: 'Moonstar88', genre: 'Alt Rock · 17 Cities', tagline: 'Generational Pinoy alt-rock staple singing across 17 cities.', year: '2000', streams: '240M', image: getArtistAvatar('moonstar88', 'Moonstar88', 'Group') },
    { title: 'Torpe', artist: 'Barbie Almalbis', genre: 'Alt Rock · 17 Cities', tagline: 'Trailblazing Filipina guitar-rock pioneer touring 17 cities.', year: '2006', streams: '140M', image: getArtistAvatar('barbie-almalbis', 'Barbie Almalbis', 'Solo') },
    { title: 'Magbalik', artist: 'Callalily', genre: 'Pop Rock · 16 Cities', tagline: 'Arena sing-along rock champions reaching 16 provincial stages.', year: '2006', streams: '430M', image: getArtistAvatar('callalily', 'Callalily', 'Group') },
    { title: 'Mahal Ko o Mahal Ako', artist: 'KZ Tandingan', genre: 'Soul Pop · 15 Cities', tagline: 'Mindanao-born Asia’s Soul Supreme dazzling 15 cities live.', year: '2014', streams: '290M', image: getArtistAvatar('kz-tandingan', 'KZ Tandingan', 'Solo') },
    { title: 'Antukin', artist: 'Rico Blanco', genre: 'OPM Rock Icon · 13 Cities', tagline: 'Legendary singer-producer headlining major regional stages.', year: '2008', streams: '230M', image: getArtistAvatar('rico-blanco', 'Rico Blanco', 'Solo') },
    { title: 'Narda', artist: 'Kamikazee', genre: 'Punk Rock · 12 Cities', tagline: 'Explosive live rock showmen shaking festival grounds nationwide.', year: '2006', streams: '500M', image: getArtistAvatar('kamikazee', 'Kamikazee', 'Group') },
    { title: 'Tadhana', artist: 'UDD', genre: 'Synth Indie · 12 Cities', tagline: 'Sophisticated electronic-indie pioneers beloved across every era.', year: '2012', streams: '320M', image: getArtistAvatar('udd', 'UDD', 'Group') }
  ],
  'Emerging Touring Artists': [
    { title: 'Pantropiko', artist: 'BINI', genre: 'P-Pop Phenomena', tagline: 'Nation’s Girl Group turning regional concerts into sold-out pop spectacles.', year: '2024', streams: '250M', image: getArtistAvatar('bini', 'BINI', 'Group') },
    { title: 'GENTO', artist: 'SB19', genre: 'P-Pop Trailblazers', tagline: 'Global P-Pop kings raising Philippine live production and touring standards.', year: '2023', streams: '215M', image: getArtistAvatar('sb19', 'SB19', 'Group') },
    { title: 'Uhaw', artist: 'Dilaw', genre: 'Alt Rock · 27 Cities', tagline: 'Baguio breakout rock force roaring across 27 cities in record time.', year: '2023', streams: '220M', image: getArtistAvatar('dilaw', 'Dilaw', 'Group') },
    { title: 'Ako Naman Muna', artist: 'Angela Ken', genre: 'Acoustic Pop · 25 Cities', tagline: 'Heartfelt Gen-Z acoustic songwriter already touring 25 cities nationwide.', year: '2021', streams: '145M', image: getArtistAvatar('angela-ken', 'Angela Ken', 'Solo') },
    { title: 'Sa Bawat Sandali', artist: 'Amiel Sol', genre: 'Romantic Pop · 25 Cities', tagline: 'Fast-rising OPM crooner serenading audiences across 25 cities.', year: '2024', streams: '170M', image: getArtistAvatar('amiel-sol', 'Amiel Sol', 'Solo') },
    { title: 'Leonora', artist: 'Sugarcane', genre: 'Folk Pop · 24 Cities', tagline: 'Six-piece acoustic storytellers expanding quickly to 24 regional stops.', year: '2023', streams: '150M', image: getArtistAvatar('sugarcane', 'Sugarcane', 'Group') },
    { title: 'Lasik', artist: 'HEY JUNE!', genre: 'Alt Pop Rock · 22 Cities', tagline: 'Energetic youth band sweeping campus and provincial stages in 22 cities.', year: '2023', streams: '68M', image: getArtistAvatar('hey-june', 'HEY JUNE!', 'Group') },
    { title: 'Sining', artist: 'Dionela', genre: 'Modern R&B · 15 Cities', tagline: 'Chart-shattering R&B wordsmith taking soulful grooves across 15 cities.', year: '2024', streams: '290M', image: getArtistAvatar('dionela', 'Dionela', 'Solo') },
    { title: 'Pa-Umaga', artist: 'Al James', genre: 'Pinoy Hip-Hop · 17 Cities', tagline: 'Laid-back urban rap hitmaker drawing packed crowds in 17 cities.', year: '2018', streams: '280M', image: getArtistAvatar('al-james', 'Al James', 'Solo') },
    { title: 'Oh, Giliw', artist: 'Magnus Haven', genre: 'Pop Rock · 14 Cities', tagline: 'Melodic rock newcomers climbing festival bills across 14 cities.', year: '2019', streams: '135M', image: getArtistAvatar('magnus-haven', 'Magnus Haven', 'Group') },
    { title: 'Ikaw Lang', artist: 'Kiyo', genre: 'Lo-Fi Hip-Hop · 13 Cities', tagline: 'Youth rap poet turning intimate tracks into 13-city sing-alongs.', year: '2019', streams: '210M', image: getArtistAvatar('kiyo', 'Kiyo', 'Solo') },
    { title: 'RomCom', artist: 'Rob Deniel', genre: 'Retro Pop · 13 Cities', tagline: 'Vintage-styled young crooner winning over 13 regional concert crowds.', year: '2023', streams: '110M', image: getArtistAvatar('rob-deniel', 'Rob Deniel', 'Solo') },
    { title: 'Pelikula', artist: 'Janine Teñoso', genre: 'Acoustic Pop · 12 Cities', tagline: 'Cinematic soundtrack darling touring 12 cities across the country.', year: '2021', streams: '98M', image: getArtistAvatar('janine-te-oso', 'Janine Teñoso', 'Solo') },
    { title: 'Tibok', artist: 'Earl Agustin', genre: 'OPM Soul · 10 Cities', tagline: 'Smooth romantic retro-soul newcomer breaking out across 10 cities.', year: '2024', streams: '130M', image: getArtistAvatar('earl-agustin', 'Earl Agustin', 'Solo') },
    { title: 'Saan?', artist: 'Maki', genre: 'Indie Pop · 9 Cities', tagline: 'Colorful pop-folk storyteller surging across streaming and live tours.', year: '2023', streams: '190M', image: getArtistAvatar('maki', 'Maki', 'Solo') },
    { title: 'Pano', artist: 'Zack Tabudlo', genre: 'Pop / R&B · 9 Cities', tagline: 'Young pop sensation bringing arena-sized heartbreak hits nationwide.', year: '2021', streams: '480M', image: getArtistAvatar('zack-tabudlo', 'Zack Tabudlo', 'Solo') },
    { title: 'Medisina', artist: 'Zild Benitez', genre: 'Alt Rock · 9 Cities', tagline: 'Fearless solo auteur bringing electric punk-rock sets to 9 cities.', year: '2022', streams: '75M', image: getArtistAvatar('zild-benitez', 'Zild Benitez', 'Solo') },
    { title: 'G22', artist: 'G22', genre: 'P-Pop · 9 Cities', tagline: 'Female Alpha vocal trio lighting up 9 cities with fierce choreography.', year: '2023', streams: '42M', image: getArtistAvatar('g22', 'G22', 'Group') },
    { title: 'Mahika', artist: 'Adie', genre: 'Acoustic Pop · 7 Cities', tagline: 'Gentle romantic hitmaker commanding massive provincial festival crowds.', year: '2022', streams: '230M', image: getArtistAvatar('adie', 'Adie', 'Solo') },
    { title: 'ERE', artist: 'Juan Karlos Labajo', genre: 'Blues Rock · 7 Cities', tagline: 'Global Spotify PH record-breaker electrifying live concert stages.', year: '2023', streams: '350M', image: getArtistAvatar('juan-karlos-labajo', 'Juan Karlos Labajo', 'Solo') },
    { title: 'Walang Alam', artist: 'Hev Abi', genre: 'Pinoy Hip-Hop', tagline: 'Manila street-rap phenomenon reshaping modern Pinoy hip-hop.', year: '2023', streams: '240M', image: getArtistAvatar('hev-abi', 'Hev Abi', 'Solo') },
    { title: '711', artist: 'TONEEJAY', genre: 'Acoustic Folk', tagline: 'Heartwarming breakout singer behind one of OPM’s purest modern hits.', year: '2023', streams: '140M', image: getArtistAvatar('toneejay', 'TONEEJAY', 'Solo') },
    { title: 'Maharani', artist: 'Alamat', genre: 'Neo-Cultural P-Pop', tagline: 'Multilingual P-Pop group weaving regional Philippine pride on tour.', year: '2022', streams: '55M', image: getArtistAvatar('alamat', 'Alamat', 'Group') },
    { title: 'An Art Gallery', artist: 'mrld', genre: 'Bedroom Pop', tagline: 'Cebuana singer-songwriter captivating millions with tender melodies.', year: '2021', streams: '210M', image: getArtistAvatar('mrld', 'mrld', 'Solo') },
    { title: 'Blah Blah', artist: 'KAIA', genre: 'P-Pop Girl Group', tagline: 'Dynamic dance-pop performers bringing fresh P-Pop energy on tour.', year: '2023', streams: '24M', image: getArtistAvatar('kaia', 'KAIA', 'Group') }
  ]
};

interface ScoringRow {
  label: string;
  score: string;
}

interface TieBreakerRow {
  step: string;
  rule: string;
}

interface LevelDefinitionRow {
  level: string;
  description: string;
}

interface RankingCriterion {
  number: string;
  title: string;
  weight: string;
  summary?: string;
  categoryNotes?: string[];
  measuresTitle?: string;
  measures?: string[];
  scoringHeader?: string;
  scoringRows?: ScoringRow[];
  tieBreakerTitle?: string;
  tieBreakers?: TieBreakerRow[];
  levelRows?: LevelDefinitionRow[];
  icon: 'streams' | 'craft' | 'stage' | 'cultural' | 'accolades';
}

const SELECTION_CRITERIA: RankingCriterion[] = [
  {
    number: '01',
    title: 'Performance Activity',
    weight: '01 of 06',
    measuresTitle: 'Measures:',
    measures: [
      'Number of public performances in the last 12 months',
      'Number of festivals and concerts',
      'Number of mall, campus, and bar performances'
    ],
    scoringHeader: 'No. of Public Performances (Past 12 Months)',
    scoringRows: [
      { label: '10–14', score: '1' },
      { label: '15–24', score: '2' },
      { label: '25–39', score: '3' },
      { label: '40–59', score: '4' },
      { label: '60+', score: '5' }
    ],
    icon: 'streams'
  },
  {
    number: '02',
    title: 'Geographic Reach',
    weight: '02 of 06',
    measuresTitle: 'Measures:',
    measures: [
      'Number of cities performed in',
      'Number of provinces performed in',
      'Number of regions performed in'
    ],
    scoringHeader: 'Regions Performed In (Past 12 Months)',
    scoringRows: [
      { label: '1 region', score: '1' },
      { label: '2 regions', score: '2' },
      { label: '3 regions', score: '3' },
      { label: '4 regions', score: '4' },
      { label: '5+ regions', score: '5' }
    ],
    icon: 'stage'
  },
  {
    number: '03',
    title: 'Performance Diversity',
    weight: '03 of 06',
    measuresTitle: 'Measures / Event Types:',
    measures: [
      'Festivals',
      'Campus events',
      'Mall shows',
      'Bars and music venues',
      'LGU events',
      'Tourism events'
    ],
    scoringHeader: 'No. of Event Types (Past 12 Months)',
    scoringRows: [
      { label: '1', score: '1' },
      { label: '2', score: '2' },
      { label: '3', score: '3' },
      { label: '4', score: '4' },
      { label: '5+', score: '5' }
    ],
    icon: 'craft'
  },
  {
    number: '04',
    title: 'Audience Pull',
    weight: '04 of 06',
    measuresTitle: 'Measures:',
    measures: [
      'Event reactions',
      'Event comments',
      'Event shares',
      'User-generated content',
      'Sold-out announcements',
      'Repeat invitations from organizers',
      'Social media mentions related to performances'
    ],
    scoringHeader: 'Engagement Level',
    scoringRows: [
      { label: 'Very Low', score: '1' },
      { label: 'Low', score: '2' },
      { label: 'Moderate', score: '3' },
      { label: 'High', score: '4' },
      { label: 'Very High', score: '5' }
    ],
    icon: 'cultural'
  },
  {
    number: '05',
    title: 'Fanbase Strength & Momentum',
    weight: '05 of 06',
    measuresTitle: 'Measures:',
    measures: ['Number of followers on Facebook'],
    scoringHeader: 'Audience Base',
    scoringRows: [
      { label: 'Small and Declining (0–73,400)', score: '1' },
      { label: 'Small but Stable (73,401–194,000)', score: '2' },
      { label: 'Moderate and Stable (194,001–377,400)', score: '3' },
      { label: 'Large and Growing (377,401–1,200,000)', score: '4' },
      { label: 'Very Large and Active (1,200,001–6,300,000)', score: '5' }
    ],
    icon: 'streams'
  },
  {
    number: '06',
    title: 'Live Activity Sustainability',
    weight: '06 of 06',
    measuresTitle: 'Measures:',
    measures: [
      'Number of active months in the last 12 months',
      'Consecutive months with performances',
      'Consistency of appearances throughout the year'
    ],
    scoringHeader: 'Active Months with at Least 1 Performance',
    scoringRows: [
      { label: '2–3 months', score: '1' },
      { label: '4–5 months', score: '2' },
      { label: '6–7 months', score: '3' },
      { label: '8–10 months', score: '4' },
      { label: '11–12 months', score: '5' }
    ],
    icon: 'accolades'
  }
];

const RANK_CALCULATION_STEPS: RankingCriterion[] = [
  {
    number: '01',
    title: 'Calculating the Rank',
    weight: '01 of 03',
    categoryNotes: [
      'For each artist, sum up the scores for all the six dimensions.',
      'The one with the highest score is rank 1, the second highest score is rank 2, and so on.'
    ],
    tieBreakerTitle: 'Tie-Breaker Rule (If two artists have the same score):',
    tieBreakers: [
      { step: 'Tie-Breaker 1', rule: 'Higher Facebook following wins.' },
      { step: 'Tie-Breaker 2', rule: 'Higher Performance Activity score wins.' },
      { step: 'Tie-Breaker 3', rule: 'Higher Geographic Reach score wins.' },
      { step: 'Tie-Breaker 4', rule: 'Higher Sustainability score wins.' },
      { step: 'Tie-Breaker 5', rule: 'Higher total streams wins.' }
    ],
    icon: 'craft'
  },
  {
    number: '02',
    title: 'Minimum Eligibility Criteria',
    weight: '02 of 03',
    categoryNotes: [
      'Performed publicly at least 10 times in the last 12 months; OR',
      'Participated in at least 3 major events, festivals, concerts, or ticketed shows in the last 12 months.'
    ],
    icon: 'streams'
  },
  {
    number: '03',
    title: 'Engagement Level',
    weight: '03 of 03',
    levelRows: [
      { level: 'Very Low', description: 'no repeat bookings at all' },
      { level: 'Low', description: 'no repeat bookings but with some activities' },
      { level: 'Moderate', description: 'with some activities and repeat bookings' },
      { level: 'High', description: 'with frequent invitations' },
      { level: 'Very High', description: 'sold-out shows, repeat demand' }
    ],
    icon: 'cultural'
  }
];

const PRELOAD_REGIONAL_TABS: readonly RegionalTabId[] = [
  'North Luzon',
  'South Luzon',
  'Visayas',
  'Mindanao',
];

function getVisibleRegionalCardsForRegion(
  region: RegionalTabId,
  nowMs: number
): OpmCardItem[] {
  const rawRegionalCards = REGIONAL_INDIE_CARDS_MAP[region] || [];

  if (region === 'South Luzon') {
    if (nowMs < SOUTH_LUZON_WAVE_1_UNLOCK_MS) return [];
    if (nowMs < SOUTH_LUZON_WAVE_2_UNLOCK_MS) {
      return rawRegionalCards.filter((card) => {
        const rank = card.rankNumber ?? 0;
        return rank >= 16 && rank <= 25;
      });
    }
    return rawRegionalCards;
  }

  if (region === 'Visayas') {
    if (nowMs < VISAYAS_WAVE_2_UNLOCK_MS) {
      return rawRegionalCards.filter((card) => {
        const rank = card.rankNumber ?? 0;
        return rank >= 16 && rank <= 25;
      });
    }
    return rawRegionalCards;
  }

  if (region === 'Mindanao') {
    if (nowMs < MINDANAO_WAVE_2_UNLOCK_MS) {
      return rawRegionalCards.filter((card) => {
        const rank = card.rankNumber ?? 0;
        return rank >= 16 && rank <= 25;
      });
    }
    return rawRegionalCards;
  }

  return rawRegionalCards;
}

export function preloadRegionImages(
  region: RegionalTabId,
  highPriority = true,
  nowMs = Date.now()
): void {
  if (isRegionalTabCurrentlyLocked(region, nowMs)) return;
  const visibleCards = getVisibleRegionalCardsForRegion(region, nowMs);
  if (visibleCards.length === 0) return;
  preloadImageBatch(
    visibleCards.map((card) => card.image),
    highPriority
  );
}

export function preloadOpmEncoreImages(): void {
  const nowMs = Date.now();

  // Prioritize the 3 main OPM Encore category covers first
  preloadImageBatch(
    CATEGORY_CARDS_META.map((cat) => cat.coverImage),
    true
  );

  // Collect unlocked regional poster cards for North Luzon, South Luzon, and Visayas
  const unlockedLists = PRELOAD_REGIONAL_TABS.filter(
    (region) => !isRegionalTabCurrentlyLocked(region, nowMs)
  ).map((region) => getVisibleRegionalCardsForRegion(region, nowMs));

  if (unlockedLists.length === 0) return;

  const maxLen = Math.max(...unlockedLists.map((list) => list.length));
  const topPriorityUrls: string[] = [];
  const remainingUrls: string[] = [];

  // Interleave top 10 cards across all 3 regions first so every tab's first screenful paints immediately
  for (let i = 0; i < maxLen; i += 1) {
    for (const list of unlockedLists) {
      const card = list[i];
      if (!card?.image) continue;
      if (i < 10) {
        topPriorityUrls.push(card.image);
      } else {
        remainingUrls.push(card.image);
      }
    }
  }

  if (topPriorityUrls.length > 0) {
    preloadImageBatch(topPriorityUrls, false);
  }
  if (remainingUrls.length > 0) {
    preloadImageBatch(remainingUrls, false);
  }
}

interface PosterImageProps {
  src: string;
  alt: string;
  className?: string;
  fetchPriority?: 'high' | 'low' | 'auto';
}

const PosterImage: React.FC<PosterImageProps> = ({
  src,
  alt,
  className = '',
  fetchPriority = 'auto',
}) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const wasPreloadedRef = useRef<boolean>(isImagePreloaded(src));
  const [isLoaded, setIsLoaded] = useState<boolean>(() => isImagePreloaded(src));

  useLayoutEffect(() => {
    const preloaded = isImagePreloaded(src);
    wasPreloadedRef.current = preloaded;

    if (preloaded) {
      setIsLoaded(true);
      return;
    }

    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      markImageLoaded(src);
      setIsLoaded(true);
    } else {
      setIsLoaded(false);
    }
  }, [src]);

  return (
    <>
      {!isLoaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-br from-neutral-800/95 via-neutral-900 to-neutral-950"
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="eager"
        decoding="async"
        fetchPriority={fetchPriority}
        onLoad={() => {
          markImageLoaded(src);
          setIsLoaded(true);
        }}
        onError={() => {
          setIsLoaded(true);
        }}
        className={`${className} ${
          wasPreloadedRef.current ? 'opacity-100' : isLoaded ? 'opacity-100 transition-opacity duration-200' : 'opacity-0'
        }`}
      />
    </>
  );
};

export const CardSwapPage: React.FC<CardSwapPageProps> = ({ isActivePage = true }) => {
  const rotatingTextRef = useRef<RotatingTextRef>(null);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | null>(null);
  const [activeRegionalTab, setActiveRegionalTab] = useState<RegionalTabId>(DEFAULT_REGIONAL_TAB);
  const [hoveredCategory, setHoveredCategory] = useState<CategoryId | null>(null);
  const [artistViewMode, setArtistViewMode] = useState<'carousel' | 'grid'>('grid');
  const [currentIndex, setCurrentIndex] = useState(0); // TOP 01 starts centered by default
  const [isArtistCardsScattered, setIsArtistCardsScattered] = useState(false);
  const artistScatterTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Opening transition:
  // 1. First fade in glassmorphism overlay upon viewing page
  // 2. After 0.5s, fade in collected cards in the center
  // 3. After 1.0s hold, start scattering cards outward while header fades in
  const containerRef = useRef<HTMLDivElement>(null);
  const [sequencePhase, setSequencePhase] = useState<'idle' | 'glass' | 'collected' | 'scattered'>('idle');
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Pop-up card modal state ('measurement' | 'rank' | null), opened on button click
  const [activeInfoModal, setActiveInfoModal] = useState<'measurement' | 'rank' | null>(null);
  const [criteriaIndex, setCriteriaIndex] = useState(0);

  // Track viewport width to scale the 3D cover-flow carousel cleanly on mobile devices
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1024
  );

  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const [categoryMobileIndex, setCategoryMobileIndex] = useState(0);

  const isXxsScreen = viewportWidth < 360;
  const isXsScreen = viewportWidth < 400;
  const isSmScreen = viewportWidth < 640;
  const isBelowMd = viewportWidth < 768;
  const carouselCardWidth = isXxsScreen ? 152 : isXsScreen ? 170 : isSmScreen ? 196 : 280;
  const carouselCardHeight = isXxsScreen ? 236 : isXsScreen ? 264 : isSmScreen ? 304 : 420;
  const mobileCatCardWidth = isXxsScreen ? 176 : isXsScreen ? 192 : isSmScreen ? 216 : 240;
  const mobileCatCardHeight = Math.round(mobileCatCardWidth * 1.25);
  const mobileCatSpacing = isXxsScreen ? 58 : isXsScreen ? 68 : isSmScreen ? 82 : 110;

  const mobileCenteredCategory =
    selectedCategory === null && isBelowMd
      ? CATEGORY_CARDS_META[categoryMobileIndex]?.id
      : undefined;
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    const syncClock = () => setNowMs(Date.now());

    const interval = setInterval(syncClock, 15000);
    window.addEventListener('focus', syncClock);
    document.addEventListener('visibilitychange', syncClock);

    const upcomingMs = [
      SOUTH_LUZON_WAVE_1_UNLOCK_MS,
      SOUTH_LUZON_WAVE_2_UNLOCK_MS,
      VISAYAS_WAVE_2_UNLOCK_MS,
      MINDANAO_WAVE_2_UNLOCK_MS,
      ...Object.values(CATEGORY_RELEASE_DATES)
        .map((schedule) => schedule?.unlockMs)
        .filter((ms): ms is number => typeof ms === 'number'),
    ]
      .filter((ms) => ms > nowMs)
      .sort((a, b) => a - b)[0];

    let exactTimer: ReturnType<typeof setTimeout> | undefined;
    if (upcomingMs !== undefined) {
      const delayMs = upcomingMs - Date.now() + 25;
      if (delayMs > 0 && delayMs <= 2_147_483_647) {
        exactTimer = setTimeout(syncClock, delayMs);
      }
    }

    return () => {
      clearInterval(interval);
      if (exactTimer) clearTimeout(exactTimer);
      window.removeEventListener('focus', syncClock);
      document.removeEventListener('visibilitychange', syncClock);
    };
  }, [nowMs]);

  const activeCategoryKey: CategoryId =
    selectedCategory || hoveredCategory || mobileCenteredCategory || DEFAULT_CATEGORY;
  const releaseSchedule = selectedCategory ? CATEGORY_RELEASE_DATES[selectedCategory] : undefined;
  const scheduledReleaseDate =
    releaseSchedule && nowMs < releaseSchedule.unlockMs ? releaseSchedule.label : undefined;
  const isRegionalTabLocked =
    selectedCategory === 'Regional & Indie Standouts' &&
    !scheduledReleaseDate &&
    isRegionalTabCurrentlyLocked(activeRegionalTab, nowMs);
  const visibleRegionalCards = getVisibleRegionalCardsForRegion(activeRegionalTab, nowMs);
  const cards =
    selectedCategory === 'Regional & Indie Standouts'
      ? visibleRegionalCards
      : CATEGORY_CARDS_MAP[activeCategoryKey] || CATEGORY_CARDS_MAP[DEFAULT_CATEGORY];
  const hasPosterCards = cards.some((card) => card.isPosterCard);
  const activeCarouselCardWidth = hasPosterCards
    ? (isXxsScreen ? 176 : isXsScreen ? 200 : isSmScreen ? 232 : 320)
    : carouselCardWidth;
  const activeCarouselCardHeight = hasPosterCards
    ? Math.round(activeCarouselCardWidth * 1.25)
    : carouselCardHeight;
  const firstRankNumber = cards[0]?.rankNumber ?? 1;
  const lastRankNumber = cards[cards.length - 1]?.rankNumber ?? cards.length;
  const viewAllButtonLabel =
    firstRankNumber > 1 || lastRankNumber !== cards.length
      ? `VIEW ALL ${firstRankNumber}–${lastRankNumber}`
      : `VIEW ALL ${cards.length}`;
  const safeCurrentIndex = cards.length > 0 ? Math.min(currentIndex, cards.length - 1) : 0;
  const activeCard = cards[safeCurrentIndex];
  const activeCategoryCover =
    CATEGORY_CARDS_META.find((cat) => cat.id === activeCategoryKey)?.coverImage ?? '';
  const backdropReflectionImage =
    selectedCategory === null || Boolean(scheduledReleaseDate) || isRegionalTabLocked || !activeCard
      ? activeCategoryCover
      : activeCard.image;

  // Trigger opening transition when user is on the whole page of the second page
  useEffect(() => {
    if (!containerRef.current) return;

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if ((entry.isIntersecting && entry.intersectionRatio >= 0.75) || (isActivePage && entry.intersectionRatio >= 0.5)) {
          setSequencePhase((prev) => {
            if (prev === 'idle') return 'glass';
            return prev;
          });
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, {
      threshold: [0.5, 0.65, 0.75, 0.85, 0.95, 1.0],
    });

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, [isActivePage]);

  // Fallback trigger when activePage becomes true
  useEffect(() => {
    if (isActivePage && sequencePhase === 'idle') {
      setSequencePhase('glass');
    }
  }, [isActivePage, sequencePhase]);

  // Stepwise opening animation:
  // 'glass' -> (0.5s) -> 'collected' -> (1.0s hold) -> 'scattered'
  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);

    if (sequencePhase === 'glass') {
      timerRef.current = setTimeout(() => {
        setSequencePhase('collected');
      }, 500);
    } else if (sequencePhase === 'collected') {
      timerRef.current = setTimeout(() => {
        setSequencePhase('scattered');
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [sequencePhase]);

  const isGlassVisible = sequencePhase !== 'idle';
  const isCardsVisible = sequencePhase === 'collected' || sequencePhase === 'scattered';
  const isScattered = sequencePhase === 'scattered';

  // Ensure OPM Encore covers + regional North Luzon, South Luzon, and Visayas images preload automatically
  useEffect(() => {
    if (isGlassVisible || isActivePage) {
      preloadOpmEncoreImages();
    }
  }, [isGlassVisible, isActivePage]);

  // Boost currently viewed category / regional tab images to the front of the preload queue
  useEffect(() => {
    if (selectedCategory === 'Regional & Indie Standouts' && !scheduledReleaseDate && !isRegionalTabLocked) {
      preloadImageBatch(
        cards.map((card) => card.image),
        true
      );
    }
  }, [selectedCategory, activeRegionalTab, scheduledReleaseDate, isRegionalTabLocked, cards]);

  // Prioritize active and neighboring carousel cards when browsing 3D carousel
  useEffect(() => {
    if (selectedCategory === null || artistViewMode !== 'carousel' || cards.length === 0) return;
    const priorityImages: string[] = [];
    for (let offset = -2; offset <= 2; offset += 1) {
      const idx = ((safeCurrentIndex + offset) % cards.length + cards.length) % cards.length;
      const img = cards[idx]?.image;
      if (img) priorityImages.push(img);
    }
    preloadImageBatch(priorityImages, true);
  }, [selectedCategory, artistViewMode, safeCurrentIndex, cards]);

  useEffect(() => {
    if (isActivePage) {
      setSelectedCategory(null);
      setActiveRegionalTab(DEFAULT_REGIONAL_TAB);
      setHoveredCategory(null);
      setArtistViewMode('grid');
      setCurrentIndex(0);
      setCategoryMobileIndex(0);
      setIsArtistCardsScattered(false);
      rotatingTextRef.current?.reset?.();
    } else {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (artistScatterTimerRef.current) clearTimeout(artistScatterTimerRef.current);
      setSequencePhase('idle');
      setSelectedCategory(null);
      setActiveRegionalTab(DEFAULT_REGIONAL_TAB);
      setHoveredCategory(null);
      setArtistViewMode('grid');
      setCategoryMobileIndex(0);
      setIsArtistCardsScattered(false);
      setActiveInfoModal(null);
    }
  }, [isActivePage]);

  // Show the first card centered in its original position, then slide/scatter other cards left & right
  useEffect(() => {
    if (artistScatterTimerRef.current) clearTimeout(artistScatterTimerRef.current);

    if (selectedCategory !== null && artistViewMode === 'carousel') {
      setIsArtistCardsScattered(false);
      artistScatterTimerRef.current = setTimeout(() => {
        setIsArtistCardsScattered(true);
      }, 480);
    } else {
      setIsArtistCardsScattered(false);
    }

    return () => {
      if (artistScatterTimerRef.current) clearTimeout(artistScatterTimerRef.current);
    };
  }, [selectedCategory, activeRegionalTab, artistViewMode]);

  const handleOpenCategory = (category: CategoryId) => {
    setIsArtistCardsScattered(false);
    setSelectedCategory(category);
    if (category === 'Regional & Indie Standouts') {
      setActiveRegionalTab(DEFAULT_REGIONAL_TAB);
    }
    setHoveredCategory(null);
    setArtistViewMode('grid');
    setCurrentIndex(0);
  };

  const handleBackToCategories = () => {
    setIsArtistCardsScattered(false);
    setSelectedCategory(null);
    setActiveRegionalTab(DEFAULT_REGIONAL_TAB);
    setArtistViewMode('grid');
    setCurrentIndex(0);
  };

  const handleRegionalTabSelect = (region: RegionalTabId) => {
    if (region === activeRegionalTab) return;
    setIsArtistCardsScattered(false);
    setActiveRegionalTab(region);
    setCurrentIndex(0);
  };

  const handleCardClick = (index: number) => {
    setCurrentIndex(index);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  };

  const handleCategoryPrev = () => {
    setCategoryMobileIndex((prev) => (prev - 1 + CATEGORY_CARDS_META.length) % CATEGORY_CARDS_META.length);
  };

  const handleCategoryNext = () => {
    setCategoryMobileIndex((prev) => (prev + 1) % CATEGORY_CARDS_META.length);
  };

  // Drag / Swipe handling to roll cards left and right
  const dragStartRef = useRef<number | null>(null);
  const categoryDragStartRef = useRef<number | null>(null);

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartRef.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartRef.current === null) return;
    const diffX = e.clientX - dragStartRef.current;
    dragStartRef.current = null;

    if (diffX < -40) {
      // Swiped Left -> Advance to next card (rolls in from the right)
      handleNext();
    } else if (diffX > 40) {
      // Swiped Right -> Go back to previous card
      handlePrev();
    }
  };

  const handleCategoryPointerDown = (e: React.PointerEvent) => {
    categoryDragStartRef.current = e.clientX;
  };

  const handleCategoryPointerUp = (e: React.PointerEvent) => {
    if (categoryDragStartRef.current === null) return;
    const diffX = e.clientX - categoryDragStartRef.current;
    categoryDragStartRef.current = null;

    if (diffX < -40) {
      handleCategoryNext();
    } else if (diffX > 40) {
      handleCategoryPrev();
    }
  };

  return (
    <div 
      id="card-swap-container"
      ref={containerRef}
      className="w-full min-h-[100dvh] relative flex flex-col items-center justify-between p-3 sm:p-5 overflow-hidden select-none bg-transparent"
    >
      {/* Glassmorphism background inset with dynamic centered card reflection */}
      <div className={`absolute inset-[8px] sm:inset-[18px] rounded-[12px] overflow-hidden border border-white/30 shadow-[inset_0_0_100px_rgba(255,255,255,0.2)] pointer-events-none z-0 transition-[transform,opacity] duration-700 ease-out will-change-[transform,opacity] ${
        isGlassVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.98]'
      }`}>
        {/* Dynamic artwork reflection - subtle blur so the image is clearly visible through the glass */}
        <img
          key={backdropReflectionImage}
          src={backdropReflectionImage}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover scale-105 blur-md opacity-60 transition-opacity duration-700 ease-out"
        />
        {/* Light glass surface overlay & soft gradient scrims */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/30" />
      </div>

      {/* Ambient glass reflection highlights */}
      <div className={`absolute top-10 left-10 w-[240px] h-[240px] sm:w-[500px] sm:h-[500px] bg-white/15 rounded-full blur-3xl pointer-events-none z-0 transition-opacity duration-700 ease-out ${
        isGlassVisible ? 'opacity-100' : 'opacity-0'
      }`} />
      <div className={`absolute bottom-10 right-10 w-[240px] h-[240px] sm:w-[500px] sm:h-[500px] bg-white/10 rounded-full blur-3xl pointer-events-none z-0 transition-opacity duration-700 ease-out ${
        isGlassVisible ? 'opacity-100' : 'opacity-0'
      }`} />

      {/* Main Header Area - opening fade in transition when cards scatter */}
      <div className={`relative z-10 flex flex-col items-center text-center w-full max-w-7xl mx-auto pt-14 sm:pt-18 px-2 sm:px-4 transition-all duration-1000 ease-out ${
        isScattered
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 -translate-y-8 pointer-events-none'
      }`}>
        {selectedCategory === null ? (
          <>
            <h2 className="text-xl sm:text-[34px] md:text-[40px] lg:text-[48px] font-black tracking-tight text-white font-display drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)] uppercase flex flex-wrap items-center justify-center gap-2 sm:gap-3 leading-tight px-1">
              <span>TOP ARTIST PER</span>
              <RotatingText
                ref={rotatingTextRef}
                texts={ROTATING_CATEGORIES}
                effect="flip"
                direction="up"
                loop={false}
                auto={isScattered}
                highlight={true}
                highlightColor="#f97316"
                style={{ color: '#ffffff' }}
                rotationInterval={1800}
                staggerDuration={0.02}
                staggerFrom="first"
                splitBy="characters"
                elementLevelClassName="text-white font-black font-display tracking-tight"
                mainClassName="inline-flex items-center justify-center max-w-full text-white font-black font-display text-lg sm:text-[34px] md:text-[40px] lg:text-[48px] leading-tight tracking-tight uppercase shadow-[0_0_24px_rgba(249,115,22,0.75)] border border-orange-400 rounded-xl px-2.5 sm:px-3.5 py-0.5"
              />
            </h2>

            <p className="text-sm sm:text-base lg:text-lg text-white/90 max-w-3xl mt-3 font-normal drop-shadow-md leading-relaxed text-balance">
              Explore the diverse talents of Filipino artists, from nationally recognized headliners to emerging regional and independent performers.
            </p>

            {/* Research Measurement & Rank Calculation Actions */}
            <div className="flex items-center justify-center flex-wrap gap-2 sm:gap-3 mt-3 sm:mt-4 px-2">
              <button
                type="button"
                onClick={() => {
                  setCriteriaIndex(0);
                  setActiveInfoModal('measurement');
                }}
                className="px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer border bg-white/10 hover:bg-white text-white hover:text-slate-950 border-white/30"
                title="View research measurement"
              >
                RESEARCH MEASUREMENT
              </button>

              <button
                type="button"
                onClick={() => {
                  setCriteriaIndex(0);
                  setActiveInfoModal('rank');
                }}
                className="px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer border bg-white/10 hover:bg-white text-white hover:text-slate-950 border-white/30"
                title="View rank calculation"
              >
                RANK CALCULATION
              </button>
            </div>
          </>
        ) : (
          <>
            <h2 className="text-lg sm:text-[34px] md:text-[40px] lg:text-[48px] font-black tracking-tight text-white font-display drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)] uppercase leading-tight">
              {selectedCategory}
            </h2>

            {/* Category Navigation & View Controls */}
            <div className="flex items-center justify-center flex-wrap gap-1.5 sm:gap-3 mt-2.5 sm:mt-4 px-1 sm:px-2">
              <button
                type="button"
                onClick={handleBackToCategories}
                className="px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer border bg-white text-slate-950 hover:bg-orange-500 hover:text-white border-white hover:border-orange-500 shadow-md whitespace-nowrap"
              >
                ALL CATEGORIES
              </button>

              <button
                type="button"
                onClick={() => {
                  setCriteriaIndex(0);
                  setActiveInfoModal('measurement');
                }}
                className="px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer border bg-white/10 hover:bg-white text-white hover:text-slate-950 border-white/30 whitespace-nowrap"
                title="View research measurement"
              >
                RESEARCH MEASUREMENT
              </button>

              <button
                type="button"
                onClick={() => {
                  setCriteriaIndex(0);
                  setActiveInfoModal('rank');
                }}
                className="px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer border bg-white/10 hover:bg-white text-white hover:text-slate-950 border-white/30 whitespace-nowrap"
                title="View rank calculation"
              >
                RANK CALCULATION
              </button>
            </div>

            {/* Four Regional Tabs shown specifically for Regional & Indie Standouts once released */}
            {selectedCategory === 'Regional & Indie Standouts' && !scheduledReleaseDate && (
              <div
                role="tablist"
                aria-label="Philippine regions"
                className="w-full max-w-full flex items-center justify-center flex-nowrap gap-1 sm:gap-2.5 mt-2.5 sm:mt-3.5 px-1 sm:px-2 overflow-x-auto no-scrollbar"
              >
                {REGIONAL_TABS.map((region) => {
                  const isActiveRegion = activeRegionalTab === region;
                  const isRegionLocked = isRegionalTabCurrentlyLocked(region, nowMs);
                  return (
                    <button
                      key={region}
                      type="button"
                      role="tab"
                      aria-selected={isActiveRegion}
                      onMouseEnter={() => preloadRegionImages(region, true, nowMs)}
                      onFocus={() => preloadRegionImages(region, true, nowMs)}
                      onClick={() => handleRegionalTabSelect(region)}
                      className={`inline-flex items-center gap-1 sm:gap-1.5 px-1.5 sm:px-4 py-1 sm:py-1.5 rounded-full text-[clamp(8.5px,2.5vw,10.5px)] sm:text-xs tracking-[0.02em] sm:tracking-wider uppercase transition-all duration-200 cursor-pointer border whitespace-nowrap shrink-0 ${
                        isActiveRegion
                          ? 'bg-orange-500 text-white border-orange-400 shadow-[0_0_16px_rgba(249,115,22,0.55)] font-bold'
                          : 'bg-white/10 hover:bg-white/20 text-white/80 hover:text-white border-white/20 font-semibold'
                      }`}
                    >
                      {isRegionLocked && (
                        <Lock className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0 opacity-90" aria-hidden="true" />
                      )}
                      <span>{region}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>

      {/* Main Stage Area: Either 3 Category Cards OR Selected Category's Top Artists */}
      <div className="relative z-20 w-full max-w-7xl mx-auto flex-1 flex flex-col items-center justify-center py-3 sm:py-6 px-2 sm:px-6 overflow-x-clip">
        {/* Icon View Mode Tabs (View All Cards vs Card Stack) positioned at the top-right above the cards */}
        {selectedCategory !== null && !scheduledReleaseDate && !isRegionalTabLocked && (
          <div className="w-full max-w-6xl mx-auto px-2 mb-2 sm:mb-2.5 flex justify-end z-[65]">
            <div
              role="tablist"
              aria-label="Artist layout view"
              className="inline-flex flex-row items-center gap-1 p-1 sm:p-1.5 rounded-2xl bg-black/65 backdrop-blur-md border border-white/20 shadow-xl"
            >
              <button
                type="button"
                role="tab"
                aria-selected={artistViewMode === 'grid'}
                aria-label={viewAllButtonLabel}
                title={viewAllButtonLabel}
                onClick={() => setArtistViewMode('grid')}
                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center transition-all duration-200 cursor-pointer ${
                  artistViewMode === 'grid'
                    ? 'bg-orange-500 text-white shadow-[0_0_14px_rgba(249,115,22,0.55)]'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                <LayoutGrid className="w-4 h-4 sm:w-[18px] sm:h-[18px]" aria-hidden="true" />
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={artistViewMode === 'carousel'}
                aria-label="Card Stack"
                title="Card Stack"
                onClick={() => setArtistViewMode('carousel')}
                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center transition-all duration-200 cursor-pointer ${
                  artistViewMode === 'carousel'
                    ? 'bg-orange-500 text-white shadow-[0_0_14px_rgba(249,115,22,0.55)]'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                <Layers className="w-4 h-4 sm:w-[18px] sm:h-[18px]" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        <div className="w-full flex items-center justify-center">
          <AnimatePresence mode="wait">
          {selectedCategory === null ? (
            isBelowMd ? (
              /* Mobile 3-Category Horizontal 3D Cover Flow Carousel matching reference screenshot */
              <motion.div
                key="category-cards-mobile-view"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                onPointerDown={handleCategoryPointerDown}
                onPointerUp={handleCategoryPointerUp}
                className="relative w-full flex items-center justify-center overflow-x-clip px-1 py-2"
              >
                {/* Left Roll Button */}
                <button
                  type="button"
                  onClick={handleCategoryPrev}
                  className={`absolute left-1 z-[60] w-8 h-8 rounded-full bg-black/75 hover:bg-orange-500 text-white hover:text-black backdrop-blur-md border border-white/35 flex items-center justify-center transition-all duration-700 shadow-xl active:scale-95 cursor-pointer ${
                    isScattered ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-75 pointer-events-none'
                  }`}
                  aria-label="Previous category"
                >
                  <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
                </button>

                {/* 3-Card Cover Flow Stack contained inside glassmorphism overlay */}
                <div
                  className="relative z-10 flex items-center justify-center w-full"
                  style={{ height: Math.ceil(mobileCatCardHeight * 1.04) + 32 }}
                >
                  {CATEGORY_CARDS_META.map((catMeta, idx) => {
                    // Shortest cyclic offset among 3 category cards (-1, 0, +1)
                    let offset =
                      ((idx - categoryMobileIndex) % CATEGORY_CARDS_META.length +
                        CATEGORY_CARDS_META.length) %
                      CATEGORY_CARDS_META.length;
                    if (offset > 1) offset -= CATEGORY_CARDS_META.length;

                    const isCurrentCenter = offset === 0;
                    const translateX = isScattered ? offset * mobileCatSpacing : 0;
                    const scale = isScattered
                      ? (isCurrentCenter ? 1.04 : 0.84)
                      : (isCurrentCenter ? 1.04 : 0.88);
                    const rotate = isScattered ? 0 : offset * 2.5;
                    const zIndex = isCurrentCenter ? 30 : 20;
                    const opacity = !isCardsVisible
                      ? 0
                      : isScattered
                        ? (isCurrentCenter ? 1 : 0.72)
                        : (isCurrentCenter ? 1 : 0.72);

                    return (
                      <div
                        key={catMeta.id}
                        className="absolute transition-all duration-700 ease-out"
                        style={{
                          width: mobileCatCardWidth,
                          height: mobileCatCardHeight,
                          transform: `translateX(${translateX}px) scale(${scale}) rotate(${rotate}deg)`,
                          zIndex,
                          opacity
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            if (!isScattered) return;
                            if (!isCurrentCenter) {
                              setCategoryMobileIndex(idx);
                            } else {
                              handleOpenCategory(catMeta.id);
                            }
                          }}
                          aria-label={catMeta.id}
                          className={`group relative w-full h-full rounded-[20px] overflow-hidden border ${
                            isCurrentCenter
                              ? 'border-white/35 shadow-[0_18px_40px_rgba(0,0,0,0.75)]'
                              : 'border-white/20 shadow-[0_12px_28px_rgba(0,0,0,0.6)]'
                          } hover:border-orange-400/80 bg-neutral-900 flex flex-col justify-end text-left transition-colors duration-300 ${
                            isScattered ? 'cursor-pointer pointer-events-auto' : 'pointer-events-none'
                          }`}
                        >
                          {/* Full-bleed Clear Photography/Artwork */}
                          <div className="absolute inset-0 w-full h-full">
                            <PosterImage
                              src={catMeta.coverImage}
                              alt={catMeta.id}
                              fetchPriority="high"
                              className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                          </div>

                          {/* Subtle Bottom Gradient Scrim for CTA contrast */}
                          <div
                            className="absolute inset-0 pointer-events-none"
                            style={{
                              background:
                                'linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 62%, rgba(0, 0, 0, 0.22) 82%, rgba(0, 0, 0, 0.45) 100%)'
                            }}
                          />

                          {/* Bottom CTA Button */}
                          <div className="relative z-10 p-3 flex flex-col items-center text-center">
                            <span className="self-center px-4 py-1.5 rounded-full font-extrabold text-[10px] tracking-wider uppercase bg-white group-hover:bg-[#c2410c] text-[#c2410c] group-hover:text-white border border-white group-hover:border-[#c2410c] shadow-[0_8px_18px_rgba(0,0,0,0.3)] transition-all duration-300 text-center">
                              VIEW MORE
                            </span>
                          </div>
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Right Roll Button */}
                <button
                  type="button"
                  onClick={handleCategoryNext}
                  className={`absolute right-1 z-[60] w-8 h-8 rounded-full bg-black/75 hover:bg-orange-500 text-white hover:text-black backdrop-blur-md border border-white/35 flex items-center justify-center transition-all duration-700 shadow-xl active:scale-95 cursor-pointer ${
                    isScattered ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-75 pointer-events-none'
                  }`}
                  aria-label="Next category"
                >
                  <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                </button>
              </motion.div>
            ) : (
              /* 3 Interactive Category Cards - Desktop Stepped Depth Cascade */
              <motion.div
                key="category-cards-view"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="relative w-full max-w-6xl mx-auto md:block md:h-[445px] lg:h-[465px]"
              >
                {CATEGORY_CARDS_META.map((catMeta, idx) => {
                  const isCenterCard = idx === 1;

                  // Overlapping horizontal stepped cascade matching desktop layout
                  const positionClasses = !isScattered
                    ? idx === 0
                      ? 'md:translate-x-0 md:scale-[0.9] md:-rotate-3 z-10'
                      : idx === 1
                        ? 'md:translate-x-0 md:scale-[1.03] z-30'
                        : 'md:translate-x-0 md:scale-[0.9] md:rotate-3 z-20'
                    : idx === 0
                      ? 'md:-translate-x-[245px] lg:-translate-x-[305px] md:scale-[0.93] md:hover:scale-[0.97] z-20 hover:z-40'
                      : idx === 1
                        ? 'md:translate-x-0 md:scale-[1.04] md:hover:scale-[1.07] z-30 hover:z-40'
                        : 'md:translate-x-[245px] lg:translate-x-[305px] md:scale-[0.93] md:hover:scale-[0.97] z-20 hover:z-40';

                  return (
                    <div
                      key={catMeta.id}
                      className={`w-[315px] lg:w-[330px] md:absolute md:left-1/2 md:top-1/2 md:-ml-[157.5px] lg:-ml-[165px] md:-mt-[197px] lg:-mt-[206px] transition-all duration-1000 ease-out ${positionClasses}`}
                      style={{
                        opacity: isCardsVisible ? 1 : 0
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => isScattered && handleOpenCategory(catMeta.id)}
                        onMouseEnter={() => setHoveredCategory(catMeta.id)}
                        onMouseLeave={() => setHoveredCategory(null)}
                        aria-label={catMeta.id}
                        className={`group relative w-full h-[394px] lg:h-[413px] rounded-[26px] overflow-hidden border ${
                          isCenterCard
                            ? 'border-white/35 shadow-[0_28px_70px_rgba(0,0,0,0.8)]'
                            : 'border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.65)]'
                        } hover:border-orange-400/80 bg-neutral-900 flex flex-col justify-end text-left transition-colors duration-300 ${
                          isScattered
                            ? 'cursor-pointer pointer-events-auto'
                            : 'pointer-events-none'
                        }`}
                      >
                        {/* Full-bleed Clear Photography/Artwork */}
                        <div className="absolute inset-0 w-full h-full">
                          <PosterImage
                            src={catMeta.coverImage}
                            alt={catMeta.id}
                            fetchPriority="high"
                            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                        </div>

                        {/* Subtle Bottom Gradient Scrim for CTA contrast */}
                        <div
                          className="absolute inset-0 pointer-events-none"
                          style={{
                            background:
                              'linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 64%, rgba(0, 0, 0, 0.22) 82%, rgba(0, 0, 0, 0.45) 100%)'
                          }}
                        />

                        {/* Bottom CTA Button */}
                        <div className="relative z-10 p-5 flex flex-col items-center text-center">
                          {/* View More Pill CTA matching landing page button size */}
                          <span className="self-center px-8 py-3.5 rounded-full font-extrabold text-xs sm:text-sm tracking-wider uppercase bg-white group-hover:bg-[#c2410c] text-[#c2410c] group-hover:text-white border border-white group-hover:border-[#c2410c] shadow-[0_10px_25px_rgba(0,0,0,0.3)] group-hover:shadow-[0_12px_30px_rgba(194,65,12,0.45)] transition-all duration-300 text-center">
                            VIEW MORE
                          </span>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </motion.div>
            )
          ) : scheduledReleaseDate ? (
            /* Upcoming Release Card (hides top artists for scheduled categories) */
            <motion.div
              key={`release-card-${selectedCategory}`}
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -12 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="w-full flex items-center justify-center px-4"
            >
              <div className="relative w-full max-w-[380px] sm:max-w-[420px] min-h-[380px] sm:min-h-[410px] rounded-[28px] overflow-hidden border border-white/25 bg-neutral-950/85 backdrop-blur-2xl shadow-[0_28px_70px_rgba(0,0,0,0.8)] p-7 sm:p-9 flex flex-col items-center justify-center gap-7 text-center">
                <div className="flex flex-col items-center gap-3">
                  <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-white/70">
                    The result will be released on
                  </p>
                  <h3 className="text-3xl sm:text-4xl font-black font-display tracking-tight text-white drop-shadow-md">
                    {scheduledReleaseDate}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={handleBackToCategories}
                  className="px-8 py-3.5 rounded-full font-extrabold text-xs sm:text-sm tracking-wider uppercase bg-white hover:bg-[#c2410c] text-[#c2410c] hover:text-white border border-white hover:border-[#c2410c] shadow-[0_10px_25px_rgba(0,0,0,0.3)] hover:shadow-[0_12px_30px_rgba(194,65,12,0.45)] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
                >
                  BACK TO CATEGORIES
                </button>
              </div>
            </motion.div>
          ) : isRegionalTabLocked ? (
            /* Locked Card State for Regional Tabs (keeps tabs clickable while withholding cards) */
            <motion.div
              key={`locked-region-card-${activeRegionalTab}`}
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -12 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="w-full flex items-center justify-center px-4"
            >
              <div className="relative w-full max-w-[380px] sm:max-w-[420px] min-h-[380px] sm:min-h-[410px] rounded-[28px] overflow-hidden border border-white/25 bg-neutral-950/85 backdrop-blur-2xl shadow-[0_28px_70px_rgba(0,0,0,0.8)] p-7 sm:p-9 flex flex-col items-center justify-center gap-6 text-center">
                <div className="flex flex-col items-center gap-2.5">
                  <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-orange-400">
                    {activeRegionalTab}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-black font-display tracking-tight text-white drop-shadow-md">
                    Locked for Now
                  </h3>
                  <p className="text-xs sm:text-sm text-white/75 max-w-[280px] leading-relaxed">
                    The artist cards for {activeRegionalTab} are temporarily locked and will be available soon.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleBackToCategories}
                  className="px-8 py-3.5 rounded-full font-extrabold text-xs sm:text-sm tracking-wider uppercase bg-white hover:bg-[#c2410c] text-[#c2410c] hover:text-white border border-white hover:border-[#c2410c] shadow-[0_10px_25px_rgba(0,0,0,0.3)] hover:shadow-[0_12px_30px_rgba(194,65,12,0.45)] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
                >
                  BACK TO CATEGORIES
                </button>
              </div>
            </motion.div>
          ) : artistViewMode === 'grid' ? (
            /* Full Grid View for Selected Category / Region */
            <motion.div
              key={`artist-grid-${selectedCategory}-${selectedCategory === 'Regional & Indie Standouts' ? activeRegionalTab : 'all'}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="w-full max-w-6xl mx-auto max-h-[58vh] overflow-y-auto px-2 py-2 [scrollbar-width:thin] [scrollbar-color:rgba(249,115,22,0.5)_transparent]"
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
                {cards.map((card, idx) => {
                  const displayRank = card.rankNumber ?? idx + 1;
                  const rankLabel = `TOP ${String(displayRank).padStart(2, '0')}`;
                  return (
                    <button
                      key={`${selectedCategory}-${activeRegionalTab}-grid-${idx}`}
                      type="button"
                      onClick={() => {
                        setIsArtistCardsScattered(false);
                        setCurrentIndex(idx);
                        setArtistViewMode('carousel');
                      }}
                      aria-label={`${card.artist} #${displayRank}`}
                      className={`group relative ${
                        card.isPosterCard ? 'aspect-[4/5] w-full' : 'h-[220px] sm:h-[245px]'
                      } rounded-2xl overflow-hidden border border-white/20 hover:border-orange-400 bg-neutral-900 shadow-lg flex flex-col justify-between text-left transition-all duration-300 hover:-translate-y-1 cursor-pointer`}
                    >
                      <div className="absolute inset-0">
                        <PosterImage
                          src={card.image}
                          alt={`${card.artist} #${displayRank}`}
                          fetchPriority={idx < 10 ? 'high' : 'auto'}
                          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                        {!card.isPosterCard && (
                          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-black/20" />
                        )}
                      </div>

                      {!card.isPosterCard && (
                        <>
                          <div className="relative z-10 p-2.5 flex items-center justify-between gap-1.5">
                            <span className="px-2 py-0.5 rounded-full bg-orange-500/90 text-[10px] font-extrabold text-white tracking-wider">
                              {rankLabel}
                            </span>
                            {card.streams && (
                              <span className="px-2 py-0.5 rounded-full bg-black/60 text-[10px] font-semibold text-white/80">
                                {card.streams}
                              </span>
                            )}
                          </div>

                          <div className="relative z-10 p-3 flex flex-col gap-0.5">
                            <span className="text-[10px] font-bold text-orange-400 uppercase tracking-wider truncate">
                              {card.artist}
                            </span>
                            <h4 className="text-sm font-black text-white font-display leading-tight truncate">
                              {card.title}
                            </h4>
                            <span className="text-[10px] text-white/65 truncate">{card.genre}</span>
                          </div>
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            /* Horizontal 3D Cover Flow Carousel for Selected Category / Region */
            <motion.div
              key={`artist-carousel-${selectedCategory}-${selectedCategory === 'Regional & Indie Standouts' ? activeRegionalTab : 'all'}`}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              className="relative w-full flex items-center justify-center overflow-x-clip px-1 py-2"
            >
              {/* Left Roll Button */}
              <button
                onClick={handlePrev}
                className={`absolute left-1 sm:left-4 z-[60] w-8 h-8 sm:w-13 sm:h-13 rounded-full bg-black/75 hover:bg-orange-500 text-white hover:text-black backdrop-blur-md border border-white/35 flex items-center justify-center transition-all duration-700 shadow-xl hover:scale-110 active:scale-95 cursor-pointer ${
                  isArtistCardsScattered ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-75 pointer-events-none'
                }`}
                aria-label="Previous card"
              >
                <ChevronLeft className="w-4 h-4 sm:w-7 sm:h-7 stroke-[2.5]" />
              </button>

              {/* 3D Cover Flow Carousel Stack */}
              <div
                className="relative z-10 flex items-center justify-center w-full"
                style={{ height: Math.ceil(activeCarouselCardHeight * 1.04) + (isSmScreen ? 32 : 40) }}
              >
                {cards.map((card, idx) => {
                  // Shortest cyclic offset calculation on the card loop
                  let offset = ((idx - safeCurrentIndex) % cards.length + cards.length) % cards.length;
                  if (offset > Math.floor(cards.length / 2)) {
                    offset -= cards.length;
                  }

                  const absOffset = Math.abs(offset);
                  const isCenter = offset === 0;
                  const sign = Math.sign(offset);

                  // Keep mobile cleanly capped to ±2 cards so side cards stay compact inside the glass frame
                  if (isSmScreen ? absOffset > 2 : absOffset > 5) return null;

                  // Dense multi-card step translation scaled for xxs/xs/sm/desktop viewports
                  const spacingStep = isXxsScreen
                    ? (absOffset === 0 ? 0 : absOffset === 1 ? 58 : 88)
                    : isXsScreen
                      ? (absOffset === 0 ? 0 : absOffset === 1 ? 68 : 102)
                      : isSmScreen
                        ? (absOffset === 0 ? 0 : absOffset === 1 ? 82 : 124)
                        : (absOffset === 0 ? 0 : absOffset === 1 ? 145 : absOffset === 2 ? 275 : absOffset === 3 ? 395 : absOffset === 4 ? 500 : 590);

                  const targetTranslateX = sign * spacingStep;
                  const currentTranslateX = isArtistCardsScattered ? targetTranslateX : 0;

                  const targetScale =
                    isCenter ? 1.04 :
                    absOffset === 1 ? (isSmScreen ? 0.84 : 0.88) :
                    absOffset === 2 ? (isSmScreen ? 0.68 : 0.76) :
                    absOffset === 3 ? 0.66 :
                    absOffset === 4 ? 0.58 :
                    0.50;
                  const currentScale = isArtistCardsScattered
                    ? targetScale
                    : (isCenter ? 1.04 : Math.max(0.84, 1.0 - absOffset * 0.025));

                  const currentRotate = isArtistCardsScattered ? 0 : (sign * absOffset * 2.2);

                  const zIndex = 50 - absOffset * 8;

                  const targetOpacity =
                    isCenter ? 1 :
                    absOffset === 1 ? 0.80 :
                    absOffset === 2 ? (isSmScreen ? 0.56 : 0.64) :
                    absOffset === 3 ? 0.50 :
                    absOffset === 4 ? 0.36 :
                    0.24;
                  const currentOpacity = isArtistCardsScattered
                    ? targetOpacity
                    : (absOffset <= 4 ? 1 - absOffset * 0.14 : 0);

                  const displayRank = card.rankNumber ?? idx + 1;
                  const rankLabel = `TOP ${String(displayRank).padStart(2, '0')}`;

                  return (
                    <div
                      key={`${selectedCategory}-${activeRegionalTab}-${idx}`}
                      onClick={() => isArtistCardsScattered && handleCardClick(idx)}
                      className={`absolute transition-all duration-700 ease-out rounded-[18px] sm:rounded-[28px] overflow-hidden shadow-[0_14px_34px_rgba(0,0,0,0.5)] sm:shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/20 bg-neutral-900 flex flex-col justify-between ${
                        isArtistCardsScattered ? 'cursor-pointer pointer-events-auto' : 'pointer-events-none'
                      }`}
                      style={{
                        width: activeCarouselCardWidth,
                        height: activeCarouselCardHeight,
                        transform: `translateX(${currentTranslateX}px) scale(${currentScale}) rotate(${currentRotate}deg)`,
                        zIndex,
                        opacity: currentOpacity
                      }}
                    >
                      {/* Background Image */}
                      <div className="absolute inset-0 w-full h-full">
                        <PosterImage
                          src={card.image}
                          alt={`${card.artist} #${displayRank}`}
                          fetchPriority={absOffset <= 1 ? 'high' : 'auto'}
                          className={`w-full h-full object-cover object-center transition-all duration-700 ${
                            isCenter ? 'blur-0' : absOffset === 1 ? 'blur-[1px]' : 'blur-[2px]'
                          }`}
                        />
                        {!card.isPosterCard && (
                          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/20" />
                        )}
                      </div>

                      {!card.isPosterCard && (
                        <>
                          {/* Top Badge (Artist Name & Permanent Rank Number) */}
                          <div className="relative z-10 p-2.5 sm:p-5 flex items-center justify-between gap-1">
                            <span className="px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-black/45 backdrop-blur-md text-[9.5px] sm:text-xs font-bold text-white tracking-wider border border-white/20 truncate max-w-[92px] sm:max-w-[140px]">
                              {card.artist}
                            </span>
                            <span className="px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-orange-500/90 backdrop-blur-md text-[9px] sm:text-[11px] font-extrabold text-white tracking-wider shadow-lg shadow-orange-500/30 shrink-0">
                              {rankLabel}
                            </span>
                          </div>

                          {/* Bottom Details Section */}
                          <div className="relative z-10 p-3 sm:p-5 flex flex-col gap-0.5 sm:gap-1">
                            <div className="flex items-center justify-between text-[8.5px] sm:text-[11px] font-bold text-orange-400 uppercase tracking-wider gap-1">
                              <span className="truncate">{card.genre}</span>
                              {card.streams && (
                                <span className="text-white/60 shrink-0">
                                  {card.streams}
                                  <span className="hidden sm:inline"> Streams</span>
                                </span>
                              )}
                            </div>
                            <h3 className="text-sm sm:text-2xl font-black text-white font-display leading-tight drop-shadow-md truncate">
                              {card.title}
                            </h3>
                            <p className="text-[9.5px] sm:text-xs text-white/80 line-clamp-2 mt-0.5 sm:mt-1 italic font-normal leading-snug sm:leading-relaxed">
                              "{card.tagline}"
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Right Roll Button */}
              <button
                onClick={handleNext}
                className={`absolute right-1 sm:right-4 z-[60] w-8 h-8 sm:w-13 sm:h-13 rounded-full bg-black/75 hover:bg-orange-500 text-white hover:text-black backdrop-blur-md border border-white/35 flex items-center justify-center transition-all duration-700 shadow-xl hover:scale-110 active:scale-95 cursor-pointer ${
                  isArtistCardsScattered ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-75 pointer-events-none'
                }`}
                aria-label="Next card"
              >
                <ChevronRight className="w-4 h-4 sm:w-7 sm:h-7 stroke-[2.5]" />
              </button>
            </motion.div>
          )}
          </AnimatePresence>
        </div>
      </div>

      {selectedCategory === null ? (
        <div
          className={`relative z-20 w-full max-w-4xl mx-auto px-2 sm:px-4 pt-0.5 pb-1 transition-all duration-1000 ease-out ${
            isScattered
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 translate-y-4 pointer-events-none'
          }`}
        >
          <div
            className="logo-loop-wrapper relative w-full overflow-hidden py-2 sm:py-2.5"
            style={{
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
              maskImage:
                'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)'
            }}
          >
            {/* Seamless horizontal logo loop */}
            <div className="animate-logo-loop flex w-max items-center">
              {[0, 1].map((copyIdx) => (
                <div
                  key={copyIdx}
                  aria-hidden={copyIdx === 1}
                  className="flex shrink-0 items-center"
                >
                  {[0, 1, 2, 3].map((itemIdx) => (
                    <div
                      key={`${copyIdx}-${itemIdx}`}
                      className="flex items-center gap-2.5 sm:gap-3 pr-8 sm:pr-10 shrink-0"
                    >
                      <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.12em] text-white/85 whitespace-nowrap drop-shadow-sm">
                        Research in partnership with:
                      </span>
                      <img
                        src={fourthWallLogoImg}
                        alt="The Fourth Wall — Research and Analysis Through the Filipino Lens"
                        className="h-5 sm:h-6 w-auto object-contain shrink-0 select-none"
                        draggable={false}
                      />
                      <span
                        aria-hidden="true"
                        className="w-1 h-1 rounded-full bg-orange-400/90 ml-3 sm:ml-4 shrink-0"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="h-4" />
      )}

      {/* Research Measurement & Rank Calculation Pop-up Card with Black Overlay */}
      <AnimatePresence>
        {activeInfoModal !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveInfoModal(null);
            }}
            className="fixed inset-0 z-[1001] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 overflow-y-auto"
          >
            {(() => {
              const modalItems =
                activeInfoModal === 'rank' ? RANK_CALCULATION_STEPS : SELECTION_CRITERIA;
              const modalTitle =
                activeInfoModal === 'rank' ? 'Rank Calculation' : 'Research Measurement';
              const item = modalItems[criteriaIndex] || modalItems[0];
              const isLastSlide = criteriaIndex === modalItems.length - 1;

              return (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 20, rotate: -3 }}
                  animate={{ opacity: 1, scale: 1, y: 0, rotate: -1.2 }}
                  exit={{ opacity: 0, scale: 0.92, y: 16, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                  className="relative w-full max-w-[calc(100vw-2rem)] sm:max-w-[490px] my-auto [filter:drop-shadow(0_28px_55px_rgba(0,0,0,0.85))]"
                >
                  {/* Protruding Top-Left White-Bordered Number Circle (01 - 06) */}
                  <div className="absolute -top-4 -left-2 sm:-top-6 sm:-left-5 z-30 w-[64px] h-[64px] sm:w-[84px] sm:h-[84px] rounded-full bg-white p-[6px] sm:p-[8px] flex items-center justify-center">
                    <div className="w-full h-full rounded-full bg-[#f47c4b] flex items-center justify-center overflow-hidden">
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={`${activeInfoModal}-${item.number}`}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.18 }}
                          className="text-xl sm:text-[28px] font-black tracking-tight text-[#2d0c04] font-display select-none"
                        >
                          {item.number}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Outer Crisp White Die-Cut Frame */}
                  <div className="relative bg-white rounded-[28px] sm:rounded-[32px] p-3 sm:p-4">
                    <div className="relative">
                      {/* Inner Coral-Orange Card Surface */}
                      <div className="relative bg-[#f47c4b] rounded-[20px] sm:rounded-[22px] pt-5 sm:pt-7 pb-20 px-4 sm:px-6 text-[#2d0c04] overflow-hidden min-h-[380px] sm:min-h-[430px] flex flex-col justify-between">
                      {/* Top Bar: Modal Eyebrow & Close Button */}
                      <div className="flex items-center justify-between gap-2 pl-12 sm:pl-14">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#2d0c04]/10 text-[#2d0c04] text-[10px] font-black uppercase tracking-wider">
                          <span>{modalTitle}</span>
                          <span>·</span>
                          <span>{item.weight}</span>
                        </span>

                        <button
                          type="button"
                          onClick={() => setActiveInfoModal(null)}
                          className="w-7 h-7 rounded-full bg-[#2d0c04]/12 hover:bg-[#2d0c04]/22 text-[#2d0c04] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                          aria-label={`Close ${modalTitle.toLowerCase()} modal`}
                        >
                          <X className="w-4 h-4 stroke-[2.5]" />
                        </button>
                      </div>

                      {/* Slide Content */}
                      <div className="flex-1 flex flex-col justify-center py-3">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={`${activeInfoModal}-${item.number}`}
                            initial={{ opacity: 0, x: 14 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -14 }}
                            transition={{ duration: 0.2, ease: 'easeOut' }}
                            className="flex flex-col gap-2.5"
                          >
                            <h3 className="text-xl sm:text-[26px] font-black font-display tracking-tight text-[#2d0c04] leading-[1.12]">
                              {item.title}
                            </h3>

                            {item.measures && item.scoringRows ? (
                              <>
                                {/* Measures Block */}
                                <div className="flex flex-col gap-1">
                                  <span className="text-[11px] sm:text-xs font-black uppercase tracking-wider text-[#2d0c04]/85">
                                    {item.measuresTitle || 'Measures:'}
                                  </span>
                                  <ul
                                    className={`grid gap-x-3 gap-y-1 ${
                                      item.measures.length >= 6 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
                                    }`}
                                  >
                                    {item.measures.map((measure, mIdx) => (
                                      <li
                                        key={mIdx}
                                        className="flex items-start gap-1.5 text-[11.5px] sm:text-xs font-semibold text-[#2d0c04]/95 leading-snug"
                                      >
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#2d0c04] mt-1.5 shrink-0" />
                                        <span>{measure}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                {/* Scoring Rubric Table */}
                                <div className="mt-1 pt-2.5 border-t border-[#2d0c04]/15 flex flex-col gap-1.5">
                                  <span className="text-[11px] sm:text-xs font-black uppercase tracking-wider text-[#2d0c04]/85">
                                    Scoring:
                                  </span>
                                  <div className="rounded-xl bg-[#2d0c04]/8 border border-[#2d0c04]/15 overflow-hidden">
                                    <div className="flex items-center justify-between gap-2 px-3 py-1.5 bg-[#2d0c04]/12 text-[10.5px] sm:text-[11px] font-extrabold text-[#2d0c04]">
                                      <span>{item.scoringHeader}</span>
                                      <span className="shrink-0">Score</span>
                                    </div>
                                    <div className="divide-y divide-[#2d0c04]/10">
                                      {item.scoringRows.map((row, rIdx) => (
                                        <div
                                          key={rIdx}
                                          className="flex items-center justify-between gap-2 px-3 py-1 text-[11px] sm:text-xs font-semibold text-[#2d0c04]/95"
                                        >
                                          <span className="leading-snug">{row.label}</span>
                                          <span className="font-black text-[#2d0c04] tabular-nums shrink-0 px-1.5 py-0.2 rounded bg-white/40">
                                            {row.score}
                                          </span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              </>
                            ) : item.levelRows ? (
                              <div className="mt-1 rounded-xl bg-[#2d0c04]/8 border border-[#2d0c04]/15 overflow-hidden divide-y divide-[#2d0c04]/10">
                                {item.levelRows.map((row, lIdx) => (
                                  <div
                                    key={lIdx}
                                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-3 px-3 py-2 text-[11.5px] sm:text-xs"
                                  >
                                    <span className="font-black text-[#2d0c04] shrink-0">
                                      {row.level}
                                    </span>
                                    <span className="font-semibold italic text-[#2d0c04]/90 sm:text-right leading-snug">
                                      {row.description}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <>
                                {item.summary && (
                                  <p className="text-[13px] sm:text-sm font-semibold text-[#3a1207] leading-relaxed">
                                    {item.summary}
                                  </p>
                                )}

                                {item.categoryNotes && (
                                  <ul className="mt-1 pt-2.5 border-t border-[#2d0c04]/15 flex flex-col gap-2">
                                    {item.categoryNotes.map((note, nIdx) => (
                                      <li
                                        key={nIdx}
                                        className="flex items-start gap-2 text-xs sm:text-[13px] font-semibold text-[#2d0c04]/95 leading-snug"
                                      >
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#2d0c04] mt-1.5 shrink-0" />
                                        <span>{note}</span>
                                      </li>
                                    ))}
                                  </ul>
                                )}

                                {item.tieBreakers && (
                                  <div className="mt-1 pt-2.5 border-t border-[#2d0c04]/15 flex flex-col gap-1.5">
                                    <span className="text-[11px] sm:text-xs font-black uppercase tracking-wider text-[#2d0c04]/85">
                                      {item.tieBreakerTitle || 'Tie-Breaker Rule:'}
                                    </span>
                                    <div className="rounded-xl bg-[#2d0c04]/8 border border-[#2d0c04]/15 overflow-hidden divide-y divide-[#2d0c04]/10">
                                      {item.tieBreakers.map((tb, tIdx) => (
                                        <div
                                          key={tIdx}
                                          className="flex items-start gap-2 px-3 py-1.5 text-[11px] sm:text-xs leading-snug"
                                        >
                                          <span className="font-black text-[#2d0c04] shrink-0">
                                            {tb.step}:
                                          </span>
                                          <span className="font-semibold text-[#2d0c04]/95">
                                            {tb.rule}
                                          </span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </>
                            )}
                          </motion.div>
                        </AnimatePresence>
                      </div>

                      {/* Bottom-Left Dark 5-Dot Pagination Control inside the Pop-up Card */}
                      <div className="absolute bottom-3.5 left-5 sm:left-6 z-20 flex items-center gap-2.5 bg-[#18171c] px-3 py-1.5 rounded-full shadow-md">
                        <button
                          type="button"
                          onClick={() =>
                            setCriteriaIndex(
                              (prev) => (prev - 1 + modalItems.length) % modalItems.length
                            )
                          }
                          className="w-5 h-5 rounded-full flex items-center justify-center text-white/75 hover:text-white transition-colors cursor-pointer"
                          aria-label="Previous slide"
                        >
                          <ChevronLeft className="w-3.5 h-3.5 stroke-[2.5]" />
                        </button>

                        <div
                          className="flex items-center justify-center gap-2.5 px-1"
                          role="tablist"
                          aria-label={`${modalTitle} pagination`}
                        >
                          {modalItems.map((slideItem, idx) => {
                            const isActiveDot = idx === criteriaIndex;
                            return (
                              <button
                                key={slideItem.number}
                                type="button"
                                role="tab"
                                aria-selected={isActiveDot}
                                aria-label={`Slide ${idx + 1}: ${slideItem.title}`}
                                onClick={() => setCriteriaIndex(idx)}
                                className={`w-2.5 h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                                  isActiveDot
                                    ? 'bg-white scale-110 shadow-[0_0_6px_rgba(255,255,255,0.6)]'
                                    : 'bg-[#5c5a63] hover:bg-white/60'
                                }`}
                              />
                            );
                          })}
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setCriteriaIndex((prev) => (prev + 1) % modalItems.length)
                          }
                          className="w-5 h-5 rounded-full flex items-center justify-center text-white/75 hover:text-white transition-colors cursor-pointer"
                          aria-label="Next slide"
                        >
                          <ChevronRight className="w-3.5 h-3.5 stroke-[2.5]" />
                        </button>
                      </div>

                      </div>

                      {/* Bottom-Right White Cutout Notch with Outlined Checkmark (single seamless SVG path) */}
                      <div className="absolute -bottom-[2px] -right-[2px] z-20 w-[88px] h-[74px] pointer-events-none">
                        <svg
                          viewBox="0 0 88 74"
                          className="w-full h-full block"
                          aria-hidden="true"
                        >
                          <path
                            d="M 88 0 L 86 0 A 18 18 0 0 1 68 18 L 40 18 A 22 22 0 0 0 18 40 L 18 54 A 18 18 0 0 1 0 72 L 0 74 L 88 74 Z"
                            fill="#ffffff"
                          />
                        </svg>

                        <button
                          type="button"
                          onClick={() => {
                            if (isLastSlide) {
                              setActiveInfoModal(null);
                            } else {
                              setCriteriaIndex((prev) => prev + 1);
                            }
                          }}
                          title={isLastSlide ? `Finish reading ${modalTitle.toLowerCase()}` : 'Next slide'}
                          aria-label={isLastSlide ? `Finish reading ${modalTitle.toLowerCase()}` : 'Next slide'}
                          className="pointer-events-auto absolute bottom-[6px] right-[6px] w-[58px] h-[44px] rounded-xl flex items-center justify-center hover:bg-orange-50 active:scale-95 transition-all cursor-pointer"
                        >
                          <svg
                            viewBox="0 0 28 22"
                            className="w-7 h-5.5"
                            fill="none"
                            aria-hidden="true"
                          >
                            <path
                              d="M3 11.5L10 18.5L25 3.5"
                              stroke="#5c5350"
                              strokeWidth="4.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M3 11.5L10 18.5L25 3.5"
                              stroke="#ffffff"
                              strokeWidth="1.9"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CardSwapPage;
