/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import RotatingText, { RotatingTextRef } from './RotatingText';
import { getArtistAvatar } from '../utils/artistAvatars';
import fourthWallLogoImg from '../assets/images/public/1794575881440531.png';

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

const DEFAULT_CATEGORY = 'Regional & Indie Standouts';

const CATEGORY_TABS = [
  'Regional & Indie Standouts',
  'Established Touring Artists',
  'Emerging Touring Artists'
] as const;

type CategoryId = (typeof CATEGORY_TABS)[number];

interface CategoryCardMeta {
  id: CategoryId;
}

const CATEGORY_RELEASE_DATES: Partial<Record<CategoryId, string>> = {
  'Established Touring Artists': 'December 11, 2026',
  'Emerging Touring Artists': 'December 7, 2026'
};

const CATEGORY_CARDS_META: CategoryCardMeta[] = [
  { id: 'Regional & Indie Standouts' },
  { id: 'Established Touring Artists' },
  { id: 'Emerging Touring Artists' }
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

const REGIONAL_INDIE_CARDS_MAP: Record<RegionalTabId, OpmCardItem[]> = {
  'North Luzon': [
    { title: 'Tingin', artist: 'Cup of Joe', genre: 'Baguio · Cordillera Pop', tagline: 'Cordillera hitmakers blending bright guitars with soaring romantic harmonies.', year: '2023', streams: '185M', image: getArtistAvatar('cup-of-joe', 'Cup of Joe', 'Group') },
    { title: 'Uhaw', artist: 'Dilaw', genre: 'Baguio · Alt Rock', tagline: 'Baguio breakout rock force roaring across northern festivals and national charts.', year: '2023', streams: '220M', image: getArtistAvatar('dilaw', 'Dilaw', 'Group') },
    { title: 'Pasilyo', artist: 'SunKissed Lola', genre: 'Olongapo · OPM Groove', tagline: 'Olongapo-born chart juggernauts bringing warm Northern soul to big stages.', year: '2023', streams: '250M', image: getArtistAvatar('sunkissed-lola', 'Sunkissed Lola', 'Group') },
    { title: 'Pinoy Ako', artist: 'Orange & Lemons', genre: 'Bulacan · Pop Rock', tagline: 'Baliuag-born retro-pop rock icons shaping Filipino guitar pop for decades.', year: '2005', streams: '320M', image: getArtistAvatar('orange-and-lemons', 'Orange & Lemons', 'Group') },
    { title: 'Ikaw Lang', artist: 'NOBITA', genre: 'Bulacan · Pop Ballad', tagline: 'Central Luzon touring balladeers igniting massive heartfelt sing-alongs.', year: '2021', streams: '290M', image: getArtistAvatar('nobita', 'NOBITA', 'Group') },
    { title: 'Walang Alam', artist: 'Hev Abi', genre: 'Ilocos / La Union · Hip-Hop', tagline: 'Commanding northern crowd energy from San Fernando La Union to Paoay.', year: '2023', streams: '240M', image: getArtistAvatar('hev-abi', 'Hev Abi', 'Solo') },
    { title: 'Hiwaga', artist: 'Syd Hartha', genre: 'Pampanga · Indie Folk', tagline: 'Central Luzon acoustic poet delivering piercing emotional intimacy.', year: '2021', streams: '29M', image: getArtistAvatar('syd-hartha', 'Syd Hartha', 'Solo') },
    { title: 'Alipin', artist: 'Shamrock', genre: 'Abra / Pangasinan · Acoustic Rock', tagline: 'Beloved rock hitmakers across Abra, Pangasinan, and Northern Luzon plazas.', year: '2005', streams: '185M', image: getArtistAvatar('shamrock', 'Shamrock', 'Group') },
    { title: 'Pa-Umaga', artist: 'Al James', genre: 'Pampanga / Pangasinan · Hip-Hop', tagline: 'Laid-back Pinoy rap favorite filling northern provincial arenas.', year: '2018', streams: '280M', image: getArtistAvatar('al-james', 'Al James', 'Solo') },
    { title: 'Sisikat Ka Iha', artist: 'Bita and the Botflies', genre: 'Nueva Ecija · Indie Art Rock', tagline: 'Theatrical, darkly witty indie rock band rooted in Central Luzon gigs.', year: '2019', streams: '21M', image: getArtistAvatar('bita-and-the-botflies', 'Bita and the Botflies', 'Group') },
    { title: 'Drunk', artist: 'Cheats', genre: 'Pampanga · Indie Rock', tagline: 'High-energy Philippine indie staple lighting up Angeles and northern sets.', year: '2015', streams: '26M', image: getArtistAvatar('cheats', 'Cheats', 'Group') },
    { title: 'Sino', artist: 'Unique Salonga', genre: 'Ilocos Norte · Art Rock', tagline: 'Visionary solo songwriter resonating from Batac stages to indie halls.', year: '2018', streams: '82M', image: getArtistAvatar('unique-salonga', 'Unique Salonga', 'Solo') },
    { title: 'Nandito Na', artist: 'Yden', genre: 'Baguio · Indie Pop', tagline: 'Atmospheric northern indie vocalist emerging from the Baguio music circuit.', year: '2023', streams: '14M', image: getArtistAvatar('yden', 'Yden', 'Solo') },
    { title: 'Dito Ka Muna', artist: 'Ischi', genre: 'Nueva Ecija · Indie R&B', tagline: 'Fresh Cabanatuan and Muñoz singer-songwriter crafting smooth grooves.', year: '2023', streams: '11M', image: getArtistAvatar('ischi', 'Ischi', 'Solo') },
    { title: 'Tahan Na', artist: 'SUYEN', genre: 'Baguio · Indie Soul', tagline: 'Expressive young vocalist captivating Baguio and Rizal live sessions.', year: '2024', streams: '16M', image: getArtistAvatar('suyen', 'SUYEN', 'Solo') }
  ],
  'South Luzon': [
    { title: 'Padaba Taka', artist: 'dwta', genre: 'Bicol · Indie Folk', tagline: 'Proud Bicolana singer-songwriter enchanting listeners with Bikol folk warmth.', year: '2023', streams: '52M', image: getArtistAvatar('dwta', 'dwta', 'Solo') },
    { title: 'Leonora', artist: 'Sugarcane', genre: 'Laguna / Bicol · Folk Pop', tagline: 'Six-piece acoustic storytellers dominating CALABARZON and CamSur stages.', year: '2023', streams: '150M', image: getArtistAvatar('sugarcane', 'Sugarcane', 'Group') },
    { title: 'Sa Bawat Sandali', artist: 'Amiel Sol', genre: 'Laguna · Romantic Pop', tagline: 'Fast-rising Southern Tagalog crooner serenading packed Laguna crowds.', year: '2024', streams: '170M', image: getArtistAvatar('amiel-sol', 'Amiel Sol', 'Solo') },
    { title: 'Saan?', artist: 'Maki', genre: 'Laguna · Indie Pop', tagline: 'Colorful pop-folk storyteller rooted in Santa Cruz, Laguna.', year: '2023', streams: '190M', image: getArtistAvatar('maki', 'Maki', 'Solo') },
    { title: 'Oh, Giliw', artist: 'Magnus Haven', genre: 'Laguna / Quezon · Pop Rock', tagline: 'Melodic Southern Luzon rock favorites sweeping Cabuyao to Lucban.', year: '2019', streams: '135M', image: getArtistAvatar('magnus-haven', 'Magnus Haven', 'Group') },
    { title: 'Pahintulot', artist: 'Shirebound', genre: 'Los Baños · Indie Folk', tagline: 'Poetic Makata indie folk born out of the rich Los Baños songwriting scene.', year: '2017', streams: '78M', image: getArtistAvatar('shirebound', 'Shirebound', 'Group') },
    { title: 'Medisina', artist: 'Zild Benitez', genre: 'CamSur / Cavite · Alt Rock', tagline: 'Fearless solo auteur bringing electric punk-rock sets from Pili to Laguna.', year: '2022', streams: '75M', image: getArtistAvatar('zild-benitez', 'Zild Benitez', 'Solo') },
    { title: 'Parallel Universe', artist: 'Clara Benin', genre: 'Antipolo · Indie Folk', tagline: 'Intimate acoustic storyteller celebrated across Rizal and indie stages.', year: '2023', streams: '48M', image: getArtistAvatar('clara-benin', 'Clara Benin', 'Solo') },
    { title: 'Pelikula', artist: 'Janine Teñoso', genre: 'Laguna / Mindoro · Acoustic Pop', tagline: 'Cinematic soundtrack darling beloved from San Pedro to Calapan.', year: '2021', streams: '98M', image: getArtistAvatar('janine-te-oso', 'Janine Teñoso', 'Solo') },
    { title: 'Torpe', artist: 'Barbie Almalbis', genre: 'Batangas / Cavite · Alt Rock', tagline: 'Trailblazing Filipina guitar-rock pioneer serenading Tagaytay and Batangas.', year: '2006', streams: '140M', image: getArtistAvatar('barbie-almalbis', 'Barbie Almalbis', 'Solo') },
    { title: 'Picture Picture', artist: 'Tanya Markova', genre: 'Cavite / Sorsogon · Alt Rock', tagline: 'High-theatrics live crowd favorites spanning Dasmariñas to Sorsogon.', year: '2010', streams: '95M', image: getArtistAvatar('tanya-markova', 'Tanya Markova', 'Group') },
    { title: 'Dalaga', artist: 'ALLMO$T', genre: 'Rizal / Palawan · Hip-Hop', tagline: 'Infectious hook masters connecting Antipolo and Coron festival audiences.', year: '2019', streams: '195M', image: getArtistAvatar('allmo-t', 'ALLMO$T', 'Group') },
    { title: 'Sa Hindi Pag-alala', artist: 'Munimuni', genre: 'Southern Tagalog · Makata Pop', tagline: 'Flute-laced indie folk collective rooted in deep Filipino lyricism.', year: '2019', streams: '72M', image: getArtistAvatar('munimuni', 'Munimuni', 'Group') },
    { title: 'Aphrodite', artist: 'The Ridleys', genre: 'Southern Luzon · Indie Folk Rock', tagline: 'Radiant love anthems resonating across university and provincial stages.', year: '2019', streams: '64M', image: getArtistAvatar('the-ridleys', 'The Ridleys', 'Group') },
    { title: 'Ikot', artist: 'Over October', genre: 'CALABARZON · Indie Pop Rock', tagline: 'Melodic indie quintet soundtracking sunlit Southern Tagalog drives.', year: '2023', streams: '62M', image: getArtistAvatar('over-october', 'Over October', 'Group') }
  ],
  Visayas: [
    { title: 'Sine-Sine', artist: 'Missing Filemon', genre: 'Cebu · Bisrock', tagline: 'Beloved Cebuano rock storytellers who championed Visayan anthem writing.', year: '2003', streams: '28M', image: getArtistAvatar('missing-filemon', 'Missing Filemon', 'Group') },
    { title: 'Lahi Ra', artist: 'Jerika Teodorico', genre: 'Cebu · Vispop', tagline: 'Award-winning Cebuano singer-songwriter bringing Bisaya stories nationwide.', year: '2016', streams: '18M', image: getArtistAvatar('jerika-teodorico', 'Jerika Teodorico', 'Solo') },
    { title: 'HAHAHAHasula', artist: 'Kurt Fick', genre: 'Cebu · Vispop', tagline: 'Regional chart-topper behind one of the biggest Visayan viral anthems.', year: '2015', streams: '36M', image: getArtistAvatar('kurt-fick', 'Kurt Fick', 'Solo') },
    { title: 'An Art Gallery', artist: 'mrld', genre: 'Cebu · Bedroom Pop', tagline: 'Cebuana singer-songwriter captivating millions with tender melodies.', year: '2021', streams: '210M', image: getArtistAvatar('mrld', 'mrld', 'Solo') },
    { title: 'ERE', artist: 'Juan Karlos Labajo', genre: 'Cebu · Blues Rock', tagline: 'Consolacion-raised record-breaker shaking Visayan and global charts.', year: '2023', streams: '350M', image: getArtistAvatar('juan-karlos-labajo', 'Juan Karlos Labajo', 'Solo') },
    { title: 'Wala Ako', artist: 'Janine Berdin', genre: 'Lapu-Lapu · Alt Pop', tagline: 'Fearless Cebuana vocal powerhouse blending gritty rock and raw soul.', year: '2022', streams: '32M', image: getArtistAvatar('janine-berdin', 'Janine Berdin', 'Solo') },
    { title: 'Halfway', artist: 'Jolianne', genre: 'Cebu · Indie R&B', tagline: 'Silky Visayan R&B standout rising from Cebu’s independent music community.', year: '2023', streams: '18M', image: getArtistAvatar('jolianne', 'Jolianne', 'Solo') },
    { title: 'ghosts', artist: 'Megumi Acorda', genre: 'Bacolod · Dream Pop', tagline: 'Hazy shoegaze and bedroom dream-pop standout championed across Bacolod.', year: '2018', streams: '14M', image: getArtistAvatar('megumi-acorda', 'Megumi Acorda', 'Solo') },
    { title: 'Sunsets', artist: 'Jeremy G', genre: 'Negros · Pop R&B', tagline: 'Dynamic performer connecting Negros Oriental and Occidental festival crowds.', year: '2022', streams: '24M', image: getArtistAvatar('jeremy-g', 'Jeremy G', 'Solo') },
    { title: 'Pantropiko', artist: 'BINI', genre: 'Cebu / Bohol / Iloilo · P-Pop', tagline: 'Fueled by proud Visayan members lighting up sold-out regional shows.', year: '2024', streams: '250M', image: getArtistAvatar('bini', 'BINI', 'Group') },
    { title: 'Kundiman', artist: 'Silent Sanctuary', genre: 'Visayas · String Rock', tagline: 'Beloved across Bacolod, Cebu, Iloilo, Bohol, Capiz, and Southern Leyte.', year: '2007', streams: '310M', image: getArtistAvatar('silent-sanctuary', 'Silent Sanctuary', 'Group') },
    { title: 'Akin Ka Na Lang', artist: 'The Itchyworms', genre: 'Leyte / Negros · Power Pop', tagline: 'Witty songwriting masters uniting crowds in Ormoc, Silay, and La Carlota.', year: '2006', streams: '280M', image: getArtistAvatar('the-itchyworms', 'The Itchyworms', 'Group') },
    { title: 'Sandalan', artist: '6cyclemind', genre: 'Aklan / Leyte / Negros · Pop Rock', tagline: 'Bringing nostalgic sing-alongs across Kalibo, Tacloban, and Dumaguete.', year: '2005', streams: '210M', image: getArtistAvatar('6cyclemind', '6cyclemind', 'Group') },
    { title: 'Torete', artist: 'Moonstar88', genre: 'Aklan / Negros · Alt Rock', tagline: 'Timeless OPM alt-rock classics ringing loud in Bacolod and Kalibo.', year: '2000', streams: '240M', image: getArtistAvatar('moonstar88', 'Moonstar88', 'Group') },
    { title: 'Jopay', artist: 'Mayonnaise', genre: 'Visayas · Alt Rock', tagline: 'Festival crowd favorites roaring across Cebu, Iloilo, and Negros.', year: '2004', streams: '390M', image: getArtistAvatar('mayonnaise', 'Mayonnaise', 'Group') }
  ],
  Mindanao: [
    { title: 'Pagsamo', artist: 'Arthur Nery', genre: 'Cagayan de Oro · Soul / R&B', tagline: 'Mindanao vocal powerhouse with silky neo-soul and nocturnal melodies.', year: '2021', streams: '240M', image: getArtistAvatar('arthur-nery', 'Arthur Nery', 'Solo') },
    { title: 'Palagi', artist: 'TJ Monterde', genre: 'Cagayan de Oro · Acoustic', tagline: 'Cagayan de Oro balladeer crafting timeless acoustic wedding vows.', year: '2023', streams: '160M', image: getArtistAvatar('tj-monterde', 'TJ Monterde', 'Solo') },
    { title: 'Mahal Ko o Mahal Ako', artist: 'KZ Tandingan', genre: 'Digos, Davao del Sur · Soul Pop', tagline: 'Mindanao-born Asia’s Soul Supreme dazzling audiences everywhere live.', year: '2014', streams: '290M', image: getArtistAvatar('kz-tandingan', 'KZ Tandingan', 'Solo') },
    { title: 'Palad', artist: 'Martti Franca', genre: 'Davao · Regional Soul / Pop', tagline: 'Southern Philippines songwriter blending acoustic craft with warm groove.', year: '2022', streams: '12M', image: getArtistAvatar('martti-franca', 'Martti Franca', 'Solo') },
    { title: 'Hawak', artist: 'DNA', genre: 'Davao · Modern OPM', tagline: 'Contemporary group bringing fresh Mindanao stage chemistry to Davao crowds.', year: '2023', streams: '15M', image: getArtistAvatar('dna', 'DNA', 'Group') },
    { title: 'Raining in Manila', artist: 'Lola Amour', genre: 'Davao / CDO · Brass Rock', tagline: 'Horn-driven funk rock powerhouse lighting up Davao and CDO festivals.', year: '2023', streams: '230M', image: getArtistAvatar('lola-amour', 'Lola Amour', 'Group') },
    { title: 'Kung \'Di Rin Lang Ikaw', artist: 'December Avenue', genre: 'Mindanao · Alt Rock', tagline: 'Packing massive arenas across Davao, CDO, General Santos, and Butuan.', year: '2018', streams: '900M', image: getArtistAvatar('december-avenue', 'December Avenue', 'Group') },
    { title: 'Araw-Araw', artist: 'Ben&Ben', genre: 'Davao / Zamboanga · Folk Pop', tagline: 'Nine-piece folk phenomenon drawing unforgettable Mindanao sing-alongs.', year: '2019', streams: '420M', image: getArtistAvatar('ben-and-ben', 'Ben and Ben', 'Group') },
    { title: 'Halaga', artist: 'Parokya ni Edgar', genre: 'Mindanao · Pinoy Rock', tagline: 'Enduring rock icons uniting generations across Davao, CDO, and Iligan.', year: '1999', streams: '700M', image: getArtistAvatar('parokya-ni-edgar', 'Parokya Ni Edgar', 'Group') },
    { title: 'Jeepney', artist: 'Sponge Cola', genre: 'Davao / GenSan · Arena Rock', tagline: 'High-octane stadium rock uniting southern audiences across Mindanao.', year: '2004', streams: '340M', image: getArtistAvatar('sponge-cola', 'Sponge Cola', 'Group') },
    { title: 'Magbalik', artist: 'Callalily', genre: 'Cotabato · Pop Rock', tagline: 'Arena sing-along rock anthems echoed across Cotabato and southern plazas.', year: '2006', streams: '430M', image: getArtistAvatar('callalily', 'Callalily', 'Group') },
    { title: 'Hindi Tayo Pwede', artist: 'The Juans', genre: 'Mindanao · Pop Rock', tagline: 'Acoustic-rock hugot favorites filling Koronadal, Kidapawan, and Davao.', year: '2019', streams: '280M', image: getArtistAvatar('the-juans', 'The Juans', 'Group') },
    { title: 'High Grade', artist: 'Flow G', genre: 'Davao / GenSan · Hip-Hop', tagline: 'Heavyweight Pinoy rap headliner shaking Mindanao hip-hop concerts.', year: '2022', streams: '310M', image: getArtistAvatar('flow-g', 'Flow G', 'Solo') },
    { title: 'GENTO', artist: 'SB19', genre: 'Davao / CDO · P-Pop', tagline: 'Global P-Pop trailblazers delivering world-class Mindanao concert stops.', year: '2023', streams: '215M', image: getArtistAvatar('sb19', 'SB19', 'Group') },
    { title: 'Sining', artist: 'Dionela', genre: 'Mindanao · Modern R&B', tagline: 'Chart-shattering R&B wordsmith captivating southern listeners live.', year: '2024', streams: '290M', image: getArtistAvatar('dionela', 'Dionela', 'Solo') }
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

interface RankingCriterion {
  number: string;
  title: string;
  weight: string;
  summary: string;
  categoryNotes: string[];
  icon: 'streams' | 'craft' | 'stage' | 'cultural' | 'accolades';
}

const SELECTION_CRITERIA: RankingCriterion[] = [
  {
    number: '01',
    title: 'Streaming & Chart Dominance',
    weight: '30% Weight',
    summary:
      'Measures verified digital streams across Spotify PH, YouTube Music, and Apple Music alongside sustained chart longevity within each OPM category.',
    categoryNotes: [
      'Evaluates total catalog streams (from breakout singles to 1B+ era anthems).',
      'Rewards multi-month Spotify PH Top 50 and Billboard Philippines chart consistency.',
      'Balances flagship solo hits and collaborative chart-toppers per category.'
    ],
    icon: 'streams'
  },
  {
    number: '02',
    title: 'Touring Tier & Musical Identity',
    weight: '25% Weight',
    summary:
      'Assesses songwriting originality, regional authenticity, live musicianship, and how distinctly an artist defines their touring category.',
    categoryNotes: [
      'Regional & Indie Standouts: Provincial roots, independent craft, and cult gig resonance.',
      'Established Touring Artists: Multi-year catalog depth and proven nationwide headline draw.',
      'Emerging Touring Artists: Rapid breakout momentum, fresh sound, and expanding city stops.'
    ],
    icon: 'craft'
  },
  {
    number: '03',
    title: 'Live Stage & Nationwide Reach',
    weight: '20% Weight',
    summary:
      'Tracks real-world concert draw, sold-out arena or gig circuits, and touring footprint across Metro Manila, Luzon, Visayas, and Mindanao.',
    categoryNotes: [
      'Prioritizes acts who consistently headline festivals, campuses, and major arenas.',
      'Measures regional touring impact beyond Metro Manila into provincial stages.',
      'Reflects live audience energy and unforgettable stage production quality.'
    ],
    icon: 'stage'
  },
  {
    number: '04',
    title: 'Cultural Impact & Viral Resonance',
    weight: '15% Weight',
    summary:
      'Captures fan-community strength, nationwide sing-along anthem status, viral moments, and influence on contemporary Filipino music culture.',
    categoryNotes: [
      'Recognizes songs that became defining soundtracks for Filipino youth and gatherings.',
      'Measures cross-platform cultural momentum and international OPM representation.',
      'Values dedicated fandom engagement across digital and physical music spaces.'
    ],
    icon: 'cultural'
  },
  {
    number: '05',
    title: 'Catalog Longevity & Accolades',
    weight: '10% Weight',
    summary:
      'Considers career consistency, breakthrough milestones, and critical recognition from Awit Awards, Wish Music Awards, MYX, and industry peers.',
    categoryNotes: [
      'Honors enduring OPM icons whose classics remain staples decades after release.',
      'Recognizes modern trailblazers earning major award wins and critical acclaim.',
      'Balances legacy influence with current-era breakthroughs in every category list.'
    ],
    icon: 'accolades'
  }
];

const RANK_CALCULATION_STEPS: RankingCriterion[] = [
  {
    number: '01',
    title: 'Data Normalization (0–100)',
    weight: 'Step 01',
    summary:
      'Standardizes raw digital streams, chart longevity, and touring city counts onto a unified 0–100 index so OPM acts compare fairly across eras.',
    categoryNotes: [
      'Applies logarithmic scaling to verified Spotify PH and YouTube Music stream totals.',
      'Balances multi-decade catalog accumulation against current-year chart velocity.',
      'Removes extreme single-platform spikes to ensure consistent cross-platform scoring.'
    ],
    icon: 'streams'
  },
  {
    number: '02',
    title: 'Weighted Composite Formula',
    weight: 'Step 02',
    summary:
      'Computes every artist’s Composite Encore Score by combining the five Research Measurement weights totaling 100%.',
    categoryNotes: [
      'Score = (0.30 × Streams & Charts) + (0.25 × Musical Identity) + (0.20 × Live Reach).',
      'Adds (0.15 × Cultural Impact) + (0.10 × Longevity & Accolades) for the final rating.',
      'Artists within each category and region are ordered from highest Composite Score downward.'
    ],
    icon: 'craft'
  },
  {
    number: '03',
    title: 'Touring & Regional Weighting',
    weight: 'Step 03',
    summary:
      'Measures real-world concert reach across North Luzon, South Luzon, Visayas, and Mindanao based on verified city stops.',
    categoryNotes: [
      'Counts unique provincial cities, campuses, and regional festival headlines.',
      'Scores Regional & Indie Standouts by grassroots scene strength in their home island group.',
      'Separates Established Touring veterans from fast-rising Emerging Touring acts.'
    ],
    icon: 'stage'
  },
  {
    number: '04',
    title: 'Category & Tier Routing',
    weight: 'Step 04',
    summary:
      'Assigns each artist to their matching OPM Encore category and regional bracket before finalizing rank numbers.',
    categoryNotes: [
      'Evaluates career tenure, venue scale, and live touring expansion trajectory.',
      'Organizes Regional & Indie Standouts across North Luzon, South Luzon, Visayas, and Mindanao.',
      'Ensures Emerging acts are benchmarked alongside peers in the same growth tier.'
    ],
    icon: 'cultural'
  },
  {
    number: '05',
    title: 'Tie-Breaker & Verification',
    weight: 'Step 05',
    summary:
      'Resolves equal Composite Scores and verifies every spotlight placement against live performance logs and catalog credits.',
    categoryNotes: [
      'Primary tie-breaker prioritizes recent 12-month live touring footprint and chart stability.',
      'Secondary tie-breaker compares flagship single streaming momentum across platforms.',
      'Locks final sequential spotlight badges from TOP 01 onward.'
    ],
    icon: 'accolades'
  }
];

export const CardSwapPage: React.FC<CardSwapPageProps> = ({ isActivePage = true }) => {
  const rotatingTextRef = useRef<RotatingTextRef>(null);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | null>(null);
  const [activeRegionalTab, setActiveRegionalTab] = useState<RegionalTabId>('North Luzon');
  const [hoveredCategory, setHoveredCategory] = useState<CategoryId | null>(null);
  const [artistViewMode, setArtistViewMode] = useState<'carousel' | 'grid'>('carousel');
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

  const activeCategoryKey: CategoryId = selectedCategory || hoveredCategory || DEFAULT_CATEGORY;
  const scheduledReleaseDate = selectedCategory ? CATEGORY_RELEASE_DATES[selectedCategory] : undefined;
  const cards =
    selectedCategory === 'Regional & Indie Standouts'
      ? REGIONAL_INDIE_CARDS_MAP[activeRegionalTab]
      : CATEGORY_CARDS_MAP[activeCategoryKey] || CATEGORY_CARDS_MAP[DEFAULT_CATEGORY];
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
      setSelectedCategory(null);
      setActiveRegionalTab('North Luzon');
      setHoveredCategory(null);
      setArtistViewMode('carousel');
      setCurrentIndex(0);
      setIsArtistCardsScattered(false);
      rotatingTextRef.current?.reset?.();
    } else {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (artistScatterTimerRef.current) clearTimeout(artistScatterTimerRef.current);
      setSequencePhase('idle');
      setSelectedCategory(null);
      setActiveRegionalTab('North Luzon');
      setHoveredCategory(null);
      setArtistViewMode('carousel');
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
      setActiveRegionalTab('North Luzon');
    }
    setHoveredCategory(null);
    setArtistViewMode('carousel');
    setCurrentIndex(0);
  };

  const handleBackToCategories = () => {
    setIsArtistCardsScattered(false);
    setSelectedCategory(null);
    setActiveRegionalTab('North Luzon');
    setArtistViewMode('carousel');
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
      <div className={`relative z-10 flex flex-col items-center text-center w-full max-w-7xl mx-auto pt-6 transition-all duration-1000 ease-out ${
        isScattered
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 -translate-y-8 pointer-events-none'
      }`}>
        {selectedCategory === null ? (
          <>
            <h2 className="text-xl sm:text-[34px] md:text-[40px] lg:text-[48px] font-black tracking-tight text-white font-display drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)] uppercase flex flex-wrap items-center justify-center gap-3 leading-tight">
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
                mainClassName="inline-flex items-center justify-center max-w-full text-white font-black font-display text-xl sm:text-[34px] md:text-[40px] lg:text-[48px] leading-tight tracking-tight uppercase shadow-[0_0_24px_rgba(249,115,22,0.75)] border border-orange-400 rounded-xl px-2.5 sm:px-3.5 py-0.5"
              />
            </h2>

            <p className="text-sm sm:text-base lg:text-lg text-white/90 max-w-3xl mt-3 font-normal drop-shadow-md leading-relaxed text-balance">
              Explore the diverse talents of Filipino artists, from nationally recognized headliners to emerging regional and independent performers.
            </p>

            {/* Research Measurement & Rank Calculation Actions */}
            <div className="flex items-center justify-center flex-wrap gap-2.5 sm:gap-3 mt-4 px-2">
              <button
                type="button"
                onClick={() => {
                  setCriteriaIndex(0);
                  setActiveInfoModal('measurement');
                }}
                className="px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer border bg-white/10 hover:bg-white text-white hover:text-slate-950 border-white/30"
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
                className="px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer border bg-white/10 hover:bg-white text-white hover:text-slate-950 border-white/30"
                title="View rank calculation"
              >
                RANK CALCULATION
              </button>
            </div>
          </>
        ) : (
          <>
            <h2 className="text-xl sm:text-[34px] md:text-[40px] lg:text-[48px] font-black tracking-tight text-white font-display drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)] uppercase leading-tight">
              {selectedCategory}
            </h2>

            {/* Category Navigation & View Controls */}
            <div className="flex items-center justify-center flex-wrap gap-2.5 sm:gap-3 mt-4 px-2">
              <button
                type="button"
                onClick={handleBackToCategories}
                className="px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer border bg-white text-slate-950 hover:bg-orange-500 hover:text-white border-white hover:border-orange-500 shadow-md"
              >
                ALL CATEGORIES
              </button>

              {!scheduledReleaseDate && (
                <button
                  type="button"
                  onClick={() => setArtistViewMode((prev) => (prev === 'carousel' ? 'grid' : 'carousel'))}
                  className="px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer border bg-white/10 hover:bg-white text-white hover:text-slate-950 border-white/30"
                >
                  {artistViewMode === 'carousel' ? `VIEW ALL ${cards.length}` : 'CARD STACK'}
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setCriteriaIndex(0);
                  setActiveInfoModal('measurement');
                }}
                className="px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer border bg-white/10 hover:bg-white text-white hover:text-slate-950 border-white/30"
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
                className="px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer border bg-white/10 hover:bg-white text-white hover:text-slate-950 border-white/30"
                title="View rank calculation"
              >
                RANK CALCULATION
              </button>
            </div>

            {/* Four Regional Tabs shown specifically for Regional & Indie Standouts */}
            {selectedCategory === 'Regional & Indie Standouts' && (
              <div
                role="tablist"
                aria-label="Philippine regions"
                className="flex items-center justify-center flex-wrap gap-2 sm:gap-2.5 mt-3.5 px-2"
              >
                {REGIONAL_TABS.map((region) => {
                  const isActiveRegion = activeRegionalTab === region;
                  return (
                    <button
                      key={region}
                      type="button"
                      role="tab"
                      aria-selected={isActiveRegion}
                      onClick={() => handleRegionalTabSelect(region)}
                      className={`px-4 py-1.5 rounded-full text-xs tracking-wider uppercase transition-all duration-200 cursor-pointer border whitespace-nowrap ${
                        isActiveRegion
                          ? 'bg-orange-500 text-white border-orange-400 shadow-[0_0_16px_rgba(249,115,22,0.55)] font-bold'
                          : 'bg-white/10 hover:bg-white/20 text-white/80 hover:text-white border-white/20 font-semibold'
                      }`}
                    >
                      {region}
                    </button>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>

      {/* Main Stage Area: Either 3 Category Cards OR Selected Category's Top Artists */}
      <div className="relative z-20 w-full max-w-7xl mx-auto flex-1 flex items-center justify-center py-4 sm:py-6 px-3 sm:px-6 min-h-[460px] sm:min-h-[510px]">
        <AnimatePresence mode="wait">
          {selectedCategory === null ? (
            /* 3 Interactive Category Cards - Layered Depth Cascade matching reference layout */
            <motion.div
              key="category-cards-view"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="relative w-full max-w-6xl mx-auto flex flex-col md:block md:h-[470px] lg:h-[490px] gap-5 items-center justify-center"
            >
              {CATEGORY_CARDS_META.map((catMeta, idx) => {
                const catCards = CATEGORY_CARDS_MAP[catMeta.id] || [];
                const leadArtist = catCards[0];
                const isCenterCard = idx === 1;

                // Overlapping horizontal stepped cascade matching the reference image (upright)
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
                    className={`w-[295px] sm:w-[315px] lg:w-[330px] md:absolute md:left-1/2 md:top-1/2 md:-ml-[157.5px] lg:-ml-[165px] md:-mt-[215px] lg:-mt-[225px] transition-all duration-1000 ease-out ${positionClasses}`}
                    style={{
                      opacity: isCardsVisible ? 1 : 0
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => isScattered && handleOpenCategory(catMeta.id)}
                      onMouseEnter={() => setHoveredCategory(catMeta.id)}
                      onMouseLeave={() => setHoveredCategory(null)}
                      className={`group relative w-full h-[410px] sm:h-[430px] lg:h-[450px] rounded-[26px] overflow-hidden border ${
                        isCenterCard
                          ? 'border-white/35 shadow-[0_28px_70px_rgba(0,0,0,0.8)]'
                          : 'border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.65)]'
                      } hover:border-orange-400/80 bg-neutral-900 flex flex-col justify-end text-left transition-all duration-300 ${
                        isScattered
                          ? 'cursor-pointer pointer-events-auto'
                          : 'pointer-events-none'
                      }`}
                    >
                      {/* Full-bleed Clear Photography/Artwork */}
                      <div className="absolute inset-0 w-full h-full">
                        {leadArtist && (
                          <img
                            src={leadArtist.image}
                            alt={catMeta.id}
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                        )}
                      </div>

                      {/* Progressive Frosted-Glass Overlay over Lower Half */}
                      <div
                        className="absolute inset-x-0 top-[46%] bottom-0 backdrop-blur-md bg-gradient-to-b from-black/15 via-black/65 to-black/85 pointer-events-none"
                        style={{
                          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 28%, black 100%)',
                          maskImage: 'linear-gradient(to bottom, transparent 0%, black 28%, black 100%)'
                        }}
                      />

                      {/* Bottom Frosted Card Content */}
                      <div className="relative z-10 p-5 flex flex-col items-center gap-3.5 text-center">
                        {/* Centered Category Title */}
                        <h3 className="text-[18px] sm:text-[19px] font-bold text-white leading-snug tracking-tight drop-shadow-sm text-center w-full">
                          {catMeta.id}
                        </h3>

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
                  const rankLabel = `TOP ${String(idx + 1).padStart(2, '0')}`;
                  return (
                    <button
                      key={`${selectedCategory}-${activeRegionalTab}-grid-${idx}`}
                      type="button"
                      onClick={() => {
                        setIsArtistCardsScattered(false);
                        setCurrentIndex(idx);
                        setArtistViewMode('carousel');
                      }}
                      className="group relative h-[220px] sm:h-[245px] rounded-2xl overflow-hidden border border-white/20 hover:border-orange-400 bg-neutral-900 shadow-lg flex flex-col justify-between text-left transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                    >
                      <div className="absolute inset-0">
                        <img
                          src={card.image}
                          alt={card.artist}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-black/20" />
                      </div>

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
              className="relative w-full flex items-center justify-center min-h-[440px] sm:min-h-[480px]"
            >
              {/* Left Roll Button */}
              <button
                onClick={handlePrev}
                className={`absolute left-1 sm:left-4 z-40 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-black/60 hover:bg-orange-500 text-white hover:text-black backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-700 shadow-xl hover:scale-110 active:scale-95 cursor-pointer ${
                  isArtistCardsScattered ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-75 pointer-events-none'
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
                  const currentTranslateX = isArtistCardsScattered ? targetTranslateX : 0;

                  const targetScale =
                    isCenter ? 1.05 :
                    absOffset === 1 ? 0.88 :
                    absOffset === 2 ? 0.76 :
                    absOffset === 3 ? 0.66 :
                    absOffset === 4 ? 0.58 :
                    0.50;
                  const currentScale = isArtistCardsScattered
                    ? targetScale
                    : (isCenter ? 1.05 : Math.max(0.86, 1.0 - absOffset * 0.025));

                  const currentRotate = isArtistCardsScattered ? 0 : (sign * absOffset * 2.2);

                  const zIndex = 50 - absOffset * 8;

                  const targetOpacity =
                    isCenter ? 1 :
                    absOffset === 1 ? 0.92 :
                    absOffset === 2 ? 0.80 :
                    absOffset === 3 ? 0.65 :
                    absOffset === 4 ? 0.48 :
                    0.32;
                  const currentOpacity = isArtistCardsScattered
                    ? targetOpacity
                    : (absOffset <= 4 ? 1 - absOffset * 0.14 : 0);

                  const blur =
                    absOffset === 0 ? 'blur-0' :
                    absOffset === 1 ? 'blur-[1px]' :
                    absOffset === 2 ? 'blur-[1.5px]' :
                    'blur-[2.5px]';

                  // Sequential rank badge matching the array index (0 -> TOP 01 to N)
                  const rankLabel = `TOP ${String(idx + 1).padStart(2, '0')}`;

                  return (
                    <div
                      key={`${selectedCategory}-${activeRegionalTab}-${idx}`}
                      onClick={() => isArtistCardsScattered && handleCardClick(idx)}
                      className={`absolute transition-all duration-1000 ease-out rounded-[28px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/20 bg-neutral-900 flex flex-col justify-between ${blur} ${
                        isArtistCardsScattered ? 'cursor-pointer pointer-events-auto' : 'pointer-events-none'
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
                className={`absolute right-1 sm:right-4 z-40 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-black/60 hover:bg-orange-500 text-white hover:text-black backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-700 shadow-xl hover:scale-110 active:scale-95 cursor-pointer ${
                  isArtistCardsScattered ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-75 pointer-events-none'
                }`}
                aria-label="Next card"
              >
                <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.5]" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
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
                        Researched and Prepared by:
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
            className="fixed inset-0 z-[1001] bg-black/85 backdrop-blur-md flex items-center justify-center p-5 sm:p-8"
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
                  className="relative w-full max-w-[410px] sm:max-w-[440px] [filter:drop-shadow(0_28px_55px_rgba(0,0,0,0.85))]"
                >
                  {/* Protruding Top-Left White-Bordered Number Circle (01 - 05) */}
                  <div className="absolute -top-5 -left-4 sm:-top-6 sm:-left-5 z-30 w-[74px] h-[74px] sm:w-[84px] sm:h-[84px] rounded-full bg-white p-[7px] sm:p-[8px] flex items-center justify-center">
                    <div className="w-full h-full rounded-full bg-[#f47c4b] flex items-center justify-center overflow-hidden">
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={`${activeInfoModal}-${item.number}`}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.18 }}
                          className="text-2xl sm:text-[28px] font-black tracking-tight text-[#2d0c04] font-display select-none"
                        >
                          {item.number}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Outer Crisp White Die-Cut Frame */}
                  <div className="relative bg-white rounded-[32px] p-3.5 sm:p-4">
                    <div className="relative">
                      {/* Inner Coral-Orange Card Surface */}
                      <div className="relative bg-[#f47c4b] rounded-[22px] pt-7 sm:pt-8 pb-20 px-5 sm:px-6 text-[#2d0c04] overflow-hidden min-h-[390px] sm:min-h-[410px] flex flex-col justify-between">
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
                      <div className="flex-1 flex flex-col justify-center py-4">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={`${activeInfoModal}-${item.number}`}
                            initial={{ opacity: 0, x: 14 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -14 }}
                            transition={{ duration: 0.2, ease: 'easeOut' }}
                            className="flex flex-col gap-3"
                          >
                            <h3 className="text-2xl sm:text-[28px] font-black font-display tracking-tight text-[#2d0c04] leading-[1.12]">
                              {item.title}
                            </h3>

                            <p className="text-[13px] sm:text-sm font-semibold text-[#3a1207] leading-relaxed">
                              {item.summary}
                            </p>

                            <ul className="mt-1 pt-3 border-t border-[#2d0c04]/15 flex flex-col gap-1.5">
                              {item.categoryNotes.map((note, nIdx) => (
                                <li
                                  key={nIdx}
                                  className="flex items-start gap-2 text-[11.5px] sm:text-xs font-medium text-[#2d0c04]/90 leading-snug"
                                >
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#2d0c04] mt-1.5 shrink-0" />
                                  <span>{note}</span>
                                </li>
                              ))}
                            </ul>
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
