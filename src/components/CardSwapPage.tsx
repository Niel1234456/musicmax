/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  BridgeIcon,
  CloudIcon,
  Moon02Icon,
  SparklesIcon,
  SunsetIcon,
  BeachIcon,
  MusicNote01Icon,
  HeadphonesIcon
} from '@hugeicons/core-free-icons';
import CardSwap, { CardSwapHandle, CardSwapItem } from './CardSwap';
import RotatingText, { RotatingTextRef } from './RotatingText';

interface CardSwapPageProps {
  isActivePage?: boolean;
  onGoToNext?: () => void;
  onGoToPrev?: () => void;
}

export interface OpmCardItem extends CardSwapItem {
  artist: string;
  genre: string;
  tagline: string;
  rankBadge: string;
  year?: string;
  streams?: string;
}

// 15 Curated Top Artists per Category (P-POP, INDIE FOLK, ROCK, R&B / SOUL, BALLAD, POP, HIP-HOP)
const CATEGORY_CARDS_MAP: Record<string, OpmCardItem[]> = {
  'HIP-HOP': [
    { title: 'Walang Alam', artist: 'Hev Abi', genre: 'Hip-Hop / Rap', tagline: 'Phenomenal OPM hip-hop hitmaker dominating street culture charts.', rankBadge: 'TOP 01 SPOTLIGHT', year: '2023', streams: '240M', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=85&auto=format&fit=crop' },
    { title: 'High Grade', artist: 'Flow G', genre: 'Hip-Hop / Trap', tagline: 'Ex-Battalion icon delivering massive trap anthems.', rankBadge: 'TOP 02 SPOTLIGHT', year: '2022', streams: '310M', image: 'https://images.unsplash.com/photo-1509773896068-7fd415d91e2e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Pa-Umaga', artist: 'Al James', genre: 'Hip-Hop / R&B', tagline: 'Smooth laid-back late-night chill rap pioneer.', rankBadge: 'TOP 03 SPOTLIGHT', year: '2018', streams: '280M', image: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Sirena', artist: 'Gloc-9', genre: 'Pinoy Rap Legend', tagline: 'Master storyteller and undisputed pioneer of Philippine hip-hop.', rankBadge: 'TOP 04 SPOTLIGHT', year: '2012', streams: '520M', image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Nadarang', artist: 'Shanti Dope', genre: 'Hip-Hop / Pop', tagline: 'Prodigal lyricist with unstoppable flow.', rankBadge: 'TOP 05 SPOTLIGHT', year: '2017', streams: '410M', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Dance With You', artist: 'Skusta Clee', genre: 'Hip-Hop / R&B', tagline: 'Pioneer of modern melodic Pinoy hip-hop beats.', rankBadge: 'TOP 06 SPOTLIGHT', year: '2020', streams: '390M', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&q=85&auto=format&fit=crop' },
    { title: '4 AM', artist: 'Hellmerry', genre: 'Hip-Hop / Drill', tagline: 'Rising Manila drill and street rap heavyweight.', rankBadge: 'TOP 07 SPOTLIGHT', year: '2023', streams: '95M', image: 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Manila Drill', artist: 'OJ River', genre: 'Hip-Hop / Trap', tagline: 'Gritty street rhythms and energetic lyricism.', rankBadge: 'TOP 08 SPOTLIGHT', year: '2023', streams: '78M', image: 'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Panalo', artist: 'Ez Mil', genre: 'Hip-Hop / World', tagline: 'Global Pinoy hip-hop sensation signed to Shady Records.', rankBadge: 'TOP 09 SPOTLIGHT', year: '2021', streams: '180M', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'BMW', artist: 'Because', genre: 'Hip-Hop / Trap', tagline: 'Melodic trap crooner with slick nocturnal vibes.', rankBadge: 'TOP 10 SPOTLIGHT', year: '2019', streams: '165M', image: 'https://images.unsplash.com/photo-1514519334989-3d5c8b1a9f91?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Ikaw Lang', artist: 'Kiyo', genre: 'Lo-Fi Hip-Hop', tagline: 'Chill lo-fi rap storyteller capturing youth romance.', rankBadge: 'TOP 11 SPOTLIGHT', year: '2019', streams: '210M', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Hayaan Mo Sila', artist: 'Yuridope', genre: 'Hip-Hop / Pop', tagline: 'Catchy melodic hip-hop chart-topper.', rankBadge: 'TOP 12 SPOTLIGHT', year: '2017', streams: '340M', image: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=1200&q=85&auto=format&fit=crop' },
    { title: 'NENENG B', artist: 'Nik Makino', genre: 'Hip-Hop / Party', tagline: 'Viral hip-hop party anthem record holder.', rankBadge: 'TOP 13 SPOTLIGHT', year: '2019', streams: '290M', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&q=85&auto=format&fit=crop' },
    { title: 'HOYA', artist: 'Alisson Shore', genre: 'Hip-Hop / R&B', tagline: 'Urban hip-hop crooner and intricate producer.', rankBadge: 'TOP 14 SPOTLIGHT', year: '2021', streams: '88M', image: 'https://images.unsplash.com/photo-1526478806334-5fd488fcaabc?w=1200&q=85&auto=format&fit=crop' },
    { title: 'ROCKSTA', artist: 'FELIP', genre: 'Hip-Hop / Solo', tagline: 'Fierce solo rap experimentation and heavy beats.', rankBadge: 'TOP 15 SPOTLIGHT', year: '2023', streams: '64M', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&q=85&auto=format&fit=crop' }
  ],

  'P-POP': [
    { title: 'GENTO Arena', artist: 'SB19', genre: 'P-Pop', tagline: 'P-Pop Kings pioneering global Pinoy music standards.', rankBadge: 'TOP 01 SPOTLIGHT', year: '2023', streams: '95M', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Pantropiko', artist: 'BINI', genre: 'P-Pop', tagline: 'Nation’s Girl Group with infectious summer pop energy.', rankBadge: 'TOP 02 SPOTLIGHT', year: '2024', streams: '110M', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Maharani', artist: 'ALAMAT', genre: 'P-Pop', tagline: 'Neo-cultural P-Pop blending regional Philippine languages.', rankBadge: 'TOP 03 SPOTLIGHT', year: '2022', streams: '45M', image: 'https://images.unsplash.com/photo-1509773896068-7fd415d91e2e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'It’s You', artist: 'VXON', genre: 'P-Pop', tagline: 'Monster rookies with sharp urban choreography.', rankBadge: 'TOP 04 SPOTLIGHT', year: '2023', streams: '28M', image: 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=1200&q=85&auto=format&fit=crop' },
    { title: 'BANG', artist: 'G22', genre: 'P-Pop', tagline: 'Female Alpha powerhouse trio dominating live stages.', rankBadge: 'TOP 05 SPOTLIGHT', year: '2022', streams: '32M', image: 'https://images.unsplash.com/photo-1514519334989-3d5c8b1a9f91?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Blah Blah', artist: 'KAIA', genre: 'P-Pop', tagline: 'Empowered girl power dance-pop beats.', rankBadge: 'TOP 06 SPOTLIGHT', year: '2023', streams: '19M', image: 'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Dash', artist: 'HORI7ON', genre: 'P-Pop', tagline: 'Global K-P-Pop crossover boy group.', rankBadge: 'TOP 07 SPOTLIGHT', year: '2023', streams: '54M', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Amigo', artist: 'PLUUS', genre: 'P-Pop', tagline: 'Dynamic youth boy band with infectious charms.', rankBadge: 'TOP 08 SPOTLIGHT', year: '2023', streams: '14M', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&q=85&auto=format&fit=crop' },
    { title: 'ADDA', artist: 'YARA', genre: 'P-Pop', tagline: 'Bold girl group harmonies and electric dance tracks.', rankBadge: 'TOP 09 SPOTLIGHT', year: '2023', streams: '12M', image: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Magnet', artist: 'BGYO', genre: 'P-Pop', tagline: 'Aces of P-Pop delivering high-caliber vocal performances.', rankBadge: 'TOP 10 SPOTLIGHT', year: '2022', streams: '60M', image: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Torpe', artist: 'AJAA', genre: 'P-Pop', tagline: 'Fresh-faced teen pop group with cheerful melodies.', rankBadge: 'TOP 11 SPOTLIGHT', year: '2023', streams: '10M', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&q=85&auto=format&fit=crop' },
    { title: 'WIN', artist: 'Press Hit Play', genre: 'P-Pop', tagline: 'Vocal powerhouse P-Pop quintet.', rankBadge: 'TOP 12 SPOTLIGHT', year: '2022', streams: '18M', image: 'https://images.unsplash.com/photo-1526478806334-5fd488fcaabc?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Bling Bling', artist: 'DIONE', genre: 'P-Pop', tagline: 'Fierce girl group visuals and pop dance anthems.', rankBadge: 'TOP 13 SPOTLIGHT', year: '2023', streams: '15M', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Bulan', artist: 'FELIP', genre: 'P-Pop / Solo', tagline: 'Mythological Pinoy hip-hop and solo P-Pop excellence.', rankBadge: 'TOP 14 SPOTLIGHT', year: '2022', streams: '38M', image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Fly High', artist: '1st.One', genre: 'P-Pop', tagline: 'Passionate performance group bridging culture.', rankBadge: 'TOP 15 SPOTLIGHT', year: '2022', streams: '22M', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&q=85&auto=format&fit=crop' }
  ],

  'INDIE FOLK': [
    { title: 'Tingin', artist: 'Cup of Joe', genre: 'Indie Folk', tagline: 'Baguio acoustic indie folk with soaring romantic harmonies.', rankBadge: 'TOP 01 SPOTLIGHT', year: '2023', streams: '185M', image: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Pasilyo', artist: 'SunKissed Lola', genre: 'Indie Folk', tagline: 'Warm wedding anthem draped in acoustic guitar tones.', rankBadge: 'TOP 02 SPOTLIGHT', year: '2023', streams: '210M', image: 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Araw-Araw', artist: 'Ben&Ben', genre: 'Indie Folk', tagline: 'Nine-piece orchestral folk pop harmonizing devotion.', rankBadge: 'TOP 03 SPOTLIGHT', year: '2019', streams: '310M', image: 'https://images.unsplash.com/photo-1526478806334-5fd488fcaabc?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Sa Hindi Pag-alala', artist: 'Munimuni', genre: 'Indie Folk', tagline: 'Makata pop with haunting flute melodies and acoustic depth.', rankBadge: 'TOP 04 SPOTLIGHT', year: '2019', streams: '72M', image: 'https://images.unsplash.com/photo-1509773896068-7fd415d91e2e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Parallel Universe', artist: 'Clara Benin', genre: 'Indie Folk', tagline: 'Intimate acoustic storyteller with ethereal vocals.', rankBadge: 'TOP 05 SPOTLIGHT', year: '2023', streams: '48M', image: 'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Home', artist: 'Reese Lansangan', genre: 'Indie Folk', tagline: 'Whimsical acoustic folk songwriter and visual artist.', rankBadge: 'TOP 06 SPOTLIGHT', year: '2016', streams: '55M', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Yakap', artist: 'Any Name’s Okay', genre: 'Indie Folk', tagline: 'Youthful nostalgic indie pop folk ensemble.', rankBadge: 'TOP 07 SPOTLIGHT', year: '2022', streams: '34M', image: 'https://images.unsplash.com/photo-1514519334989-3d5c8b1a9f91?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Hiwaga', artist: 'Syd Hartha', genre: 'Indie Folk', tagline: 'Vulnerable acoustic storytelling with poetic lyrics.', rankBadge: 'TOP 08 SPOTLIGHT', year: '2021', streams: '29M', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Nadarang Acoustic', artist: 'Geiko', genre: 'Indie Folk', tagline: 'Chill acoustic bedroom pop warmth.', rankBadge: 'TOP 09 SPOTLIGHT', year: '2023', streams: '25M', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Ikot', artist: 'Over October', genre: 'Indie Folk', tagline: 'Melodic indie rock folk driving road-trip anthems.', rankBadge: 'TOP 10 SPOTLIGHT', year: '2023', streams: '62M', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&q=85&auto=format&fit=crop' },
    { title: 'RomCom', artist: 'Rob Deniel', genre: 'Indie Folk', tagline: 'Vintage 70s retro romance acoustic vibes.', rankBadge: 'TOP 11 SPOTLIGHT', year: '2023', streams: '88M', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&q=85&auto=format&fit=crop' },
    { title: '711', artist: 'Toneejay', genre: 'Indie Folk', tagline: 'Soul-stirring acoustic ballad of pure comfort.', rankBadge: 'TOP 12 SPOTLIGHT', year: '2023', streams: '105M', image: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Saan?', artist: 'Maki', genre: 'Indie Folk', tagline: 'Heartfelt indie pop acoustic longing.', rankBadge: 'TOP 13 SPOTLIGHT', year: '2023', streams: '120M', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Pelikula', artist: 'Janine Teñoso', genre: 'Indie Folk', tagline: 'Cinematic acoustic duet and solo folk pop.', rankBadge: 'TOP 14 SPOTLIGHT', year: '2021', streams: '94M', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Magkaibigan', artist: 'Coeli', genre: 'Indie Folk', tagline: 'Cello folk artist crafting organic acoustic soundscapes.', rankBadge: 'TOP 15 SPOTLIGHT', year: '2020', streams: '16M', image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=1200&q=85&auto=format&fit=crop' }
  ],

  'ROCK': [
    { title: 'Raining in Manila', artist: 'Lola Amour', genre: 'Rock', tagline: 'Brass rock powerhouse with infectious funky grooves.', rankBadge: 'TOP 01 SPOTLIGHT', year: '2023', streams: '200M', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Uhaw', artist: 'Dilaw', genre: 'Rock', tagline: 'Visceral alternative rock with soaring electric guitar solos.', rankBadge: 'TOP 02 SPOTLIGHT', year: '2023', streams: '190M', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Huling El Bimbo', artist: 'Eraserheads', genre: 'Rock', tagline: 'The legendary national anthem of Pinoy rock culture.', rankBadge: 'TOP 03 SPOTLIGHT', year: '1995', streams: '850M', image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Halaga', artist: 'Parokya ni Edgar', genre: 'Rock', tagline: 'Classic OPM rock icons bringing timeless brotherhood jams.', rankBadge: 'TOP 04 SPOTLIGHT', year: '1999', streams: '700M', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=1200&q=85&auto=format&fit=crop' },
    { title: '214', artist: 'Rivermaya', genre: 'Rock', tagline: 'Alternative rock royalty with iconic guitar leads.', rankBadge: 'TOP 05 SPOTLIGHT', year: '1994', streams: '650M', image: 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Kung \'Di Rin Lang Ikaw', artist: 'December Avenue', genre: 'Rock', tagline: 'Alternative emotional rock that broke national streaming records.', rankBadge: 'TOP 06 SPOTLIGHT', year: '2018', streams: '900M', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Ere', artist: 'Juan Karlos', genre: 'Rock', tagline: 'Blues rock ballad that conquered global Spotify charts.', rankBadge: 'TOP 07 SPOTLIGHT', year: '2023', streams: '350M', image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Narda', artist: 'Kamikazee', genre: 'Rock', tagline: 'High-octane punk rock energetic concert staples.', rankBadge: 'TOP 08 SPOTLIGHT', year: '2006', streams: '500M', image: 'https://images.unsplash.com/photo-1509773896068-7fd415d91e2e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'KLSP', artist: 'Sponge Cola', genre: 'Rock', tagline: 'Arena rock titans with melodic power chords.', rankBadge: 'TOP 09 SPOTLIGHT', year: '2004', streams: '320M', image: 'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Noypi', artist: 'Bamboo', genre: 'Rock', tagline: 'Hard-hitting patriotic rock anthem voice.', rankBadge: 'TOP 10 SPOTLIGHT', year: '2004', streams: '410M', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Castaway', artist: 'Franco', genre: 'Rock', tagline: 'Heavy reggae rock grooves and soaring solos.', rankBadge: 'TOP 11 SPOTLIGHT', year: '2010', streams: '180M', image: 'https://images.unsplash.com/photo-1514519334989-3d5c8b1a9f91?w=1200&q=85&auto=format&fit=crop' },
    { title: 'First of Summer', artist: 'Urbandub', genre: 'Rock', tagline: 'Cebuano rock pioneers crafting sonic waves.', rankBadge: 'TOP 12 SPOTLIGHT', year: '2005', streams: '210M', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Jopay', artist: 'Mayonnaise', genre: 'Rock', tagline: 'Grunge alt rock anthem that defined a generation.', rankBadge: 'TOP 13 SPOTLIGHT', year: '2004', streams: '390M', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Akin Ka Na Lang', artist: 'Itchyworms', genre: 'Rock', tagline: 'Witty power pop rock songwriting masters.', rankBadge: 'TOP 14 SPOTLIGHT', year: '2006', streams: '280M', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Magbalik', artist: 'Callalily', genre: 'Rock', tagline: 'Pop rock nostalgic breakout classic.', rankBadge: 'TOP 15 SPOTLIGHT', year: '2006', streams: '430M', image: 'https://images.unsplash.com/photo-1526478806334-5fd488fcaabc?w=1200&q=85&auto=format&fit=crop' }
  ],

  'R&B / SOUL': [
    { title: 'Pagsamo', artist: 'Arthur Nery', genre: 'R&B / Soul', tagline: 'Silky falsettos and moody midnight neo-soul chords.', rankBadge: 'TOP 01 SPOTLIGHT', year: '2022', streams: '380M', image: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Binibini', artist: 'Zack Tabudlo', genre: 'R&B / Soul', tagline: 'Sensual R&B pop groove sweeping Southeast Asian charts.', rankBadge: 'TOP 02 SPOTLIGHT', year: '2021', streams: '450M', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&q=85&auto=format&fit=crop' },
    { title: 'sining', artist: 'Dionela', genre: 'R&B / Soul', tagline: 'Next-gen R&B sensation crafting lush romantic art.', rankBadge: 'TOP 03 SPOTLIGHT', year: '2024', streams: '140M', image: 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=1200&q=85&auto=format&fit=crop' },
    { title: 'NVMD', artist: 'Denise Julia', genre: 'R&B / Soul', tagline: 'Global Filipina R&B siren with sultry late-night beats.', rankBadge: 'TOP 04 SPOTLIGHT', year: '2022', streams: '115M', image: 'https://images.unsplash.com/photo-1509773896068-7fd415d91e2e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Telescope', artist: 'Jason Dhakal', genre: 'R&B / Soul', tagline: 'Subtle velvet R&B producer and vocalist.', rankBadge: 'TOP 05 SPOTLIGHT', year: '2020', streams: '38M', image: 'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Hanggang Ngayon', artist: 'Kyla', genre: 'R&B / Soul', tagline: 'Queen of R&B with legendary vocal precision.', rankBadge: 'TOP 06 SPOTLIGHT', year: '2000', streams: '210M', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Bakbreak', artist: 'Jay R', genre: 'R&B / Soul', tagline: 'King of R&B bringing smooth soul foundation.', rankBadge: 'TOP 07 SPOTLIGHT', year: '2003', streams: '190M', image: 'https://images.unsplash.com/photo-1514519334989-3d5c8b1a9f91?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Walang Hanggan', artist: 'Quest', genre: 'R&B / Soul', tagline: 'Soulful hip-hop R&B storyteller.', rankBadge: 'TOP 08 SPOTLIGHT', year: '2016', streams: '160M', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Wait', artist: 'Jess Connelly', genre: 'R&B / Soul', tagline: 'Minimalist chill R&B electronic beats.', rankBadge: 'TOP 09 SPOTLIGHT', year: '2018', streams: '42M', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=85&auto=format&fit=crop' },
    { title: 'HOYA', artist: 'Alisson Shore', genre: 'R&B / Soul', tagline: 'Urban R&B crooner and sound designer.', rankBadge: 'TOP 10 SPOTLIGHT', year: '2021', streams: '65M', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Self-Less', artist: 'Kiana V', genre: 'R&B / Soul', tagline: 'LA-based Pinay soul pop songstress.', rankBadge: 'TOP 11 SPOTLIGHT', year: '2019', streams: '31M', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Akin Ka Na Lang', artist: 'Morissette', genre: 'R&B / Soul', tagline: 'Power vocal powerhouse with whistle tones.', rankBadge: 'TOP 12 SPOTLIGHT', year: '2014', streams: '320M', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Pangako', artist: 'Kyle Echarri', genre: 'R&B / Soul', tagline: 'Pop R&B heartthrob vocalist.', rankBadge: 'TOP 13 SPOTLIGHT', year: '2021', streams: '52M', image: 'https://images.unsplash.com/photo-1526478806334-5fd488fcaabc?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Dilaw', artist: 'Maki', genre: 'R&B / Soul', tagline: 'Breakout soul pop singer.', rankBadge: 'TOP 14 SPOTLIGHT', year: '2024', streams: '150M', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Gusto', artist: 'Zack Tabudlo & Al James', genre: 'R&B / Soul', tagline: 'Melodic hip-hop R&B collaboration.', rankBadge: 'TOP 15 SPOTLIGHT', year: '2023', streams: '110M', image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=1200&q=85&auto=format&fit=crop' }
  ],

  'BALLAD': [
    { title: 'Tagpuan', artist: 'Moira Dela Torre', genre: 'Ballad', tagline: 'Heartbreak queen delivering tear-stained acoustic prayers.', rankBadge: 'TOP 01 SPOTLIGHT', year: '2018', streams: '1.5B', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&q=85&auto=format&fit=crop' },
    { title: 'PADAYON', artist: 'The Juans', genre: 'Ballad', tagline: 'Nocturnal pop balladeers guiding weary souls.', rankBadge: 'TOP 02 SPOTLIGHT', year: '2021', streams: '280M', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Palagi', artist: 'TJ Monterde', genre: 'Ballad', tagline: 'Vispop acoustic master with tender love vows.', rankBadge: 'TOP 03 SPOTLIGHT', year: '2023', streams: '160M', image: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Mahika', artist: 'Adie & Janine Berdin', genre: 'Ballad', tagline: 'Soulful duet capturing magical instant attraction.', rankBadge: 'TOP 04 SPOTLIGHT', year: '2022', streams: '230M', image: 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Ikaw Lang', artist: 'Nobita', genre: 'Ballad', tagline: 'Bittersweet romantic ballads of devoted promise.', rankBadge: 'TOP 05 SPOTLIGHT', year: '2021', streams: '290M', image: 'https://images.unsplash.com/photo-1509773896068-7fd415d91e2e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Sino', artist: 'Unique Salonga', genre: 'Ballad', tagline: 'Avant-garde balladeer with falsetto poetry.', rankBadge: 'TOP 06 SPOTLIGHT', year: '2018', streams: '140M', image: 'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Tala', artist: 'Sarah Geronimo', genre: 'Ballad / Pop', tagline: 'Pop royalty with soaring vocal masterclasses.', rankBadge: 'TOP 07 SPOTLIGHT', year: '2016', streams: '400M', image: 'https://images.unsplash.com/photo-1514519334989-3d5c8b1a9f91?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Lead Me Lord', artist: 'Gary Valenciano', genre: 'Ballad', tagline: 'Inspirational music legend Mr. Pure Energy.', rankBadge: 'TOP 08 SPOTLIGHT', year: '1989', streams: '180M', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Dadalhin', artist: 'Regine Velasquez', genre: 'Ballad', tagline: 'Asia’s Songbird with unmatched belting power.', rankBadge: 'TOP 09 SPOTLIGHT', year: '2001', streams: '310M', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Nandito Ako', artist: 'Ogie Alcasid', genre: 'Ballad', tagline: 'OPM master composer of everlasting love songs.', rankBadge: 'TOP 10 SPOTLIGHT', year: '1989', streams: '250M', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Pagbigyang Muli', artist: 'Erik Santos', genre: 'Ballad', tagline: 'Prince of Pop Ballads with dramatic vocal range.', rankBadge: 'TOP 11 SPOTLIGHT', year: '2004', streams: '190M', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Hawak Kamay', artist: 'Yeng Constantino', genre: 'Ballad', tagline: 'Pop rock balladeer inspiring comfort.', rankBadge: 'TOP 12 SPOTLIGHT', year: '2006', streams: '360M', image: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=1200&q=85&auto=format&fit=crop' },
    { title: 'The Past', artist: 'Jed Madela', genre: 'Ballad', tagline: 'World champion vocalist with pristine notes.', rankBadge: 'TOP 13 SPOTLIGHT', year: '2005', streams: '130M', image: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=1200&q=85&auto=format&fit=crop' },
    { title: 'The Way You Look At Me', artist: 'Christian Bautista', genre: 'Ballad', tagline: 'Asia’s Romantic Balladeer.', rankBadge: 'TOP 14 SPOTLIGHT', year: '2004', streams: '270M', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Hanggang', artist: 'Wency Cornejo', genre: 'Ballad', tagline: 'Everlasting wedding classic ballad.', rankBadge: 'TOP 15 SPOTLIGHT', year: '2002', streams: '210M', image: 'https://images.unsplash.com/photo-1526478806334-5fd488fcaabc?w=1200&q=85&auto=format&fit=crop' }
  ],

  'POP': [
    { title: 'Pantropiko', artist: 'BINI', genre: 'Pop', tagline: 'Nation’s girl group with tropical viral pop fever.', rankBadge: 'TOP 01 SPOTLIGHT', year: '2024', streams: '250M', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200&q=85&auto=format&fit=crop' },
    { title: 'GENTO', artist: 'SB19', genre: 'Pop', tagline: 'Global P-Pop phenomenon leading modern Pinoy pop.', rankBadge: 'TOP 02 SPOTLIGHT', year: '2023', streams: '215M', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Pano', artist: 'Zack Tabudlo', genre: 'Pop', tagline: 'Record-shattering heartbreak pop anthem.', rankBadge: 'TOP 03 SPOTLIGHT', year: '2021', streams: '480M', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Ikaw', artist: 'Yeng Constantino', genre: 'Pop', tagline: 'Heartfelt OPM pop classic of devotion.', rankBadge: 'TOP 04 SPOTLIGHT', year: '2014', streams: '350M', image: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Dying Inside', artist: 'Darren Espanto', genre: 'Pop', tagline: 'Vocal pop powerhouse with energetic dance routines.', rankBadge: 'TOP 05 SPOTLIGHT', year: '2017', streams: '180M', image: 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Mahal Ko o Mahal Ako', artist: 'KZ Tandingan', genre: 'Pop', tagline: 'Soulful pop innovator with distinct vocal tone.', rankBadge: 'TOP 06 SPOTLIGHT', year: '2014', streams: '290M', image: 'https://images.unsplash.com/photo-1509773896068-7fd415d91e2e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Fool No More', artist: 'AC Bonifacio', genre: 'Pop', tagline: 'Dance pop sensation with international choreography.', rankBadge: 'TOP 07 SPOTLIGHT', year: '2021', streams: '45M', image: 'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Ate Sandali', artist: 'Maris Racal', genre: 'Pop', tagline: 'Quirky infectious electro-pop hitmaker.', rankBadge: 'TOP 08 SPOTLIGHT', year: '2021', streams: '62M', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Paligoy-ligoy', artist: 'Nadine Lustre', genre: 'Pop', tagline: 'Rhythmic pop siren with sleek stage presence.', rankBadge: 'TOP 09 SPOTLIGHT', year: '2014', streams: '130M', image: 'https://images.unsplash.com/photo-1514519334989-3d5c8b1a9f91?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Randomantic', artist: 'James Reid', genre: 'Pop', tagline: 'Urban pop heartthrob with catchy hooks.', rankBadge: 'TOP 10 SPOTLIGHT', year: '2015', streams: '175M', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Dahil Sa\'Yo', artist: 'Inigo Pascual', genre: 'Pop', tagline: 'Global pop single that topped Billboard PH.', rankBadge: 'TOP 11 SPOTLIGHT', year: '2016', streams: '260M', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Narito Ako', artist: 'Lyca Gairanod', genre: 'Pop', tagline: 'Powerhouse young pop vocalist champion.', rankBadge: 'TOP 12 SPOTLIGHT', year: '2014', streams: '95M', image: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Hallelujah', artist: 'Bamboo', genre: 'Pop / Rock', tagline: 'Pop rock anthem that ignited stadiums.', rankBadge: 'TOP 13 SPOTLIGHT', year: '2005', streams: '340M', image: 'https://images.unsplash.com/photo-1526478806334-5fd488fcaabc?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Mahal Na Mahal', artist: 'Sam Concepcion', genre: 'Pop', tagline: 'High-energy pop dancer and vocalist.', rankBadge: 'TOP 14 SPOTLIGHT', year: '2013', streams: '150M', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Tayong Dalawa', artist: 'Julie Anne San Jose', genre: 'Pop', tagline: 'Asia’s Limitless Star with versatile pop hits.', rankBadge: 'TOP 15 SPOTLIGHT', year: '2018', streams: '210M', image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=1200&q=85&auto=format&fit=crop' }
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
  const swapRef = useRef<CardSwapHandle>(null);
  const rotatingTextRef = useRef<RotatingTextRef>(null);
  
  // Active Category state
  const [activeTab, setActiveTab] = useState('P-POP');
  
  // swipedIdx tracks the card that has ALREADY been swiped (shown on the left side)
  const [swipedIdx, setSwipedIdx] = useState(0);

  // Retrieve 15 cards specific to the active category
  const activeCards = CATEGORY_CARDS_MAP[activeTab] || CATEGORY_CARDS_MAP['P-POP'];

  // When arriving at the third page, reset to Top 1 on the left side, and restart rotating text loop
  useEffect(() => {
    if (isActivePage) {
      setSwipedIdx(0);
      setActiveTab('P-POP');
      swapRef.current?.reset?.(1);
      rotatingTextRef.current?.reset?.();
    }
  }, [isActivePage]);

  // When the 3D stack shifts to nextFrontIdx, the card that was JUST SWIPED is the one right before it!
  const handleStackChange = (nextFrontIdx: number) => {
    const swiped = (nextFrontIdx - 1 + activeCards.length) % activeCards.length;
    setSwipedIdx(swiped);
  };

  // Jump to a specific swiped card (e.g. from pagination dots or category tabs)
  const jumpToSwiped = (targetSwipedIdx: number) => {
    setSwipedIdx(targetSwipedIdx);
    const nextInStack = (targetSwipedIdx + 1) % activeCards.length;
    swapRef.current?.reset?.(nextInStack);
  };

  // Category tab selection: loads 15 cards dedicated to that category!
  const handleCategorySelect = (category: string) => {
    setActiveTab(category);
    setSwipedIdx(0);
    setTimeout(() => {
      swapRef.current?.reset?.(1);
    }, 20);
  };

  // Swipe detection on the Left-Side Card for swipe left/right/up/down gestures
  const pointerStartRef = useRef<{ x: number; y: number; time: number } | null>(null);

  const handlePointerDown = (e: React.PointerEvent) => {
    pointerStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      time: performance.now()
    };
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!pointerStartRef.current) return;
    const dx = e.clientX - pointerStartRef.current.x;
    const dy = e.clientY - pointerStartRef.current.y;
    pointerStartRef.current = null;

    const absDx = Math.abs(dx);
    const absDy = Math.abs(dy);

    if (Math.hypot(dx, dy) < 25) return;

    if (absDx > absDy) {
      // Horizontal swipe
      if (dx < -25) {
        // Swipe Left -> next swiped card
        jumpToSwiped((swipedIdx + 1) % activeCards.length);
      } else if (dx > 25) {
        // Swipe Right -> previous swiped card
        jumpToSwiped((swipedIdx - 1 + activeCards.length) % activeCards.length);
      }
    } else {
      // Vertical swipe
      if (dy < -25) {
        // Swipe Up -> next swiped card
        jumpToSwiped((swipedIdx + 1) % activeCards.length);
      } else if (dy > 25) {
        // Swipe Down -> previous swiped card
        jumpToSwiped((swipedIdx - 1 + activeCards.length) % activeCards.length);
      }
    }
  };

  const currentCard = activeCards[swipedIdx] || activeCards[0];

  return (
    <div 
      id="card-swap-container"
      className="w-full h-full bg-black relative flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 lg:pt-12 pb-3 sm:pb-5 overflow-hidden select-none"
    >
      {/* Upper-left ambient background gradient color accent */}
      <div className="absolute top-6 -left-32 w-[520px] h-[520px] bg-gradient-to-r from-orange-500/25 via-amber-600/15 via-55% to-transparent blur-3xl pointer-events-none rounded-full" />

      {/* Ambient background glow (right side) */}
      <div className="absolute bottom-10 -right-28 w-[620px] h-[620px] bg-gradient-to-tl from-orange-500/30 via-amber-600/15 via-60% to-transparent blur-3xl pointer-events-none rounded-full" />

      {/* Top Header Title with Motion 3D Rotating Text */}
      <div className="relative z-20 flex flex-col items-center text-center max-w-5xl mx-auto mt-2 sm:mt-4 mb-1 sm:mb-2 lg:mb-2 shrink-0">
        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white font-display drop-shadow-[0_10px_25px_rgba(0,0,0,0.8)] uppercase flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          <span>TOP 25 ARTIST PER</span>
          <RotatingText
            ref={rotatingTextRef}
            texts={ROTATING_CATEGORIES}
            effect="flip"
            direction="up"
            loop={false}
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
        <p className="text-xs sm:text-sm text-slate-400 max-w-lg mt-1 font-normal">
          Definitive spotlight rankings across Filipino music categories and stages
        </p>

        {/* Category Tab Text Bar positioned close above the cards */}
        <div className="flex items-center justify-center gap-3 sm:gap-5 md:gap-6 lg:gap-8 flex-wrap max-w-5xl mx-auto mt-2 sm:mt-2.5 px-3 py-0.5">
          <span className="text-xs sm:text-sm md:text-base font-[200] text-white font-display tracking-widest uppercase px-1 sm:px-2">
            CATEGORY:
          </span>
          {CATEGORY_TABS.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategorySelect(cat)}
              className={`px-2 sm:px-3 py-1 text-sm sm:text-base md:text-lg font-[200] tracking-wider uppercase transition-all duration-300 cursor-pointer ${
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

      {/* Centered container with generous center gap between left card and right cards */}
      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-center gap-10 sm:gap-14 lg:gap-20 xl:gap-28 max-w-7xl w-full px-2 sm:px-4">
        {/* LEFT SIDE: Card that has already been swiped (Defaults to Top 1, updates with any swipe) */}
        <div className="relative z-20 w-full max-w-[370px] sm:max-w-[430px] lg:max-w-[470px] xl:max-w-[500px] flex flex-col items-center shrink-0">
          <div
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            className="relative w-full rounded-3xl overflow-hidden border border-white/10 bg-neutral-950/90 shadow-2xl shadow-black/80 group cursor-grab active:cursor-grabbing transition-all duration-300 hover:border-orange-500/40"
          >
            {/* Card Hero Image Area */}
            <div className="relative w-full h-[250px] sm:h-[300px] lg:h-[340px] xl:h-[370px] overflow-hidden bg-neutral-900">
              <img
                key={currentCard.image}
                src={currentCard.image}
                alt={currentCard.artist}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Dark glassmorphic gradient overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent pointer-events-none" />

              {/* Ambient Watermark Number in background */}
              <div className="absolute bottom-2 right-4 text-7xl sm:text-8xl font-black text-white/[0.08] font-display pointer-events-none select-none">
                {String(swipedIdx + 1).padStart(2, '0')}
              </div>
            </div>

            {/* Card Details Body */}
            <div className="p-4 sm:p-5 lg:p-6 flex flex-col gap-2 relative z-10 bg-black/95">
              {/* Genre & Timeline */}
              <div className="flex items-center gap-2 text-xs font-bold text-orange-400 tracking-wider uppercase">
                <span>{currentCard.genre}</span>
                {currentCard.year && <span className="text-white/40">• {currentCard.year}</span>}
              </div>

              {/* Artist Name Only */}
              <div className="flex flex-col gap-0.5">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white font-display tracking-tight leading-tight drop-shadow-sm">
                  {currentCard.artist}
                </h2>
              </div>

              {/* Atmospheric Tagline */}
              <p className="text-xs sm:text-sm text-white/60 leading-relaxed italic line-clamp-2 pt-0.5">
                "{currentCard.tagline}"
              </p>

              {/* Bottom Status */}
              <div className="pt-3 flex items-center justify-between border-t border-white/10 mt-1">
                <div className="flex items-center gap-2.5">
                  {/* Audio Pulse Visualizer bars */}
                  <div className="flex items-end gap-1 h-3.5" title="Now playing preview">
                    <span className="w-1 bg-orange-500 rounded-full animate-[pulse_0.7s_ease-in-out_infinite] h-2.5" />
                    <span className="w-1 bg-amber-400 rounded-full animate-[pulse_1.1s_ease-in-out_infinite] h-3.5" />
                    <span className="w-1 bg-orange-400 rounded-full animate-[pulse_0.9s_ease-in-out_infinite] h-2" />
                    <span className="w-1 bg-orange-600 rounded-full animate-[pulse_1.3s_ease-in-out_infinite] h-3" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: 3D Card Stack (15 Cards for selected Category) */}
        <div className="relative z-10 flex items-center justify-center shrink-0">
          {/* 3D CardSwap Stack */}
          <div className="relative w-[340px] sm:w-[420px] md:w-[440px] h-[500px] sm:h-[590px] lg:h-[630px] flex items-center justify-center">
            <CardSwap
              key={activeTab}
              ref={swapRef}
              items={activeCards}
              width={420}
              height={450}
              cardDistance={0}
              verticalDistance={68}
              depth={75}
              skewAmount={0}
              visibleCards={5}
              delay={3800}
              autoplay={false}
              pauseOnHover={true}
              draggable={true}
              speed={1.05}
              bounce={0.35}
              parallax={0.45}
              hoverSpread={0.12}
              dim={0.35}
              cardRadius={22}
              theme="dark"
              onChange={handleStackChange}
              className="w-full h-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardSwapPage;
