/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  X, 
  Play, 
  Pause,
  MapPin
} from 'lucide-react';
import { RegionData, Artist, Track, getArtistMunicipality } from '../data/philippineRegions';
import { ReflectiveCard } from './ReflectiveCard';

interface ArtistDetailModalProps {
  region: RegionData | null;
  initialArtistId?: string;
  onClose: () => void;
  onLocateArtist?: (artist: Artist, region: RegionData) => void;
}

export const ArtistDetailModal: React.FC<ArtistDetailModalProps> = ({
  region,
  initialArtistId,
  onClose,
  onLocateArtist
}) => {
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);

  const artist = useMemo(() => {
    if (!region) return null;
    return region.artists.find(a => a.id === initialArtistId) || region.artists[0];
  }, [region, initialArtistId]);

  if (!artist || !region) return null;

  const togglePlayTrack = (trackId: string) => {
    if (playingTrackId === trackId) {
      setPlayingTrackId(null);
    } else {
      setPlayingTrackId(trackId);
      try {
        const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AudioContextClass) {
          const ctx = new AudioContextClass();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(440, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.3);
          gain.gain.setValueAtTime(0.08, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.5);
        }
      } catch {
        // AudioContext fallback
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      <ReflectiveCard
        width="100%"
        height="auto"
        radius={24}
        tint="#ffffff"
        metalness={0.88}
        roughness={0.28}
        blurStrength={7}
        warp={0.5}
        warpScale={1}
        shine={1.25}
        bevel={4}
        glare={0.7}
        enableTilt={true}
        tiltStrength={11}
        theme="light"
        noPadding={true}
        overlayGlare={true}
        className="max-w-xl z-10 my-auto w-full transition-shadow duration-300 shadow-2xl"
      >
        <div className="relative w-full flex flex-col max-h-[85vh] h-[85vh] sm:h-auto min-h-[460px] text-slate-900 overflow-hidden rounded-[24px]">
          <div className="relative bg-gradient-to-br from-orange-500 via-orange-600 to-amber-500 p-4 sm:p-5 flex flex-col gap-3.5 shrink-0 shadow-lg text-white overflow-hidden">
            <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-white/10 blur-3xl pointer-events-none" />
            <div className="absolute right-1/3 -bottom-10 w-48 h-48 rounded-full bg-black/10 blur-2xl pointer-events-none" />

            <div className="relative z-10 flex items-start justify-between gap-4">
              <div 
                className={`flex flex-col gap-0.5 min-w-0 pr-2 ${onLocateArtist ? 'cursor-pointer group' : ''}`}
                onClick={() => {
                  if (onLocateArtist && artist) {
                    onLocateArtist(artist, region);
                    onClose();
                  }
                }}
              >
                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase font-black tracking-widest px-2.5 py-1 rounded-full bg-white text-orange-600 shadow-sm inline-flex items-center gap-1 group-hover:bg-orange-50 transition-colors">
                    <MapPin className="w-3 h-3 text-orange-600 shrink-0" />
                    Municipality
                  </span>
                </div>
                <h2 className="text-base sm:text-lg font-black tracking-tight font-display text-white truncate drop-shadow-xs mt-0.5 group-hover:text-orange-100 transition-colors">
                  {getArtistMunicipality(artist, region)}
                </h2>
              </div>

              <button
                onClick={onClose}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-white hover:bg-orange-50 text-orange-600 flex items-center justify-center transition-all shadow-sm shrink-0 hover:scale-105 active:scale-95"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative z-10 flex items-start sm:items-center gap-3.5 sm:gap-4">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden shrink-0 bg-slate-900/90 border-2 border-white/95 shadow-2xl flex items-center justify-center relative">
                <img
                  src={artist.avatar}
                  alt={artist.name}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col min-w-0 flex-1 justify-center">
                <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight font-display drop-shadow-sm">
                  {artist.name}
                </h3>
                <p className="text-xs sm:text-sm text-orange-50/95 italic font-medium leading-relaxed mt-1 line-clamp-3 sm:line-clamp-4 drop-shadow-xs">
                  "{artist.bio}"
                </p>
              </div>
            </div>
          </div>

          <div className="overflow-y-auto p-4 sm:p-5 flex flex-col gap-4 text-slate-800 bg-white flex-1 custom-orange-scroll">
            <div className="flex flex-col gap-2">
              <h4 className="text-xs uppercase font-extrabold tracking-wider text-orange-600">
                Key Milestones & Accolades
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {artist.accolades.map((acc, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs font-bold text-white bg-orange-500 px-3 py-2 rounded-xl border border-orange-600/80 shadow-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" />
                    <span className="line-clamp-1">{acc}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-0.5">
              <h4 className="text-xs uppercase font-extrabold tracking-wider text-orange-600">
                Top Discography Tracks
              </h4>

              <div className="flex flex-col gap-2">
                {artist.topTracks.map((track: Track) => {
                  const isPlaying = playingTrackId === track.id;
                  return (
                    <div
                      key={track.id}
                      className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
                        isPlaying
                          ? 'bg-orange-50 border-2 border-orange-500 shadow-md'
                          : 'bg-slate-50 border-slate-200/90 hover:border-orange-300 hover:bg-orange-50/40 shadow-xs'
                      }`}
                    >
                      <div className="flex items-center gap-3.5 flex-1 min-w-0">
                        <button
                          onClick={() => togglePlayTrack(track.id)}
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform hover:scale-105 shadow-sm ${
                            isPlaying
                              ? 'bg-orange-600 text-white animate-pulse'
                              : 'bg-orange-500 text-white hover:bg-orange-600'
                          }`}
                        >
                          {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                        </button>

                        <div className="flex flex-col min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-black text-slate-900 truncate">{track.title}</span>
                            <span className="text-[10px] text-slate-500 font-mono">({track.releaseYear})</span>
                          </div>
                          <span className="text-[11px] text-slate-600 font-medium truncate">
                            {track.audioSampleDescription}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </ReflectiveCard>
    </div>
  );
};
