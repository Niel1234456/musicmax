export interface Song {
  id: string;
  title: string;
  duration: string;
  plays: string;
  audioUrl?: string;
}

export interface Album {
  id: string;
  title: string;
  artist: string;
  year: number;
  genre: 'OPM Classics' | 'R&B / Soul' | 'Indie & Alternative' | 'Hip-Hop' | 'P-Pop';
  coverUrl: string;
  spineColor: string;
  spineTextColor: string;
  cdDiscColor: string;
  description: string;
  municipality?: string;
  tracks: Song[];
  featured?: boolean;
}

export const ALBUMS_DATA: Album[] = [
  {
    id: 'na-para-bang-mariah',
    title: 'Na Para Bang',
    artist: 'Mariah Deborah',
    year: 2026,
    genre: 'R&B / Soul',
    coverUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=800&auto=format&fit=crop',
    spineColor: '#8a421e',
    spineTextColor: '#ffffff',
    cdDiscColor: '#f59e0b',
    description: 'A soulful single exploring deep emotional connection and smooth contemporary R&B vocal melodies.',
    tracks: [
      { id: 'npb1', title: 'Na Para Bang', duration: '3:45', plays: '45M' },
      { id: 'npb2', title: 'Na Para Bang (Acoustic)', duration: '3:12', plays: '12M' }
    ]
  },
  {
    id: 'lauryn-hill-miseducation',
    title: 'The Miseducation of Lauryn Hill',
    artist: 'Lauryn Hill',
    year: 1998,
    genre: 'R&B / Soul',
    coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop',
    spineColor: '#cf6e28',
    spineTextColor: '#200e03',
    cdDiscColor: '#f59e0b',
    description: 'Grammy Album of the Year groundbreaking neo-soul triumph blending hip-hop rhythms, reggae roots, and timeless soul.',
    tracks: [
      { id: 'lh1', title: 'Intro', duration: '0:47', plays: '45M' },
      { id: 'lh2', title: 'Lost One', duration: '5:24', plays: '110M' },
      { id: 'lh3', title: 'Ex-Factor', duration: '5:26', plays: '420M' },
      { id: 'lh4', title: 'Doo Wop (That Thing)', duration: '5:20', plays: '580M' },
      { id: 'lh5', title: 'Superstar', duration: '4:57', plays: '89M' },
      { id: 'lh6', title: 'To Zion (feat. Carlos Santana)', duration: '6:09', plays: '135M' }
    ]
  },
  {
    id: 'megan-make-it-hot',
    title: 'Make It Hot',
    artist: 'Megan Thee Stallion',
    year: 2018,
    genre: 'Hip-Hop',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=800&auto=format&fit=crop',
    spineColor: '#18181b',
    spineTextColor: '#ffffff',
    cdDiscColor: '#3f3f46',
    description: 'Raw Texas rap cadences, fiery freestyle energy, and unstoppable punchlines marking Megan’s electric arrival.',
    tracks: [
      { id: 'm1', title: 'Make It Hot', duration: '2:44', plays: '65M' },
      { id: 'm2', title: 'Last Week in TX', duration: '3:02', plays: '42M' },
      { id: 'm3', title: 'Pull Up Late', duration: '2:55', plays: '38M' },
      { id: 'm4', title: 'Geeked', duration: '3:12', plays: '51M' }
    ]
  },
  {
    id: 'eheads-cutterpillow',
    title: 'Cutterpillow',
    artist: 'Eraserheads',
    year: 1995,
    genre: 'OPM Classics',
    municipality: 'Quezon City, Metro Manila',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=800&auto=format&fit=crop',
    spineColor: '#b91c1c',
    spineTextColor: '#ffffff',
    cdDiscColor: '#ef4444',
    featured: true,
    description: 'The iconic 7x Platinum OPM anthem record that redefined 90s Philippine rock music and youth culture forever.',
    tracks: [
      { id: 'eh1', title: 'Superproxy', duration: '5:45', plays: '48M' },
      { id: 'eh2', title: 'Back2Me', duration: '2:15', plays: '32M' },
      { id: 'eh3', title: 'Fine Time', duration: '3:01', plays: '29M' },
      { id: 'eh4', title: 'Kama Supra', duration: '4:38', plays: '22M' },
      { id: 'eh5', title: 'Overdrive', duration: '5:08', plays: '85M' },
      { id: 'eh6', title: 'Huling El Bimbo', duration: '7:28', plays: '120M' }
    ]
  },
  {
    id: 'mariah-ry-ry-world',
    title: 'RY RY WORLD',
    artist: 'Mariah the Scientist',
    year: 2021,
    genre: 'R&B / Soul',
    coverUrl: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=800&auto=format&fit=crop',
    spineColor: '#f8fafc',
    spineTextColor: '#0f172a',
    cdDiscColor: '#e2e8f0',
    description: 'Vulnerable futuristic R&B balladry layered over delicate atmospheric beats and deeply personal romance narratives.',
    tracks: [
      { id: 'ms1', title: 'Always and Forever', duration: '3:32', plays: '78M' },
      { id: 'ms2', title: 'Aura', duration: '2:48', plays: '54M' },
      { id: 'ms3', title: '23', duration: '3:10', plays: '112M' },
      { id: 'ms4', title: 'Brain', duration: '3:41', plays: '41M' }
    ]
  },
  {
    id: 'lola-amour-album',
    title: 'Lola Amour',
    artist: 'Lola Amour',
    year: 2024,
    genre: 'Indie & Alternative',
    municipality: 'Muntinlupa, Metro Manila',
    coverUrl: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?q=80&w=800&auto=format&fit=crop',
    spineColor: '#047857',
    spineTextColor: '#ffffff',
    cdDiscColor: '#10b981',
    featured: true,
    description: 'Exuberant brass horn sections, memorable hook melodies, and poetic Filipino songwriting that captured millions nationwide.',
    tracks: [
      { id: 'la1', title: 'Raining in Manila', duration: '4:52', plays: '160M' },
      { id: 'la2', title: 'Fallen', duration: '3:40', plays: '115M' },
      { id: 'la3', title: 'Sanity', duration: '4:12', plays: '58M' },
      { id: 'la4', title: 'Ulan', duration: '3:55', plays: '44M' }
    ]
  },
  {
    id: 'queen-naija-butterflies',
    title: 'Butterflies Pt. 2',
    artist: 'Queen Naija',
    year: 2020,
    genre: 'R&B / Soul',
    coverUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=800&auto=format&fit=crop',
    spineColor: '#27272a',
    spineTextColor: '#f4f4f5',
    cdDiscColor: '#a1a1aa',
    description: 'Smooth passionate R&B storytelling exploring vulnerability, second chances, and romantic devotion.',
    tracks: [
      { id: 'qn1', title: 'Butterflies Pt. 2', duration: '3:42', plays: '195M' },
      { id: 'qn2', title: 'Pack Lite', duration: '2:56', plays: '140M' },
      { id: 'qn3', title: 'Lie To Me (feat. Lil Durk)', duration: '3:13', plays: '88M' }
    ]
  },
  {
    id: 'sb19-pagtatag',
    title: 'PAGTATAG!',
    artist: 'SB19',
    year: 2023,
    genre: 'P-Pop',
    municipality: 'Pasig City, Metro Manila',
    coverUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=800&auto=format&fit=crop',
    spineColor: '#854d0e',
    spineTextColor: '#fef08a',
    cdDiscColor: '#eab308',
    featured: true,
    description: 'High-octane P-Pop anthem project showcasing global-caliber vocal harmonies, trap-infused beats, and fierce Pinoy pride.',
    tracks: [
      { id: 'sb1', title: 'GENTO', duration: '3:52', plays: '180M' },
      { id: 'sb2', title: 'I WANT YOU', duration: '3:34', plays: '95M' },
      { id: 'sb3', title: 'CRIMZONE', duration: '3:40', plays: '62M' },
      { id: 'sb4', title: 'LDP', duration: '3:18', plays: '48M' }
    ]
  },
  {
    id: 'marvin-winans-alone',
    title: 'Alone But Not Alone',
    artist: 'Marvin Winans',
    year: 2007,
    genre: 'R&B / Soul',
    coverUrl: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=800&auto=format&fit=crop',
    spineColor: '#d97706',
    spineTextColor: '#fffbeb',
    cdDiscColor: '#f8fafc',
    description: 'Inspiring vocal soul performance filled with soaring orchestration, choir backing, and uplifting gospel warmth.',
    tracks: [
      { id: 'mw1', title: 'Alone But Not Alone', duration: '4:18', plays: '35M' },
      { id: 'mw2', title: 'I Already Have', duration: '5:02', plays: '18M' },
      { id: 'mw3', title: 'Draw Me Nearer', duration: '4:45', plays: '12M' }
    ]
  },
  {
    id: 'cup-of-joe-silakbo',
    title: 'Silakbo EP',
    artist: 'Cup of Joe',
    year: 2023,
    genre: 'Indie & Alternative',
    municipality: 'Baguio City, Benguet',
    coverUrl: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?q=80&w=800&auto=format&fit=crop',
    spineColor: '#6b21a8',
    spineTextColor: '#f3e8ff',
    cdDiscColor: '#c084fc',
    description: 'Baguio-formed indie folk band bringing mountain breeze acoustic warmth, soaring dual lead vocals, and viral love songs.',
    tracks: [
      { id: 'cj1', title: 'Tingin', duration: '4:08', plays: '145M' },
      { id: 'cj2', title: 'Estranghero', duration: '4:32', plays: '98M' },
      { id: 'cj3', title: 'Patutunguhan', duration: '3:50', plays: '64M' },
      { id: 'cj4', title: 'Manatili', duration: '4:15', plays: '52M' }
    ]
  }
];
