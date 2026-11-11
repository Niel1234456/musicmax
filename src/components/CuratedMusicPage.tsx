import React, { useState, useRef } from 'react';
import { Heart, Plus, Check, Play, Pause, Music2, Sparkles, TrendingUp, TrendingDown, ChevronLeft, ChevronRight, Search } from 'lucide-react';

import singerPortraitImg from '../assets/images/artist_portrait_singer_1792548706409.jpg';
import indieBandImg from '../assets/images/artist_spotlight_indie_band_1792548706411.jpg';
import concertStageImg from '../assets/images/concert_stage_manila_1792548706976.jpg';

interface TrackItem {
  id: string;
  title: string;
  artist: string;
  duration: string;
  coverUrl: string;
  currentRank: number;
  lastWeekRank: number;
  weeklyStreams: string;
  trend: 'up' | 'down' | 'same';
  genre: 'pop' | 'ballad' | 'hip-hop' | 'rock' | 'indie';
}

const TOP_SONGS: TrackItem[] = [
  { id: 't1', title: 'Raining in Manila', artist: 'Lola Amour', duration: '3:45', coverUrl: indieBandImg, currentRank: 1, lastWeekRank: 1, weeklyStreams: '5.2M', trend: 'same', genre: 'indie' },
  { id: 't2', title: 'Pagsamo', artist: 'Arthur Nery', duration: '4:12', coverUrl: singerPortraitImg, currentRank: 2, lastWeekRank: 4, weeklyStreams: '4.9M', trend: 'up', genre: 'ballad' },
  { id: 't3', title: 'Uhaw (Tayong Dalawa)', artist: 'Dilaw', duration: '4:01', coverUrl: concertStageImg, currentRank: 3, lastWeekRank: 2, weeklyStreams: '4.6M', trend: 'down', genre: 'rock' },
  { id: 't4', title: 'Pasilyo', artist: 'SunKissed Lola', duration: '3:32', coverUrl: indieBandImg, currentRank: 4, lastWeekRank: 5, weeklyStreams: '4.1M', trend: 'up', genre: 'indie' },
  { id: 't5', title: 'Pantropiko', artist: 'BINI', duration: '3:15', coverUrl: singerPortraitImg, currentRank: 5, lastWeekRank: 3, weeklyStreams: '3.9M', trend: 'down', genre: 'pop' },
  { id: 't6', title: 'Ere', artist: 'Juan Karlos', duration: '4:50', coverUrl: concertStageImg, currentRank: 6, lastWeekRank: 8, weeklyStreams: '3.5M', trend: 'up', genre: 'ballad' },
  { id: 't7', title: 'Multo', artist: 'Cup of Joe', duration: '3:55', coverUrl: indieBandImg, currentRank: 7, lastWeekRank: 6, weeklyStreams: '3.2M', trend: 'down', genre: 'indie' },
  { id: 't8', title: 'Binhi', artist: 'Arthur Nery', duration: '3:50', coverUrl: singerPortraitImg, currentRank: 8, lastWeekRank: 10, weeklyStreams: '2.9M', trend: 'up', genre: 'ballad' },
  { id: 't9', title: 'Dilaw', artist: 'Maki', duration: '3:20', coverUrl: concertStageImg, currentRank: 9, lastWeekRank: 7, weeklyStreams: '2.6M', trend: 'down', genre: 'pop' },
  { id: 't10', title: 'Mabagal', artist: 'Daniel & Moira', duration: '4:10', coverUrl: indieBandImg, currentRank: 10, lastWeekRank: 9, weeklyStreams: '2.4M', trend: 'down', genre: 'ballad' },
];

export function CuratedMusicPage() {
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'song' | 'artist'>('song');
  const [activeGenre, setActiveGenre] = useState<'all' | 'pop' | 'ballad' | 'hip-hop' | 'rock' | 'indie'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: -280, behavior: 'smooth' });
  };

  const scrollRight = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: 280, behavior: 'smooth' });
  };

  const togglePlayTrack = (id: string) => {
    setPlayingTrackId(playingTrackId === id ? null : id);
  };

  const filteredSongs = TOP_SONGS.filter(track => 
    (activeGenre === 'all' || track.genre === activeGenre) &&
    (track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
     track.artist.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="w-full max-w-[1320px] mx-auto flex flex-col justify-start px-4 sm:px-8 pt-6 sm:pt-12 text-white select-none font-sans">
      
      <div className="w-full bg-white/10 backdrop-blur-2xl border border-white/30 shadow-[0_30px_70px_rgba(0,0,0,0.5)] rounded-[32px] p-6 sm:p-8 lg:p-10 flex flex-col gap-6">

        {/* 1. TOP BANNER CARD */}
        <div className="relative w-full rounded-2xl sm:rounded-3xl p-8 sm:p-10 lg:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col justify-center min-h-[220px] sm:min-h-[280px] border border-white/20">
          <img src={concertStageImg} alt="Live OPM Studio Landscape" className="absolute inset-0 w-full h-full object-cover object-center scale-105" />
          <div className="absolute inset-0 bg-gradient-to-r from-white/92 via-white/70 to-white/20 pointer-events-none" />
          <div className="relative z-10 max-w-xl">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-slate-950 font-display leading-tight mb-2 sm:mb-3 drop-shadow-[0_2px_8px_rgba(255,255,255,0.9)]">PULSO OPM SOUNDS</h2>
            <p className="text-xs sm:text-sm text-slate-900 font-semibold leading-relaxed line-clamp-2 max-w-md drop-shadow-[0_1px_6px_rgba(255,255,255,0.9)]">Enjoy vivid emotions with this stunning OPM music selection.</p>
          </div>
        </div>

        {/* 2. TOP SONGS SECTION */}
        <div className="flex flex-col">
          {/* Header Controls */}
          <div className="flex flex-col gap-4 mb-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              {/* Left Side: Tabs + Filters */}
              <div className="flex flex-wrap items-center gap-4">
                {/* Song/Artist Tabs */}
                <div className="flex items-center bg-white p-1 rounded-2xl shadow-md w-fit">
                  {(['song', 'artist'] as const).map(tab => (
                    <button key={tab} onClick={() => setActiveTab(tab)} className={`px-5 py-2 rounded-xl text-xs font-bold capitalize transition-all ${activeTab === tab ? 'bg-orange-600 text-white' : 'text-slate-900 hover:bg-slate-100'}`}>
                      {tab}
                    </button>
                  ))}
                </div>
                {/* Genre Filter */}
                <div className="flex items-center bg-white p-1 rounded-2xl shadow-md gap-1 w-fit">
                  {(['all', 'pop', 'ballad', 'hip-hop', 'rock', 'indie'] as const).map(genre => (
                    <button key={genre} onClick={() => setActiveGenre(genre)} className={`px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase transition-all ${activeGenre === genre ? 'bg-black text-white' : 'text-slate-900 hover:bg-slate-100'}`}>
                      {genre}
                    </button>
                  ))}
                </div>
              </div>

              {/* Right Side: Search Field */}
              <div className="flex-1 max-w-xs">
                <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search..." className="w-full px-4 py-2.5 bg-white text-slate-900 rounded-2xl text-xs placeholder-slate-500 shadow-md focus:outline-none" />
              </div>
            </div>
          </div>

          {/* Carousel */}
          <div ref={scrollRef} className="flex gap-4 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] snap-x snap-mandatory pb-4 pt-1 px-1">
            {filteredSongs.map((track) => {
              const isPlaying = playingTrackId === track.id;
              return (
                <div key={track.id} className="relative min-w-[220px] sm:min-w-[240px] max-w-[250px] h-[335px] snap-start rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between p-3.5 transition-all duration-300 hover:scale-[1.02] group shrink-0 border border-white/40">
                  <img src={track.coverUrl} alt={track.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-white/30 backdrop-blur-md border border-white/40" />
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="text-[10px] font-bold px-2.5 py-0.5 bg-slate-950 text-white rounded-full shadow-md">#{track.currentRank}</span>
                    <span className="text-[10px] font-mono px-2.5 py-0.5 bg-white/80 text-slate-950 font-semibold rounded-full shadow-sm">{track.duration}</span>
                  </div>
                  <div className="relative z-30 my-auto flex items-center justify-center -mb-9">
                    <div onClick={() => togglePlayTrack(track.id)} className="w-20 h-20 sm:w-22 sm:h-22 rounded-full border-3 border-white overflow-hidden shadow-2xl bg-white/60 backdrop-blur-md flex items-center justify-center cursor-pointer group/icon relative">
                      <img src={track.coverUrl} alt={track.title} className="w-full h-full object-cover group-hover/icon:scale-110 transition-transform" />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover/icon:opacity-100 transition-opacity">
                        {isPlaying ? <Pause className="w-7 h-7 text-white fill-white" /> : <Play className="w-7 h-7 text-white fill-white ml-0.5" />}
                      </div>
                    </div>
                  </div>
                  <div className="relative z-20 flex flex-col gap-2 bg-white/80 backdrop-blur-xl p-3 rounded-2xl border border-white/70 shadow-xl pt-7">
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-950 tracking-tight truncate">{activeTab === 'artist' ? track.artist : track.title}</h4>
                      <p className="text-[10px] sm:text-[11px] text-slate-800 font-semibold truncate mt-0.5">{activeTab === 'artist' ? `Top OPM Act · #${track.currentRank}` : track.artist}</p>
                    </div>
                    <div className="grid grid-cols-3 gap-1 py-1 px-2 bg-white/90 rounded-xl border border-white/85 text-center shadow-sm">
                      <div className="flex flex-col"><span className="text-[8px] text-slate-600 uppercase font-semibold mb-0.5">Rank</span><div className="flex items-center justify-center gap-0.5"><span className="text-[11px] font-extrabold text-slate-950 font-mono">#{track.currentRank}</span>{track.trend === 'up' ? <TrendingUp className="w-2.5 h-2.5 text-emerald-600" /> : track.trend === 'down' ? <TrendingDown className="w-2.5 h-2.5 text-rose-600" /> : <span className="text-[8px] text-slate-500">-</span>}</div></div>
                      <div className="flex flex-col border-x border-slate-300/70"><span className="text-[8px] text-slate-600 uppercase font-semibold mb-0.5">Last Wk</span><span className="text-[11px] font-extrabold text-slate-800 font-mono">#{track.lastWeekRank}</span></div>
                      <div className="flex flex-col"><span className="text-[8px] text-slate-600 uppercase font-semibold mb-0.5">Streams</span><span className="text-[10px] font-extrabold text-orange-600 font-mono mt-0.5">{track.weeklyStreams}</span></div>
                    </div>
                    <div className="pt-0.5"><button onClick={() => togglePlayTrack(track.id)} className={`w-full h-7 rounded-xl font-bold text-[10px] transition-all flex items-center justify-center gap-1.5 shadow-md ${isPlaying ? 'bg-orange-600 text-white shadow-orange-600/30' : 'bg-slate-950 hover:bg-slate-900 text-white'}`}>{isPlaying ? <><Pause className="w-3 h-3 fill-current" /><span>Pause</span></> : <><Play className="w-3 h-3 fill-current" /><span>Listen</span></>}</button></div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-4 mt-4 mb-2">
            <button onClick={scrollLeft} className="w-10 h-10 rounded-full bg-white text-slate-950 flex items-center justify-center shadow-lg cursor-pointer"><ChevronLeft className="w-6 h-6" /></button>
            <button onClick={scrollRight} className="w-10 h-10 rounded-full bg-white text-slate-950 flex items-center justify-center shadow-lg cursor-pointer"><ChevronRight className="w-6 h-6" /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
