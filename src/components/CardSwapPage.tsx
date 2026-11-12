/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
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
    { title: 'Nadarang', artist: 'Shanti Dope', genre: 'Hip-Hop / Pop', tagline: 'Prodigal lyricist with unstoppable flow.', year: '2017', streams: '410M', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Dance With You', artist: 'Skusta Clee', genre: 'Hip-Hop / Melodic', tagline: 'Pioneer of modern melodic Pinoy hip-hop beats.', year: '2020', streams: '390M', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&q=85&auto=format&fit=crop' },
    { title: '4 AM', artist: 'Hellmerry', genre: 'Hip-Hop / Drill', tagline: 'Rising Manila drill and street rap heavyweight.', year: '2023', streams: '95M', image: 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Manila Drill', artist: 'OJ River', genre: 'Hip-Hop / Trap', tagline: 'Gritty street rhythms and energetic lyricism.', year: '2023', streams: '78M', image: 'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Panalo', artist: 'Ez Mil', genre: 'Hip-Hop / World', tagline: 'Global Pinoy hip-hop sensation signed to Shady Records.', year: '2021', streams: '180M', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'BMW', artist: 'Because', genre: 'Hip-Hop / Trap', tagline: 'Melodic trap crooner with slick nocturnal vibes.', year: '2019', streams: '165M', image: 'https://images.unsplash.com/photo-1514519334989-3d5c8b1a9f91?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Ikaw Lang', artist: 'Kiyo', genre: 'Lo-Fi Hip-Hop', tagline: 'Chill lo-fi rap storyteller capturing youth romance.', year: '2019', streams: '210M', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Hayaan Mo Sila', artist: 'Ex Battalion', genre: 'Hip-Hop / Pop', tagline: 'Catchy melodic hip-hop chart-topping collective.', year: '2017', streams: '340M', image: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=1200&q=85&auto=format&fit=crop' },
    { title: 'NENENG B', artist: 'Nik Makino', genre: 'Hip-Hop / Party', tagline: 'Viral hip-hop party anthem record holder.', year: '2019', streams: '290M', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&q=85&auto=format&fit=crop' },
    { title: 'HOYA', artist: 'Alisson Shore', genre: 'Hip-Hop / R&B', tagline: 'Urban hip-hop crooner and intricate producer.', year: '2021', streams: '88M', image: 'https://images.unsplash.com/photo-1526478806334-5fd488fcaabc?w=1200&q=85&auto=format&fit=crop' },
    { title: 'ROCKSTA', artist: 'FELIP', genre: 'Hip-Hop / Solo', tagline: 'Fierce solo rap experimentation and heavy beats.', year: '2023', streams: '64M', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Alam Mo Ba Girl', artist: 'Hev Abi', genre: 'Hip-Hop / Melodic', tagline: 'Catchy street romance anthem dominating Spotify PH.', year: '2023', streams: '195M', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Bagger', artist: 'Bugoy na Koykoy', genre: 'Hip-Hop / Gangsta', tagline: 'Underground Manila hip-hop pioneer.', year: '2020', streams: '120M', image: 'https://images.unsplash.com/photo-1509773896068-7fd415d91e2e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Millo', artist: 'Cookie$', genre: 'Hip-Hop / Bisdak', tagline: 'Visayan rap powerhouse bringing regional drill.', year: '2022', streams: '85M', image: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Simula', artist: 'PriceTagg', genre: 'Hip-Hop / Hardcore', tagline: 'Heavyweight battle rap icon.', year: '2019', streams: '150M', image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Machinegun', artist: 'Loonie', genre: 'Hip-Hop / Lyricist', tagline: 'Undisputed king of Philippine rap battles.', year: '2016', streams: '230M', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Urong Sulong', artist: 'Kiyo', genre: 'Lo-Fi Hip-Hop', tagline: 'Subtle acoustic hip-hop warmth.', year: '2020', streams: '98M', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Pano Sa Akin', artist: 'Yuridope', genre: 'Hip-Hop / Chill', tagline: 'Melodic rap story of unrequited love.', year: '2021', streams: '110M', image: 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Gupit Bago', artist: 'MatthaiOS', genre: 'Hip-Hop / Club', tagline: 'Viral club rap anthem.', year: '2020', streams: '140M', image: 'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Elevate', artist: 'Because', genre: 'Hip-Hop / Melodic', tagline: 'Atmospheric urban trap soundscapes.', year: '2021', streams: '130M', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Sumugal', artist: 'Flow G & Skusta Clee', genre: 'Hip-Hop / Trap', tagline: 'High-stakes trap anthem collaboration.', year: '2023', streams: '210M', image: 'https://images.unsplash.com/photo-1514519334989-3d5c8b1a9f91?w=1200&q=85&auto=format&fit=crop' }
  ],
  'P-POP': [
    { title: 'GENTO Arena', artist: 'SB19', genre: 'P-Pop', tagline: 'P-Pop Kings pioneering global Pinoy music standards.', year: '2023', streams: '95M', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Pantropiko', artist: 'BINI', genre: 'P-Pop', tagline: 'Nation’s Girl Group with infectious summer pop energy.', year: '2024', streams: '110M', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Maharani', artist: 'ALAMAT', genre: 'P-Pop', tagline: 'Neo-cultural P-Pop blending regional Philippine languages.', year: '2022', streams: '45M', image: 'https://images.unsplash.com/photo-1509773896068-7fd415d91e2e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'It’s You', artist: 'VXON', genre: 'P-Pop', tagline: 'Monster rookies with sharp urban choreography.', year: '2023', streams: '28M', image: 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=1200&q=85&auto=format&fit=crop' },
    { title: 'BANG', artist: 'G22', genre: 'P-Pop', tagline: 'Female Alpha powerhouse trio dominating live stages.', year: '2022', streams: '32M', image: 'https://images.unsplash.com/photo-1514519334989-3d5c8b1a9f91?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Blah Blah', artist: 'KAIA', genre: 'P-Pop', tagline: 'Empowered girl power dance-pop beats.', year: '2023', streams: '19M', image: 'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Dash', artist: 'HORI7ON', genre: 'P-Pop', tagline: 'Global K-P-Pop crossover boy group.', year: '2023', streams: '54M', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Amigo', artist: 'PLUUS', genre: 'P-Pop', tagline: 'Dynamic youth boy band with infectious charms.', year: '2023', streams: '14M', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&q=85&auto=format&fit=crop' },
    { title: 'ADDA', artist: 'YARA', genre: 'P-Pop', tagline: 'Bold girl group harmonies and electric dance tracks.', year: '2023', streams: '12M', image: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Magnet', artist: 'BGYO', genre: 'P-Pop', tagline: 'Aces of P-Pop delivering high-caliber vocal performances.', year: '2022', streams: '60M', image: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Torpe', artist: 'AJAA', genre: 'P-Pop', tagline: 'Fresh-faced teen pop group with cheerful melodies.', year: '2023', streams: '10M', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&q=85&auto=format&fit=crop' },
    { title: 'WIN', artist: 'Press Hit Play', genre: 'P-Pop', tagline: 'Vocal powerhouse P-Pop quintet.', year: '2022', streams: '18M', image: 'https://images.unsplash.com/photo-1526478806334-5fd488fcaabc?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Bling Bling', artist: 'DIONE', genre: 'P-Pop', tagline: 'Fierce girl group visuals and pop dance anthems.', year: '2023', streams: '15M', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Bulan', artist: 'FELIP', genre: 'P-Pop / Solo', tagline: 'Mythological Pinoy hip-hop and solo P-Pop excellence.', year: '2022', streams: '38M', image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Fly High', artist: '1st.One', genre: 'P-Pop', tagline: 'Passionate performance group bridging culture.', year: '2022', streams: '22M', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Salamin, Salamin', artist: 'BINI', genre: 'P-Pop', tagline: 'Viral pop sensation breaking stream records.', year: '2024', streams: '130M', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Day & Night', artist: 'ALAMAT', genre: 'P-Pop', tagline: 'Multilingual tropical dance pop track.', year: '2023', streams: '40M', image: 'https://images.unsplash.com/photo-1509773896068-7fd415d91e2e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'I Want You', artist: 'SB19', genre: 'P-Pop / R&B', tagline: 'Sultry neo-soul R&B P-Pop track.', year: '2023', streams: '75M', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Karera', artist: 'BINI', genre: 'P-Pop', tagline: 'Inspirational pop anthem celebrating life at your own pace.', year: '2023', streams: '88M', image: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Moonlight', artist: 'SB19 & Ian Asher', genre: 'P-Pop', tagline: 'International EDM crossover hit.', year: '2024', streams: '65M', image: 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Wild Tonight', artist: 'Josh Cullen', genre: 'P-Pop / Solo', tagline: 'High-energy solo vampire pop anthem.', year: '2023', streams: '35M', image: 'https://images.unsplash.com/photo-1514519334989-3d5c8b1a9f91?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Liham', artist: 'SB19', genre: 'P-Pop / Ballad', tagline: 'Poetic ballad written as a vow of eternal gratitude.', year: '2023', streams: '50M', image: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Cherry On Top', artist: 'BINI', genre: 'P-Pop', tagline: 'Bubbly global pop track taking over international charts.', year: '2024', streams: '90M', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&q=85&auto=format&fit=crop' },
    { title: 'The Light', artist: 'BGYO', genre: 'P-Pop', tagline: 'Inspirational pop debut single.', year: '2021', streams: '42M', image: 'https://images.unsplash.com/photo-1526478806334-5fd488fcaabc?w=1200&q=85&auto=format&fit=crop' },
    { title: 'KBye', artist: 'ALAMAT', genre: 'P-Pop', tagline: 'Debut multi-language regional P-Pop single.', year: '2021', streams: '30M', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85&auto=format&fit=crop' }
  ],
  'INDIE FOLK': [
    { title: 'Tingin', artist: 'Cup of Joe', genre: 'Indie Folk', tagline: 'Baguio acoustic indie folk with soaring romantic harmonies.', year: '2023', streams: '185M', image: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Pasilyo', artist: 'SunKissed Lola', genre: 'Indie Folk', tagline: 'Warm wedding anthem draped in acoustic guitar tones.', year: '2023', streams: '210M', image: 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Araw-Araw', artist: 'Ben&Ben', genre: 'Indie Folk', tagline: 'Nine-piece orchestral folk pop harmonizing devotion.', year: '2019', streams: '310M', image: 'https://images.unsplash.com/photo-1526478806334-5fd488fcaabc?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Sa Hindi Pag-alala', artist: 'Munimuni', genre: 'Indie Folk', tagline: 'Makata pop with haunting flute melodies and acoustic depth.', year: '2019', streams: '72M', image: 'https://images.unsplash.com/photo-1509773896068-7fd415d91e2e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Parallel Universe', artist: 'Clara Benin', genre: 'Indie Folk', tagline: 'Intimate acoustic storyteller with ethereal vocals.', year: '2023', streams: '48M', image: 'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Home', artist: 'Reese Lansangan', genre: 'Indie Folk', tagline: 'Whimsical acoustic folk songwriter and visual artist.', year: '2016', streams: '55M', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Yakap', artist: 'Any Name’s Okay', genre: 'Indie Folk', tagline: 'Youthful nostalgic indie pop folk ensemble.', year: '2022', streams: '34M', image: 'https://images.unsplash.com/photo-1514519334989-3d5c8b1a9f91?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Hiwaga', artist: 'Syd Hartha', genre: 'Indie Folk', tagline: 'Vulnerable acoustic storytelling with poetic lyrics.', year: '2021', streams: '29M', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Nadarang Acoustic', artist: 'Geiko', genre: 'Indie Folk', tagline: 'Chill acoustic bedroom pop warmth.', year: '2023', streams: '25M', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Ikot', artist: 'Over October', genre: 'Indie Folk', tagline: 'Melodic indie rock folk driving road-trip anthems.', year: '2023', streams: '62M', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&q=85&auto=format&fit=crop' },
    { title: 'RomCom', artist: 'Rob Deniel', genre: 'Indie Folk', tagline: 'Vintage 70s retro romance acoustic vibes.', year: '2023', streams: '88M', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&q=85&auto=format&fit=crop' },
    { title: '711', artist: 'Toneejay', genre: 'Indie Folk', tagline: 'Soul-stirring acoustic ballad of pure comfort.', year: '2023', streams: '105M', image: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Saan?', artist: 'Maki', genre: 'Indie Folk', tagline: 'Heartfelt indie pop acoustic longing.', year: '2023', streams: '120M', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Pelikula', artist: 'Janine Teñoso', genre: 'Indie Folk', tagline: 'Cinematic acoustic duet and solo folk pop.', year: '2021', streams: '94M', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Magkaibigan', artist: 'Coeli', genre: 'Indie Folk', tagline: 'Cello folk artist crafting organic acoustic soundscapes.', year: '2020', streams: '16M', image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Estranghero', artist: 'Cup of Joe', genre: 'Indie Folk', tagline: 'Nostalgic acoustic Baguio indie single.', year: '2022', streams: '70M', image: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Kathang Isip', artist: 'Ben&Ben', genre: 'Indie Folk', tagline: 'Record-breaking heartbreak indie folk classic.', year: '2017', streams: '420M', image: 'https://images.unsplash.com/photo-1526478806334-5fd488fcaabc?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Solomonic', artist: 'Munimuni', genre: 'Indie Folk', tagline: 'Poetic Makata folk pop composition.', year: '2020', streams: '45M', image: 'https://images.unsplash.com/photo-1509773896068-7fd415d91e2e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Wine', artist: 'Clara Benin', genre: 'Indie Folk', tagline: 'Soothing acoustic indie folk single.', year: '2018', streams: '32M', image: 'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Tahanan', artist: 'Adie', genre: 'Indie Folk', tagline: 'Acoustic sanctuary ballad of comfort.', year: '2021', streams: '210M', image: 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Leaves', artist: 'Ben&Ben', genre: 'Indie Folk', tagline: 'Healing acoustic orchestral folk anthem.', year: '2017', streams: '290M', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Bawat Piyesa', artist: 'Munimuni', genre: 'Indie Folk', tagline: 'Tender acoustic love poem.', year: '2021', streams: '80M', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Patutunguhan', artist: 'Cup of Joe', genre: 'Indie Folk', tagline: 'Reflective Baguio acoustic indie tracks.', year: '2023', streams: '95M', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Mahika', artist: 'Adie', genre: 'Indie Folk', tagline: 'Acoustic indie pop crossover hit.', year: '2022', streams: '230M', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Dilaw', artist: 'Maki', genre: 'Indie Folk', tagline: 'Emotional indie pop acoustic breakout track.', year: '2024', streams: '160M', image: 'https://images.unsplash.com/photo-1514519334989-3d5c8b1a9f91?w=1200&q=85&auto=format&fit=crop' }
  ],
  'ROCK': [
    { title: 'Raining in Manila', artist: 'Lola Amour', genre: 'Rock', tagline: 'Brass rock powerhouse with infectious funky grooves.', year: '2023', streams: '200M', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Uhaw', artist: 'Dilaw', genre: 'Rock', tagline: 'Visceral alternative rock with soaring electric guitar solos.', year: '2023', streams: '190M', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Huling El Bimbo', artist: 'Eraserheads', genre: 'Rock', tagline: 'The legendary national anthem of Pinoy rock culture.', year: '1995', streams: '850M', image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Halaga', artist: 'Parokya ni Edgar', genre: 'Rock', tagline: 'Classic OPM rock icons bringing timeless brotherhood jams.', year: '1999', streams: '700M', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=1200&q=85&auto=format&fit=crop' },
    { title: '214', artist: 'Rivermaya', genre: 'Rock', tagline: 'Alternative rock royalty with iconic guitar leads.', year: '1994', streams: '650M', image: 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Kung \'Di Rin Lang Ikaw', artist: 'December Avenue', genre: 'Rock', tagline: 'Alternative emotional rock that broke national streaming records.', year: '2018', streams: '900M', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Ere', artist: 'Juan Karlos', genre: 'Rock', tagline: 'Blues rock ballad that conquered global Spotify charts.', year: '2023', streams: '350M', image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Narda', artist: 'Kamikazee', genre: 'Rock', tagline: 'High-octane punk rock energetic concert staples.', year: '2006', streams: '500M', image: 'https://images.unsplash.com/photo-1509773896068-7fd415d91e2e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'KLSP', artist: 'Sponge Cola', genre: 'Rock', tagline: 'Arena rock titans with melodic power chords.', year: '2004', streams: '320M', image: 'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Noypi', artist: 'Bamboo', genre: 'Rock', tagline: 'Hard-hitting patriotic rock anthem voice.', year: '2004', streams: '410M', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Castaway', artist: 'Franco', genre: 'Rock', tagline: 'Heavy reggae rock grooves and soaring solos.', year: '2010', streams: '180M', image: 'https://images.unsplash.com/photo-1514519334989-3d5c8b1a9f91?w=1200&q=85&auto=format&fit=crop' },
    { title: 'First of Summer', artist: 'Urbandub', genre: 'Rock', tagline: 'Cebuano rock pioneers crafting sonic waves.', year: '2005', streams: '210M', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Jopay', artist: 'Mayonnaise', genre: 'Rock', tagline: 'Grunge alt rock anthem that defined a generation.', year: '2004', streams: '390M', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Akin Ka Na Lang', artist: 'Itchyworms', genre: 'Rock', tagline: 'Witty power pop rock songwriting masters.', year: '2006', streams: '280M', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Magbalik', artist: 'Callalily', genre: 'Rock', tagline: 'Pop rock nostalgic breakout classic.', year: '2006', streams: '430M', image: 'https://images.unsplash.com/photo-1526478806334-5fd488fcaabc?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Sanctuary', artist: 'Lola Amour', genre: 'Rock', tagline: 'Brass rock horn section grooves.', year: '2022', streams: '85M', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Bawat Daan', artist: 'Ebe Dancel', genre: 'Rock', tagline: 'Acoustic alt-rock poetry master.', year: '2015', streams: '160M', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Spoliarium', artist: 'Imago', genre: 'Rock', tagline: 'Alternative female-fronted rock hit.', year: '2004', streams: '190M', image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Antukin', artist: 'Rico Blanco', genre: 'Rock', tagline: 'Iconic solo rock creative mastermind.', year: '2008', streams: '230M', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Beer', artist: 'Itchyworms', genre: 'Rock', tagline: 'Universal Pinoy rock drinking anthem.', year: '2005', streams: '310M', image: 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Tatsulok', artist: 'Bamboo', genre: 'Rock', tagline: 'Socially conscious hard rock anthem.', year: '2007', streams: '370M', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Same Ground', artist: 'Kitchie Nadal', genre: 'Rock', tagline: 'Classic female alt-rock acoustic single.', year: '2004', streams: '260M', image: 'https://images.unsplash.com/photo-1509773896068-7fd415d91e2e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Alapaap', artist: 'Eraserheads', genre: 'Rock', tagline: 'Psychedelic 90s OPM rock classic.', year: '1994', streams: '480M', image: 'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Harana', artist: 'Parokya ni Edgar', genre: 'Rock', tagline: 'Traditional serenading acoustic rock jam.', year: '1997', streams: '520M', image: 'https://images.unsplash.com/photo-1514519334989-3d5c8b1a9f91?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Ligaya', artist: 'Eraserheads', genre: 'Rock', tagline: 'Timeless pop rock romance classic.', year: '1993', streams: '410M', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200&q=85&auto=format&fit=crop' }
  ],
  'BALLAD': [
    { title: 'Tagpuan', artist: 'Moira Dela Torre', genre: 'Ballad', tagline: 'Heartbreak queen delivering tear-stained acoustic prayers.', year: '2018', streams: '1.5B', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&q=85&auto=format&fit=crop' },
    { title: 'PADAYON', artist: 'The Juans', genre: 'Ballad', tagline: 'Nocturnal pop balladeers guiding weary souls.', year: '2021', streams: '280M', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Palagi', artist: 'TJ Monterde', genre: 'Ballad', tagline: 'Vispop acoustic master with tender love vows.', year: '2023', streams: '160M', image: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Mahika', artist: 'Adie & Janine Berdin', genre: 'Ballad', tagline: 'Soulful duet capturing magical instant attraction.', year: '2022', streams: '230M', image: 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Ikaw Lang', artist: 'Nobita', genre: 'Ballad', tagline: 'Bittersweet romantic ballads of devoted promise.', year: '2021', streams: '290M', image: 'https://images.unsplash.com/photo-1509773896068-7fd415d91e2e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Sino', artist: 'Unique Salonga', genre: 'Ballad', tagline: 'Avant-garde balladeer with falsetto poetry.', year: '2018', streams: '140M', image: 'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Tala', artist: 'Sarah Geronimo', genre: 'Ballad / Pop', tagline: 'Pop royalty with soaring vocal masterclasses.', year: '2016', streams: '400M', image: 'https://images.unsplash.com/photo-1514519334989-3d5c8b1a9f91?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Lead Me Lord', artist: 'Gary Valenciano', genre: 'Ballad', tagline: 'Inspirational music legend Mr. Pure Energy.', year: '1989', streams: '180M', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Dadalhin', artist: 'Regine Velasquez', genre: 'Ballad', tagline: 'Asia’s Songbird with unmatched belting power.', year: '2001', streams: '310M', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Nandito Ako', artist: 'Ogie Alcasid', genre: 'Ballad', tagline: 'OPM master composer of everlasting love songs.', year: '1989', streams: '250M', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Pagbigyang Muli', artist: 'Erik Santos', genre: 'Ballad', tagline: 'Prince of Pop Ballads with dramatic vocal range.', year: '2004', streams: '190M', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Hawak Kamay', artist: 'Yeng Constantino', genre: 'Ballad', tagline: 'Pop rock balladeer inspiring comfort.', year: '2006', streams: '360M', image: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=1200&q=85&auto=format&fit=crop' },
    { title: 'The Past', artist: 'Jed Madela', genre: 'Ballad', tagline: 'World champion vocalist with pristine notes.', year: '2005', streams: '130M', image: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=1200&q=85&auto=format&fit=crop' },
    { title: 'The Way You Look At Me', artist: 'Christian Bautista', genre: 'Ballad', tagline: 'Asia’s Romantic Balladeer.', year: '2004', streams: '270M', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Hanggang', artist: 'Wency Cornejo', genre: 'Ballad', tagline: 'Everlasting wedding classic ballad.', year: '2002', streams: '210M', image: 'https://images.unsplash.com/photo-1526478806334-5fd488fcaabc?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Paubaya', artist: 'Moira Dela Torre', genre: 'Ballad', tagline: 'Heart-touching forgiveness ballad.', year: '2020', streams: '340M', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Dito Ka Lang', artist: 'Inigo Pascual', genre: 'Ballad', tagline: 'Gentle romantic acoustic single.', year: '2021', streams: '65M', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Tulog Na', artist: 'Sugarfree', genre: 'Ballad', tagline: 'Tender lullaby ballad of comfort.', year: '2004', streams: '140M', image: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Before I Let You Go', artist: 'Freestyle', genre: 'Ballad', tagline: 'Classic 90s Pinoy R&B ballad.', year: '1998', streams: '280M', image: 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Forevermore', artist: 'Side A', genre: 'Ballad', tagline: 'The gold standard of Philippine love songs.', year: '1995', streams: '490M', image: 'https://images.unsplash.com/photo-1509773896068-7fd415d91e2e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Stay', artist: 'Carol Banawa', genre: 'Ballad', tagline: 'Sentimental acoustic pop classic.', year: '2003', streams: '220M', image: 'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Kunwari', artist: 'Sponge Cola', genre: 'Ballad', tagline: 'Bittersweet pop ballad.', year: '2017', streams: '95M', image: 'https://images.unsplash.com/photo-1514519334989-3d5c8b1a9f91?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Bawat Araw', artist: 'Toneejay', genre: 'Ballad', tagline: 'Heartfelt modern acoustic devotion.', year: '2023', streams: '110M', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Kahit Maputi Na Ang Buhok Ko', artist: 'Rey Valera', genre: 'Ballad', tagline: 'Legendary timeless OPM love song.', year: '1978', streams: '380M', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Ikaw Ang Aking Pangarap', artist: 'Martin Nievera', genre: 'Ballad', tagline: 'Concert King grand romantic ballad.', year: '2008', streams: '170M', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&q=85&auto=format&fit=crop' }
  ],
  'POP': [
    { title: 'Pantropiko', artist: 'BINI', genre: 'Pop', tagline: 'Nation’s girl group with tropical viral pop fever.', year: '2024', streams: '250M', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200&q=85&auto=format&fit=crop' },
    { title: 'GENTO', artist: 'SB19', genre: 'Pop', tagline: 'Global P-Pop phenomenon leading modern Pinoy pop.', year: '2023', streams: '215M', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Pano', artist: 'Zack Tabudlo', genre: 'Pop', tagline: 'Record-shattering heartbreak pop anthem.', year: '2021', streams: '480M', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Ikaw', artist: 'Yeng Constantino', genre: 'Pop', tagline: 'Heartfelt OPM pop classic of devotion.', year: '2014', streams: '350M', image: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Dying Inside', artist: 'Darren Espanto', genre: 'Pop', tagline: 'Vocal pop powerhouse with energetic dance routines.', year: '2017', streams: '180M', image: 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Mahal Ko o Mahal Ako', artist: 'KZ Tandingan', genre: 'Pop', tagline: 'Soulful pop innovator with distinct vocal tone.', year: '2014', streams: '290M', image: 'https://images.unsplash.com/photo-1509773896068-7fd415d91e2e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Fool No More', artist: 'AC Bonifacio', genre: 'Pop', tagline: 'Dance pop sensation with international choreography.', year: '2021', streams: '45M', image: 'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Ate Sandali', artist: 'Maris Racal', genre: 'Pop', tagline: 'Quirky infectious electro-pop hitmaker.', year: '2021', streams: '62M', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Paligoy-ligoy', artist: 'Nadine Lustre', genre: 'Pop', tagline: 'Rhythmic pop siren with sleek stage presence.', year: '2014', streams: '130M', image: 'https://images.unsplash.com/photo-1514519334989-3d5c8b1a9f91?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Randomantic', artist: 'James Reid', genre: 'Pop', tagline: 'Urban pop heartthrob with catchy hooks.', year: '2015', streams: '175M', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Dahil Sa\'Yo', artist: 'Inigo Pascual', genre: 'Pop', tagline: 'Global pop single that topped Billboard PH.', year: '2016', streams: '260M', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Narito Ako', artist: 'Lyca Gairanod', genre: 'Pop', tagline: 'Powerhouse young pop vocalist champion.', year: '2014', streams: '95M', image: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Hallelujah', artist: 'Bamboo', genre: 'Pop / Rock', tagline: 'Pop rock anthem that ignited stadiums.', year: '2005', streams: '340M', image: 'https://images.unsplash.com/photo-1526478806334-5fd488fcaabc?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Mahal Na Mahal', artist: 'Sam Concepcion', genre: 'Pop', tagline: 'High-energy pop dancer and vocalist.', year: '2013', streams: '150M', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Tayong Dalawa', artist: 'Julie Anne San Jose', genre: 'Pop', tagline: 'Asia’s Limitless Star with versatile pop hits.', year: '2018', streams: '210M', image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Salamin, Salamin', artist: 'BINI', genre: 'Pop', tagline: 'Infectious dance pop mirror anthem.', year: '2024', streams: '140M', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Give Me Crazy', artist: 'James Reid', genre: 'Pop', tagline: 'Sleek urban pop dance track.', year: '2017', streams: '80M', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Yakap Sa Dilim', artist: 'Orange and Lemons', genre: 'Pop', tagline: 'Retro pop cover classic.', year: '2005', streams: '190M', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Mr. Kupido', artist: 'Rachel Alejandro', genre: 'Pop', tagline: 'Iconic 90s OPM pop hit.', year: '1994', streams: '110M', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Mr. Right', artist: 'Kim Chiu', genre: 'Pop', tagline: 'Bubbly romantic pop anthem.', year: '2015', streams: '75M', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Pinoy Ako', artist: 'Orange and Lemons', genre: 'Pop', tagline: 'National reality TV pop theme tune.', year: '2005', streams: '320M', image: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Nagsasawa Ka Na Ba', artist: 'Bryan Termulo', genre: 'Pop', tagline: 'Heartfelt OPM pop ballad single.', year: '2012', streams: '85M', image: 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Simpleng Tulad Mo', artist: 'Daniel Padilla', genre: 'Pop', tagline: 'Teen pop romance anthem.', year: '2014', streams: '270M', image: 'https://images.unsplash.com/photo-1509773896068-7fd415d91e2e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Nasayo Na Ang Lahat', artist: 'Daniel Padilla', genre: 'Pop', tagline: 'Award-winning OPM pop hit.', year: '2013', streams: '310M', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85&auto=format&fit=crop' },
    { title: 'Karera', artist: 'BINI', genre: 'Pop', tagline: 'Viral empowering pop song.', year: '2023', streams: '95M', image: 'https://images.unsplash.com/photo-1514519334989-3d5c8b1a9f91?w=1200&q=85&auto=format&fit=crop' }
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
  const [currentIndex, setCurrentIndex] = useState(0); // TOP 01 starts centered by default

  // Opening transition:
  // 1. First fade in glassmorphism overlay upon viewing page
  // 2. After 0.5s, fade in collected cards in the center
  // 3. After 1.0s hold, start scattering cards left and right while header/categories fade in
  const containerRef = useRef<HTMLDivElement>(null);
  const [sequencePhase, setSequencePhase] = useState<'idle' | 'glass' | 'collected' | 'scattered'>('idle');
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const cards = CATEGORY_CARDS_MAP[activeTab] || CATEGORY_CARDS_MAP['P-POP'];
  const activeCard = cards[currentIndex] || cards[0];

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

  useEffect(() => {
    if (isActivePage) {
      setActiveTab('P-POP');
      setCurrentIndex(0);
      rotatingTextRef.current?.reset?.();
    } else {
      if (timerRef.current) clearTimeout(timerRef.current);
      setSequencePhase('idle');
    }
  }, [isActivePage]);

  const handleCategorySelect = (category: string) => {
    setActiveTab(category);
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

  // Drag / Swipe handling to roll cards left and right
  const dragStartRef = useRef<number | null>(null);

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

  return (
    <div 
      id="card-swap-container"
      ref={containerRef}
      className="w-full min-h-screen relative flex flex-col items-center justify-between p-4 sm:p-5 overflow-hidden select-none bg-transparent"
    >
      {/* Glassmorphism background inset with dynamic centered card reflection */}
      <div className={`absolute inset-[15px] sm:inset-[18px] rounded-[12px] overflow-hidden border border-white/30 shadow-[inset_0_0_100px_rgba(255,255,255,0.2)] pointer-events-none z-0 transition-all duration-700 ease-out ${
        isGlassVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.98]'
      }`}>
        {/* Dynamic artwork reflection - subtle blur so the image is clearly visible through the glass */}
        <img
          key={activeCard.image}
          src={activeCard.image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover scale-105 blur-lg opacity-65 transition-all duration-700 ease-out"
        />
        {/* Light glass surface overlay & soft gradient scrims */}
        <div className="absolute inset-0 bg-black/35 backdrop-blur-md" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/30" />
      </div>

      {/* Ambient glass reflection highlights */}
      <div className={`absolute top-10 left-10 w-[500px] h-[500px] bg-white/20 blur-3xl rounded-full pointer-events-none z-0 transition-opacity duration-700 ease-out ${
        isGlassVisible ? 'opacity-100' : 'opacity-0'
      }`} />
      <div className={`absolute bottom-10 right-10 w-[500px] h-[500px] bg-white/15 blur-3xl rounded-full pointer-events-none z-0 transition-opacity duration-700 ease-out ${
        isGlassVisible ? 'opacity-100' : 'opacity-0'
      }`} />

      {/* Main Header Area - opening fade in transition when cards scatter */}
      <div className={`relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto pt-6 transition-all duration-1000 ease-out ${
        isScattered
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 -translate-y-8 pointer-events-none'
      }`}>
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
        <div className="flex items-center justify-center gap-3 sm:gap-5 md:gap-6 lg:gap-8 flex-wrap max-w-5xl mx-auto mt-4 px-3 py-1">
          <span className="text-xs sm:text-sm md:text-base font-[300] text-white font-display tracking-widest uppercase px-1 sm:px-2">
            CATEGORY:
          </span>
          {CATEGORY_TABS.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategorySelect(cat)}
              className={`px-2 sm:px-3 py-1 text-sm sm:text-base md:text-lg font-[300] tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                activeTab === cat
                  ? 'text-orange-500 drop-shadow-[0_0_14px_rgba(249,115,22,0.7)] scale-110 font-bold'
                  : 'text-white/70 hover:text-white hover:scale-105'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Quick Rank Jump Pill Controls (TOP 01 - 05, 06 - 10, 11 - 15, 16 - 20, 21 - 25) */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap max-w-4xl mx-auto mt-3 px-2">
          {[
            { label: 'TOP 1 - 5', target: 0 },
            { label: 'TOP 6 - 10', target: 5 },
            { label: 'TOP 11 - 15', target: 10 },
            { label: 'TOP 16 - 20', target: 15 },
            { label: 'TOP 21 - 25', target: 20 },
          ].map((tier) => {
            const isTierActive = currentIndex >= tier.target && currentIndex < tier.target + 5;
            return (
              <button
                key={tier.label}
                onClick={() => setCurrentIndex(tier.target)}
                className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider transition-all duration-300 cursor-pointer border ${
                  isTierActive
                    ? 'bg-orange-500 text-slate-950 border-orange-400 shadow-[0_0_12px_rgba(249,115,22,0.6)] scale-105'
                    : 'bg-black/40 text-white/70 border-white/20 hover:text-white hover:border-white/40'
                }`}
              >
                {tier.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Horizontal Carousel Cover Flow Layout with Navigation Arrow Controls */}
      <div 
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="relative z-20 w-full max-w-7xl mx-auto flex items-center justify-center py-4 sm:py-8 px-4 min-h-[440px] sm:min-h-[500px]"
      >
        {/* Left Roll Button */}
        <button
          onClick={handlePrev}
          className={`absolute left-2 sm:left-6 z-40 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-black/60 hover:bg-orange-500 text-white hover:text-black backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-700 shadow-xl hover:scale-110 active:scale-95 cursor-pointer ${
            isScattered ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-75 pointer-events-none'
          }`}
          aria-label="Previous card"
        >
          <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.5]" />
        </button>

        {/* 3D Cover Flow Carousel Stack */}
        <div className="relative flex items-center justify-center w-full h-[400px] sm:h-[460px]">
          {cards.map((card, idx) => {
            // Shortest cyclic offset calculation on a 25-card loop
            let offset = ((idx - currentIndex) % cards.length + cards.length) % cards.length;
            if (offset > Math.floor(cards.length / 2)) {
              offset -= cards.length;
            }

            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;
            const sign = Math.sign(offset);

            // Render cards up to offset +-5 to fill all left and right empty space
            if (absOffset > 5) return null;

            // Dense multi-card step translation filling left and right stages completely
            const spacingStep = 
              absOffset === 0 ? 0 : 
              absOffset === 1 ? 145 : 
              absOffset === 2 ? 275 : 
              absOffset === 3 ? 395 : 
              absOffset === 4 ? 500 : 
              590;

            const targetTranslateX = sign * spacingStep;
            // First collected in center (original position of TOP 1: translateX 0)
            const currentTranslateX = isScattered ? targetTranslateX : 0;

            const targetScale = 
              isCenter ? 1.05 : 
              absOffset === 1 ? 0.88 : 
              absOffset === 2 ? 0.76 : 
              absOffset === 3 ? 0.66 : 
              absOffset === 4 ? 0.58 : 
              0.50;
            const currentScale = isScattered ? targetScale : (isCenter ? 1.05 : 1.0 - absOffset * 0.025);

            // Subtle fan rotation while collected in center deck
            const currentRotate = isScattered ? 0 : (sign * absOffset * 2.2);

            const zIndex = 50 - absOffset * 8;

            const targetOpacity = 
              isCenter ? 1 : 
              absOffset === 1 ? 0.92 : 
              absOffset === 2 ? 0.80 : 
              absOffset === 3 ? 0.65 : 
              absOffset === 4 ? 0.48 : 
              0.32;
            const currentOpacity = !isCardsVisible
              ? 0
              : isScattered 
                ? targetOpacity 
                : (absOffset <= 4 ? 1 - absOffset * 0.12 : 0);

            const blur = 
              absOffset === 0 ? 'blur-0' : 
              absOffset === 1 ? 'blur-[1px]' : 
              absOffset === 2 ? 'blur-[1.5px]' : 
              'blur-[2.5px]';

            // Sequential rank badge matching the array index (0 -> TOP 01 to 24 -> TOP 25)
            const rankLabel = `TOP ${String(idx + 1).padStart(2, '0')}`;

            return (
              <div
                key={`${activeTab}-${idx}`}
                onClick={() => handleCardClick(idx)}
                className={`absolute transition-all duration-1000 ease-out rounded-[28px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/20 bg-neutral-900 flex flex-col justify-between ${blur} ${
                  isScattered ? 'cursor-pointer pointer-events-auto' : 'pointer-events-none'
                }`}
                style={{
                  width: 280,
                  height: 420,
                  transform: `translateX(${currentTranslateX}px) scale(${currentScale}) rotate(${currentRotate}deg)`,
                  zIndex,
                  opacity: currentOpacity
                }}
              >
                {/* Background Image */}
                <div className="absolute inset-0 w-full h-full">
                  <img
                    src={card.image}
                    alt={card.artist}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/20" />
                </div>

                {/* Top Badge (Artist Name & Permanent Rank Number TOP 01 to TOP 25) */}
                <div className="relative z-10 p-4 sm:p-5 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-xs font-bold text-white tracking-wider border border-white/20 truncate max-w-[140px]">
                    {card.artist}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-orange-500/90 backdrop-blur-md text-[11px] font-extrabold text-white tracking-wider shadow-lg shadow-orange-500/30 shrink-0">
                    {rankLabel}
                  </span>
                </div>

                {/* Bottom Details Section */}
                <div className="relative z-10 p-4 sm:p-5 flex flex-col gap-1">
                  <div className="flex items-center justify-between text-[11px] font-bold text-orange-400 uppercase tracking-wider">
                    <span>{card.genre}</span>
                    {card.streams && <span className="text-white/60">{card.streams} Streams</span>}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white font-display leading-tight drop-shadow-md truncate">
                    {card.title}
                  </h3>
                  <p className="text-xs text-white/80 line-clamp-2 mt-1 italic font-normal leading-relaxed">
                    "{card.tagline}"
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Roll Button */}
        <button
          onClick={handleNext}
          className={`absolute right-2 sm:right-6 z-40 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-black/60 hover:bg-orange-500 text-white hover:text-black backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-700 shadow-xl hover:scale-110 active:scale-95 cursor-pointer ${
            isScattered ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-75 pointer-events-none'
          }`}
          aria-label="Next card"
        >
          <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.5]" />
        </button>
      </div>

      <div className="h-4" />
    </div>
  );
};

export default CardSwapPage;
