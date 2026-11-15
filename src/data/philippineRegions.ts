/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/// <reference types="google.maps" />

export interface Track {
  id: string;
  title: string;
  streams: string;
  releaseYear: string;
  audioSampleDescription: string;
}

export interface Artist {
  id: string;
  name: string;
  genre: string;
  monthlyListeners: string;
  avatar: string;
  coverImage: string;
  hometown: string;
  municipality?: string;
  bio: string;
  accolades: string[];
  topTracks: Track[];
  keyVenue: string;
  socials: {
    spotify?: string;
    instagram?: string;
  };
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface RegionData {
  id: string;
  name: string;
  islandGroup: 'Luzon' | 'Visayas' | 'Mindanao';
  center: {
    lat: number;
    lng: number;
  };
  description: string;
  vibe: string;
  artists: Artist[];
}

export interface ArtistMarkerItem {
  artist: Artist;
  region: RegionData;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export const PHILIPPINE_REGIONS: RegionData[] = [
  // ==========================================
  // LUZON REGIONS
  // ==========================================
  {
    id: 'ncr',
    name: 'Metro Manila (NCR)',
    islandGroup: 'Luzon',
    center: { lat: 14.5995, lng: 120.9842 },
    description: 'The pulsing urban nucleus of Philippine music—home to legendary dive bars, stadium arenas, brass-infused funk, folk orchestras, and global P-Pop.',
    vibe: 'Neon Nightlife, Packed Dive Bars, Brass & Bass, Arena Pop',
    artists: [
      {
        id: 'lola-amour',
        name: 'Lola Amour',
        genre: 'Funk Pop / Indie Rock',
        monthlyListeners: '5.2M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/f6aa915219964fd4dc899f5484e63995/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/f6aa915219964fd4dc899f5484e63995/1000x1000-000000-80-0-0.jpg',
        hometown: 'Muntinlupa City, Metro Manila',
        bio: 'Formed at De La Salle Santiago Zobel in Muntinlupa City, Lola Amour blends brass horn sections with funky basslines and relatable lyricism that became the soundtrack of everyday Filipino commutes.',
        accolades: ['Awit Award Record of the Year', 'Wanderland Festival Headliner', 'Top 50 Global Viral Hit'],
        topTracks: [
          { id: 't-la-1', title: 'Raining in Manila', streams: '210M+', releaseYear: '2023', audioSampleDescription: 'The mega-hit horn anthem capturing torrential rains and longing' },
          { id: 't-la-2', title: 'Fallen', streams: '130M+', releaseYear: '2021', audioSampleDescription: 'Groovy confession of irresistible attraction' }
        ],
        keyVenue: 'Circuit Makati Concert Grounds & 123 Block Mandaluyong',
        socials: { spotify: '#', instagram: '#' },
        coordinates: { lat: 14.4080, lng: 121.0410 }
      },
      {
        id: 'ben-and-ben',
        name: 'Ben&Ben',
        genre: 'Folk-Pop / Chamber Pop',
        monthlyListeners: '6.1M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/ed13e17bb0f432cf5c1d233f6ccb1801/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/ed13e17bb0f432cf5c1d233f6ccb1801/1000x1000-000000-80-0-0.jpg',
        hometown: 'Quezon City, Manila',
        municipality: 'Quezon City, Manila',
        bio: 'Formed in Quezon City by twin brothers Paolo and Miguel Guico, featuring violin, electric guitars, indigenous percussions, and choral harmonies that heal hearts nationwide.',
        accolades: ['Most Streamed Filipino Artist 2020-2023', 'Asia Artist Awards Best Music', 'Over 2 Billion Total Streams'],
        topTracks: [
          { id: 't-bb-1', title: 'Leaves', streams: '290M+', releaseYear: '2017', audioSampleDescription: 'Gentle acoustic reassurance that "all will be alright in time"' },
          { id: 't-bb-2', title: 'Kathang Isip', streams: '340M+', releaseYear: '2018', audioSampleDescription: 'The defining Filipino heartbreak folk ballad of the decade' }
        ],
        keyVenue: 'Smart Araneta Coliseum & Quezon City Memorial',
        socials: { spotify: '#', instagram: '#' },
        coordinates: { lat: 14.6350, lng: 121.0420 }
      },
      {
        id: 'sb19',
        name: 'SB19',
        genre: 'P-Pop / Dance / R&B',
        monthlyListeners: '4.8M',
        avatar: 'https://image-cdn-ak.spotifycdn.com/image/ab67616100005174ec2fe226ac1b01a9f7e95481',
        coverImage: 'https://image-cdn-ak.spotifycdn.com/image/ab67616100005174ec2fe226ac1b01a9f7e95481',
        hometown: 'Pasay City, Metro Manila',
        bio: 'Formed at ShowBT Philippines training center in Pasay/Manila. SB19 composed of Pablo, Josh, Stell, Ken, and Justin are pioneers of modern P-Pop who brought Filipino pop music to Billboard Hot Trending Songs.',
        accolades: ['Billboard Music Awards Finalist', 'MTV EMA Nominee', 'First Southeast Asian act in Billboard Top 10 Social 50'],
        topTracks: [
          { id: 't-sb-1', title: 'GENTO', streams: '150M+', releaseYear: '2023', audioSampleDescription: 'Fierce hip-hop dance anthem on perseverance and gold-standard work' },
          { id: 't-sb-2', title: 'MAPA', streams: '190M+', releaseYear: '2021', audioSampleDescription: 'Tear-jerking tribute honoring mothers and fathers' }
        ],
        keyVenue: 'SM Mall of Asia Arena & Philippine Arena',
        socials: { spotify: 'https://open.spotify.com/artist/3g7vYcdDXnqnDKYFwqXBJP', instagram: '#' },
        coordinates: { lat: 14.5350, lng: 120.9820 }
      },
      {
        id: 'eraserheads',
        name: 'Eraserheads',
        genre: 'Pinoy Rock / Alternative',
        monthlyListeners: '3.9M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/8f7b1bacb9f828b0828cc6152daffc86/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/8f7b1bacb9f828b0828cc6152daffc86/1000x1000-000000-80-0-0.jpg',
        hometown: 'UP Diliman, Quezon City',
        bio: 'Formed at the University of the Philippines Diliman in 1989. Ely Buendia, Raimund Marasigan, Buddy Zabala, and Marcus Adoro defined 90s OPM alternative rock.',
        accolades: ['MTV Video Music Award Asian Viewer\'s Choice', 'Cultural Icon of Philippine Rock'],
        topTracks: [
          { id: 't-eh-1', title: 'Ang Huling El Bimbo', streams: '260M+', releaseYear: '1995', audioSampleDescription: 'Timeless masterpiece weaving nostalgic romance with tragic fate' },
          { id: 't-eh-2', title: 'With a Smile', streams: '195M+', releaseYear: '1994', audioSampleDescription: 'Gentle acoustic anthem of comfort and solidarity' }
        ],
        keyVenue: 'Sunken Garden UP Diliman & SMDC Festival Grounds',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6537, lng: 121.0685 }
      },
      {
        id: 'parokya-ni-edgar',
        name: 'Parokya ni Edgar',
        genre: 'Pop Rock / Alternative Novelty',
        monthlyListeners: '4.2M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/703bb8d9e65eb457a0be7e3030194db2/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/703bb8d9e65eb457a0be7e3030194db2/1000x1000-000000-80-0-0.jpg',
        hometown: 'Ateneo de Manila, Quezon City',
        bio: 'Formed at Ateneo de Manila High School in Quezon City in 1993, Chito Miranda and his classmates created "Pambansang Banda ng Pilipinas," blending wit with romantic pop-rock classics.',
        accolades: ['MYX Hall of Fame', 'Multi-Platinum Recording Group', 'Awit Awards Favorite Group'],
        topTracks: [
          { id: 't-pne-1', title: 'Harana', streams: '220M+', releaseYear: '1997', audioSampleDescription: 'Definitive Filipino serenade honoring classic traditional courtship' },
          { id: 't-pne-2', title: 'Your Song (My One and Only You)', streams: '240M+', releaseYear: '2003', audioSampleDescription: 'Heartfelt acoustic ballad cherished across every Pinoy videoke' }
        ],
        keyVenue: 'Ateneo Grade School Amphitheater & Araneta Coliseum',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6390, lng: 121.0780 }
      },
      {
        id: 'iv-of-spades',
        name: 'IV of Spades',
        genre: 'Disco Rock / Funk / Synth Pop',
        monthlyListeners: '3.1M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/2add086f7c58984e3630eb70f84b145d/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/2add086f7c58984e3630eb70f84b145d/1000x1000-000000-80-0-0.jpg',
        hometown: 'Manila, Metro Manila',
        bio: 'Formed in Metro Manila in 2014 by Zild Benitez, Blaster Silonga, Badjao de Castro, and Unique Salonga, combining retro disco-funk basslines with magnetic falsettos.',
        accolades: ['MTV Europe Music Awards Nominee', 'Awit Award Best Performance by a Group'],
        topTracks: [
          { id: 't-ivos-1', title: 'Mundo', streams: '310M+', releaseYear: '2018', audioSampleDescription: 'Epidemic chart-topping anthem of total romantic surrender' },
          { id: 't-ivos-2', title: 'Come Inside Of My Heart', streams: '185M+', releaseYear: '2019', audioSampleDescription: 'Breezy, shimmering funk-pop confession' }
        ],
        keyVenue: 'Metropolitan Theater Manila & BGC Amphitheater',
        socials: { spotify: '#' },
        coordinates: { lat: 14.5515, lng: 121.0505 }
      },
      {
        id: 'unique-salonga-manila',
        name: 'Unique Salonga',
        genre: 'Alternative Rock / Psychedelic Pop',
        monthlyListeners: '1.8M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/b8974524a08344fdb15b6140e842ecc6/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/b8974524a08344fdb15b6140e842ecc6/1000x1000-000000-80-0-0.jpg',
        hometown: 'Manila, Metro Manila',
        bio: 'Born and raised in Manila, Unique Salonga was the former lead vocalist of IV of Spades before launching his solo career with hit singles "Sino" and "Midnight Sky".',
        accolades: ['Awit Awards Album of the Year', 'MYX Music Awardee', 'Indie Alternative Icon'],
        topTracks: [
          { id: 't-usm-1', title: 'Sino', streams: '130M+', releaseYear: '2018', audioSampleDescription: 'Atmospheric retro-pop waltz exploring self-identity and love' },
          { id: 't-usm-2', title: 'Midnight Sky', streams: '45M+', releaseYear: '2018', audioSampleDescription: 'Hypnotic psychedelic rock track with vintage synth layers' }
        ],
        keyVenue: 'Metropolitan Theater & BGC Amphitheater',
        socials: { spotify: '#' },
        coordinates: { lat: 14.5920, lng: 120.9780 }
      },
      {
        id: 'rivermaya',
        name: 'Rivermaya',
        genre: 'Alternative Rock / New Wave',
        monthlyListeners: '3.5M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/ad40540a0e6f3792ef4a484287adde99/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/ad40540a0e6f3792ef4a484287adde99/1000x1000-000000-80-0-0.jpg',
        hometown: 'Quezon City, Metro Manila',
        bio: 'Formed in Quezon City in 1994, composed of Rico Blanco, Bamboo Mañalac, Mark Escueta, and Nathan Azarcon, crafting poetic anthems that defined the 90s OPM golden era.',
        accolades: ['MTV Asia Award Winner', 'NU Rock Awards Hall of Fame'],
        topTracks: [
          { id: 't-rm-1', title: 'Kisapmata', streams: '210M+', releaseYear: '1996', audioSampleDescription: 'Unforgettable jangle-rock riff reflecting sudden romantic shifts' },
          { id: 't-rm-2', title: '214', streams: '250M+', releaseYear: '1994', audioSampleDescription: 'Majestic love ballad with soaring dual guitar solos' }
        ],
        keyVenue: 'SMDC Festival Grounds & Araneta Coliseum',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6180, lng: 121.0310 }
      },
      {
        id: 'sponge-cola',
        name: 'Sponge Cola',
        genre: 'Alternative Rock / Pop Punk',
        monthlyListeners: '3.8M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/876fb5acb4e8cf2e3d08b7d979204d6c/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/876fb5acb4e8cf2e3d08b7d979204d6c/1000x1000-000000-80-0-0.jpg',
        hometown: 'Ateneo de Manila, Quezon City',
        bio: 'Formed at Ateneo de Manila High School in Quezon City in 1998, Sponge Cola led by Yael Yuzon produced iconic high-energy rock hits that defined 2000s Pinoy youth soundtrack.',
        accolades: ['Favorite Group MYX Music Awards', 'Multi-Platinum Recording Band'],
        topTracks: [
          { id: 't-sc-1', title: 'Jeepney', streams: '180M+', releaseYear: '2004', audioSampleDescription: 'Classic high-tempo rock anthem about rainy commutes and secret crushes' },
          { id: 't-sc-2', title: 'KLSP', streams: '110M+', releaseYear: '2004', audioSampleDescription: 'Raw, energetic guitar-driven rock explosion' }
        ],
        keyVenue: 'Ateneo High School Grounds & Araneta Coliseum',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6380, lng: 121.0760 }
      },
      {
        id: 'kamikazee',
        name: 'Kamikazee',
        genre: 'Punk Rock / Pop Punk',
        monthlyListeners: '3.6M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/70a417dea2cafd1a8d2ea45167a92349/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/70a417dea2cafd1a8d2ea45167a92349/1000x1000-000000-80-0-0.jpg',
        hometown: 'UP Diliman, Quezon City',
        bio: 'Formed at the UP College of Fine Arts in Quezon City in 2000. Jay Contreras and Kamikazee are legendary for chaotic, electrifying live shows and timeless Pinoy rock anthems.',
        accolades: ['NU Rock Awards Band of the Year', 'MYX Music Awards Best Rock Act'],
        topTracks: [
          { id: 't-kmk-1', title: 'Narda', streams: '210M+', releaseYear: '2006', audioSampleDescription: 'The mega-hit superhero pop-punk anthem that dominated the nation' }
        ],
        keyVenue: 'Sunken Garden UP Diliman & Araneta Coliseum',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6540, lng: 121.0660 }
      },
      {
        id: 'sud-band',
        name: 'SUD',
        genre: 'Alternative Soul Rock / R&B',
        monthlyListeners: '2.9M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/9b1b53fc7fca62406e223b365a591170/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/9b1b53fc7fca62406e223b365a591170/1000x1000-000000-80-0-0.jpg',
        hometown: 'UST, Manila',
        bio: 'Formed at the University of Santo Tomas (UST) in Manila in 2011, SUD created "Sila," one of the most played indie soul-rock confessions in modern OPM history.',
        accolades: ['Awit Awards Best Performance by a Group', 'Over 300M Total Spotify Streams'],
        topTracks: [
          { id: 't-sud-1', title: 'Sila', streams: '230M+', releaseYear: '2016', audioSampleDescription: 'Smooth, soul-infused rock declaration of solitary love' }
        ],
        keyVenue: 'UST Plaza Mayor & Saguijo Bar Manila',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6090, lng: 120.9890 }
      },
      {
        id: 'munimuni',
        name: 'Munimuni',
        genre: 'Makata Pop / Indie Folk',
        monthlyListeners: '2.2M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/30f09c9a2cb595b2d290ae4b82ebb270/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/30f09c9a2cb595b2d290ae4b82ebb270/1000x1000-000000-80-0-0.jpg',
        hometown: 'UP Diliman, Quezon City',
        bio: 'Formed at UP Diliman in Quezon City in 2012. Pioneers of "Makata Pop," blending classical flute melodies, acoustic guitars, and poetic Tagalog reflections.',
        accolades: ['Awit Awards Best Folk Recording', 'UP Fair Headliners'],
        topTracks: [
          { id: 't-muni-1', title: 'Sa Hindi Pag-alala', streams: '110M+', releaseYear: '2017', audioSampleDescription: 'Haunting acoustic guitar and flute duet on moving on from love' }
        ],
        keyVenue: 'UP Fair Sunken Garden & Route 196',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6520, lng: 121.0650 }
      },
      {
        id: 'any-names-okay',
        name: 'Any Name\'s Okay',
        genre: 'Indie Pop / Alternative Folk',
        monthlyListeners: '1.6M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/e1807967ab9138a2bf01d95beaf4bc94/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/e1807967ab9138a2bf01d95beaf4bc94/1000x1000-000000-80-0-0.jpg',
        hometown: 'UP Diliman, Quezon City',
        bio: 'Formed at UP Diliman in Quezon City. Known for refreshing acoustic brightness, joyful vocal interplay, and sweet indie folk melodies like "Yakap".',
        accolades: ['Awit Awards Best Performance by a New Group', 'Wanderland Festival Performers'],
        topTracks: [
          { id: 't-ano-1', title: 'Yakap', streams: '38M+', releaseYear: '2020', audioSampleDescription: 'Warm acoustic embrace celebrating comfort in companionship' }
        ],
        keyVenue: 'UP Diliman Sunken Garden & Route 196 Stage',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6530, lng: 121.0690 }
      },
      {
        id: 'of-mercury',
        name: 'of mercury',
        genre: 'Soul Rock / Alternative Indie',
        monthlyListeners: '890K',
        avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuNt7tRREsZetxy1IebdG8Yn6c5zLPlTR5BtFQhugTVPlhdnqBMnzr5sho&s=10',
        coverImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuNt7tRREsZetxy1IebdG8Yn6c5zLPlTR5BtFQhugTVPlhdnqBMnzr5sho&s=10',
        hometown: 'Quezon City, Metro Manila',
        bio: 'Formed in Quezon City, Metro Manila (formerly Nathan & Mercury), known for their silky R&B chords, grooving guitars, and soul-stirring vocal range.',
        accolades: ['Awit Awards Best Performance by a New Group', 'Warner Music Recording Artists'],
        topTracks: [
          { id: 't-om-1', title: 'Fools', streams: '21M+', releaseYear: '2019', audioSampleDescription: 'Sultry, soul-infused rock groove with falsetto climaxes' }
        ],
        keyVenue: 'Saguijo Bar & BGC Amphitheater',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6320, lng: 121.0360 }
      },
      {
        id: 'mayonnaise',
        name: 'Mayonnaise',
        genre: 'Alternative Rock / Post-Grunge',
        monthlyListeners: '3.4M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/f24bd6d0415f46e198cb2e1c78e7f7d8/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/f24bd6d0415f46e198cb2e1c78e7f7d8/1000x1000-000000-80-0-0.jpg',
        hometown: 'Quezon City, Metro Manila',
        bio: 'Formed in Quezon City, Metro Manila in 2002. Led by Monty Macalino, Mayonnaise won Red Horse Muziklaban 2002 and created the multi-generational viral rock hit "Jopay".',
        accolades: ['Red Horse Muziklaban Grand Champions', 'Awit Awards Best Rock Performance'],
        topTracks: [
          { id: 't-may-1', title: 'Jopay', streams: '290M+', releaseYear: '2004', audioSampleDescription: 'The legendary alternative rock anthem celebrating hope and healing' }
        ],
        keyVenue: 'Yellow Room Music Studio & Smart Araneta Coliseum',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6290, lng: 121.0420 }
      },
      {
        id: 'sugarfree-ebe-dancel',
        name: 'Sugarfree / Ebe Dancel',
        genre: 'Alternative Rock / OPM Classics',
        monthlyListeners: '2.5M',
        avatar: 'https://i.scdn.co/image/ab67616d00001e02ebaac0018420b8e5f7dff77c',
        coverImage: 'https://i.scdn.co/image/ab67616d00001e02ebaac0018420b8e5f7dff77c',
        hometown: 'UP Diliman, Quezon City',
        bio: 'Formed at UP Diliman in Quezon City. Ebe Dancel and Sugarfree created legendary acoustic-rock heartbreak anthems "Burnout" and "Mariposa".',
        accolades: ['Awit Awards Album of the Year', 'NU Rock Awards Vocalist of the Year'],
        topTracks: [
          { id: 't-ed-1', title: 'Burnout', streams: '180M+', releaseYear: '2003', audioSampleDescription: 'Raw, emotional acoustic anthem of unsaid feelings and exhaustion' },
          { id: 't-ed-2', title: 'Bawat Daan', streams: '110M+', releaseYear: '2015', audioSampleDescription: 'Majestic love song about returning home to one\'s beloved' }
        ],
        keyVenue: 'UP Fair Sunken Garden & Route 196',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6510, lng: 121.0680 }
      },
      {
        id: 'vowels-they-orbit',
        name: 'The Vowels They Orbit',
        genre: 'Indie Pop / Dream Pop',
        monthlyListeners: '1.2M',
        avatar: 'https://cdn-p.smehost.net/sites/427a9c95ba5c4ca59b9a0dbfaf06c6c5/wp-content/uploads/2022/05/VTO-una-scaled.jpg',
        coverImage: 'https://cdn-p.smehost.net/sites/427a9c95ba5c4ca59b9a0dbfaf06c6c5/wp-content/uploads/2022/05/VTO-una-scaled.jpg',
        hometown: 'Metro Manila',
        bio: 'Formed in Metro Manila. Known for their sweet, shimmering dream-pop arrangements and introspective songwriting like "Selos".',
        accolades: ['Awit Awards Best Performance by a New Group', 'Indie Chart Top 5'],
        topTracks: [
          { id: 't-vo-1', title: 'Selos', streams: '48M+', releaseYear: '2019', audioSampleDescription: 'Breezy acoustic indie pop track exploring playful jealousy' }
        ],
        keyVenue: 'Saguijo Bar & BGC Amphitheater',
        socials: { spotify: '#' },
        coordinates: { lat: 14.5680, lng: 121.0250 }
      },
      {
        id: 'kitchie-nadal',
        name: 'Kitchie Nadal',
        genre: 'OPM Rock / Pop Rock',
        monthlyListeners: '2.8M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/097c694c7fa2786662633639dac927f7/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/097c694c7fa2786662633639dac927f7/1000x1000-000000-80-0-0.jpg',
        hometown: 'Manila, Metro Manila',
        bio: 'Raised in Manila, Metro Manila. Queen of 2000s Pinoy pop rock whose anthem "Huwag Na Huwag Kani" defined a generation of guitar-driven OPM classics.',
        accolades: ['Awit Awards Song of the Year', 'Multi-Platinum Recording Legend'],
        topTracks: [
          { id: 't-kn-1', title: 'Huwag Na Huwag Kani', streams: '140M+', releaseYear: '2004', audioSampleDescription: 'Definitive female rock anthem with infectious acoustic guitar strums' }
        ],
        keyVenue: 'Metropolitan Theater & Manila Concert Venues',
        socials: { spotify: '#' },
        coordinates: { lat: 14.5910, lng: 120.9820 }
      },
      {
        id: 'klarisse-de-guzman',
        name: 'Klarisse de Guzman',
        genre: 'Soul / Vocal Powerhouse / Ballad',
        monthlyListeners: '1.4M',
        avatar: 'https://i.scdn.co/image/ab67616d0000b2731a237feeb33409cb3ccefdea',
        coverImage: 'https://i.scdn.co/image/ab67616d0000b2731a237feeb33409cb3ccefdea',
        hometown: 'Makati City, Metro Manila',
        bio: 'Raised in Makati City, Metro Manila. Soul powerhouse singer who won Your Face Sounds Familiar Season 3 and starred on The Voice Philippines.',
        accolades: ['Your Face Sounds Familiar Season 3 Grand Champion', 'Awit Awards Vocalist Winner'],
        topTracks: [
          { id: 't-kdg-1', title: 'Wala Na Talaga', streams: '45M+', releaseYear: '2017', audioSampleDescription: 'Soaring emotional heartbreak ballad' }
        ],
        keyVenue: 'Makati Coliseum & BGC Arts Center Stage',
        socials: { spotify: '#' },
        coordinates: { lat: 14.5540, lng: 121.0240 }
      },
      {
        id: 'marion-aunor',
        name: 'Marion Aunor',
        genre: 'Pop / Piano Ballad / OST Queen',
        monthlyListeners: '1.2M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/ff6691c057ec468c36aae69249e54f0b/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/ff6691c057ec468c36aae69249e54f0b/1000x1000-000000-80-0-0.jpg',
        hometown: 'Manila, Metro Manila',
        bio: 'Raised in Manila, Metro Manila. Multi-talented singer-songwriter and producer known for haunting piano soundtrack ballads.',
        accolades: ['Himig Handog Finalist', 'Awit Awards Best Movie Soundtrack'],
        topTracks: [
          { id: 't-ma-1', title: 'Delikado', streams: '38M+', releaseYear: '2019', audioSampleDescription: 'Seductive piano ballad about forbidden affection' }
        ],
        keyVenue: 'Metropolitan Theater & BGC Arts Center',
        socials: { spotify: '#' },
        coordinates: { lat: 14.5820, lng: 120.9780 }
      },
      {
        id: 'al-james',
        name: 'Al James',
        genre: 'Chill Hip-Hop / R&B',
        monthlyListeners: '2.8M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/4a9f42cb8728defbb1d5e4a9e17c7535/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/4a9f42cb8728defbb1d5e4a9e17c7535/1000x1000-000000-80-0-0.jpg',
        hometown: 'Pasig City, Metro Manila',
        bio: 'Raised in Pasig City, Metro Manila. Al James revolutionized local hip-hop with deep relaxed flows, lush R&B chords, and magnetic late-night atmospheric beats.',
        accolades: ['Multi-Platinum Streaming Pioneer', 'Wish Hip-Hop Song of the Year'],
        topTracks: [
          { id: 't-aj-1', title: 'Pa-Umaga', streams: '120M+', releaseYear: '2018', audioSampleDescription: 'Smooth late-night R&B trap beat riding until dawn' }
        ],
        keyVenue: 'Metrowalk Pasig & BGC Night Clubs',
        socials: { spotify: '#' },
        coordinates: { lat: 14.5860, lng: 121.0610 }
      },
      {
        id: 'flow-g',
        name: 'Flow G',
        genre: 'Pinoy Hip-Hop / Trap',
        monthlyListeners: '4.6M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/9b761ba10366e40457a36e8d504c0c24/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/9b761ba10366e40457a36e8d504c0c24/1000x1000-000000-80-0-0.jpg',
        hometown: 'Muntinlupa City, Metro Manila',
        bio: 'Raised in Muntinlupa City. Rap icon and Ex Battalion frontman whose rapid-fire cadences and motivational street anthems made him a titan of modern Philippine rap.',
        accolades: ['Diamond Streaming Awardee', 'Billboard Philippines Top Rap Act'],
        topTracks: [
          { id: 't-fg-1', title: 'Highaway', streams: '160M+', releaseYear: '2021', audioSampleDescription: 'Inspirational trap anthem on rising above hardship' }
        ],
        keyVenue: 'Muntinlupa Sports Complex & Filinvest City Grounds',
        socials: { spotify: '#' },
        coordinates: { lat: 14.4080, lng: 121.0410 }
      },
      {
        id: 'autotelic',
        name: 'Autotelic',
        genre: 'Synthpop / Indie Rock',
        monthlyListeners: '1.4M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/5d92f2129b7a21fc7e40113e486d673c/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/5d92f2129b7a21fc7e40113e486d673c/1000x1000-000000-80-0-0.jpg',
        hometown: 'Quezon City, Metro Manila',
        bio: 'Formed in Quezon City in 2012. Six-piece synthpop group crafting infectious electronic synthesizer hooks and melancholic Tagalog dance anthems.',
        accolades: ['Awit Awards Best Performance by a Group', 'MCA Music Recording Act'],
        topTracks: [
          { id: 't-at-1', title: 'Laro', streams: '62M+', releaseYear: '2016', audioSampleDescription: 'High-energy synthpop anthem about games of love' }
        ],
        keyVenue: 'Route 196 Katipunan & Saguijo Makati',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6390, lng: 121.0350 }
      },
      {
        id: 'over-october',
        name: 'Over October',
        genre: 'Indie Pop Rock / Alternative',
        monthlyListeners: '2.4M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/fd15f6c95908e8e1cdd726f0333c4dd9/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/fd15f6c95908e8e1cdd726f0333c4dd9/1000x1000-000000-80-0-0.jpg',
        hometown: 'Ateneo de Manila, Quezon City',
        bio: 'Formed at Ateneo de Manila University in Quezon City in 2014. Known for heartfelt guitar-driven melodies and romantic indie-pop hit "Ikot".',
        accolades: ['Awit Awards Nominee', 'Wanderland Music Festival Performers'],
        topTracks: [
          { id: 't-oo-1', title: 'Ikot', streams: '82M+', releaseYear: '2023', audioSampleDescription: 'Uplifting guitar-driven pop-rock track celebrating romantic orbits' }
        ],
        keyVenue: 'Ateneo Bellarmine Field & BGC Amphitheater',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6410, lng: 121.0770 }
      },
      {
        id: 'itchyworms',
        name: 'The Itchyworms',
        genre: 'Pop Rock / Alternative Novelty',
        monthlyListeners: '2.1M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/1372edc40eb7192bea5dee89f2894862/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/1372edc40eb7192bea5dee89f2894862/1000x1000-000000-80-0-0.jpg',
        hometown: 'Ateneo de Manila, Quezon City',
        bio: 'Formed at Ateneo de Manila University in 1996. Jugs Jugueta, Jazz Nicolas, Kelvin Yu, and Chino Singson crafted pop-rock classics "Beer" and "Akin Ka Na Lang".',
        accolades: ['NU Rock Awards Album of the Year', 'MYX Music Awards Best Group'],
        topTracks: [
          { id: 't-iw-1', title: 'Beer', streams: '140M+', releaseYear: '2005', audioSampleDescription: 'The national videoke anthem of brokenhearted drinking sessions' }
        ],
        keyVenue: 'Saguijo Bar Makati & Araneta Coliseum',
        socials: { spotify: '#' },
        coordinates: { lat: 14.5610, lng: 121.0120 }
      },
      {
        id: 'silent-sanctuary',
        name: 'Silent Sanctuary',
        genre: 'Classical Rock / Chamber Pop-Rock',
        monthlyListeners: '3.6M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/2f88a3d46f8c9bdb03cebd4246febadf/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/2f88a3d46f8c9bdb03cebd4246febadf/1000x1000-000000-80-0-0.jpg',
        hometown: 'Quezon City, Metro Manila',
        bio: 'Formed in Quezon City in 2001. Pioneered classical rock in the Philippines by integrating violin and cello instrumentation with soaring electric rock guitars.',
        accolades: ['MYX Music Awards Favorite Group', 'Multi-Platinum Recording Band'],
        topTracks: [
          { id: 't-ss-1', title: 'Pasensya Ka Na', streams: '210M+', releaseYear: '2015', audioSampleDescription: 'Emotional string-laden ballad apologizing for unrequited feelings' }
        ],
        keyVenue: 'Smart Araneta Coliseum & Quezon City Memorial',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6280, lng: 121.0380 }
      },
      {
        id: 'udd',
        name: 'UDD (Up Dharma Down)',
        genre: 'Indie Rock / Synthpop / Neo-Soul',
        monthlyListeners: '2.9M',
        avatar: 'https://i.scdn.co/image/ab67616d00001e029d8b44bf1c1fc160bad1798f',
        coverImage: 'https://i.scdn.co/image/ab67616d00001e029d8b44bf1c1fc160bad1798f',
        hometown: 'Manila, Metro Manila',
        bio: 'Formed in Manila in 2004 by Armi Millare, Carlos Tañada, Ean Mayor, and Paul Yap, redefining Philippine alternative music with brooding synthpop.',
        accolades: ['MTV Asia Award Nominee', 'Multiple NU Rock & Awit Awards Winner'],
        topTracks: [
          { id: 't-udd-1', title: 'Tadhana', streams: '290M+', releaseYear: '2012', audioSampleDescription: 'The immortal synthpop-acoustic anthem of destiny and soulmate connections' }
        ],
        keyVenue: 'Saguijo Bar Makati & BGC Arts Center',
        socials: { spotify: '#' },
        coordinates: { lat: 14.5580, lng: 121.0180 }
      },
      {
        id: 'jolina-magdangal',
        name: 'Jolina Magdangal',
        genre: '90s Pop Classic / OPM Icon',
        monthlyListeners: '1.2M',
        avatar: 'https://m.media-amazon.com/images/M/MV5BNDE5ZDljYTgtMWU5Yy00YTYwLWJiNjYtYzIyNTc2MGJhN2YyXkEyXkFqcGc@._V1_.jpg',
        coverImage: 'https://m.media-amazon.com/images/M/MV5BNDE5ZDljYTgtMWU5Yy00YTYwLWJiNjYtYzIyNTc2MGJhN2YyXkEyXkFqcGc@._V1_.jpg',
        hometown: 'Quezon City, Metro Manila',
        bio: 'Born and raised in Quezon City, Jolina Magdangal is a pop culture icon whose vibrant songs "Chuva Choo Choo" and "Kapag Ako Ay Nagmahal" defined 1990s Pinoy pop music.',
        accolades: ['Multi-Platinum Recording Icon', 'Awit Awards Pop Vocal Winner'],
        topTracks: [
          { id: 't-jm-1', title: 'Kapag Ako Ay Nagmahal', streams: '42M+', releaseYear: '1998', audioSampleDescription: 'Sweet pop ballad of earnest romantic devotion' }
        ],
        keyVenue: 'Quezon City Memorial & Smart Araneta Coliseum',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6480, lng: 121.0480 }
      },
      {
        id: 'december-avenue',
        name: 'December Avenue',
        genre: 'Indie Rock / Alternative Pop',
        monthlyListeners: '5.6M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/4d1c7f30c5cdaa79366e91deb7932363/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/4d1c7f30c5cdaa79366e91deb7932363/1000x1000-000000-80-0-0.jpg',
        hometown: 'UST, Manila',
        bio: 'Formed at the University of Santo Tomas (UST) in Manila. Known for emotional heartbreak anthems like "Kung \'Di Rin Lang Ikaw" and "Sa Ngalan Ng Pag-Ibig".',
        accolades: ['Most Streamed OPM Band 2019', 'Awit Awards Song of the Year', 'Over 1 Billion Streams'],
        topTracks: [
          { id: 't-da-1', title: 'Kung \'Di Rin Lang Ikaw (feat. Moira)', streams: '310M+', releaseYear: '2018', audioSampleDescription: 'The defining national heartbreak anthem of unfulfilled destiny' }
        ],
        keyVenue: 'UST Plaza Mayor & Smart Araneta Coliseum',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6088, lng: 120.9895 }
      },
      {
        id: 'nobita',
        name: 'Nobita',
        genre: 'Pop Rock / Soft Rock',
        monthlyListeners: '4.2M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/d0007159b69bce6bc9d0b22a641c1128/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/d0007159b69bce6bc9d0b22a641c1128/1000x1000-000000-80-0-0.jpg',
        hometown: 'Valenzuela City, Metro Manila',
        bio: 'Formed in Valenzuela City, Metro Manila. Known for romantic, soul-soothing hit ballads "Ikaw Lang" and "Unang Sayaw".',
        accolades: ['Spotify Top Viral 50 Leader', 'Awit Awards Nominee'],
        topTracks: [
          { id: 't-nob-1', title: 'Ikaw Lang', streams: '240M+', releaseYear: '2021', audioSampleDescription: 'Heartfelt acoustic love confession treasured by lovers across the country' }
        ],
        keyVenue: 'Valenzuela People\'s Park Amphitheater',
        socials: { spotify: '#' },
        coordinates: { lat: 14.7011, lng: 120.9830 }
      },
      {
        id: 'bini',
        name: 'BINI',
        genre: 'P-Pop / Bubblegum Pop',
        monthlyListeners: '7.2M',
        avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRieJXG9pcbX9-nmDuzTFMZjQ8N9PdBQHRnz0I5jPdwX2ZamNTmAqU8q0o&s=10',
        coverImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRieJXG9pcbX9-nmDuzTFMZjQ8N9PdBQHRnz0I5jPdwX2ZamNTmAqU8q0o&s=10',
        hometown: 'Quezon City, Metro Manila',
        bio: 'Formed in Quezon City under ABS-CBN Star Hunt Academy. Crowned "Nation\'s Girl Group," BINI broke global records with smash hits "Pantropiko" and "Salamin, Salamin".',
        accolades: ['Nation\'s Girl Group', 'First Filipino Act on Spotify Daily Top Artists Global', 'Billboard Philippines Women in Music Laureate'],
        topTracks: [
          { id: 't-bini-1', title: 'Pantropiko', streams: '180M+', releaseYear: '2023', audioSampleDescription: 'Electrifying, infectious summer dance-pop anthem' }
        ],
        keyVenue: 'Araneta Coliseum & ABS-CBN Vertis Tent',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6360, lng: 121.0370 }
      },
      {
        id: 'bgyo',
        name: 'BGYO',
        genre: 'P-Pop / Dance / Urban Pop',
        monthlyListeners: '1.8M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/d7bbd66b122a9da73838507f491416be/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/d7bbd66b122a9da73838507f491416be/1000x1000-000000-80-0-0.jpg',
        hometown: 'Quezon City, Metro Manila',
        bio: 'Formed in Quezon City at Star Hunt Academy. Dubbed "Aces of P-Pop," known for powerful choreography and vocal harmony.',
        accolades: ['Billboard Next Big Sound Top 2', 'MTV Asia Featured P-Pop Act'],
        topTracks: [
          { id: 't-bgyo-1', title: 'The Light', streams: '45M+', releaseYear: '2021', audioSampleDescription: 'High-energy dance pop debut asserting self-empowerment' }
        ],
        keyVenue: 'New Frontier Theater & Araneta Coliseum',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6375, lng: 121.0385 }
      },
      {
        id: 'alamat',
        name: 'ALAMAT',
        genre: 'P-Pop / Multi-lingual Folk Fusion',
        monthlyListeners: '1.6M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/2de538c1d01b9f7811dd25ed22fd3025/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/2de538c1d01b9f7811dd25ed22fd3025/1000x1000-000000-80-0-0.jpg',
        hometown: 'Quezon City, Metro Manila',
        bio: 'Formed in Quezon City by Viva Music. Pioneered multi-lingual P-Pop, singing in Tagalog, Ilocano, Kapampangan, Bikolano, Bisaya, and Waray.',
        accolades: ['Billboard Next Big Sound Chart Debut', 'Awit Awards Cultural Heritage Fusion Award'],
        topTracks: [
          { id: 't-ala-1', title: 'Maharani', streams: '52M+', releaseYear: '2022', audioSampleDescription: 'Hypnotic Neo-R&B track incorporating traditional Kulintang instruments' }
        ],
        keyVenue: 'Viva Cafe Cubao & New Frontier Theater',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6390, lng: 121.0400 }
      },
      {
        id: 'g22',
        name: 'G22',
        genre: 'P-Pop / Girl Crush / Dance Pop',
        monthlyListeners: '1.1M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/a5b6f07b9d33f4cde587bffa01da75a3/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/a5b6f07b9d33f4cde587bffa01da75a3/1000x1000-000000-80-0-0.jpg',
        hometown: 'Quezon City, Metro Manila',
        bio: 'Formed in Quezon City under Cornerstone Entertainment. Known as "Female Alpha of P-Pop" with fierce vocals and dark pop aesthetics.',
        accolades: ['Awit Awards Best New Group Nominee'],
        topTracks: [
          { id: 't-g22-1', title: 'BANG', streams: '22M+', releaseYear: '2022', audioSampleDescription: 'Fierce pop dance anthem empowering women' }
        ],
        keyVenue: 'Cornerstone Studios QC & SM North EDSA Skydome',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6350, lng: 121.0355 }
      },
      {
        id: 'hale',
        name: 'Hale',
        genre: 'Alternative Rock / Melodramatic Pop',
        monthlyListeners: '2.9M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/854e6357a18f81b357130c8a80856ab1/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/854e6357a18f81b357130c8a80856ab1/1000x1000-000000-80-0-0.jpg',
        hometown: 'UST, Manila',
        bio: 'Formed near UST in Manila in 2004. Champ Lui Pio and Hale led 2000s acoustic-rock romance with classic "The Day You Said Goodnight".',
        accolades: ['Multi-Platinum Recording Act', 'NU Rock Awards Song of the Year'],
        topTracks: [
          { id: 't-hale-1', title: 'The Day You Said Goodnight', streams: '170M+', releaseYear: '2005', audioSampleDescription: 'Sorrowful, iconic 2000s acoustic rock farewell ballad' }
        ],
        keyVenue: 'UST Plaza Mayor & Saguijo Bar',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6095, lng: 120.9880 }
      },
      {
        id: 'bamboo-band',
        name: 'Bamboo',
        genre: 'Alternative Rock / Funk Rock',
        monthlyListeners: '3.1M',
        avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDoFGCy5KTOuf_t7joFlBJrq5S9T1oKzURudlJjTzVEzQjMDfQ8aDZho4&s=10',
        coverImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDoFGCy5KTOuf_t7joFlBJrq5S9T1oKzURudlJjTzVEzQjMDfQ8aDZho4&s=10',
        hometown: 'Makati, Metro Manila',
        bio: 'Formed in Makati City in 2003 by Bamboo Mañalac and Ira Cruz. Created high-octane rock anthems "Noypi", "Hallelujah", and "Tatsulok".',
        accolades: ['NU Rock Awards Band of the Year', 'Awit Awards Album of the Year', 'Iconic OPM Rock Unit'],
        topTracks: [
          { id: 't-bam-1', title: 'Noypi', streams: '160M+', releaseYear: '2004', audioSampleDescription: 'The national rock anthem celebrating Filipino pride and resilience' }
        ],
        keyVenue: 'Makati Coliseum & Araneta Coliseum',
        socials: { spotify: '#' },
        coordinates: { lat: 14.5550, lng: 121.0220 }
      },
      {
        id: 'imago',
        name: 'Imago',
        genre: 'Alternative Rock / Pop Rock',
        monthlyListeners: '2.2M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/47a54c097d359c5045f4fa67d6037e8f/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/47a54c097d359c5045f4fa67d6037e8f/1000x1000-000000-80-0-0.jpg',
        hometown: 'Quezon City, Metro Manila',
        bio: 'Formed in Quezon City in 1997. Known for female-fronted alternative pop-rock classics "Sundo", "Akap", and "Taralets".',
        accolades: ['NU Rock Awards Album of the Year', 'Awit Awards Best Pop Recording'],
        topTracks: [
          { id: 't-ima-1', title: 'Sundo', streams: '150M+', releaseYear: '2006', audioSampleDescription: 'Timeless romantic alternative pop song about spiritual destiny' }
        ],
        keyVenue: 'Route 196 Katipunan & Saguijo Bar',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6405, lng: 121.0415 }
      },
      {
        id: 'callalily',
        name: 'Callalily (Lily)',
        genre: 'Pop Punk / Alternative Rock',
        monthlyListeners: '2.6M',
        avatar: 'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/36/69/51/366951b1-d0ee-c579-2fb1-1659da13fefd/8800334181725.jpg/600x600bb.jpg',
        coverImage: 'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/36/69/51/366951b1-d0ee-c579-2fb1-1659da13fefd/8800334181725.jpg/600x600bb.jpg',
        hometown: 'Manila, Metro Manila',
        bio: 'Formed in Manila in 2005. Produced 2000s emo pop-rock chart-toppers "Magbalik", "Stars", and "Pasan".',
        accolades: ['MYX Music Awards Favorite Group', 'Multi-Platinum Recording Artist'],
        topTracks: [
          { id: 't-cal-1', title: 'Magbalik', streams: '180M+', releaseYear: '2006', audioSampleDescription: 'Legendary guitar riff intro and iconic heartbreak rock chorus' }
        ],
        keyVenue: 'Metropolitan Theater & Araneta Coliseum',
        socials: { spotify: '#' },
        coordinates: { lat: 14.5950, lng: 120.9810 }
      },
      {
        id: 'sandwich',
        name: 'Sandwich',
        genre: 'Indie Rock / Post-Punk / Alternative',
        monthlyListeners: '1.8M',
        avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjYsCSXkQrD33swXsMNE6BdY3Xg2wQ-sTSuz7f9_NRtQ&s=10',
        coverImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjYsCSXkQrD33swXsMNE6BdY3Xg2wQ-sTSuz7f9_NRtQ&s=10',
        hometown: 'Quezon City, Metro Manila',
        bio: 'Formed in Quezon City in 1998 by Raimund Marasigan and Diego Castillo. High-voltage Pinoy rock pioneers known for "Sugod" and "Betamax".',
        accolades: ['NU Rock Awards Hall of Fame', 'MYX Music Awards Best Rock Act'],
        topTracks: [
          { id: 't-sw-1', title: 'Sugod', streams: '65M+', releaseYear: '2006', audioSampleDescription: 'High-voltage guitar-driven rock anthem for packed stadium moshpits' }
        ],
        keyVenue: '123 Block Mandaluyong & Saguijo Bar',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6420, lng: 121.0430 }
      },
      {
        id: 'chicosci',
        name: 'Chicosci',
        genre: 'Post-Hardcore / Alternative Rock',
        monthlyListeners: '1.5M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/f359fbe08ef10b63af6271f5a5d18b72/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/f359fbe08ef10b63af6271f5a5d18b72/1000x1000-000000-80-0-0.jpg',
        hometown: 'Ateneo de Manila, Quezon City',
        bio: 'Formed at Ateneo de Manila in Quezon City in 1996. Miggy Chavez and Chicosci spearheaded Pinoy emo and post-hardcore rock with "Paris" and "Diamond Shotgun".',
        accolades: ['NU Rock Awards Rock Honors', 'MYX Music Awards Favorite Rock Video'],
        topTracks: [
          { id: 't-chi-1', title: 'Paris', streams: '48M+', releaseYear: '2006', audioSampleDescription: 'Melodic post-hardcore anthem with soaring chorus and crunching guitars' }
        ],
        keyVenue: 'Ateneo High School Grounds & Saguijo Bar',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6395, lng: 121.0775 }
      },
      {
        id: 'wolfgang',
        name: 'Wolfgang',
        genre: 'Heavy Metal / Hard Rock',
        monthlyListeners: '1.1M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/e8411e97114878a43b689b8a58a9dfea/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/e8411e97114878a43b689b8a58a9dfea/1000x1000-000000-80-0-0.jpg',
        hometown: 'Manila, Metro Manila',
        bio: 'Formed in Manila in 1992. Basti Artadi and Wolfgang dominated 90s Pinoy heavy metal with "Halik Ni Hudas" and "Darkness Fell".',
        accolades: ['NU Rock Awards Hall of Fame', 'Awit Awards Best Rock Performance'],
        topTracks: [
          { id: 't-wf-1', title: 'Halik Ni Hudas', streams: '42M+', releaseYear: '1995', audioSampleDescription: 'Heavy metal thunderous riff and booming baritone vocals' }
        ],
        keyVenue: 'Metropolitan Theater & Club Dredd',
        socials: { spotify: '#' },
        coordinates: { lat: 14.5970, lng: 120.9830 }
      },
      {
        id: 'razorback',
        name: 'Razorback',
        genre: 'Hard Rock / Blues Rock',
        monthlyListeners: '850K',
        avatar: 'https://i.scdn.co/image/ab6761610000e5ebc1962ae81cc8c22d133544d4',
        coverImage: 'https://i.scdn.co/image/ab6761610000e5ebc1962ae81cc8c22d133544d4',
        hometown: 'Manila, Metro Manila',
        bio: 'Formed in Manila in 1990. Hard rock icons who brought blues-heavy electric guitar solos into OPM rock history.',
        accolades: ['NU Rock Awards Legend', 'Pambansang Banda Honors'],
        topTracks: [
          { id: 't-rz-1', title: 'Payaso', streams: '28M+', releaseYear: '1997', audioSampleDescription: 'Blues-infused hard rock guitar feast' }
        ],
        keyVenue: 'Club Dredd & Saguijo Bar',
        socials: { spotify: '#' },
        coordinates: { lat: 14.5985, lng: 120.9845 }
      },
      {
        id: 'brownman-revival',
        name: 'Brownman Revival',
        genre: 'Reggae / Ska / Pop',
        monthlyListeners: '1.9M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/4cbd65c0f84afd05df25fe4ea99d1a8f/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/4cbd65c0f84afd05df25fe4ea99d1a8f/1000x1000-000000-80-0-0.jpg',
        hometown: 'Quezon City, Metro Manila',
        bio: 'Formed in Quezon City in 1994. Dino Concepcion and Brownman Revival popularized "Bigit Reggae" in the Philippines with "Lintik" and "Ikaw Lang Ang Aking Mahal".',
        accolades: ['Awit Awards Best Reggae Recording', 'Multi-Platinum Group'],
        topTracks: [
          { id: 't-bmr-1', title: 'Lintik', streams: '88M+', releaseYear: '2005', audioSampleDescription: 'Upbeat horn-laden Pinoy reggae hit about unpredictable love' }
        ],
        keyVenue: '70s Bistro Anonas & Quezon City Memorial',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6435, lng: 121.0445 }
      },
      {
        id: 'soapdish',
        name: 'Soapdish',
        genre: 'Pop Rock / Alternative',
        monthlyListeners: '1.2M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/8ac37e4b0101b301fbf7fcd6de31a1be/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/8ac37e4b0101b301fbf7fcd6de31a1be/1000x1000-000000-80-0-0.jpg',
        hometown: 'Manila, Metro Manila',
        bio: 'Formed in Manila in 2001. Jeff Bolivar and Soapdish created mid-2000s acoustic pop-rock favorite "Ewan" and "Sinauna".',
        accolades: ['NU Rock Awards Nominee', 'MYX Favorite Indie Act'],
        topTracks: [
          { id: 't-sd-1', title: 'Ewan', streams: '38M+', releaseYear: '2005', audioSampleDescription: 'Catchy, smooth alternative pop-rock tune about indecisive crushes' }
        ],
        keyVenue: 'Saguijo Bar & Manila Concert Venues',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6000, lng: 120.9860 }
      },
      {
        id: 'gracenote',
        name: 'Gracenote',
        genre: 'Pop Punk / Alternative Rock',
        monthlyListeners: '1.7M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/cc127b13896b2e60bba32c1fc1d39f01/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/cc127b13896b2e60bba32c1fc1d39f01/1000x1000-000000-80-0-0.jpg',
        hometown: 'St. Scholastica\'s College, Manila',
        bio: 'Formed at St. Scholastica\'s College Manila in 2008. Eunice Jorge and Gracenote delivered high-octane electropunk rock and acclaimed cover of "When I Dream About You".',
        accolades: ['Awit Awards Best Rock Performance', 'Wish 107.5 Group of the Year'],
        topTracks: [
          { id: 't-gn-1', title: 'When I Dream About You', streams: '62M+', releaseYear: '2016', audioSampleDescription: 'High-energy rock cover infused with violin synth riffs' }
        ],
        keyVenue: 'St. Scholastica\'s Auditorium & 123 Block',
        socials: { spotify: '#' },
        coordinates: { lat: 14.5630, lng: 120.9950 }
      },
      {
        id: 'rocksteddy',
        name: 'Rocksteddy',
        genre: 'Pop Punk / Novelty Rock',
        monthlyListeners: '2.1M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/2b0d529bf9d5d4f0c9694538f0a5d093/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/2b0d529bf9d5d4f0c9694538f0a5d093/1000x1000-000000-80-0-0.jpg',
        hometown: 'Quezon City, Metro Manila',
        bio: 'Formed in Quezon City in 2003. Teddy Corpuz and Rocksteddy made nationwide laughter and rock anthems with "Lagi Mo Na Lang Akong Nahuhuli" and "Gising Na".',
        accolades: ['MYX Music Awards Favorite Group', 'It\'s Showtime Resident Rocker'],
        topTracks: [
          { id: 't-rst-1', title: 'Gising Na', streams: '65M+', releaseYear: '2006', audioSampleDescription: 'Boisterous pop-punk wake up anthem' }
        ],
        keyVenue: 'Smart Araneta Coliseum & ABS-CBN Studios',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6450, lng: 121.0460 }
      },
      {
        id: 'tanya-markova',
        name: 'Tanya Markova',
        genre: 'Shock Pop / Alternative Novelty',
        monthlyListeners: '1.4M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/53202010fd321bcefbf5f59527ab4356/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/53202010fd321bcefbf5f59527ab4356/1000x1000-000000-80-0-0.jpg',
        hometown: 'Manila, Metro Manila',
        bio: 'Formed in Manila in 2004. Known for theatrical facepaint, dark humor, and catchy alternative novelty rock hit "Picture Picture".',
        accolades: ['Awit Awards Best Novelty Recording', 'NU Rock Awards Best New Artist'],
        topTracks: [
          { id: 't-tmk-1', title: 'Picture Picture', streams: '45M+', releaseYear: '2010', audioSampleDescription: 'Outrageously catchy alternative pop tune about photo sessions' }
        ],
        keyVenue: 'Metropolitan Theater & Saguijo Bar',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6015, lng: 120.9875 }
      },
      {
        id: 'pedicab',
        name: 'Pedicab',
        genre: 'Dance Punk / Synth Rock',
        monthlyListeners: '950K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/4ee1fd3d26651d7571982f014c4ffc43/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/4ee1fd3d26651d7571982f014c4ffc43/1000x1000-000000-80-0-0.jpg',
        hometown: 'Manila, Metro Manila',
        bio: 'Formed in Manila in 2004 by Diego Mapa, Raimund Marasigan, Mike Dizon, Jason Caballa, and Hector Almario. Pioneers of "Dance Punk" in the Philippines.',
        accolades: ['NU Rock Awards Best Concept Act', 'Indie Dance Icon'],
        topTracks: [
          { id: 't-ped-1', title: 'Dito Sa Pitik', streams: '24M+', releaseYear: '2005', audioSampleDescription: 'Bouncy synth-driven electro dance punk beat' }
        ],
        keyVenue: 'Saguijo Bar & 123 Block Mandaluyong',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6030, lng: 120.9890 }
      },
      {
        id: 'slapshock',
        name: 'Slapshock',
        genre: 'Nu Metal / Heavy Rock',
        monthlyListeners: '1.6M',
        avatar: 'https://media.philstar.com/photos/2019/04/25/ent4_2019-04-25_18-21-18.jpg',
        coverImage: 'https://media.philstar.com/photos/2019/04/25/ent4_2019-04-25_18-21-18.jpg',
        hometown: 'Pasig City, Metro Manila',
        bio: 'Formed in Pasig City in 1997. Jamir Garcia and Slapshock defined Philippine nu-metal for over two decades with "Cariño Brutal" and "Anino".',
        accolades: ['NU Rock Awards Band of the Year', 'Pambansang Nu-Metal Kings'],
        topTracks: [
          { id: 't-slp-1', title: 'Cariño Brutal', streams: '58M+', releaseYear: '2009', audioSampleDescription: 'Ferocious heavy metal breakdown and aggressive vocal delivery' }
        ],
        keyVenue: 'Metrowalk Pasig & Amoranto Stadium',
        socials: { spotify: '#' },
        coordinates: { lat: 14.5780, lng: 121.0600 }
      },
      {
        id: 'greyhoundz',
        name: 'Greyhoundz',
        genre: 'Nu Metal / Heavy Rock',
        monthlyListeners: '1.1M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/a30be70cf14c402c5a99f9f90d7cb82c/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/a30be70cf14c402c5a99f9f90d7cb82c/1000x1000-000000-80-0-0.jpg',
        hometown: 'Manila, Metro Manila',
        bio: 'Formed in Manila in 1997. Reg Rubio and Greyhoundz pioneered heavy groove metal in the country with "Pigskin" and "Even".',
        accolades: ['NU Rock Awards Band of the Year', 'Muziklaban Heavyweights'],
        topTracks: [
          { id: 't-gh-1', title: 'Pigskin', streams: '32M+', releaseYear: '1999', audioSampleDescription: 'Crushing heavy guitar riff and guttural vocal aggression' }
        ],
        keyVenue: 'Club Dredd & Amoranto Stadium',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6045, lng: 120.9905 }
      },
      {
        id: 'agsunta',
        name: 'Agsunta',
        genre: 'Acoustic Pop Rock',
        monthlyListeners: '2.4M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/4cbe41c8a2093f3cec9dc915d6b0447a/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/4cbe41c8a2093f3cec9dc915d6b0447a/1000x1000-000000-80-0-0.jpg',
        hometown: 'De La Salle University, Manila',
        bio: 'Formed at De La Salle University Manila in 2011. Jireh Singson and Agsunta became famous for acoustic OPM jam covers and hit original "Gusto Kita".',
        accolades: ['YouTube Gold Creator Award', 'Wish 107.5 Acoustic Act'],
        topTracks: [
          { id: 't-ags-1', title: 'Gusto Kita', streams: '85M+', releaseYear: '2019', audioSampleDescription: 'Heartfelt acoustic pop-rock declaration of love' }
        ],
        keyVenue: 'DLSU Manila Amphitheater & BGC Arts Center',
        socials: { spotify: '#' },
        coordinates: { lat: 14.5650, lng: 120.9930 }
      },
      {
        id: 'ransom-collective',
        name: 'The Ransom Collective',
        genre: 'Indie Folk / Chamber Pop',
        monthlyListeners: '1.3M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/7191f1e6001ea5cf2ee0d745a719652e/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/7191f1e6001ea5cf2ee0d745a719652e/1000x1000-000000-80-0-0.jpg',
        hometown: 'Manila, Metro Manila',
        bio: 'Formed in Manila in 2013. Six-piece indie folk band known for soaring violins, acoustic gang vocals, and joyful anthems like "Fools".',
        accolades: ['Wanderband Champions 2014', 'Awit Awards Best Performance by a New Group'],
        topTracks: [
          { id: 't-trc-1', title: 'Fools', streams: '42M+', releaseYear: '2014', audioSampleDescription: 'Uplifting indie folk acoustic anthem with gang vocal choruses' }
        ],
        keyVenue: 'Wanderland Festival & Route 196',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6060, lng: 120.9920 }
      },
      {
        id: 'one-click-straight',
        name: 'One Click Straight',
        genre: 'Synth Pop / Indie Rock',
        monthlyListeners: '1.1M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/7253ddcb4f1ed12209e992d95067c715/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/7253ddcb4f1ed12209e992d95067c715/1000x1000-000000-80-0-0.jpg',
        hometown: 'Parañaque City, Metro Manila',
        bio: 'Formed in Parañaque City in 2015 by brothers Toffer, Sam, and Tim Marquez with Joel Cartera. Known for vintage 80s synthesizer pop.',
        accolades: ['Awit Awards Nominee', 'Island Records Philippines Signees'],
        topTracks: [
          { id: 't-ocs-1', title: 'She', streams: '26M+', releaseYear: '2018', audioSampleDescription: 'Shimmering synthpop track with retro drum machine grooves' }
        ],
        keyVenue: 'Parañaque Civic Center & Saguijo Bar',
        socials: { spotify: '#' },
        coordinates: { lat: 14.4790, lng: 121.0190 }
      },
      {
        id: 'cheats',
        name: 'Cheats',
        genre: 'Indie Rock / Post-Punk',
        monthlyListeners: '890K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/b0f6ff4b7b3c9ce454027cccc448551e/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/b0f6ff4b7b3c9ce454027cccc448551e/1000x1000-000000-80-0-0.jpg',
        hometown: 'Manila, Metro Manila',
        bio: 'Formed in Manila in 2013 by Jim Bacarro and Saab Magalona. Eight-piece indie rock powerhouse known for dual vocal interplay.',
        accolades: ['Clockenflap Festival Hong Kong Performers', 'Awit Awards Nominee'],
        topTracks: [
          { id: 't-cht-1', title: 'Hakbang', streams: '18M+', releaseYear: '2023', audioSampleDescription: 'Upbeat indie guitar drive with sweet dual male-female harmonies' }
        ],
        keyVenue: 'Saguijo Bar & BGC Amphitheater',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6075, lng: 120.9935 }
      },
      {
        id: 'oh-flamingo',
        name: 'Oh, Flamingo!',
        genre: 'Indie Rock / Math Rock / Art Pop',
        monthlyListeners: '780K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/d490bab63b3b3efb31d980468217d248/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/d490bab63b3b3efb31d980468217d248/1000x1000-000000-80-0-0.jpg',
        hometown: 'UP Diliman, Quezon City',
        bio: 'Formed at UP Diliman in Quezon City in 2013. Known for complex math-rock guitar riffs, tropical indie grooves, and single "June".',
        accolades: ['Wanderband Champions 2015', 'Awit Awards Indie Act'],
        topTracks: [
          { id: 't-of-1', title: 'June', streams: '21M+', releaseYear: '2015', audioSampleDescription: 'Intricate guitar arpeggios bursting into tropical indie rock chorus' }
        ],
        keyVenue: 'UP Fair Sunken Garden & Route 196',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6535, lng: 121.0700 }
      },
      {
        id: 'ang-bandang-shirley',
        name: 'Ang Bandang Shirley',
        genre: 'Indie Pop / Jangle Rock',
        monthlyListeners: '1.1M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/f1d841a7717e1c710e87763898d28051/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/f1d841a7717e1c710e87763898d28051/1000x1000-000000-80-0-0.jpg',
        hometown: 'UP Diliman, Quezon City',
        bio: 'Formed at UP Diliman in Quezon City in 2004. Beloved underground indie-pop band whose poetic love songs "Umaaraw, Umuulan" and "Umaapaw" defined Manila indie culture.',
        accolades: ['Metrosickness Indie Hall of Fame', 'Awit Awards Nominee'],
        topTracks: [
          { id: 't-abs-1', title: 'Umaapaw', streams: '35M+', releaseYear: '2017', audioSampleDescription: 'Sweet, lush indie pop guitar serenade of overflowing affection' }
        ],
        keyVenue: 'UP Fair Sunken Garden & Route 196',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6545, lng: 121.0710 }
      },
      {
        id: 'moonstar88',
        name: 'Moonstar88',
        genre: 'Pop Rock / Alternative',
        monthlyListeners: '2.8M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/0d9f947af62336db79ab4793687fc0a0/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/0d9f947af62336db79ab4793687fc0a0/1000x1000-000000-80-0-0.jpg',
        hometown: 'Manila, Metro Manila',
        bio: 'Formed in Manila in 1999. Maysh Baay and Moonstar88 created immortal acoustic pop-rock heartbreak classics "Torete", "Migraine", and "Gilid".',
        accolades: ['MYX Music Awards Favorite Group', 'Multi-Platinum Recording Act'],
        topTracks: [
          { id: 't-m88-1', title: 'Torete', streams: '210M+', releaseYear: '2000', audioSampleDescription: 'The defining acoustic pop-rock crush anthem of Philippine music' },
          { id: 't-m88-2', title: 'Migraine', streams: '180M+', releaseYear: '2007', audioSampleDescription: 'Relatable pop-rock ballad on overthinking romantic signs' }
        ],
        keyVenue: 'Metropolitan Theater & Araneta Coliseum',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6090, lng: 120.9950 }
      },
      {
        id: 'hev-abi',
        name: 'Hev Abi',
        genre: 'Pinoy Hip-Hop / Chill Trap / R&B',
        monthlyListeners: '6.2M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/851012576628485608c3875389e7061b/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/851012576628485608c3875389e7061b/1000x1000-000000-80-0-0.jpg',
        hometown: 'Quezon City, Metro Manila',
        bio: 'Raised in Quezon City, Metro Manila. Dominating charts across the nation with smooth, atmospheric rap tracks "Alam Mo Ba Girl", "Welcomes To Quezon City", and "SUMALUDO".',
        accolades: ['Billboard Philippines Hot 100 Top Artist', 'Spotify Philippines Most Streamed Hip-Hop Act'],
        topTracks: [
          { id: 't-ha-1', title: 'Alam Mo Ba Girl', streams: '160M+', releaseYear: '2023', audioSampleDescription: 'Smooth chill-trap romance riding across late-night Quezon City streets' }
        ],
        keyVenue: 'Timog QC Night Clubs & Araneta Coliseum',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6465, lng: 121.0475 }
      },
      {
        id: 'denise-julia',
        name: 'Denise Julia',
        genre: 'R&B / Contemporary Pop / Soul',
        monthlyListeners: '3.8M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/420251f2324c8564c561d720ff98f2c0/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/420251f2324c8564c561d720ff98f2c0/1000x1000-000000-80-0-0.jpg',
        hometown: 'Quezon City, Metro Manila',
        bio: 'Raised in Quezon City, Metro Manila. Dubbed "R&B Princess of the Philippines," Denise Julia gained international acclaim with "NVMD" and "B.A.D.".',
        accolades: ['Billboard Asia Featured R&B Act', 'Spotify EQUAL Global Ambassador'],
        topTracks: [
          { id: 't-dj-1', title: 'NVMD', streams: '120M+', releaseYear: '2022', audioSampleDescription: 'Sultry, international-grade Y2K R&B confession' }
        ],
        keyVenue: 'BGC Arts Center Stage & QC Venues',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6480, lng: 121.0490 }
      },
      {
        id: 'illest-morena',
        name: 'Illest Morena',
        genre: 'Pinay Hip-Hop / R&B Trap',
        monthlyListeners: '2.8M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/387bb32efb71203f46e91b08a2d9396a/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/387bb32efb71203f46e91b08a2d9396a/1000x1000-000000-80-0-0.jpg',
        hometown: 'Metro Manila',
        bio: 'Raised in Metro Manila. Leading Pinay hip-hop artist known for sensual R&B trap flows and confidence anthems like "Faded (Na Sa\'yo)" and "Sabik".',
        accolades: ['Billboard Philippines Top Rap Female Artist', 'Awit Awards Nominee'],
        topTracks: [
          { id: 't-im-1', title: 'Faded (Na Sa\'yo)', streams: '85M+', releaseYear: '2023', audioSampleDescription: 'Seductive R&B trap beat with hypnotic vocal hooks' }
        ],
        keyVenue: 'BGC Amphitheater & QC Music Lounges',
        socials: { spotify: '#' },
        coordinates: { lat: 14.5800, lng: 121.0500 }
      },
      {
        id: 'zild',
        name: 'Zild',
        genre: 'Indie Rock / Synthpop / Post-Punk',
        monthlyListeners: '1.9M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/cea999dd52f0d5f46d45d58ce55e5e71/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/cea999dd52f0d5f46d45d58ce55e5e71/1000x1000-000000-80-0-0.jpg',
        hometown: 'Quezon City, Metro Manila',
        bio: 'Raised in Quezon City. Former bassist/vocalist of IV of Spades who built a critically acclaimed solo career with albums *Homework Machine*, *Hummingbird*, and *Medusa*.',
        accolades: ['Awit Awards Album of the Year Nominee', 'Wanderland Festival Solo Act'],
        topTracks: [
          { id: 't-zld-1', title: 'Kyusi', streams: '42M+', releaseYear: '2022', audioSampleDescription: 'Nostalgic indie rock ode to teenage memories in Quezon City' }
        ],
        keyVenue: '123 Block Mandaluyong & Saguijo Bar',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6495, lng: 121.0505 }
      },
      {
        id: 'blaster-silonga',
        name: 'Blaster Silonga',
        genre: 'Experimental Pop / Psychedelic Rock',
        monthlyListeners: '1.1M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/72da877523abdbad15ea15383f842313/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/72da877523abdbad15ea15383f842313/1000x1000-000000-80-0-0.jpg',
        hometown: 'Marikina, Metro Manila',
        bio: 'Raised in Marikina City, Metro Manila. Virtuoso lead guitarist of IV of Spades turned solo visionary with hit single "DISKO 2000".',
        accolades: ['Awit Awards Best Instrumental Performance', 'Indie Guitar Prodigy'],
        topTracks: [
          { id: 't-bs-1', title: 'DISKO 2000', streams: '25M+', releaseYear: '2021', audioSampleDescription: 'Psychedelic retro disco-funk guitar expedition' }
        ],
        keyVenue: 'Marikina Sports Center & Saguijo Bar',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6500, lng: 121.1020 }
      },
      {
        id: 'reese-lansangan',
        name: 'Reese Lansangan',
        genre: 'Indie Pop / Singer-Songwriter',
        monthlyListeners: '1.6M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/909f5f02675f9b9d3b3ae545b7d3dbab/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/909f5f02675f9b9d3b3ae545b7d3dbab/1000x1000-000000-80-0-0.jpg',
        hometown: 'Quezon City, Metro Manila',
        bio: 'Raised in Quezon City. Quirky indie pop auteur, illustrator, and songwriter who created "Home" and "Grammar Nazi".',
        accolades: ['Awit Awards Best Design/Package', 'Billboard Spotify EQUAL Ambassador'],
        topTracks: [
          { id: 't-rls-1', title: 'Home', streams: '58M+', releaseYear: '2015', audioSampleDescription: 'Sweet ukulele acoustic lullaby about finding sanctuary in love' }
        ],
        keyVenue: 'Route 196 & BGC Amphitheater',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6510, lng: 121.0520 }
      },
      {
        id: 'bp-valenzuela',
        name: 'BP Valenzuela',
        genre: 'Synthpop / Ambient Electronic',
        monthlyListeners: '620K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/a43242f202aa76c54a17596a495dbfdd/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/a43242f202aa76c54a17596a495dbfdd/1000x1000-000000-80-0-0.jpg',
        hometown: 'Metro Manila',
        bio: 'Raised in Metro Manila. Electronic ambient synthpop producer and singer who pioneered bedroom electronic music in the country with album *The Neon Hour*.',
        accolades: ['Metrosickness Electronic Album Winner', 'Indie Electro Pioneer'],
        topTracks: [
          { id: 't-bpv-1', title: 'Steady', streams: '18M+', releaseYear: '2015', audioSampleDescription: 'Atmospheric synthpop with gentle electronic pulses and intimate vocals' }
        ],
        keyVenue: 'Saguijo Bar & BGC Arts Center',
        socials: { spotify: '#' },
        coordinates: { lat: 14.5820, lng: 121.0520 }
      },
      {
        id: 'sarah-geronimo',
        name: 'Sarah Geronimo',
        genre: 'Pop / Dance / OPM Royalty',
        monthlyListeners: '4.5M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/6b659f32c508f2471cca05df7c848f64/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/6b659f32c508f2471cca05df7c848f64/1000x1000-000000-80-0-0.jpg',
        hometown: 'Santa Cruz, Manila',
        bio: 'Raised in Santa Cruz, Manila. "Popstar Royalty of the Philippines," Star for a Night grand winner who created nationwide dance crazes "Tala" and "Kilometro".',
        accolades: ['World Music Award Winner', 'Billboard Women in Music Global Force', 'Popstar Royalty of the Philippines'],
        topTracks: [
          { id: 't-sg-1', title: 'Tala', streams: '210M+', releaseYear: '2015', audioSampleDescription: 'The national phenomenon dance pop track blending indigenous beats' }
        ],
        keyVenue: 'Smart Araneta Coliseum & Philippine Arena',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6120, lng: 120.9810 }
      },
      {
        id: 'regine-velasquez',
        name: 'Regine Velasquez',
        genre: 'OPM Pop / Ballad / Vocal Icon',
        monthlyListeners: '3.8M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/32156c082799bd28da7cb27661e1ff00/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/32156c082799bd28da7cb27661e1ff00/1000x1000-000000-80-0-0.jpg',
        hometown: 'Balut, Tondo, Manila',
        bio: 'Raised in Balut, Tondo, Manila during her formative childhood years. "Asia\'s Songbird," widely regarded as the most influential vocalist in Philippine music history.',
        accolades: ['Asia\'s Songbird', 'Best-Selling Female OPM Artist of All Time', 'Awit Awards Lifetime Achievement'],
        topTracks: [
          { id: 't-rv-1', title: 'Dadalhin', streams: '160M+', releaseYear: '2001', audioSampleDescription: 'Soaring romantic vocal ballad that set the gold standard for Pinoy divas' }
        ],
        keyVenue: 'Smart Araneta Coliseum & MOA Arena',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6210, lng: 120.9680 }
      },
      {
        id: 'gary-valenciano',
        name: 'Gary Valenciano',
        genre: 'Pop / R&B / Inspirational Legend',
        monthlyListeners: '2.6M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/f56398fb585781af76befbdd8b4d9cce/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/f56398fb585781af76befbdd8b4d9cce/1000x1000-000000-80-0-0.jpg',
        hometown: 'Santa Mesa, Manila',
        bio: 'Raised in Santa Mesa, Manila. Known as "Mr. Pure Energy," iconic singer, dancer, and songwriter whose energetic career spans 40+ years.',
        accolades: ['Mr. Pure Energy', 'Multi-Platinum Legend', 'Awit Awards Lifetime Achievement'],
        topTracks: [
          { id: 't-gv-1', title: 'Di Bale Na Lang', streams: '82M+', releaseYear: '1987', audioSampleDescription: 'Funky dance pop classic about playful bashfulness' }
        ],
        keyVenue: 'Smart Araneta Coliseum & Music Museum',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6020, lng: 121.0120 }
      },
      {
        id: 'martin-nievera',
        name: 'Martin Nievera',
        genre: 'Ballad / Pop / Concert King',
        monthlyListeners: '1.9M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/c145f469e8df85ff12601e8da09ac59a/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/c145f469e8df85ff12601e8da09ac59a/1000x1000-000000-80-0-0.jpg',
        hometown: 'Manila / Quezon City',
        bio: 'Raised in Manila & Quezon City. "Concert King of the Philippines," soulful crooner behind timeless ballads "Be My Lady" and "You Are My Song".',
        accolades: ['Concert King of the Philippines', 'Multi-Platinum Crooner Legend'],
        topTracks: [
          { id: 't-mn-1', title: 'Be My Lady', streams: '75M+', releaseYear: '1983', audioSampleDescription: 'Immortal romantic ballad confession' }
        ],
        keyVenue: 'Araneta Coliseum & Concert Stages',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6150, lng: 121.0200 }
      },
      {
        id: 'ogie-alcasid',
        name: 'Ogie Alcasid',
        genre: 'OPM Ballad / Singer-Songwriter Legend',
        monthlyListeners: '2.3M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/19306937beec2d13e1b3253538707b96/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/19306937beec2d13e1b3253538707b96/1000x1000-000000-80-0-0.jpg',
        hometown: 'Manila, Metro Manila',
        bio: 'Raised in Manila, Metro Manila. Prolific hitmaker, former OPM President, and composer of beloved love songs "Nandito Ako" and "Kailangan Kita".',
        accolades: ['Former Organizational President of OPM', 'Multi-Platinum Composer Legend'],
        topTracks: [
          { id: 't-oa-1', title: 'Nandito Ako', streams: '95M+', releaseYear: '1989', audioSampleDescription: 'Essential OPM love anthem sung across generations' }
        ],
        keyVenue: 'Araneta Coliseum & Music Museum',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6100, lng: 120.9960 }
      },
      {
        id: 'erik-santos',
        name: 'Erik Santos',
        genre: 'Ballad / OST King',
        monthlyListeners: '2.1M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/b0b90b8b2181e9a62c5deea7e2cc7675/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/b0b90b8b2181e9a62c5deea7e2cc7675/1000x1000-000000-80-0-0.jpg',
        hometown: 'Malabon, Metro Manila',
        bio: 'Raised in Malabon, Metro Manila. "King of OPM Theme Songs," Star in a Million grand champion known for emotional movie theme songs.',
        accolades: ['Star in a Million Grand Champion', 'King of OPM Theme Songs'],
        topTracks: [
          { id: 't-es-1', title: 'Pagbigyang Muli', streams: '110M+', releaseYear: '2004', audioSampleDescription: 'Powerful emotional ballad asking for a second chance in love' }
        ],
        keyVenue: 'Malabon Amphitheater & Araneta Coliseum',
        socials: { spotify: '#' },
        coordinates: { lat: 14.6620, lng: 120.9570 }
      }
    ]
  },

  {
    id: 'car',
    name: 'Cordillera (CAR - Baguio City)',
    islandGroup: 'Luzon',
    center: { lat: 16.4023, lng: 120.5960 },
    description: 'The Summer Capital nestled in misty pine mountains, famous for organic indie-folk harmonies, soulful street busking, and poignant acoustic storytelling.',
    vibe: 'Pine Breeze, Acoustic Cafe Jam Sessions, Mountain Soul',
    artists: [
      {
        id: 'dilaw',
        name: 'Dilaw',
        genre: 'Indie Rock / Alternative',
        monthlyListeners: '3.8M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/be9831290f9459825a38c0a055d347c1/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/be9831290f9459825a38c0a055d347c1/1000x1000-000000-80-0-0.jpg',
        hometown: 'Baguio City, Benguet',
        bio: 'Formed in Baguio City as an acoustic busking duo along Session Road before expanding into a full indie-rock band with breakout hit "Uhaw".',
        accolades: ['Awit Awards Song of the Year Nominee', 'Billboard Philippines Top 10 Chart Leader', 'Spotify Philippines Viral 50 #1'],
        topTracks: [
          { id: 't-dw-1', title: 'Uhaw (Tayong Lahat)', streams: '185M+', releaseYear: '2023', audioSampleDescription: 'Explosive indie anthem filled with raw emotion and soul' },
          { id: 't-dw-2', title: 'Janice', streams: '42M+', releaseYear: '2022', audioSampleDescription: 'Gentle, acoustic longing with signature mountain vibrato' }
        ],
        keyVenue: '18BC Music Lounge & Session Road Steps',
        socials: { spotify: '#', instagram: '#' },
        coordinates: { lat: 16.4128, lng: 120.5985 }
      },
      {
        id: 'cup-of-joe',
        name: 'Cup of Joe',
        genre: 'Indie Pop / Contemporary Folk',
        monthlyListeners: '4.5M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/72899d9b602142ed374df10a44e446c9/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/72899d9b602142ed374df10a44e446c9/1000x1000-000000-80-0-0.jpg',
        hometown: 'Saint Louis High, Baguio City',
        bio: 'Formed at Saint Louis University Laboratory High School in Baguio City in 2018. Six high school friends turned into one of the most beloved indie pop bands in the Philippines.',
        accolades: ['Spotify Philippines Top Group 2024', 'Wish 107.5 Group of the Year', 'Over 500M Combined Streams'],
        topTracks: [
          { id: 't-cj-1', title: 'Tingin (feat. Janine Teñoso)', streams: '160M+', releaseYear: '2023', audioSampleDescription: 'Sweet, cascading dual harmonies celebrating serendipitous love' },
          { id: 't-cj-2', title: 'Estranghero', streams: '95M+', releaseYear: '2022', audioSampleDescription: 'Melancholic ballad about parting ways with someone once close' }
        ],
        keyVenue: 'Cafe by the Ruins & Baguio Convention Center',
        socials: { spotify: '#', instagram: '#' },
        coordinates: { lat: 16.4182, lng: 120.5910 }
      }
    ]
  },

  {
    id: 'region-1',
    name: 'Ilocos Region (Region I - La Union & Pangasinan)',
    islandGroup: 'Luzon',
    center: { lat: 16.6159, lng: 120.3209 },
    description: 'The scenic coastal cradle of the North, where salty sea waves meet timeless acoustic folk narratives, surf indie anthems, and deeply rooted Ilocano poetry.',
    vibe: 'Surf Coastline, Soulful Acoustic Chords, Heritage Brick Town Serenades',
    artists: [
      {
        id: 'davey-langit',
        name: 'Davey Langit',
        genre: 'Acoustic Pop / Singer-Songwriter',
        monthlyListeners: '980K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/0663b4987aa0b5f91a8d4b75c1dcaadd/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/0663b4987aa0b5f91a8d4b75c1dcaadd/1000x1000-000000-80-0-0.jpg',
        hometown: 'San Fernando, La Union',
        bio: 'Raised in San Fernando, La Union, Davey Langit is one of the premier acoustic singer-songwriters in modern OPM, penning anthems of love, nostalgia, and heartfelt wit.',
        accolades: ['Himig Handog P-Pop Love Songs Grand Champion', 'Awit Awards Best Novelty Recording'],
        topTracks: [
          { id: 't-dl-1', title: 'The Songwriter', streams: '26M+', releaseYear: '2014', audioSampleDescription: 'Witty, upbeat acoustic confession about the craft of songwriting' }
        ],
        keyVenue: 'San Juan Surf Town Amphitheater & Urbiz Garden',
        socials: { spotify: '#' },
        coordinates: { lat: 16.6575, lng: 120.3235 }
      },
      {
        id: 'noel-cabangon',
        name: 'Noel Cabangon',
        genre: 'Contemporary Folk / Acoustic Legend',
        monthlyListeners: '1.4M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/46234e40eb601ae083b24e8a5653013b/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/46234e40eb601ae083b24e8a5653013b/1000x1000-000000-80-0-0.jpg',
        hometown: 'Rosario, Pangasinan',
        bio: 'Raised in Rosario, Pangasinan, Noel Cabangon is a master of Filipino folk music whose soothing acoustic guitar and socially conscious poetry wrote the iconic "Kanlungan".',
        accolades: ['Gawad CCP Para sa Sining Awardee', 'Multiple Awit Awards Winner'],
        topTracks: [
          { id: 't-nc-1', title: 'Kanlungan (Pana-panahon)', streams: '92M+', releaseYear: '2009', audioSampleDescription: 'The defining nostalgic folk anthem on the bittersweet passage of time' }
        ],
        keyVenue: 'Pangasinan Provincial Capitol Amphitheater, Lingayen',
        socials: { spotify: '#' },
        coordinates: { lat: 16.0230, lng: 120.4850 }
      },
      {
        id: 'bukros-singers',
        name: 'Bukros Singers',
        genre: 'Ilocano Folk Rock / Cultural Legends',
        monthlyListeners: '410K',
        avatar: 'https://i.scdn.co/image/ab67616d0000b2731a623a56cafa1bfd692b86df',
        coverImage: 'https://i.scdn.co/image/ab67616d0000b2731a623a56cafa1bfd692b86df',
        hometown: 'Laoag City, Ilocos Norte',
        bio: 'Formed in Laoag City, Ilocos Norte. Iconic musical group who popularized contemporary Ilocano folk rock across Northern Luzon and overseas communities.',
        accolades: ['Ilocano Heritage Cultural Honorees'],
        topTracks: [
          { id: 't-bs-1', title: 'Pamulinawen Revived', streams: '8.4M+', releaseYear: '2005', audioSampleDescription: 'Upbeat Ilocano folk rock adaptation of the legendary regional love anthem' }
        ],
        keyVenue: 'Laoag City Centennial Arena',
        socials: { spotify: '#' },
        coordinates: { lat: 18.1970, lng: 120.5930 }
      }
    ]
  },

  {
    id: 'region-2',
    name: 'Cagayan Valley (Region II - Tuguegarao & Isabela)',
    islandGroup: 'Luzon',
    center: { lat: 17.6132, lng: 121.7270 },
    description: 'Flanked by the Sierra Madre and Cordillera ranges, Cagayan Valley fosters heartfelt indie storytellers whose acoustic melodies echo across the grand Cagayan River.',
    vibe: 'Sierra Madre Echoes, Riverfront Folk, Pure Acoustic Roots',
    artists: [
      {
        id: 'ruth-lee',
        name: 'Ruth Lee Resuello',
        genre: 'Indie Folk / Contemporary Acoustic',
        monthlyListeners: '420K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/83ac7c0c754dc9794465b7206e9155cd/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/83ac7c0c754dc9794465b7206e9155cd/1000x1000-000000-80-0-0.jpg',
        hometown: 'Tuguegarao City, Cagayan',
        bio: 'Raised in Tuguegarao City, Cagayan. Singer-songwriter and founder of Northern Roots Records, dedicated to elevating independent voices and acoustic regional storytelling.',
        accolades: ['Northern Luzon Songwriter of the Year', 'Regional Acoustic Vanguard'],
        topTracks: [
          { id: 't-rl-1', title: 'Hilom', streams: '8.5M+', releaseYear: '2021', audioSampleDescription: 'Gentle, comforting acoustic guitar ballad on inner healing' }
        ],
        keyVenue: 'Rizal Park Tuguegarao & Cagayan River Esplanade',
        socials: { spotify: '#' },
        coordinates: { lat: 17.6180, lng: 121.7305 }
      },
      {
        id: 'red-gumayagay',
        name: 'Red Gumayagay',
        genre: 'Inspirational Indie Folk / Acoustic',
        monthlyListeners: '310K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/a7ebc502463cc9ee2c24a94947286caa/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/a7ebc502463cc9ee2c24a94947286caa/1000x1000-000000-80-0-0.jpg',
        hometown: 'Santiago City, Isabela',
        bio: 'Raised in Santiago City, Isabela. Crafts poignant, uplifting folk songs that capture young Filipino aspirations and community resilience.',
        accolades: ['NYC National Songwriting Contest Winner', 'Isabela Youth Cultural Ambassador'],
        topTracks: [
          { id: 't-rg-1', title: 'Arapaap', streams: '6.4M+', releaseYear: '2022', audioSampleDescription: 'Dreamy acoustic guitar with evocative lyrics about reaching one\'s destiny' }
        ],
        keyVenue: 'Santiago City Amphitheater & Isabela State Stages',
        socials: { spotify: '#' },
        coordinates: { lat: 16.6920, lng: 121.5510 }
      },
      {
        id: 'purpo-isabela',
        name: 'Purpo',
        genre: 'Indie Pop / Bedroom Acoustic',
        monthlyListeners: '280K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/5f53c3cafebc3a660d34946c94c57ee6/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/5f53c3cafebc3a660d34946c94c57ee6/1000x1000-000000-80-0-0.jpg',
        hometown: 'Mallig, Isabela',
        bio: 'Raised in Mallig, Isabela. Independent OPM artist who writes, performs, and self-produces cozy bedroom acoustic pop tracks inspired by quiet Isabela evenings.',
        accolades: ['Isabela Independent Music Laureate'],
        topTracks: [
          { id: 't-pur-1', title: 'Tala sa Isabela', streams: '4.8M+', releaseYear: '2021', audioSampleDescription: 'Introspective acoustic guitar strumming with gentle vocal harmonies' }
        ],
        keyVenue: 'Mallig Civic Center, Isabela',
        socials: { spotify: '#' },
        coordinates: { lat: 17.1850, lng: 121.6120 }
      }
    ]
  },

  {
    id: 'region-3',
    name: 'Central Luzon (Region III - Pampanga, Bulacan & Zambales)',
    islandGroup: 'Luzon',
    center: { lat: 15.0354, lng: 120.6854 },
    description: 'The culinary and musical heartland, celebrated for golden-era Manila Sound revivals, Kundiman roots, and shimmering guitar pop-rock.',
    vibe: 'Vintage Manila Sound Revival, Brass Heritage, Nostalgic Pop-Rock',
    artists: [
      {
        id: 'orange-and-lemons',
        name: 'Orange and Lemons',
        genre: 'Indie Pop / Jangle Rock',
        monthlyListeners: '2.5M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/bc64780ee326ee08f7ac502e7a3fe2ab/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/bc64780ee326ee08f7ac502e7a3fe2ab/1000x1000-000000-80-0-0.jpg',
        hometown: 'Baliuag, Bulacan',
        bio: 'Formed in Baliuag, Bulacan in 1999. Orange and Lemons pioneered jangle pop in the country, crafting melodic harmonies and the iconic hit "Hanggang Kailan (Umuwi Ka Na Baby)".',
        accolades: ['NU Rock Awards Album of the Year', 'Awit Awards Best Pop Recording', 'Pinoy Big Brother Theme Creators'],
        topTracks: [
          { id: 't-ol-1', title: 'Hanggang Kailan (Umuwi Ka Na Baby)', streams: '115M+', releaseYear: '2005', audioSampleDescription: 'Irresistible retro pop melody filled with playful pining' },
          { id: 't-ol-2', title: 'Heaven Knows (This Angel Has Flown)', streams: '78M+', releaseYear: '2005', audioSampleDescription: 'Bittersweet jangle pop masterpiece with vintage guitar arpeggios' }
        ],
        keyVenue: 'Bulacan Capitol Gymnasium & Malolos Historic Center',
        socials: { spotify: '#' },
        coordinates: { lat: 14.8875, lng: 120.8570 }
      },
      {
        id: 'the-juans-bulacan',
        name: 'The Juans',
        genre: 'Pop / Emotional Ballad',
        monthlyListeners: '3.9M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/b7214f3d76a5767c7c1c96e22b92cdce/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/b7214f3d76a5767c7c1c96e22b92cdce/1000x1000-000000-80-0-0.jpg',
        hometown: 'Malolos, Bulacan',
        bio: 'Formed in Malolos, Bulacan. Celebrated for their heart-wrenching "hugot" anthems like "Hindi Tayo Pwede" that sell out regional arena tours nationwide.',
        accolades: ['Awit Awards Favorite Group', 'Over 700M Spotify Streams', 'National OST Champions'],
        topTracks: [
          { id: 't-tj-1', title: 'Hindi Tayo Pwede', streams: '210M+', releaseYear: '2019', audioSampleDescription: 'The national anthem of heartbreak and impossible circumstances' },
          { id: 't-tj-2', title: 'Hatid', streams: '88M+', releaseYear: '2018', audioSampleDescription: 'Emotional song about walking someone home for the last time' }
        ],
        keyVenue: 'Malolos Sports Complex & Bulacan Capitol Gymnasium',
        socials: { spotify: '#', instagram: '#' },
        coordinates: { lat: 14.8520, lng: 120.8160 }
      },
      {
        id: 'moira-dela-torre',
        name: 'Moira Dela Torre',
        genre: 'Acoustic Pop / Hugot Ballad',
        monthlyListeners: '6.8M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/9fe17bc9f381b4e16b29ae8f787fbba9/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/9fe17bc9f381b4e16b29ae8f787fbba9/1000x1000-000000-80-0-0.jpg',
        hometown: 'Olongapo City, Zambales',
        bio: 'Raised in Olongapo City, Zambales during her formative childhood years. Moira Dela Torre is the "Queen of OPM Hugot Songs," captivating billions with "Tagpuan" and "Paubaya".',
        accolades: ['Most Streamed Female Filipino Artist', 'Multiple Awit Awards Artist of the Year', 'Over 2 Billion Total Spotify Streams'],
        topTracks: [
          { id: 't-mdt-1', title: 'Tagpuan', streams: '290M+', releaseYear: '2018', audioSampleDescription: 'Soul-stirring acoustic ballad celebrating healing and destiny' },
          { id: 't-mdt-2', title: 'Paubaya', streams: '270M+', releaseYear: '2020', audioSampleDescription: 'National heartbreak anthem of selfless surrender' }
        ],
        keyVenue: 'Subic Bay Exhibition Convention Center & Olongapo Civic Stage',
        socials: { spotify: '#', instagram: '#' },
        coordinates: { lat: 14.8320, lng: 120.2830 }
      },
      {
        id: 'rey-valera',
        name: 'Rey Valera',
        genre: 'OPM Classic / Kundiman Ballad Legend',
        monthlyListeners: '1.9M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/20cb58c6b39ded4fa731b43770bbb834/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/20cb58c6b39ded4fa731b43770bbb834/1000x1000-000000-80-0-0.jpg',
        hometown: 'Meycauayan, Bulacan',
        bio: 'Raised in Meycauayan, Bulacan. The legendary hitmaker behind Sharon Cuneta\'s greatest songs and dozens of timeless romantic OPM ballads.',
        accolades: ['OPM Hall of Fame', 'Gawad CCP Para sa Sining Awardee'],
        topTracks: [
          { id: 't-rv-1', title: 'Maging Sino Ka Man', streams: '88M+', releaseYear: '1978', audioSampleDescription: 'Immortal OPM love song of unconditional devotion' }
        ],
        keyVenue: 'Meycauayan Church Plaza & Malolos Historic Center',
        socials: { spotify: '#' },
        coordinates: { lat: 14.7350, lng: 120.9610 }
      },
      {
        id: 'sunkissed-lola',
        name: 'SunKissed Lola',
        genre: 'Indie Rock / Funk Pop',
        monthlyListeners: '4.8M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/1e626c72de5dca3bf15cbeff4100eb8e/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/1e626c72de5dca3bf15cbeff4100eb8e/1000x1000-000000-80-0-0.jpg',
        hometown: 'Olongapo, Zambales',
        bio: 'Formed in Olongapo, Zambales in 2021. Soared to national charts with their infectious breakout hit "Pasilyo".',
        accolades: ['Billboard Philippines Hot 100 Leader', 'Awit Awards Best Performance by a New Group'],
        topTracks: [
          { id: 't-skl-1', title: 'Pasilyo', streams: '260M+', releaseYear: '2022', audioSampleDescription: 'Joyous, romantic wedding aisle pop-rock sensation' }
        ],
        keyVenue: 'Subic Bay Civic Grounds & Olongapo Stage',
        socials: { spotify: '#' },
        coordinates: { lat: 14.8350, lng: 120.2850 }
      },
      {
        id: 'dionela',
        name: 'Dionela',
        genre: 'R&B / Soul / Pop',
        monthlyListeners: '6.9M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/3202f777283e87f7060dc1f0b971d0aa/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/3202f777283e87f7060dc1f0b971d0aa/1000x1000-000000-80-0-0.jpg',
        hometown: 'Guiguinto, Bulacan',
        bio: 'Raised in Guiguinto, Bulacan. Tim Dionela shattered national records with his single "sining" (feat. Jay R), taking over #1 on Billboard Philippines Hot 100.',
        accolades: ['Billboard Philippines Hot 100 #1 Record', 'Spotify Global Daily Viral Leader'],
        topTracks: [
          { id: 't-dio-1', title: 'sining (feat. Jay R)', streams: '150M+', releaseYear: '2024', audioSampleDescription: 'Seductive R&B soul masterwork praising woman as fine art' }
        ],
        keyVenue: 'Guiguinto Civic Center & Bulacan Capitol',
        socials: { spotify: '#' },
        coordinates: { lat: 14.8320, lng: 120.8810 }
      }
    ]
  },

  {
    id: 'region-4a',
    name: 'CALABARZON (Region IV-A - Rizal, Cavite & Laguna)',
    islandGroup: 'Luzon',
    center: { lat: 14.3000, lng: 121.1000 },
    description: 'The energetic southern gateway of Luzon, generating infectious chart-topping bedroom pop, alternative rock rebellions, and poignant balladry.',
    vibe: 'Suburban Indie Bedroom Pop, Passionate Anthems, Lakeside Melancholy',
    artists: [
      {
        id: 'rob-deniel',
        name: 'Rob Deniel',
        genre: 'Retro Pop / Kundiman Revival',
        monthlyListeners: '3.6M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/4f29962d383628efb4cdc545e81bf63b/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/4f29962d383628efb4cdc545e81bf63b/1000x1000-000000-80-0-0.jpg',
        hometown: 'Santa Rosa, Laguna',
        bio: 'Raised in Santa Rosa, Laguna. Self-taught songwriter who recorded his breakout single "Ulap" on a smartphone, channeling 1970s acoustic romance into modern viral anthems.',
        accolades: ['TikTok Music Viral Sensation', 'Billboard Philippines Top 20 Artist'],
        topTracks: [
          { id: 't-rd-1', title: 'Ulap', streams: '140M+', releaseYear: '2020', audioSampleDescription: 'Vintage bedroom pop romance with dreamy acoustic strums' },
          { id: 't-rd-2', title: 'Miss Miss', streams: '92M+', releaseYear: '2023', audioSampleDescription: 'Playful swing-pop ode to a captivating crush' }
        ],
        keyVenue: 'Nuvali Lakeside Amphitheater & Tagaytay Ridge Live',
        socials: { spotify: '#', instagram: '#' },
        coordinates: { lat: 14.3150, lng: 121.0820 }
      },
      {
        id: 'maki',
        name: 'Maki',
        genre: 'Indie Pop / Contemporary R&B',
        monthlyListeners: '5.8M',
        avatar: 'https://i.scdn.co/image/ab6761610000e5eb375b7504291cc4824a4d5c99',
        coverImage: 'https://i.scdn.co/image/ab6761610000e5eb375b7504291cc4824a4d5c99',
        hometown: 'Antipolo City, Rizal',
        bio: 'Raised in Antipolo City, Rizal. Maki shattered music charts across the Philippines with his ultra-catchy single "Dilaw", achieving historic milestones on Billboard Philippines Hot 100.',
        accolades: ['Billboard Philippines Hot 100 #1 Record', 'Spotify Global Top Songs Debut'],
        topTracks: [
          { id: 't-mk-1', title: 'Dilaw', streams: '190M+', releaseYear: '2024', audioSampleDescription: 'Joyous, vibrant pop anthem about finding someone who colors your world' },
          { id: 't-mk-2', title: 'Saan?', streams: '135M+', releaseYear: '2023', audioSampleDescription: 'Emotional acoustic journey visiting past memories around Metro Manila' }
        ],
        keyVenue: 'Ynares Center Antipolo & Pinto Art Museum Amphitheater',
        socials: { spotify: '#', instagram: '#' },
        coordinates: { lat: 14.5842, lng: 121.1764 }
      },
      {
        id: 'zack-tabudlo',
        name: 'Zack Tabudlo',
        genre: 'Pop / Contemporary R&B / Soul',
        monthlyListeners: '6.5M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/640956e797b8fb66a4b3c715a44901f5/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/640956e797b8fb66a4b3c715a44901f5/1000x1000-000000-80-0-0.jpg',
        hometown: 'Bacoor, Cavite',
        bio: 'Raised in Bacoor, Cavite. Multi-instrumentalist and songwriter who became the first Filipino artist to anchor multiple top spots on Spotify Philippines with "Binibini" and "Pano".',
        accolades: ['Spotify Most Streamed Local Artist', 'Multi-Platinum Recording Artist'],
        topTracks: [
          { id: 't-zt-1', title: 'Binibini', streams: '280M+', releaseYear: '2021', audioSampleDescription: 'Romantic modern classic with addictive bassline and heartfelt vocals' },
          { id: 't-zt-2', title: 'Pano', streams: '260M+', releaseYear: '2021', audioSampleDescription: 'Tear-stained acoustic heartbreak ballad that broke Southeast Asian records' }
        ],
        keyVenue: 'Strike Gymnasium Bacoor & Tagaytay Amphitheater',
        socials: { spotify: '#', instagram: '#' },
        coordinates: { lat: 14.4170, lng: 120.9380 }
      },
      {
        id: 'gloc-9',
        name: 'Gloc-9',
        genre: 'Pinoy Rap / Spoken Word Legend',
        monthlyListeners: '3.9M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/6a3b44bb8b6a0f43536519f6a71867c8/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/6a3b44bb8b6a0f43536519f6a71867c8/1000x1000-000000-80-0-0.jpg',
        hometown: 'Binangonan, Rizal',
        bio: 'Aristotle Pollisco, known as Gloc-9, was raised in Binangonan, Rizal. Master storyteller of Pinoy rap whose rapid-fire social commentary ("Sirena", "Upuan") transformed Philippine hip-hop.',
        accolades: ['Awit Awards Rap Artist of the Year', 'MYX Hall of Fame'],
        topTracks: [
          { id: 't-g9-1', title: 'Sirena (feat. Ebe Dancel)', streams: '180M+', releaseYear: '2012', audioSampleDescription: 'Landmark anthem celebrating courage, acceptance, and dignity' },
          { id: 't-g9-2', title: 'Upuan (feat. Jeazell Grutas)', streams: '150M+', releaseYear: '2009', audioSampleDescription: 'Poignant social critique highlighting wealth disparities' }
        ],
        keyVenue: 'Ynares Center & Binangonan Gymnasium',
        socials: { spotify: '#' },
        coordinates: { lat: 14.4640, lng: 121.1920 }
      },
      {
        id: 'yeng-constantino',
        name: 'Yeng Constantino',
        genre: 'Pop Rock / Singer-Songwriter',
        monthlyListeners: '3.2M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/54edebed637fd1a50a6852cf5b7f5e24/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/54edebed637fd1a50a6852cf5b7f5e24/1000x1000-000000-80-0-0.jpg',
        hometown: 'Rodriguez (Montalban), Rizal',
        bio: 'Raised in Rodriguez (Montalban), Rizal. Winner of Pinoy Dream Academy and "Pop Rock Royalty of the Philippines," writing immortal love anthems "Hawak Kamay" and "Ikaw".',
        accolades: ['Pinoy Dream Academy Grand Winner', 'Awit Awards Female Artist of the Year'],
        topTracks: [
          { id: 't-yc-1', title: 'Ikaw', streams: '210M+', releaseYear: '2014', audioSampleDescription: 'The national wedding love ballad of eternal gratitude' }
        ],
        keyVenue: 'Ynares Center & Montalban Town Plaza',
        socials: { spotify: '#' },
        coordinates: { lat: 14.7180, lng: 121.1410 }
      },
      {
        id: '6cyclemind-ney',
        name: '6cyclemind / Ney Dimaculangan',
        genre: 'Alternative Rock / Pinoy Pop Rock',
        monthlyListeners: '2.8M',
        avatar: 'https://i.scdn.co/image/ab6761610000e5eb39ebb33be88f67cd10d13406',
        coverImage: 'https://i.scdn.co/image/ab6761610000e5eb39ebb33be88f67cd10d13406',
        hometown: 'Calamba City, Laguna',
        bio: 'Formed in Calamba, Laguna in 2001. 6cyclemind with lead singer Ney Dimaculangan produced nationwide stadium rock anthems "Sige" and "Sandalan".',
        accolades: ['MYX Music Awards Favorite Group', 'Multi-Platinum Recording Band'],
        topTracks: [
          { id: 't-6cm-1', title: 'Sige', streams: '110M+', releaseYear: '2005', audioSampleDescription: 'Soaring alternative rock anthem of loyalty and support' }
        ],
        keyVenue: 'Calamba City Plaza & Nuvali Amphitheater',
        socials: { spotify: '#' },
        coordinates: { lat: 14.2120, lng: 121.1650 }
      },
      {
        id: 'j-rey-soul-laguna',
        name: 'J. Rey Soul',
        genre: 'Global R&B / Pop / Dance',
        monthlyListeners: '3.4M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/6b5e4ba0d61fca395b8c413ef5ebd0ab/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/6b5e4ba0d61fca395b8c413ef5ebd0ab/1000x1000-000000-80-0-0.jpg',
        hometown: 'San Pedro, Laguna',
        bio: 'Jessica Reynoso, known as J. Rey Soul, was raised in San Pedro, Laguna. She rose to global fame as the lead female vocalist for Black Eyed Peas.',
        accolades: ['Black Eyed Peas Lead Female Vocalist', 'Billboard Global Chart Singer'],
        topTracks: [
          { id: 't-jrs-1', title: 'MAMACITA (feat. Black Eyed Peas)', streams: '450M+', releaseYear: '2020', audioSampleDescription: 'Global chart-topping dance track with infectious R&B vocals' }
        ],
        keyVenue: 'San Pedro Civic Center & Pacita Complex',
        socials: { spotify: '#' },
        coordinates: { lat: 14.3580, lng: 121.0120 }
      },
      {
        id: 'quest',
        name: 'Quest',
        genre: 'Inspirational Hip-Hop / Soul Pop',
        monthlyListeners: '1.4M',
        avatar: 'https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da84bf2006d5e2238e390021b748',
        coverImage: 'https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da84bf2006d5e2238e390021b748',
        hometown: 'Antipolo City, Rizal',
        bio: 'Jose Villanueva III, known as Quest, was raised in Antipolo City, Rizal. Multi-awarded hip-hop/R&B artist whose anthem "Salamat" won Himig Handog.',
        accolades: ['Himig Handog P-Pop Love Songs Winner', 'Awit Awards Best Inspirational Song'],
        topTracks: [
          { id: 't-qs-1', title: 'Walang Hanggan', streams: '120M+', releaseYear: '2016', audioSampleDescription: 'Heart-breaking cinematic ballad of enduring love' }
        ],
        keyVenue: 'Ynares Center Antipolo',
        socials: { spotify: '#' },
        coordinates: { lat: 14.5880, lng: 121.1710 }
      },
      {
        id: 'tonejee',
        name: 'Tonejee',
        genre: 'Dream Pop / Indie Rock',
        monthlyListeners: '410K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/7b9ba9e0270547736f3eab22ed3a40de/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/7b9ba9e0270547736f3eab22ed3a40de/1000x1000-000000-80-0-0.jpg',
        hometown: 'Biñan City, Laguna',
        bio: 'Raised in Biñan City, Laguna. Youthful indie songwriter crafting shimmering synth pads, dreamy guitar textures, and relatable suburban Tagalog lyrics.',
        accolades: ['Laguna Youth Soundfest Champions'],
        topTracks: [
          { id: 't-tj-1', title: 'Lakeside Sunset', streams: '6.5M+', releaseYear: '2022', audioSampleDescription: 'Atmospheric dream pop with shimmering guitars and warm vocals' }
        ],
        keyVenue: 'Biñan City People\'s Center',
        socials: { spotify: '#' },
        coordinates: { lat: 14.3350, lng: 121.0820 }
      },
      {
        id: 'typecast',
        name: 'Typecast',
        genre: 'Emo / Alternative Rock / Post-Hardcore',
        monthlyListeners: '1.4M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/5286214cd761aef8d466675b184bae78/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/5286214cd761aef8d466675b184bae78/1000x1000-000000-80-0-0.jpg',
        hometown: 'San Pablo, Laguna',
        bio: 'Formed in San Pablo, Laguna in 1999. Steve Badiola and Typecast are Philippine underground emo legends who created "The Boston Drama".',
        accolades: ['NU Rock Awards Best New Artist', 'Underground Emo Pioneer'],
        topTracks: [
          { id: 't-tc-1', title: 'The Boston Drama', streams: '55M+', releaseYear: '2004', audioSampleDescription: 'Angsty acoustic-to-explosive emo rock masterpiece' }
        ],
        keyVenue: 'Sampaloc Lake Amphitheater & San Pablo Civic Stage',
        socials: { spotify: '#' },
        coordinates: { lat: 14.0680, lng: 121.3250 }
      },
      {
        id: 'queso',
        name: 'Queso',
        genre: 'Nu Metal / Alternative Tribal Metal',
        monthlyListeners: '920K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/77a0a6bbf9848402ebf1340083c8f062/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/77a0a6bbf9848402ebf1340083c8f062/1000x1000-000000-80-0-0.jpg',
        hometown: 'Cavite',
        bio: 'Formed in Cavite in 1994 (formerly Cheese). Ian Tayao and Queso fused tribal percussions, turntables, and heavy metal into a cult movement.',
        accolades: ['NU Rock Awards Album of the Year', 'Pioneers of Pinoy Tribal Metal'],
        topTracks: [
          { id: 't-qso-1', title: 'Mottaka', streams: '28M+', releaseYear: '2001', audioSampleDescription: 'Hypnotic percussion opening leading into explosive heavy metal riffs' }
        ],
        keyVenue: 'Cavite Civic Center & Amoranto Stadium',
        socials: { spotify: '#' },
        coordinates: { lat: 14.4300, lng: 120.9400 }
      },
      {
        id: 'valley-of-chrome',
        name: 'Valley Of Chrome',
        genre: 'Metalcore / Heavy Metal',
        monthlyListeners: '780K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/55ee6d71b35018da142d4809d376293d/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/55ee6d71b35018da142d4809d376293d/1000x1000-000000-80-0-0.jpg',
        hometown: 'Los Baños, Laguna',
        bio: 'Formed in Los Baños, Laguna in 2000. Rogel Africa and Valley Of Chrome are heavy metalcore titans known for "Pangako" and "Balanghay".',
        accolades: ['Hammersonic Metal Festival Performers', 'Tower of Doom Heavy Metal Vanguard'],
        topTracks: [
          { id: 't-voc-1', title: 'Pangako', streams: '22M+', releaseYear: '2007', audioSampleDescription: 'Melodic metalcore dual guitar harmonies with soaring scream-sing chorus' }
        ],
        keyVenue: 'UPLB Square & Los Baños Civic Center',
        socials: { spotify: '#' },
        coordinates: { lat: 14.1680, lng: 121.2420 }
      },
      {
        id: 'adie',
        name: 'Adie',
        genre: 'Acoustic Pop / R&B Ballad',
        monthlyListeners: '5.9M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/7ed601f9448d2df48f59f923eb450c0f/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/7ed601f9448d2df48f59f923eb450c0f/1000x1000-000000-80-0-0.jpg',
        hometown: 'Biñan, Laguna',
        bio: 'Raised in Biñan, Laguna. Adrian Garcia (Adie) became an OPM phenomenon with ultra-romantic acoustic hits "Paraluman", "Tahanan", and "Mahika" with Janine Berdin.',
        accolades: ['Spotify Top Male Artist Philippines', 'Multi-Platinum Streaming Sensation'],
        topTracks: [
          { id: 't-ade-1', title: 'Paraluman', streams: '270M+', releaseYear: '2021', audioSampleDescription: 'Enchanting acoustic love song named after timeless feminine grace' }
        ],
        keyVenue: 'Biñan Civic Center & Nuvali Amphitheater',
        socials: { spotify: '#' },
        coordinates: { lat: 14.3320, lng: 121.0840 }
      },
      {
        id: 'rico-blanco',
        name: 'Rico Blanco',
        genre: 'Alternative Rock / Electronic Pop',
        monthlyListeners: '3.2M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/4fbcadbcc8504f18209fba11eac3409a/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/4fbcadbcc8504f18209fba11eac3409a/1000x1000-000000-80-0-0.jpg',
        hometown: 'San Pedro, Laguna',
        bio: 'Born in Manila and raised in San Pedro, Laguna during his childhood years. Legendary chief songwriter of Rivermaya turned solo icon behind "Your Universe" and "Antukin".',
        accolades: ['Awit Awards Composer of the Year', 'NU Rock Awards Vocalist of the Year', 'Iconic OPM Pioneer'],
        topTracks: [
          { id: 't-rb-1', title: 'Your Universe', streams: '150M+', releaseYear: '2008', audioSampleDescription: 'Epic alternative acoustic-electronic love anthem' }
        ],
        keyVenue: 'Pacita Complex San Pedro & Araneta Coliseum',
        socials: { spotify: '#' },
        coordinates: { lat: 14.3590, lng: 121.0150 }
      }
    ]
  },

  {
    id: 'region-4b',
    name: 'MIMAROPA (Region IV-B - Palawan & Mindoro)',
    islandGroup: 'Luzon',
    center: { lat: 9.8349, lng: 118.7384 },
    description: 'The last ecological frontier, uniting indigenous bamboo-percussion roots, island reggae rhythms, and coastal alternative rock under tropical skies.',
    vibe: 'Island Breeze, Eco-Acoustic Fusion, Tropical Reggae Vibes',
    artists: [
      {
        id: 'woopis',
        name: 'Woopis',
        genre: 'Island Reggae / Alternative Rock',
        monthlyListeners: '480K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/a563ba1e993c6a11923822781f95e25a/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/a563ba1e993c6a11923822781f95e25a/1000x1000-000000-80-0-0.jpg',
        hometown: 'Puerto Princesa City, Palawan',
        bio: 'Formed in Puerto Princesa City, Palawan. Woopis won nationwide Pambansang Muziklaban with their Palawan island reggae rock fusion.',
        accolades: ['Red Horse Pambansang Muziklaban Grand Champion', 'Palawan Music Icon'],
        topTracks: [
          { id: 't-wp-1', title: 'Island State of Mind', streams: '9.2M+', releaseYear: '2018', audioSampleDescription: 'High-energy island reggae beat with infectious brass and guitars' }
        ],
        keyVenue: 'Puerto Princesa Baywalk Stage & Pristine Beach Grounds',
        socials: { spotify: '#' },
        coordinates: { lat: 9.7420, lng: 118.7405 }
      }
    ]
  },

  {
    id: 'region-5',
    name: 'Bicol Region (Region V - Albay & Camarines Sur)',
    islandGroup: 'Luzon',
    center: { lat: 13.3639, lng: 123.5186 },
    description: 'Under the majestic silhouette of Mount Mayon, Bicolana and Bikolano creators blend tender dialect poetry with impassioned folk melodies and fiery rock spirit.',
    vibe: 'Majestic Mayon Spirit, Fiery Rhythms, Devotional Poetry',
    artists: [
      {
        id: 'dwta',
        name: 'Dwta',
        genre: 'Indie Folk / Dialect Acoustic Poetry',
        monthlyListeners: '1.8M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/b4377297d63fc3e445d0db42dbca8924/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/b4377297d63fc3e445d0db42dbca8924/1000x1000-000000-80-0-0.jpg',
        hometown: 'Legazpi City, Albay',
        bio: 'Raised in Legazpi City, Albay. Dwta (Jhasmine Villanueva) took OPM by storm with her acoustic fingerpicking and poetic Bikolano folk single "Padaba Taka".',
        accolades: ['Spotify Philippines Viral 50 Chart Leader', 'Regional Cultural Icon'],
        topTracks: [
          { id: 't-dt-1', title: 'Padaba Taka', streams: '46M+', releaseYear: '2022', audioSampleDescription: 'Spellbinding Bikolano acoustic ballad on genuine, unconditional love' }
        ],
        keyVenue: 'Cagsawa Ruins Amphitheater & Daraga Church Grounds',
        socials: { spotify: '#', instagram: '#' },
        coordinates: { lat: 13.1480, lng: 123.7430 }
      },
      {
        id: 'bugoy-drilon-roots',
        name: 'Bugoy Drilon',
        genre: 'Reggae Pop / R&B Ballad',
        monthlyListeners: '2.1M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/b89f139f3456750f9fe82221a6b5b150/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/b89f139f3456750f9fe82221a6b5b150/1000x1000-000000-80-0-0.jpg',
        hometown: 'Ocampo, Camarines Sur',
        bio: 'Raised in Ocampo, Camarines Sur. Rose to national stardom with his soulful vocal range and emotional reggae-R&B deliveries on Pinoy Dream Academy.',
        accolades: ['Pinoy Dream Academy Grand Runner-Up', 'Awit Awards Best Male Vocal Performance'],
        topTracks: [
          { id: 't-bd-1', title: 'Paano Na Kaya', streams: '140M+', releaseYear: '2008', audioSampleDescription: 'Emotional ballad of unrequited love and secret devotion' }
        ],
        keyVenue: 'Camarines Sur Water Sports Complex (CWC) Stage',
        socials: { spotify: '#' },
        coordinates: { lat: 13.5620, lng: 123.3750 }
      }
    ]
  },

  // ==========================================
  // VISAYAS REGIONS
  // ==========================================
  {
    id: 'region-6',
    name: 'Western Visayas (Region VI - Iloilo, Bacolod & Capiz)',
    islandGroup: 'Visayas',
    center: { lat: 10.7202, lng: 122.5621 },
    description: 'City of Love and gentle Hiligaynon cadence, celebrated for sweet romantic confessions, emotional stadium ballads, and heritage riverfront busking.',
    vibe: 'Malambing Hiligaynon Cadence, Riverfront Busking, City of Love',
    artists: [
      {
        id: 'jose-mari-chan',
        name: 'Jose Mari Chan',
        genre: 'OPM Ballad / Pop Classic',
        monthlyListeners: '2.2M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/fa441ed47bfbf98ae9570a124281f83b/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/fa441ed47bfbf98ae9570a124281f83b/1000x1000-000000-80-0-0.jpg',
        hometown: 'Bacolod City, Negros Occidental',
        bio: 'Raised in Bacolod City, Negros Occidental during his formative childhood years. Legendary singer-songwriter behind "Christmas In Our Hearts" and "Beautiful Girl".',
        accolades: ['Lifetime Achievement Awardee', 'Multi-Diamond Recording Legend'],
        topTracks: [
          { id: 't-jmc-1', title: 'Beautiful Girl', streams: '95M+', releaseYear: '1989', audioSampleDescription: 'Romantic acoustic piano ballad beloved across Asia' }
        ],
        keyVenue: 'Bacolod Public Plaza & SMX Convention Center Bacolod',
        socials: { spotify: '#' },
        coordinates: { lat: 10.6710, lng: 122.9480 }
      },
      {
        id: 'barbie-almalbis',
        name: 'Barbie Almalbis',
        genre: 'Pop Rock / Acoustic Indie',
        monthlyListeners: '1.9M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/10b23297b4bd2c385481abc0d39371c8/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/10b23297b4bd2c385481abc0d39371c8/1000x1000-000000-80-0-0.jpg',
        hometown: 'Roxas City, Capiz',
        bio: 'Raised in Roxas City, Capiz. Led 90s/2000s acoustic pop-rock bands Hungry Young Poets and Barbie\'s Cradle with her distinctive sweet vocals and guitar fingerstyle.',
        accolades: ['NU Rock Awards Female Rock Icon', 'Awit Awards Best Pop Performance'],
        topTracks: [
          { id: 't-ba-1', title: 'Torpe', streams: '65M+', releaseYear: '1998', audioSampleDescription: 'Classic sweet acoustic pop-rock song about bashful crushes' }
        ],
        keyVenue: 'Capiz Provincial Capitol & Iloilo Amphitheater',
        socials: { spotify: '#' },
        coordinates: { lat: 11.5850, lng: 122.7510 }
      },
      {
        id: 'jed-madela',
        name: 'Jed Madela',
        genre: 'Power Pop / Ballad Champion',
        monthlyListeners: '1.6M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/25e361c4177a8099958e2a5df46dd5d6/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/25e361c4177a8099958e2a5df46dd5d6/1000x1000-000000-80-0-0.jpg',
        hometown: 'Iloilo City, Iloilo',
        bio: 'Raised in Iloilo City. First Filipino to win Senior Grand Champion Performer of the World at the World Championships of Performing Arts (WCOPA) in Hollywood.',
        accolades: ['WCOPA Grand Champion of the World', 'Awit Awards Best Male Vocalist'],
        topTracks: [
          { id: 't-jm-1', title: 'The Past', streams: '55M+', releaseYear: '2005', audioSampleDescription: 'Soaring power ballad showcasing unmatched vocal range' }
        ],
        keyVenue: 'Iloilo Convention Center & Festive Walk',
        socials: { spotify: '#' },
        coordinates: { lat: 10.7230, lng: 122.5510 }
      },
      {
        id: 'clara-benin',
        name: 'Clara Benin',
        genre: 'Indie Folk / Acoustic Serenade',
        monthlyListeners: '2.1M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/62cdd620c0daff19ec4fced5e1da0f56/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/62cdd620c0daff19ec4fced5e1da0f56/1000x1000-000000-80-0-0.jpg',
        hometown: 'Bacolod City, Negros Occidental',
        bio: 'Raised in Bacolod City, Negros Occidental during her formative childhood years. Known as the "Indie Folk Sweetheart" of Philippine acoustic music.',
        accolades: ['Awit Awards Best Female Recording Artist', 'Wanderland Performer'],
        topTracks: [
          { id: 't-cb-1', title: 'Parallel Universe', streams: '62M+', releaseYear: '2019', audioSampleDescription: 'Ethereal acoustic folk song on bittersweet timing' }
        ],
        keyVenue: 'Lacson Street Bacolod & BGC Amphitheater',
        socials: { spotify: '#' },
        coordinates: { lat: 10.6810, lng: 122.9550 }
      },
      {
        id: 'project-orange',
        name: 'Project Orange',
        genre: 'Indie Pop / Dream Pop',
        monthlyListeners: '650K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/783d495a1b6ecc5ce5aedd1d3141770f/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/783d495a1b6ecc5ce5aedd1d3141770f/1000x1000-000000-80-0-0.jpg',
        hometown: 'Bacolod City, Negros Occidental',
        bio: 'Formed in Bacolod City, Negros Occidental. Bacolod indie/dream pop group delivering lush melodies and catchy guitar-driven indie tracks.',
        accolades: ['Western Visayas Indie Pop Pioneer', 'Visayas Music Festival Fan Favorite'],
        topTracks: [
          { id: 't-po-1', title: 'Bacolod Nights', streams: '3.5M+', releaseYear: '2021', audioSampleDescription: 'Dreamy guitar pop with warm Hiligaynon indie melodies' }
        ],
        keyVenue: 'Lacson Street Bacolod & Art District Bacolod',
        socials: { spotify: '#' },
        coordinates: { lat: 10.6765, lng: 122.9509 }
      },
      {
        id: 'cana-band',
        name: 'Caña',
        genre: 'Indie Pop / Folk Pop',
        monthlyListeners: '1.2M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/30759322d1f7b00e3461d7bee0136382/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/30759322d1f7b00e3461d7bee0136382/1000x1000-000000-80-0-0.jpg',
        hometown: 'Bacolod City, Negros Occidental',
        bio: 'Formed in Bacolod City, Negros Occidental. Renowned Bacolod indie group behind the beloved hit single "Bulong", captivating listeners across the Visayas.',
        accolades: ['Viral Indie Single "Bulong"', 'Bacolod Acoustic Scene Feature'],
        topTracks: [
          { id: 't-cn-1', title: 'Bulong', streams: '12M+', releaseYear: '2022', audioSampleDescription: 'Gentle indie-folk ballad with heartfelt vocal harmonies' }
        ],
        keyVenue: 'Art District Mandalagan & Bacolod Plaza',
        socials: { spotify: '#' },
        coordinates: { lat: 10.6820, lng: 122.9535 }
      },
      {
        id: 'and-band',
        name: '&ND (And)',
        genre: 'Indie Emo / Shoegaze',
        monthlyListeners: '420K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/0f9dc219acab54ef70b1df30dbb584a9/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/0f9dc219acab54ef70b1df30dbb584a9/1000x1000-000000-80-0-0.jpg',
        hometown: 'Bacolod City, Negros Occidental',
        bio: 'Formed in Bacolod City, Negros Occidental. Bacolod-based indie emo and shoegaze outfit creating emotive, atmospheric soundscapes and reverberating guitars.',
        accolades: ['Visayas Shoegaze Trailblazers', 'Indie Rock Stage Standout'],
        topTracks: [
          { id: 't-and-1', title: 'Fade Away', streams: '2.1M+', releaseYear: '2023', audioSampleDescription: 'Reverberating guitar walls and melancholic shoegaze vocal lines' }
        ],
        keyVenue: 'Art District Bacolod Live Stage',
        socials: { spotify: '#' },
        coordinates: { lat: 10.6740, lng: 122.9490 }
      },
      {
        id: 'mojo-nova',
        name: 'Mojo Nova',
        genre: 'Funk Rock / Alternative Rock',
        monthlyListeners: '380K',
        avatar: 'https://cf-images.assettype.com/sunstar%2Fimport%2Fuploads%2Fimages%2F2020%2F07%2F10%2F235511.jpg?w=1200',
        coverImage: 'https://cf-images.assettype.com/sunstar%2Fimport%2Fuploads%2Fimages%2F2020%2F07%2F10%2F235511.jpg?w=1200',
        hometown: 'Bacolod City, Negros Occidental',
        bio: 'Formed in Bacolod City, Negros Occidental. Dynamic Bacolod funk and alternative rock band known for high-energy grooves and tight rhythm section performances.',
        accolades: ['Bacolod Rock Competition Winners', 'Negros Music Festival Mainstay'],
        topTracks: [
          { id: 't-mnv-1', title: 'Electric Sugar', streams: '1.8M+', releaseYear: '2020', audioSampleDescription: 'Funky bassline coupled with gritty alternative rock riffs' }
        ],
        keyVenue: 'MassKara Festival Main Stage & Bacolod Coliseum',
        socials: { spotify: '#' },
        coordinates: { lat: 10.6715, lng: 122.9560 }
      },
      {
        id: 'cali-island',
        name: 'Cali Island',
        genre: 'Island Reggae / Roots Reggae',
        monthlyListeners: '890K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/794b16d8a8805c9ac1c68d02a715789d/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/794b16d8a8805c9ac1c68d02a715789d/1000x1000-000000-80-0-0.jpg',
        hometown: 'Bacolod City, Negros Occidental',
        bio: 'Formed in Bacolod City, Negros Occidental. Bacolod roots and island reggae band bringing relaxing beach vibrations, brass accents, and sun-soaked grooves.',
        accolades: ['Visayas Reggae Festival Headliner', 'Bacolod Summer Jam Icon'],
        topTracks: [
          { id: 't-ci-1', title: 'Island Breeze', streams: '4.2M+', releaseYear: '2019', audioSampleDescription: 'Laid-back island reggae rhythm with horn harmonies' }
        ],
        keyVenue: 'Panaad Park & Bacolod Baywalk Stage',
        socials: { spotify: '#' },
        coordinates: { lat: 10.6650, lng: 122.9450 }
      },
      {
        id: 'markuz-project',
        name: 'Markuz Project',
        genre: 'Alternative Pop-Rock',
        monthlyListeners: '510K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/cb2241c5b7466ab1212b9a3321c99a89/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/cb2241c5b7466ab1212b9a3321c99a89/1000x1000-000000-80-0-0.jpg',
        hometown: 'Iloilo City, Iloilo',
        bio: 'Formed in Iloilo City, Iloilo. Dynamic alternative pop-rock group bringing energetic guitar anthems and hook-laden songwriting to the Iloilo indie music scene.',
        accolades: ['Iloilo Music Festival Winner', 'Visayas College Rock Choice'],
        topTracks: [
          { id: 't-mp-1', title: 'Liwanag ng Iloilo', streams: '2.8M+', releaseYear: '2021', audioSampleDescription: 'Uplifting alternative rock chorus with bright acoustic guitar intro' }
        ],
        keyVenue: 'Festive Walk Iloilo & Smallville Complex',
        socials: { spotify: '#' },
        coordinates: { lat: 10.7180, lng: 122.5530 }
      },
      {
        id: 'prayboys',
        name: 'Prayboys',
        genre: 'Pop Alternative / Indie Rock',
        monthlyListeners: '620K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/9c7f549afe34c786f97745e2ea9846ca/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/9c7f549afe34c786f97745e2ea9846ca/1000x1000-000000-80-0-0.jpg',
        hometown: 'Iloilo City, Iloilo',
        bio: 'Formed in Iloilo City, Iloilo. Dynamic pop-alternative ensemble known for infectious stage energy, melodic guitar hooks, and passionate Hiligaynon lyricism.',
        accolades: ['Iloilo Youth Music Ambassadors', 'Dinagyang Festival Jam Standout'],
        topTracks: [
          { id: 't-pb-1', title: 'Sikreto', streams: '3.1M+', releaseYear: '2022', audioSampleDescription: 'Catchy pop-rock groove with sing-along chorus' }
        ],
        keyVenue: 'Iloilo River Esplanade & SM City Iloilo Stage',
        socials: { spotify: '#' },
        coordinates: { lat: 10.7220, lng: 122.5580 }
      },
      {
        id: 'romanyo',
        name: 'Romanyo',
        genre: 'Indie Rock / Alternative',
        monthlyListeners: '340K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/56c9cd8ed13df889ace8e75aa5176f4a/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/56c9cd8ed13df889ace8e75aa5176f4a/1000x1000-000000-80-0-0.jpg',
        hometown: 'Iloilo City, Iloilo',
        bio: 'Formed in Iloilo City, Iloilo. Mainstay of the vibrant Iloilo indie music scene, praised for raw emotional depth and expressive guitar-driven arrangements.',
        accolades: ['Iloilo Indie Scene Pillar', 'Western Visayas Rock Festival Choice'],
        topTracks: [
          { id: 't-rm-1', title: 'Ulan sa Iloilo', streams: '1.9M+', releaseYear: '2020', audioSampleDescription: 'Atmospheric indie rock ballad with stirring guitar solos' }
        ],
        keyVenue: 'Calle Real Historic District & Smallville Stage',
        socials: { spotify: '#' },
        coordinates: { lat: 10.6960, lng: 122.5690 }
      },
      {
        id: 'beabadoobee',
        name: 'Beabadoobee (Beatrice Laus)',
        genre: 'Global Indie Pop / Alternative Rock',
        monthlyListeners: '14.8M',
        avatar: 'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/84/07/1d/84071d8e-2877-6068-9025-db2ee93c83c7/196922429125_Cover.jpg/600x600bb.jpg',
        coverImage: 'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/84/07/1d/84071d8e-2877-6068-9025-db2ee93c83c7/196922429125_Cover.jpg/600x600bb.jpg',
        hometown: 'Iloilo City, Iloilo',
        bio: 'Born Beatrice Laus in Iloilo City, Iloilo before moving to London as a child. Global alternative/indie icon behind massive viral hits "Coffee" and "Glue Song".',
        accolades: ['BRIT Award Nominee', 'Billboard Global 200 Hitmaker', 'Coachella Mainstage Performer'],
        topTracks: [
          { id: 't-bea-1', title: 'Glue Song', streams: '450M+', releaseYear: '2023', audioSampleDescription: 'Warm, intimate indie acoustic love song celebrating gentle affection' }
        ],
        keyVenue: 'Iloilo Convention Center & Wembley Stadium',
        socials: { spotify: '#', instagram: '#' },
        coordinates: { lat: 10.7150, lng: 122.5600 }
      },
      {
        id: 'young-jv',
        name: 'Young JV',
        genre: 'Urban Hip-Hop / R&B',
        monthlyListeners: '980K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/cae2192bce4b534af06a45a8eb647e1c/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/cae2192bce4b534af06a45a8eb647e1c/1000x1000-000000-80-0-0.jpg',
        hometown: 'Iloilo City, Iloilo',
        bio: 'Raised in Iloilo City, Iloilo. Acclaimed urban hip-hop and R&B recording artist, songwriter, and performer with multiple hit urban singles.',
        accolades: ['Awit Awards Best Urban Rap Performance', 'Star Music Urban Hitmaker'],
        topTracks: [
          { id: 't-yjv-1', title: 'That Girl', streams: '15M+', releaseYear: '2012', audioSampleDescription: 'Smooth urban R&B beat layered with slick vocal delivery' }
        ],
        keyVenue: 'Iloilo Sports Complex & Festive Walk Stage',
        socials: { spotify: '#' },
        coordinates: { lat: 10.7260, lng: 122.5650 }
      },
      {
        id: 'noven-belleza',
        name: 'Noven Belleza',
        genre: 'OPM Ballad / Power Pop',
        monthlyListeners: '1.1M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/4f492ff8cdecca3affd62df101d6208b/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/4f492ff8cdecca3affd62df101d6208b/1000x1000-000000-80-0-0.jpg',
        hometown: 'Victorias City, Negros Occidental',
        bio: 'Raised in Victorias City, Negros Occidental. The inspiring "Tawag ng Tanghalan" champion who rose from working in the sugar fields of Negros to national stardom.',
        accolades: ['Tawag ng Tanghalan Grand Champion', 'Gold Record Awardee'],
        topTracks: [
          { id: 't-nb-1', title: 'Tumahan Ka Na', streams: '18M+', releaseYear: '2017', audioSampleDescription: 'Heart-tugging power ballad delivered with emotional vocal resonance' }
        ],
        keyVenue: 'Victorias City Plaza & Sugarland Coliseum',
        socials: { spotify: '#' },
        coordinates: { lat: 10.8980, lng: 123.0780 }
      },
      {
        id: 'kokoi-baldo',
        name: 'Kokoi Baldo',
        genre: 'Island Reggae / Soul',
        monthlyListeners: '1.7M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/4851a229349e8d57d2c7a4e51d353812/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/4851a229349e8d57d2c7a4e51d353812/1000x1000-000000-80-0-0.jpg',
        hometown: 'Boracay, Aklan',
        bio: 'The late, iconic reggae soul artist who built his musical identity performing on the sands of Boracay, Aklan before capturing millions on The Voice Philippines.',
        accolades: ['The Voice Philippines Fan Favorite', 'Boracay Reggae Legend'],
        topTracks: [
          { id: 't-kb-1', title: 'One Day (Boracay Version)', streams: '25M+', releaseYear: '2015', audioSampleDescription: 'Soulful island reggae rendition filled with warmth and raspy acoustic soul' }
        ],
        keyVenue: 'Boracay White Beach Station 2 & D\'Mall Open Stage',
        socials: { spotify: '#' },
        coordinates: { lat: 11.9674, lng: 121.9248 }
      }
    ]
  },

  {
    id: 'region-7',
    name: 'Central Visayas (Region VII - Cebu, Dumaguete & Bohol)',
    islandGroup: 'Visayas',
    center: { lat: 10.3157, lng: 123.8854 },
    description: 'The rock capital of the South and cradle of Bisrock. Known for razor-sharp guitar mastery, soulful acoustic roots, and uncompromising creative swagger.',
    vibe: 'Bisrock Pride, Southern Guitars, Handuraw Acoustic Evenings',
    artists: [
      {
        id: 'urbandub',
        name: 'Urbandub',
        genre: 'Post-Hardcore / Alternative Rock',
        monthlyListeners: '1.9M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/1414d6ee229000d6b138ec298c3818db/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/1414d6ee229000d6b138ec298c3818db/1000x1000-000000-80-0-0.jpg',
        hometown: 'Cebu City, Cebu',
        bio: 'Formed in Cebu City in 2000. Urbandub broke geographical boundaries in the early 2000s, proving Visayan rock acts could dominate national airwaves.',
        accolades: ['NU Rock Awards Hall of Fame', 'MYX Music Awards Best Rock Act'],
        topTracks: [
          { id: 't-ud-1', title: 'First of Summer', streams: '88M+', releaseYear: '2005', audioSampleDescription: 'Iconic opening guitar riff and visceral vocal climax' }
        ],
        keyVenue: 'Handuraw Pizza Mango & Crossroads Banilad',
        socials: { spotify: '#', instagram: '#' },
        coordinates: { lat: 10.3375, lng: 123.9110 }
      },
      {
        id: 'franco',
        name: 'Franco',
        genre: 'Roots Rock / Reggae Rock',
        monthlyListeners: '2.4M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/1ac122974e2b6dae69e3b091c3faed98/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/1ac122974e2b6dae69e3b091c3faed98/1000x1000-000000-80-0-0.jpg',
        hometown: 'Cebu City, Cebu',
        bio: 'Formed in Cebu City in 2008 by singer-songwriter Franco Reyes, fusing island reggae grooves with hard-hitting grunge guitars.',
        accolades: ['Awit Awards Best Performance by a Group', 'NU Rock Awards Album of the Year'],
        topTracks: [
          { id: 't-fr-1', title: 'Better Days', streams: '75M+', releaseYear: '2013', audioSampleDescription: 'Sunny island reggae rhythms layered with hopeful lyrics' }
        ],
        keyVenue: 'The Outpost & Mango Live Stage',
        socials: { spotify: '#', instagram: '#' },
        coordinates: { lat: 10.3210, lng: 123.8940 }
      },
      {
        id: 'missing-filemon',
        name: 'Missing Filemon',
        genre: 'Bisrock / Folk Rock',
        monthlyListeners: '780K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/259b45809cfd38b09d9ca0f26abcfe0e/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/259b45809cfd38b09d9ca0f26abcfe0e/1000x1000-000000-80-0-0.jpg',
        hometown: 'Cebu City, Cebu',
        bio: 'Formed in Cebu City in 2002. Lorenzo "Insoy" Niñal and his band are the undisputed godfathers of modern Bisrock.',
        accolades: ['Founders of the Modern Bisrock Wave', 'Cebuano Cultural Heritage Honoree'],
        topTracks: [
          { id: 't-mf-1', title: 'Sine-Sine', streams: '24M+', releaseYear: '2003', audioSampleDescription: 'Upbeat Cebuano anthem about young love in classic cinemas' }
        ],
        keyVenue: 'Kukuk\'s Nest & SM Seaside Concert Grounds',
        socials: { spotify: '#' },
        coordinates: { lat: 10.2980, lng: 123.8870 }
      },
      {
        id: 'morissette-cebu',
        name: 'Morissette',
        genre: 'Pop / Contemporary R&B / Vocal Powerhouse',
        monthlyListeners: '3.4M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/7469b534ae24764615b5bcf48ef5ae5a/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/7469b534ae24764615b5bcf48ef5ae5a/1000x1000-000000-80-0-0.jpg',
        hometown: 'Cebu City, Cebu',
        bio: 'Raised in Cebu City, Cebu. Dubbed "Asia\'s Phoenix" for her five-octave vocal range, whistle register, and international concert tours.',
        accolades: ['Asia Song Festival Best Performer', 'Multiple Awit Awards Winner'],
        topTracks: [
          { id: 't-mo-1', title: 'Akin Ka Na Lang', streams: '190M+', releaseYear: '2014', audioSampleDescription: 'Tour-de-force vocal showcase with soaring high notes' }
        ],
        keyVenue: 'Waterfront Cebu City Hotel & SM Seaside City',
        socials: { spotify: '#', instagram: '#' },
        coordinates: { lat: 10.3150, lng: 123.8890 }
      },
      {
        id: 'janine-berdin',
        name: 'Janine Berdin',
        genre: 'Alternative Pop / Power Rock',
        monthlyListeners: '1.9M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/c1c9b868f11df0e6d3b176dbe16a5dbf/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/c1c9b868f11df0e6d3b176dbe16a5dbf/1000x1000-000000-80-0-0.jpg',
        hometown: 'Lapu-Lapu City, Cebu',
        bio: 'Raised in Lapu-Lapu City, Cebu. Winner of Tawag ng Tanghalan Season 2 with her distinct raspy vocal grit and passionate rock deliveries.',
        accolades: ['Tawag ng Tanghalan Season 2 Grand Champion', 'Awit Awards Best Performance'],
        topTracks: [
          { id: 't-jb-1', title: 'Biyaya', streams: '42M+', releaseYear: '2018', audioSampleDescription: 'Soulful alternative rock ballad of gratitude' }
        ],
        keyVenue: 'Mactan Shrine Stage & Waterfront Cebu',
        socials: { spotify: '#' },
        coordinates: { lat: 10.3120, lng: 123.9480 }
      },
      {
        id: 'sheryn-regis',
        name: 'Sheryn Regis',
        genre: 'Power Ballad / OPM Vocal Legend',
        monthlyListeners: '1.5M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/02ba4087dd72131ed4bcb1e0839c75dd/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/02ba4087dd72131ed4bcb1e0839c75dd/1000x1000-000000-80-0-0.jpg',
        hometown: 'Carcar City, Cebu',
        bio: 'Raised in Carcar City, Cebu. Known as "The Crystal Voice of Asia" for her soaring high notes on hit television soundtracks.',
        accolades: ['Star in a Million Grand Runner-Up', 'Multi-Platinum Recording Artist'],
        topTracks: [
          { id: 't-sr-1', title: 'Kailan Kaya', streams: '52M+', releaseYear: '2004', audioSampleDescription: 'Dramatic high-octane soundtrack ballad' }
        ],
        keyVenue: 'Carcar City Plaza & Waterfront Hotel Cebu',
        socials: { spotify: '#' },
        coordinates: { lat: 10.1080, lng: 123.6420 }
      },
      {
        id: 'shoti',
        name: 'Shoti',
        genre: 'Lo-Fi / Bedroom Pop / R&B',
        monthlyListeners: '2.1M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/3632f542feed6e30fb089fe83070e2fc/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/3632f542feed6e30fb089fe83070e2fc/1000x1000-000000-80-0-0.jpg',
        hometown: 'Cebu City, Cebu',
        bio: 'Raised in Cebu City. Captured global streaming charts with his viral bedroom lo-fi hit "LDR".',
        accolades: ['TikTok Music Awards Breakthrough', 'Top 10 Global Viral Chart Hitmaker'],
        topTracks: [
          { id: 't-sh-1', title: 'LDR', streams: '110M+', releaseYear: '2023', audioSampleDescription: 'Gentle, dreamy lo-fi romance capturing long-distance affection' }
        ],
        keyVenue: 'Ayala Center Cebu & Cebu IT Park Open Stage',
        socials: { spotify: '#' },
        coordinates: { lat: 10.3160, lng: 123.9020 }
      },
      {
        id: 'midnasty',
        name: 'Midnasty',
        genre: 'Visayan Hip-Hop / Trap',
        monthlyListeners: '1.4M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/ac16301c2d5fd4530eaf06083404fba3/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/ac16301c2d5fd4530eaf06083404fba3/1000x1000-000000-80-0-0.jpg',
        hometown: 'Dumaguete City, Negros Oriental',
        bio: 'Formed in Dumaguete City, Negros Oriental in 2008 by brothers Fry, Ark, and Kaizy, pioneering Visayan trap music.',
        accolades: ['Visayan Hip-Hop Pioneers', 'Awit Awards Best Rap Recording Nominee'],
        topTracks: [
          { id: 't-mn-1', title: 'Iriza', streams: '35M+', releaseYear: '2019', audioSampleDescription: 'Fierce Cebuano trap anthem with rapid-fire wordplay' }
        ],
        keyVenue: 'Rizal Boulevard Stage Dumaguete & Silliman Amphitheater',
        socials: { spotify: '#' },
        coordinates: { lat: 9.3070, lng: 123.3080 }
      },
      {
        id: 'luke-mejares',
        name: 'Luke Mejares',
        genre: 'R&B / Soul / Acoustic Ballad',
        monthlyListeners: '850K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/ec5e8f8dc3a30998cb8dbbb3badd1ac7/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/ec5e8f8dc3a30998cb8dbbb3badd1ac7/1000x1000-000000-80-0-0.jpg',
        hometown: 'Tagbilaran City, Bohol',
        bio: 'Raised in Tagbilaran City, Bohol during his formative childhood years. Former lead singer of South Border known as "King of R&B".',
        accolades: ['Awit Awards Best R&B Male Vocalist', 'Former South Border Lead Singer'],
        topTracks: [
          { id: 't-lm-1', title: 'Kahit Kailan (Acoustic)', streams: '68M+', releaseYear: '2001', audioSampleDescription: 'Silky, soulful acoustic R&B masterpiece beloved nationwide' }
        ],
        keyVenue: 'Bohol Cultural Center & Tagbilaran Baywalk Stage',
        socials: { spotify: '#' },
        coordinates: { lat: 9.6520, lng: 123.8580 }
      },
      {
        id: 'cueshe',
        name: 'Cueshé',
        genre: 'Pop Rock / Alternative',
        monthlyListeners: '2.7M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/1fb751c75a63a6d0c8b96eeae1a49b46/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/1fb751c75a63a6d0c8b96eeae1a49b46/1000x1000-000000-80-0-0.jpg',
        hometown: 'Cebu City, Cebu',
        bio: 'Formed in Cebu City in 2001. Jay Justiniani and Cueshé achieved massive national success with hits "Stay", "Ulan", and "24 Hours".',
        accolades: ['MYX Music Awards Favorite Group', 'Double Platinum Debut Album'],
        topTracks: [
          { id: 't-cue-1', title: 'Stay', streams: '140M+', releaseYear: '2005', audioSampleDescription: 'Emotional 2000s rock ballad of desperate romantic longing' }
        ],
        keyVenue: 'Handuraw Pizza & Cebu City Sports Complex',
        socials: { spotify: '#' },
        coordinates: { lat: 10.3180, lng: 123.8920 }
      },
      {
        id: 'willfreedo',
        name: 'Willfreedo',
        genre: 'Visayan Reggae Fusion',
        monthlyListeners: '920K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/e48874849bd62c8f004097c010a62cd9/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/e48874849bd62c8f004097c010a62cd9/1000x1000-000000-80-0-0.jpg',
        hometown: 'Dumaguete City, Negros Oriental',
        bio: 'Formed in Dumaguete City, Negros Oriental. Famous reggae-fusion band celebrated across the Visayas for their hit single "I Will Make You Katawa".',
        accolades: ['Visayan Reggae Hitmaker', 'Dumaguete University Jam Favorite'],
        topTracks: [
          { id: 't-wf-1', title: 'I Will Make You Katawa', streams: '14M+', releaseYear: '2016', audioSampleDescription: 'Upbeat Visayan reggae fusion track packed with humor and catchy horn hooks' }
        ],
        keyVenue: 'Silliman Hall Grounds & Rizal Boulevard Dumaguete',
        socials: { spotify: '#' },
        coordinates: { lat: 9.3120, lng: 123.3090 }
      },
      {
        id: 'enchi',
        name: 'Enchi',
        genre: 'Visayan Reggae / Island Rock',
        monthlyListeners: '1.4M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/2c115ab3a3c188a9b3b438663e28af6e/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/2c115ab3a3c188a9b3b438663e28af6e/1000x1000-000000-80-0-0.jpg',
        hometown: 'Dumaguete City, Negros Oriental',
        bio: 'Formed in Dumaguete City, Negros Oriental. Famous Visayan reggae group behind the massive regional anthem "Istambay".',
        accolades: ['Visayan Reggae Pioneer', 'Vispop Regional Classic Winner'],
        topTracks: [
          { id: 't-en-1', title: 'Istambay', streams: '22M+', releaseYear: '2014', audioSampleDescription: 'Iconic Visayan island reggae anthem on laid-back coastal culture' }
        ],
        keyVenue: 'Rizal Boulevard Stage & Dumaguete Bell Tower Grounds',
        socials: { spotify: '#' },
        coordinates: { lat: 9.3050, lng: 123.3070 }
      },
      {
        id: 'chelsea-dawn',
        name: 'Chelsea Dawn',
        genre: 'Indie Folk / Acoustic Soul',
        monthlyListeners: '480K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/1f3088b8994e8b64924cd2bbe847e7a1/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/1f3088b8994e8b64924cd2bbe847e7a1/1000x1000-000000-80-0-0.jpg',
        hometown: 'Dumaguete City, Negros Oriental',
        bio: 'Raised in Dumaguete City, Negros Oriental. Eminent indie singer-songwriter hailing from Dumaguete\'s soulful acoustic scene, known for deeply intimate storytelling.',
        accolades: ['Dumaguete Indie Music Trailblazer', 'Spotify Visayas Equal Artist'],
        topTracks: [
          { id: 't-cd-1', title: 'Misteryo', streams: '5.8M+', releaseYear: '2021', audioSampleDescription: 'Enchanting acoustic folk melody with subtle jazz-infused vocals' }
        ],
        keyVenue: 'Silliman University Amphitheater & Hayahay Treehouse Bar',
        socials: { spotify: '#' },
        coordinates: { lat: 9.3100, lng: 123.3060 }
      },
      {
        id: 'joseph-gara',
        name: 'Joseph Gara',
        genre: 'Vispop / Acoustic Folk Ballad',
        monthlyListeners: '820K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/2f13ea4233bd8b336de48db162d4d67c/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/2f13ea4233bd8b336de48db162d4d67c/1000x1000-000000-80-0-0.jpg',
        hometown: 'Talibon, Bohol',
        bio: 'Raised in Talibon, Bohol. Award-winning singer-songwriter celebrated for his viral Vispop love songs and rich Cebuano lyricism.',
        accolades: ['Vispop Grand Champion Winner', 'Bohol Cultural Songwriter Honoree'],
        topTracks: [
          { id: 't-jg-1', title: 'Gugma Pa More', streams: '16M+', releaseYear: '2018', audioSampleDescription: 'Warm Cebuano acoustic romance ballad showcasing silky vocal tones' }
        ],
        keyVenue: 'Talibon Cultural Center & Tagbilaran Amphitheater',
        socials: { spotify: '#' },
        coordinates: { lat: 10.1500, lng: 124.3333 }
      }
    ]
  },

  {
    id: 'region-8',
    name: 'Eastern Visayas (Region VIII - Leyte & Samar)',
    islandGroup: 'Visayas',
    center: { lat: 11.2433, lng: 125.0047 },
    description: 'The proud homeland of the Waray spirit, where resilient acoustic guitars and soaring family harmonies rose from devastating typhoons to global stages.',
    vibe: 'Waray Soul, Vintage Harmonization, Acoustic Resilience',
    artists: [
      {
        id: 'reo-brothers',
        name: 'Reo Brothers',
        genre: 'Classic Pop-Rock / 60s-70s Harmonies',
        monthlyListeners: '1.2M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/004bfc10977ddb0485951758ee1fbd57/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/004bfc10977ddb0485951758ee1fbd57/1000x1000-000000-80-0-0.jpg',
        hometown: 'Tacloban City, Leyte',
        bio: 'Formed in Tacloban City, Leyte. Five brothers who survived Super Typhoon Yolanda and captured global stage tours with classic harmonies.',
        accolades: ['Aliw Awards Special Recognition', 'Global Touring Sensation'],
        topTracks: [
          { id: 't-rb-1', title: 'Tacloban To The World', streams: '18M+', releaseYear: '2016', audioSampleDescription: 'Inspiring rock harmony track about survival and brotherhood' }
        ],
        keyVenue: 'Tacloban City Astrodome & Balyuan Amphitheater',
        socials: { spotify: '#' },
        coordinates: { lat: 11.2440, lng: 125.0030 }
      },
      {
        id: 'bullet-dumas',
        name: 'Bullet Dumas',
        genre: 'Contemporary Indie Folk / Raw Acoustic',
        monthlyListeners: '850K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/e7b1fa3b01f46f70ef582d11819b4436/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/e7b1fa3b01f46f70ef582d11819b4436/1000x1000-000000-80-0-0.jpg',
        hometown: 'Tacloban City, Leyte',
        bio: 'Raised in Tacloban City, Leyte. Acclaimed solo indie folk artist celebrated for explosive fingerstyle acoustic guitar and visceral vocals.',
        accolades: ['Gawad Urian Best Musical Score', 'Elements National Songwriting Fellow'],
        topTracks: [
          { id: 't-bd-1', title: 'Ninuno', streams: '16M+', releaseYear: '2014', audioSampleDescription: 'Fierce, percussive acoustic anthem calling upon ancestral spirits' }
        ],
        keyVenue: 'UP Tacloban Amphitheater & Leyte Park Grounds',
        socials: { spotify: '#' },
        coordinates: { lat: 11.2290, lng: 124.9920 }
      },
      {
        id: 'ruby-ibarra-roots',
        name: 'Ruby Ibarra',
        genre: 'Pinay Hip-Hop / Spoken Word',
        monthlyListeners: '740K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/bcbbc1b4e39846b44c740f66cf283b37/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/bcbbc1b4e39846b44c740f66cf283b37/1000x1000-000000-80-0-0.jpg',
        hometown: 'Tacloban City, Leyte',
        bio: 'Raised in Tacloban City, Leyte. Trilingual rapper and scientist whose bars in Waray, Tagalog, and English celebrate Filipina strength.',
        accolades: ['Awit Awards Best Rap Recording', 'Los Angeles Times Featured Artist'],
        topTracks: [
          { id: 't-ri-1', title: 'Us', streams: '18M+', releaseYear: '2018', audioSampleDescription: 'Empowering trilingual hip-hop anthem celebrating Waray and Filipina women' }
        ],
        keyVenue: 'Tacloban Convention Center & San Juanico Stage',
        socials: { spotify: '#' },
        coordinates: { lat: 11.2580, lng: 124.9980 }
      },
      {
        id: 'art-ramasasa',
        name: 'Art Ramasasa',
        genre: 'Folk / Waray Regional Heritage',
        monthlyListeners: '350K',
        avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_oOwE1TRpuh-1cVKVHi9GNTBeYT24ZazRkSdYKpx-cFN_8Euj2dj4SC79&s=10',
        coverImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_oOwE1TRpuh-1cVKVHi9GNTBeYT24ZazRkSdYKpx-cFN_8Euj2dj4SC79&s=10',
        hometown: 'Calbayog City, Samar',
        bio: 'Raised in Calbayog City, Samar. Legendary pioneer widely dubbed the "Father of Waray Songs", who immortalized Waray culture through timeless folk recordings.',
        accolades: ['Father of Waray Songs', 'Eastern Visayas Cultural Heritage Awardee'],
        topTracks: [
          { id: 't-ar-1', title: 'An Iroy Na Tuna', streams: '8.5M+', releaseYear: '1975', audioSampleDescription: 'Historical Waray acoustic folk song honoring the motherland' }
        ],
        keyVenue: 'Calbayog City Sports Center & Nijaga Park Stage',
        socials: { spotify: '#' },
        coordinates: { lat: 12.0673, lng: 124.5952 }
      }
    ]
  },

  // ==========================================
  // MINDANAO REGIONS
  // ==========================================
  {
    id: 'region-9',
    name: 'Zamboanga Peninsula (Region IX - Zamboanga City)',
    islandGroup: 'Mindanao',
    center: { lat: 6.9214, lng: 122.0790 },
    description: 'Asia\'s Latin City where Chavacano Spanish-creole cadence meets catchy pop-rock hooks, romantic ballads, and spirited acoustic grooves.',
    vibe: 'Chavacano Romance, Latin City Rhythms, Pop-Rock Hooks',
    artists: [
      {
        id: 'maldita',
        name: 'Maldita',
        genre: 'Pop-Rock / Chavacano Pop',
        monthlyListeners: '1.5M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/28a27c30782ba462e30de6e6ae5392a3/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/28a27c30782ba462e30de6e6ae5392a3/1000x1000-000000-80-0-0.jpg',
        hometown: 'Zamboanga City, Zamboanga del Sur',
        bio: 'Formed in Zamboanga City in 2009. Created the breakout hit "¿Por qué?", the first Chavacano song to reach #1 on national radio charts.',
        accolades: ['Awit Awards Best Performance by a New Group', 'First National #1 Chavacano Hit'],
        topTracks: [
          { id: 't-md-1', title: '¿Por qué?', streams: '65M+', releaseYear: '2011', audioSampleDescription: 'The historic Chavacano-Tagalog pop-rock ballad that became a national phenomenon' }
        ],
        keyVenue: 'Paseo del Mar Open Air Stage, Zamboanga City',
        socials: { spotify: '#' },
        coordinates: { lat: 6.9080, lng: 122.0740 }
      },
      {
        id: 'frio',
        name: 'Frio',
        genre: 'Alternative Rock / Post-Grunge',
        monthlyListeners: '820K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/c63d01fd6063cb3ad97805d58ef5377d/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/c63d01fd6063cb3ad97805d58ef5377d/1000x1000-000000-80-0-0.jpg',
        hometown: 'Zamboanga City, Zamboanga del Sur',
        bio: 'Formed in Zamboanga City in 2002. Known for heavy guitar hooks and soaring harmonies in "Alive".',
        accolades: ['Alpha Music Recording Stars', 'NU 107 Midnight Countdown Leader'],
        topTracks: [
          { id: 't-fr-1', title: 'Alive', streams: '32M+', releaseYear: '2006', audioSampleDescription: 'Electrifying rock anthem with driving riffs and emotive choruses' }
        ],
        keyVenue: 'Fort Pilar Cultural Stage & Mayor Vitaliano Agan Coliseum',
        socials: { spotify: '#' },
        coordinates: { lat: 6.9250, lng: 122.0830 }
      }
    ]
  },

  {
    id: 'region-10',
    name: 'Northern Mindanao (Region X - Cagayan de Oro & Camiguin)',
    islandGroup: 'Mindanao',
    center: { lat: 8.4542, lng: 124.6319 },
    description: 'City of Golden Friendship, where cascading white water rivers inspire bold vocal powerhouse talents, sweet acoustic serenades, and vibrant indie circles.',
    vibe: 'Golden Friendship, Power Vocals, White Water Passion',
    artists: [
      {
        id: 'tj-monterde',
        name: 'TJ Monterde',
        genre: 'Acoustic Pop / Heartfelt Ballad',
        monthlyListeners: '5.4M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/e7fb3f8f6746e76a3ba2b23d12485314/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/e7fb3f8f6746e76a3ba2b23d12485314/1000x1000-000000-80-0-0.jpg',
        hometown: 'Cagayan de Oro, Misamis Oriental',
        bio: 'Raised in Cagayan de Oro, Misamis Oriental. One of the most streamed acoustic artists in the Philippines with signature wedding hits "Palagi" and "Dating Tayo".',
        accolades: ['Wish 107.5 Acoustic Artist of the Year', 'Over 800M Combined Spotify Streams'],
        topTracks: [
          { id: 't-tm-1', title: 'Palagi', streams: '210M+', releaseYear: '2023', audioSampleDescription: 'Soaring acoustic wedding masterpiece on unconditional enduring devotion' }
        ],
        keyVenue: 'Centrio Mall Activity Center & CDO River Amphitheater',
        socials: { spotify: '#', instagram: '#' },
        coordinates: { lat: 8.4860, lng: 124.6470 }
      },
      {
        id: 'arthur-nery-cdo',
        name: 'Arthur Nery',
        genre: 'R&B / Neo-Soul',
        monthlyListeners: '4.9M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/516f55a94d77195f3d682afd954354b0/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/516f55a94d77195f3d682afd954354b0/1000x1000-000000-80-0-0.jpg',
        hometown: 'Cagayan de Oro, Misamis Oriental',
        bio: 'Raised in Cagayan de Oro, Misamis Oriental. The velvet voice of modern Philippine R&B with hit singles "Pagsamo" and "Isa Lang".',
        accolades: ['Wish 107.5 R&B Artist of the Year', 'Over 1 Billion Streams Nationwide'],
        topTracks: [
          { id: 't-an-1', title: 'Pagsamo', streams: '270M+', releaseYear: '2021', audioSampleDescription: 'Hauntingly beautiful falsetto ballad of unreciprocated surrender' }
        ],
        keyVenue: 'Centrio Mall & Limketkai Atrium CDO',
        socials: { spotify: '#', instagram: '#' },
        coordinates: { lat: 8.4820, lng: 124.6430 }
      },
      {
        id: 'maymay-entrata',
        name: 'Maymay Entrata',
        genre: 'Dance Pop / Novelty Pop',
        monthlyListeners: '1.8M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/c52d5c626dd99aa132ce4d17866b1704/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/c52d5c626dd99aa132ce4d17866b1704/1000x1000-000000-80-0-0.jpg',
        hometown: 'Mambajao, Camiguin',
        bio: 'Raised in Mambajao, Camiguin. Captured the country with her viral dance-pop hit "AMAKABOGERA".',
        accolades: ['MTV Europe Music Awards Nominee', 'MYX Music Awards Winner'],
        topTracks: [
          { id: 't-me-1', title: 'AMAKABOGERA', streams: '85M+', releaseYear: '2021', audioSampleDescription: 'High-octane dance-pop anthem celebrating unshakeable confidence' }
        ],
        keyVenue: 'Camiguin Lanzones Festival Stage & CDO Convention Center',
        socials: { spotify: '#' },
        coordinates: { lat: 9.2480, lng: 124.7280 }
      },
      {
        id: 'mark-bautista',
        name: 'Mark Bautista',
        genre: 'OPM Pop / Vocal Ballad',
        monthlyListeners: '1.1M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/faa6a6c630facde496da02a3d58ca7a1/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/faa6a6c630facde496da02a3d58ca7a1/1000x1000-000000-80-0-0.jpg',
        hometown: 'Cagayan de Oro, Misamis Oriental',
        bio: 'Raised in Cagayan de Oro, Misamis Oriental. Starred in London West End theater and recorded platinum OPM ballads.',
        accolades: ['West End Theater Performer', 'Awit Awards Male Vocal Winner'],
        topTracks: [
          { id: 't-mb-1', title: 'Baliw', streams: '32M+', releaseYear: '2004', audioSampleDescription: 'Classic pop ballad of deep passion' }
        ],
        keyVenue: 'Limketkai Atrium CDO',
        socials: { spotify: '#' },
        coordinates: { lat: 8.4810, lng: 124.6490 }
      }
    ]
  },

  {
    id: 'region-11',
    name: 'Davao Region (Region XI - Davao City & Digos)',
    islandGroup: 'Mindanao',
    center: { lat: 7.1907, lng: 125.4553 },
    description: 'The cultural frontier of the south, fusing ancient indigenous Kulintang scales with futuristic trap beats, silky neo-soul, and world-class vocal agility.',
    vibe: 'Modern Trap, Soul Power Vocals, Neo-Soul Grooves',
    artists: [
      {
        id: 'kz-tandingan',
        name: 'KZ Tandingan',
        genre: 'Soul / Pop / Hip-Hop Fusion',
        monthlyListeners: '3.7M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/3b55541ad01054265a0535c1ff4f33cb/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/3b55541ad01054265a0535c1ff4f33cb/1000x1000-000000-80-0-0.jpg',
        hometown: 'Digos City, Davao del Sur',
        bio: 'Raised in Digos City, Davao del Sur. "Asia\'s Soul Supreme" gained global recognition on China\'s Singer 2018 with her vocal agility and rap skills.',
        accolades: ['The X Factor Philippines Grand Winner', 'Aliw Awards Entertainer of the Year'],
        topTracks: [
          { id: 't-kz-1', title: 'Mahal Ko o Mahal Ako', streams: '145M+', releaseYear: '2014', audioSampleDescription: 'Dramatic Himig Handog Grand Champion ballad of emotional dilemma' }
        ],
        keyVenue: 'Digos City Civic Center & SMX Convention Center Davao',
        socials: { spotify: '#', instagram: '#' },
        coordinates: { lat: 6.7580, lng: 125.3560 }
      },
      {
        id: 'player-two',
        name: 'PLAYERTWO',
        genre: 'Alternative Hip-Hop / Pop Rap',
        monthlyListeners: '2.1M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/55dd27d3573c590892a1941d7ae71427/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/55dd27d3573c590892a1941d7ae71427/1000x1000-000000-80-0-0.jpg',
        hometown: 'Davao City, Davao del Sur',
        bio: 'Formed in Davao City, Davao del Sur in 2022. Shook the Philippine rap scene with bouncy beats and skater aesthetics.',
        accolades: ['Warner Music Philippines Breakthrough Artist', 'Awit Awards Best Rap Recording Nominee'],
        topTracks: [
          { id: 't-pt-1', title: 'THAT\'S MY BABY', streams: '68M+', releaseYear: '2023', audioSampleDescription: 'High-energy feel-good bouncy pop rap romance' }
        ],
        keyVenue: 'Matina Town Square (MTS) & Croc Park Grounds',
        socials: { spotify: '#', instagram: '#' },
        coordinates: { lat: 7.0585, lng: 125.5940 }
      },
      {
        id: 'juris-fernandez',
        name: 'Juris Fernandez',
        genre: 'Acoustic Pop / Gentle Ballad',
        monthlyListeners: '2.4M',
        avatar: 'https://media.philstar.com/photos/2019/06/11/ent1-juris-fernandez-gavin-lim-children_2019-06-11_17-07-24.jpg',
        coverImage: 'https://media.philstar.com/photos/2019/06/11/ent1-juris-fernandez-gavin-lim-children_2019-06-11_17-07-24.jpg',
        hometown: 'Davao City, Davao del Sur',
        bio: 'Raised in Davao City, Davao del Sur. Former lead vocalist of MYMP whose soothing voice defined 2000s acoustic pop serenades.',
        accolades: ['Awit Awards Female Artist of the Year', 'Multi-Platinum Acoustic Recording Queen'],
        topTracks: [
          { id: 't-jf-1', title: 'A Little Bit', streams: '110M+', releaseYear: '2005', audioSampleDescription: 'Soothing acoustic guitar and comforting vocal warmth' }
        ],
        keyVenue: 'Davao Doctors College Amphitheater & SM Lanang',
        socials: { spotify: '#' },
        coordinates: { lat: 7.0720, lng: 125.6120 }
      },
      {
        id: 'jad-montenegro',
        name: 'Jad Montenegro',
        genre: 'Davao Indie Folk / Acoustic Rock',
        monthlyListeners: '310K',
        avatar: 'https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/36/98/b8/3698b8a7-b938-0e34-d990-2782fba608b6/194171319853.jpg/600x600bb.jpg',
        coverImage: 'https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/36/98/b8/3698b8a7-b938-0e34-d990-2782fba608b6/194171319853.jpg/600x600bb.jpg',
        hometown: 'Davao City, Davao del Sur',
        bio: 'Raised in Davao City, Davao del Sur. Pioneering female indie acoustic songwriter known for introspective lyrics and rich arrangements.',
        accolades: ['Davao Indie Music Vanguard'],
        topTracks: [
          { id: 't-jm-1', title: 'Relocate', streams: '4.5M+', releaseYear: '2019', audioSampleDescription: 'Warm acoustic guitar ballad about finding home' }
        ],
        keyVenue: 'Sales Bar Live & MTS Davao',
        socials: { spotify: '#' },
        coordinates: { lat: 7.0850, lng: 125.6020 }
      },
      {
        id: 'joey-ayala',
        name: 'Joey Ayala',
        genre: 'Ethno-Folk / OPM Legend',
        monthlyListeners: '880K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/dbda7d00cfd60de77a4e8711d92b54d9/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/dbda7d00cfd60de77a4e8711d92b54d9/1000x1000-000000-80-0-0.jpg',
        hometown: 'Davao City, Davao del Sur',
        bio: 'Started his music career and formative songwriting years in Davao City. Pioneered the integration of indigenous Mindanao instruments into modern acoustic folk rock.',
        accolades: ['Gawad CCP Para sa Sining Awardee', 'National Living Treasure Fellow'],
        topTracks: [
          { id: 't-ja-1', title: 'Karaniwang Tao', streams: '35M+', releaseYear: '1992', audioSampleDescription: 'Classic ethno-folk masterpiece honoring the working class' }
        ],
        keyVenue: 'MTS Davao & Davao City Cultural Center',
        socials: { spotify: '#' },
        coordinates: { lat: 7.0620, lng: 125.5980 }
      }
    ]
  },

  {
    id: 'region-12',
    name: 'SOCCSKSARGEN (Region XII - General Santos City)',
    islandGroup: 'Mindanao',
    center: { lat: 6.1164, lng: 125.1716 },
    description: 'The Tuna Capital of the Philippines, thriving with energetic soul-pop vocalists, viral livestream acoustic duos, and coastal funk grooves.',
    vibe: 'Soul Grooves, Tuna Coast Beats, Harmonious Acoustic Rhythms',
    artists: [
      {
        id: 'august-wahh',
        name: 'August Wahh',
        genre: 'Neo-Soul / Future R&B',
        monthlyListeners: '650K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/9e4051e500c353eb668d3f18cff8831c/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/9e4051e500c353eb668d3f18cff8831c/1000x1000-000000-80-0-0.jpg',
        hometown: 'General Santos City, South Cotabato',
        bio: 'Raised in General Santos City, South Cotabato. Emerged as a leading neo-soul voice in Southeast Asia, blending jazz and cosmic R&B.',
        accolades: ['MTV Asia Spotlight Performer', 'International Music Festival Headliner'],
        topTracks: [
          { id: 't-aw-1', title: 'Elated', streams: '8.4M+', releaseYear: '2019', audioSampleDescription: 'Hypnotic neo-soul track with groovy basslines and lush harmonies' }
        ],
        keyVenue: 'Plaza Heneral Santos & GenSan Oval Stage',
        socials: { spotify: '#', instagram: '#' },
        coordinates: { lat: 6.1140, lng: 125.1730 }
      },
      {
        id: 'sweetnotes',
        name: 'Sweetnotes',
        genre: 'Acoustic Pop Duo / Live Harmonies',
        monthlyListeners: '980K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/f32c6fbd1f7913b11734be3703a9cbea/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/f32c6fbd1f7913b11734be3703a9cbea/1000x1000-000000-80-0-0.jpg',
        hometown: 'General Santos City, South Cotabato',
        bio: 'Formed in General Santos City, South Cotabato. Husband-and-wife duo Jeffrey and Charlotte Bactong whose live acoustic harmonies gained global OFW fans.',
        accolades: ['YouTube Gold Creator Awardees', 'Global OFW Favorite Music Duo'],
        topTracks: [
          { id: 't-sn-1', title: 'Pag-ibig Nga Naman', streams: '15M+', releaseYear: '2021', audioSampleDescription: 'High-energy acoustic pop duet filled with playful love' }
        ],
        keyVenue: 'Lagao Civic Center & KCC Mall Convention Stage',
        socials: { spotify: '#' },
        coordinates: { lat: 6.1280, lng: 125.1850 }
      },
      {
        id: 'budz-and-proy',
        name: 'Budz and Proy',
        genre: 'GenSan Street Hip-Hop',
        monthlyListeners: '420K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/6bc58092f1867d931b14262d93310cb3/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/6bc58092f1867d931b14262d93310cb3/1000x1000-000000-80-0-0.jpg',
        hometown: 'General Santos City, South Cotabato',
        bio: 'Formed in General Santos City, South Cotabato. Rap duo bringing energetic street flows and relatable Southern Mindanawon storytelling.',
        accolades: ['Hiraya Music Festival GenSan Headliners'],
        topTracks: [
          { id: 't-bap-1', title: 'GenSan Pride', streams: '6.8M+', releaseYear: '2022', audioSampleDescription: 'Bouncy rap beat celebrating Southern Mindanao street culture' }
        ],
        keyVenue: 'GenSan Oval Plaza Amphitheater',
        socials: { spotify: '#' },
        coordinates: { lat: 6.1180, lng: 125.1780 }
      }
    ]
  },

  {
    id: 'region-13',
    name: 'Caraga Region (Region XIII - Butuan & Agusan)',
    islandGroup: 'Mindanao',
    center: { lat: 8.9475, lng: 125.5406 },
    description: 'The ancient golden kingdom of northeastern Mindanao, celebrated for soulful R&B championship vocals and sacred indigenous ethno-pop chant revivals.',
    vibe: 'Golden Kingdom Echoes, Ethno-Pop Mysticism, Silky R&B',
    artists: [
      {
        id: 'jason-dy',
        name: 'Jason Dy',
        genre: 'Contemporary R&B / Soul',
        monthlyListeners: '1.6M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/9264a4a2e8494e697961b7947dcf2e74/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/9264a4a2e8494e697961b7947dcf2e74/1000x1000-000000-80-0-0.jpg',
        hometown: 'Butuan City, Agusan del Norte',
        bio: 'Raised in Butuan City, Agusan del Norte. Won The Voice of the Philippines Season 2 with his smooth falsetto control and emotive soul delivery.',
        accolades: ['The Voice of the Philippines Season 2 Champion', 'Platinum Recording Artist'],
        topTracks: [
          { id: 't-jd-1', title: 'Caught In That Feeling', streams: '38M+', releaseYear: '2015', audioSampleDescription: 'Smooth R&B groove with signature effortless falsetto flourishes' }
        ],
        keyVenue: 'Guingona Park Open Stage & Butuan Heritage Grounds',
        socials: { spotify: '#', instagram: '#' },
        coordinates: { lat: 8.9490, lng: 125.5430 }
      },
      {
        id: 'grace-nono',
        name: 'Grace Nono',
        genre: 'Ethno-Pop / Indigenous Chant & World Music',
        monthlyListeners: '420K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/5bfb7f570ce6aa5da537d9aa5f639b22/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/5bfb7f570ce6aa5da537d9aa5f639b22/1000x1000-000000-80-0-0.jpg',
        hometown: 'Bunawan, Agusan del Sur',
        bio: 'Raised in Bunawan, Agusan del Sur. Renowned ethnomusicologist and singer who bridged ancient Philippine oral chanting with world music.',
        accolades: ['Gawad CCP Para sa Sining', 'TOYM Awardee'],
        topTracks: [
          { id: 't-gn-1', title: 'Opo', streams: '8.1M+', releaseYear: '1995', audioSampleDescription: 'Sacred indigenous chant layered with hypnotic contemporary percussion' }
        ],
        keyVenue: 'Agusan Provincial Capitol Grounds & Agusan River Arts Hub',
        socials: { spotify: '#' },
        coordinates: { lat: 8.9320, lng: 125.5280 }
      },
      {
        id: 'bayang-barrios',
        name: 'Bayang Barrios',
        genre: 'World Folk / Ethno Rock',
        monthlyListeners: '650K',
        avatar: 'https://i.scdn.co/image/ab6761610000e5ebe91993cf6c32f24276a9ad74',
        coverImage: 'https://i.scdn.co/image/ab6761610000e5ebe91993cf6c32f24276a9ad74',
        hometown: 'Bunawan, Agusan del Sur',
        bio: 'Raised in Bunawan, Agusan del Sur. Metropop Song Festival Grand Champion blending Mandaya/Manobo musical heritage with world folk rock.',
        accolades: ['Metropop Song Festival Grand Champion', 'Awit Awards Best Folk Recording'],
        topTracks: [
          { id: 't-bb-1', title: 'Malayo Man, Malapit Din', streams: '24M+', releaseYear: '2003', audioSampleDescription: 'Deeply emotional ethno-folk song on love spanning geographical distance' }
        ],
        keyVenue: 'Agusan Provincial Grounds & Butuan Plaza',
        socials: { spotify: '#' },
        coordinates: { lat: 8.9210, lng: 125.5180 }
      }
    ]
  },

  {
    id: 'barmm',
    name: 'Bangsamoro (BARMM - Cotabato & Sultan Kudarat)',
    islandGroup: 'Mindanao',
    center: { lat: 7.2236, lng: 124.2462 },
    description: 'The cultural tapestry of Muslim Mindanao, pioneering the explosive Bangsamoro Pop (B-Pop) movement alongside authentic Golden Era boom-bap hip-hop.',
    vibe: 'B-Pop Phenomenon, Boom Bap Beats, Kulintang Trap Fusion',
    artists: [
      {
        id: 'shaira-moro',
        name: 'Shaira',
        genre: 'Bangsamoro Pop (B-Pop) / Dance-Pop',
        monthlyListeners: '2.8M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/b653d5119074df913a8f6a6fdac5d41b/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/b653d5119074df913a8f6a6fdac5d41b/1000x1000-000000-80-0-0.jpg',
        hometown: 'Sultan Kudarat / Cotabato City',
        bio: 'Raised in Sultan Kudarat & Cotabato City. Hailed as the "Queen of Bangsamoro Pop," Shaira ignited a viral cultural explosion across Southeast Asia with "Selos".',
        accolades: ['Spotify Philippines Viral 50 #1', 'National TikTok Dance Craze Champion'],
        topTracks: [
          { id: 't-shm-1', title: 'Selos', streams: '75M+', releaseYear: '2024', audioSampleDescription: 'Irresistible high-tempo B-Pop dance phenomenon that swept the nation' }
        ],
        keyVenue: 'Cotabato City Plaza & Sultan Kudarat Sports Complex',
        socials: { spotify: '#', instagram: '#' },
        coordinates: { lat: 7.2180, lng: 124.2420 }
      },
      {
        id: 'morobeats',
        name: 'Morobeats',
        genre: 'Golden-Era Hip-Hop / Boom Bap',
        monthlyListeners: '1.4M',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/865ee0a175cdd36d182c10a1bbb3f944/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/865ee0a175cdd36d182c10a1bbb3f944/1000x1000-000000-80-0-0.jpg',
        hometown: 'Cotabato City, Maguindanao',
        bio: 'Formed in Cotabato City, Maguindanao by DJ Medmessiah. Grassroots hip-hop collective blending traditional Kulintang gongs and local dialects with 90s boom bap.',
        accolades: ['Spotify KALYE X Mindanao Headliner', 'Wish 107.5 Bus Viral Hip-Hop Performance'],
        topTracks: [
          { id: 't-mb-1', title: 'Sino Ba Sila', streams: '28M+', releaseYear: '2022', audioSampleDescription: 'Hard-hitting boom-bap track fusing Kulintang chimes with sharp lyricism' }
        ],
        keyVenue: 'Grand Mosque Esplanade & Cotabato City Cultural Center',
        socials: { spotify: '#' },
        coordinates: { lat: 7.2340, lng: 124.2560 }
      },
      {
        id: 'kulintronica',
        name: 'Kulintronica',
        genre: 'Kulintang Electronic / Ethno-Trap',
        monthlyListeners: '380K',
        avatar: 'https://cdn-images.dzcdn.net/images/artist/76f113bb0d1c8ad26f1b3241e1c2b8da/500x500-000000-80-0-0.jpg',
        coverImage: 'https://cdn-images.dzcdn.net/images/artist/76f113bb0d1c8ad26f1b3241e1c2b8da/1000x1000-000000-80-0-0.jpg',
        hometown: 'Cotabato City, Maguindanao',
        bio: 'Formed / Pioneered in Cotabato City, Maguindanao by Ron Quesada, fusing ancient Maguindanao Kulintang gong chimes with futuristic electronic trap sub-bass.',
        accolades: ['Global Ethno-Electronic Pioneer'],
        topTracks: [
          { id: 't-klt-1', title: 'Kulintang Trap Wave', streams: '6.4M+', releaseYear: '2020', audioSampleDescription: 'Hypnotic bronze gong chimes riding heavy electronic sub-bass' }
        ],
        keyVenue: 'BARMM Cultural Center Stage',
        socials: { spotify: '#' },
        coordinates: { lat: 7.2100, lng: 124.2380 }
      }
    ]
  }
];

/**
 * Returns flat list of individual artist marker items.
 * If 2 or more artists are in the same city, each gets their own independent coordinates
 * and location pin marker!
 */
export function getAllArtistMarkers(regions: RegionData[] = PHILIPPINE_REGIONS): ArtistMarkerItem[] {
  const items: ArtistMarkerItem[] = [];
  regions.forEach(region => {
    const total = region.artists.length;
    region.artists.forEach((artist, index) => {
      let coords = artist.coordinates;
      if (!coords) {
        if (total <= 1) {
          coords = region.center;
        } else {
          // Fallback radial dispersion if coordinates missing
          const angle = (index * 2 * Math.PI) / total;
          const radius = 0.025; // ~2.5km distance
          coords = {
            lat: region.center.lat + Math.cos(angle) * radius,
            lng: region.center.lng + Math.sin(angle) * radius
          };
        }
      }
      items.push({
        artist,
        region,
        coordinates: coords
      });
    });
  });
  return items;
}

/**
 * Resolves the municipality/city location for an artist (e.g. "Quezon City, Manila", "Baguio City, Benguet")
 */
export function getArtistMunicipality(artist?: Artist | null, region?: RegionData | null): string {
  if (!artist) return region?.name || 'Philippines';
  if (artist.municipality) {
    return artist.municipality;
  }
  if (artist.hometown) {
    let loc = artist.hometown
      .replace(/^(UP Diliman|Ateneo de Manila|UST|De La Salle Santiago Zobel),\s*/i, '')
      .trim();
    
    // Normalize "Metro Manila" to "Manila" when preceded by a city name (e.g. "Quezon City, Metro Manila" -> "Quezon City, Manila")
    if (loc.includes('Metro Manila')) {
      loc = loc.replace('Metro Manila', 'Manila');
    }
    if (loc === 'Quezon City') {
      return 'Quezon City, Manila';
    }
    return loc;
  }
  return region?.name || 'Philippines';
}

// Reference Image Warm Parchment Map Styles (Deprecated)
export const PHILIPPINES_WARM_CANVAS_STYLES: google.maps.MapTypeStyle[] = [
  {
    featureType: 'landscape.man_made',
    elementType: 'geometry',
    stylers: [{ color: '#eae3d5' }]
  },
  {
    featureType: 'landscape.natural',
    elementType: 'geometry',
    stylers: [{ color: '#ece5d8' }]
  },
  {
    featureType: 'landscape.natural.terrain',
    elementType: 'geometry',
    stylers: [{ color: '#e8e0d1' }]
  },

  // 2. Natural / Parks / Greeneries
  {
    featureType: 'poi.park',
    elementType: 'geometry',
    stylers: [{ color: '#cad7cb' }]
  },
  {
    featureType: 'poi',
    elementType: 'geometry',
    stylers: [{ color: '#e2dad0' }]
  },
  {
    featureType: 'poi.park',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#4d634f' }]
  },
  {
    featureType: 'poi.park',
    elementType: 'labels.text.stroke',
    stylers: [{ color: '#ece5d8' }]
  },

  // 3. Highways and Arterial Roads (Warm Golden Amber)
  {
    featureType: 'road.highway',
    elementType: 'geometry.fill',
    stylers: [{ color: '#f6be64' }]
  },
  {
    featureType: 'road.highway',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#ebb052' }]
  },
  {
    featureType: 'road.highway.controlled_access',
    elementType: 'geometry.fill',
    stylers: [{ color: '#f5b550' }]
  },
  {
    featureType: 'road.highway.controlled_access',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#e5a539' }]
  },
  {
    featureType: 'road.arterial',
    elementType: 'geometry.fill',
    stylers: [{ color: '#f7c576' }]
  },
  {
    featureType: 'road.arterial',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#ebb052' }]
  },

  // 4. Local Streets and Roads (Pure White)
  {
    featureType: 'road.local',
    elementType: 'geometry.fill',
    stylers: [{ color: '#ffffff' }]
  },
  {
    featureType: 'road.local',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#ded5c5' }]
  },
  {
    featureType: 'road',
    elementType: 'geometry',
    stylers: [{ color: '#ffffff' }]
  },
  {
    featureType: 'road',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#ded5c5' }]
  },

  // 5. Road Text Labels
  {
    featureType: 'road',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#544a42' }]
  },
  {
    featureType: 'road',
    elementType: 'labels.text.stroke',
    stylers: [{ color: '#ffffff' }, { weight: 2 }]
  },

  // 6. Water (Philippine Clear Blue - untouched oceanic water)
  {
    featureType: 'water',
    elementType: 'geometry',
    stylers: [{ color: '#a0cdf4' }]
  },
  {
    featureType: 'water',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#326694' }]
  },
  {
    featureType: 'water',
    elementType: 'labels.text.stroke',
    stylers: [{ color: '#dcf0fd' }]
  },

  // 7. Boundaries & Administrative Locality Labels
  {
    featureType: 'administrative',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#d2c5b3' }]
  },
  {
    featureType: 'administrative.country',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#b5a28c' }, { weight: 1.5 }]
  },
  {
    featureType: 'administrative.province',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#cbbdaf' }]
  },
  {
    featureType: 'administrative.locality',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#453c35' }]
  },
  {
    featureType: 'administrative.locality',
    elementType: 'labels.text.stroke',
    stylers: [{ color: '#ece5d8' }, { weight: 2 }]
  },
  {
    featureType: 'administrative',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#4d433b' }]
  },
  {
    featureType: 'administrative',
    elementType: 'labels.text.stroke',
    stylers: [{ color: '#ece5d8' }]
  },

  // 8. Transit
  {
    featureType: 'transit',
    elementType: 'geometry',
    stylers: [{ color: '#e0d5c6' }]
  },
  {
    featureType: 'transit.station',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#5b5046' }]
  }
];

// Rich warm map styles if needed
export const ORANGE_MAP_STYLES: google.maps.MapTypeStyle[] = [
  { elementType: "geometry", stylers: [{ color: "#241208" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#241208" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#fdba74" }] },
  {
    featureType: "administrative.locality",
    elementType: "labels.text.fill",
    stylers: [{ color: "#fb923c" }]
  },
  {
    featureType: "poi",
    elementType: "labels.text.fill",
    stylers: [{ color: "#f97316" }]
  },
  {
    featureType: "poi.park",
    elementType: "geometry",
    stylers: [{ color: "#3a1d0d" }]
  },
  {
    featureType: "poi.park",
    elementType: "labels.text.fill",
    stylers: [{ color: "#ea580c" }]
  },
  {
    featureType: "road",
    elementType: "geometry",
    stylers: [{ color: "#632709" }]
  },
  {
    featureType: "road",
    elementType: "geometry.stroke",
    stylers: [{ color: "#3d1704" }]
  },
  {
    featureType: "road",
    elementType: "labels.text.fill",
    stylers: [{ color: "#ffedd5" }]
  },
  {
    featureType: "road.highway",
    elementType: "geometry",
    stylers: [{ color: "#ea580c" }]
  },
  {
    featureType: "road.highway",
    elementType: "geometry.stroke",
    stylers: [{ color: "#9a3412" }]
  },
  {
    featureType: "road.highway",
    elementType: "labels.text.fill",
    stylers: [{ color: "#fed7aa" }]
  },
  {
    featureType: "transit",
    elementType: "geometry",
    stylers: [{ color: "#431407" }]
  },
  {
    featureType: "transit.station",
    elementType: "labels.text.fill",
    stylers: [{ color: "#f97316" }]
  },
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ color: "#140b06" }]
  },
  {
    featureType: "water",
    elementType: "labels.text.fill",
    stylers: [{ color: "#9a3412" }]
  },
  {
    featureType: "water",
    elementType: "labels.text.stroke",
    stylers: [{ color: "#140b06" }]
  }
];
