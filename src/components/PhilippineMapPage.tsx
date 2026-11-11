/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { 
  APIProvider, 
  Map, 
  AdvancedMarker, 
  useMap 
} from '@vis.gl/react-google-maps';
import { 
  MapPin, 
  Music, 
  Compass, 
  ChevronRight, 
  X, 
  BookOpen
} from 'lucide-react';
import { 
  PHILIPPINE_REGIONS, 
  RegionData, 
  Artist,
  getAllArtistMarkers,
  getArtistMunicipality
} from '../data/philippineRegions';
import { ArtistDetailModal } from './ArtistDetailModal';

export type MapStyleOption = 'terrain' | 'roadmap' | 'hybrid';

interface CameraTarget {
  lat: number;
  lng: number;
  zoom?: number;
  timestamp?: number;
}

// Helper component to smoothly pan/zoom map to selected coordinates
const MapCameraController: React.FC<{ target: CameraTarget | null }> = ({ target }) => {
  const map = useMap();
  React.useEffect(() => {
    if (map && target) {
      map.panTo({ lat: target.lat, lng: target.lng });
      if (target.zoom !== undefined) {
        map.setZoom(target.zoom);
      }
    }
  }, [map, target]);
  return null;
};

// Helper controller to apply standard map styles (terrain, roadmap, hybrid)
const MapStyleController: React.FC<{ 
  mapStyle: MapStyleOption;
}> = ({ mapStyle }) => {
  const map = useMap();
  React.useEffect(() => {
    if (!map) return;
    try {
      map.setOptions({ styles: null });
      map.setMapTypeId(mapStyle);
    } catch (err) {
      console.warn('Error setting map style', err);
    }
  }, [map, mapStyle]);
  return null;
};

// Resilient pin avatar with fallback to artist initial if image fails or is loading
const ArtistPinAvatar: React.FC<{ name: string; avatar: string }> = ({ name, avatar }) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [avatar]);

  return (
    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden bg-slate-800 flex items-center justify-center">
      {!hasError && avatar ? (
        <img
          src={avatar}
          alt={name}
          className="w-full h-full object-cover rounded-full"
          onError={() => setHasError(true)}
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-500 to-orange-600 text-white font-black text-xs">
          {name.charAt(0)}
        </div>
      )}
    </div>
  );
};

interface PhilippineMapPageProps {
  onBackToHome?: () => void;
  isEmbedded?: boolean;
}

export const PhilippineMapPage: React.FC<PhilippineMapPageProps> = ({ onBackToHome, isEmbedded = false }) => {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || 'AIzaSyCu-3JxVWKptDGSYWTnV8cH4c-6xOhATY0';

  // Selection states for highlighting inside the Regional Music Directory
  const [selectedRegionId, setSelectedRegionId] = useState<string | null>(null);
  const [selectedArtistId, setSelectedArtistId] = useState<string | null>(null);

  // Audio track & artist detail modal
  const [audioDetailRegion, setAudioDetailRegion] = useState<RegionData | null>(null);
  const [audioDetailArtistId, setAudioDetailArtistId] = useState<string | undefined>(undefined);

  // Search & Filtering
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIsland, setSelectedIsland] = useState<'All' | 'Luzon' | 'Visayas' | 'Mindanao'>('All');

  // Camera control target & hover tracking
  const [cameraTarget, setCameraTarget] = useState<CameraTarget | null>(null);
  const [hoveredArtistId, setHoveredArtistId] = useState<string | null>(null);

  // Map layout style switcher (Default: Terrain)
  const [mapStyle, setMapStyle] = useState<MapStyleOption>('terrain');

  // Sidebar visibility
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Map interaction lock state
  const [isMapUnlocked, setIsMapUnlocked] = useState(false);

  // Filtered regions based on search & island group
  const filteredRegions = useMemo(() => {
    return PHILIPPINE_REGIONS.filter(region => {
      const matchesIsland = selectedIsland === 'All' || region.islandGroup === selectedIsland;
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchesIsland;

      const matchesRegionName = region.name.toLowerCase().includes(q);
      const matchesDescription = region.description.toLowerCase().includes(q);
      const matchesArtist = region.artists.some(a => 
        a.name.toLowerCase().includes(q) || 
        a.genre.toLowerCase().includes(q) ||
        a.hometown.toLowerCase().includes(q)
      );

      return matchesIsland && (matchesRegionName || matchesDescription || matchesArtist);
    });
  }, [selectedIsland, searchQuery]);

  // Generate individual location pin items for EVERY artist in each city
  const allArtistPins = useMemo(() => {
    return getAllArtistMarkers(filteredRegions);
  }, [filteredRegions]);

  // Handle clicking artist location pin
  const handlePinClick = useCallback((region: RegionData, artist: Artist, coords?: { lat: number; lng: number }) => {
    setSidebarOpen(true);
    setSelectedRegionId(region.id);
    setSelectedArtistId(artist.id);
    const targetCoords = coords || artist.coordinates || region.center;
    setCameraTarget({ lat: targetCoords.lat, lng: targetCoords.lng, zoom: 15.5, timestamp: Date.now() });
  }, []);

  // Zoom directly into artist coordinates
  const handleLocateArtist = useCallback((artist: Artist, region: RegionData) => {
    setIsMapUnlocked(true);
    setSelectedRegionId(region.id);
    setSelectedArtistId(artist.id);
    const targetCoords = artist.coordinates || region.center;
    setCameraTarget({
      lat: targetCoords.lat,
      lng: targetCoords.lng,
      zoom: 15.5,
      timestamp: Date.now()
    });
    setAudioDetailRegion(null);
  }, []);

  // Select artist from directory
  const handleSelectArtistFromDirectory = useCallback((region: RegionData, artist: Artist) => {
    if (selectedArtistId === artist.id) {
      setAudioDetailRegion(region);
      setAudioDetailArtistId(artist.id);
    } else {
      setSelectedRegionId(region.id);
      setSelectedArtistId(artist.id);
      const targetCoords = artist.coordinates || region.center;
      setCameraTarget({ lat: targetCoords.lat, lng: targetCoords.lng, zoom: 15.5, timestamp: Date.now() });
    }
  }, [selectedArtistId]);

  // Select city
  const handleSelectCity = useCallback((region: RegionData) => {
    setSelectedRegionId(region.id);
    setSelectedArtistId(region.artists[0]?.id || null);
    setCameraTarget({ lat: region.center.lat, lng: region.center.lng, zoom: 11 });
  }, []);

  // Reset to nationwide view
  const handleResetView = () => {
    setCameraTarget({ lat: 12.7000, lng: 122.0000, zoom: 6.8, timestamp: Date.now() });
  };

  // Jump to specific island groups
  const handleJumpToIsland = (island: 'Luzon' | 'Visayas' | 'Mindanao') => {
    if (island === 'Luzon') {
      setCameraTarget({ lat: 15.8000, lng: 121.0000, zoom: 7.2, timestamp: Date.now() });
    } else if (island === 'Visayas') {
      setCameraTarget({ lat: 10.7000, lng: 123.5000, zoom: 7.8, timestamp: Date.now() });
    } else if (island === 'Mindanao') {
      setCameraTarget({ lat: 7.8000, lng: 124.8000, zoom: 7.5, timestamp: Date.now() });
    }
  };

  return (
    <div className={`relative w-full ${isEmbedded ? 'h-screen' : 'h-[calc(100vh-68px)]'} min-h-[640px] bg-slate-900 text-slate-100 flex flex-col overflow-hidden transition-all duration-300`}>
      <style>{`
        .custom-orange-scroll::-webkit-scrollbar {
          width: 5px;
        }
        .custom-orange-scroll::-webkit-scrollbar-track {
          background: #0f172a;
        }
        .custom-orange-scroll::-webkit-scrollbar-thumb {
          background: #f97316;
          border-radius: 4px;
        }
      `}</style>

      {/* Main Map Viewport */}
      <div className="relative flex-1 w-full h-full overflow-hidden">
        
        {/* Floating Top Controls Overlay: Style Switcher + Island Jump */}
        <div className="absolute top-4 right-4 z-10 flex flex-wrap sm:flex-nowrap items-center justify-end gap-2 max-w-[calc(100vw-2rem)]">
          
          {/* Map Layout Style Switcher */}
          <div className="flex items-center bg-white/95 backdrop-blur-md border border-white/90 p-1 rounded-2xl shadow-xl shadow-slate-900/10 gap-1">
            <button
              onClick={() => setMapStyle('terrain')}
              style={{
                backgroundColor: mapStyle === 'terrain' ? '#ea580c' : '#ffffff',
                color: mapStyle === 'terrain' ? '#ffffff' : '#334155'
              }}
              className="px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-xs"
              title="Topographic Terrain Layout (Default)"
            >
              Terrain
            </button>

            <button
              onClick={() => setMapStyle('roadmap')}
              style={{
                backgroundColor: mapStyle === 'roadmap' ? '#ea580c' : '#ffffff',
                color: mapStyle === 'roadmap' ? '#ffffff' : '#334155'
              }}
              className="px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-xs"
              title="Standard Roadmap Layout"
            >
              Roadmap
            </button>

            <button
              onClick={() => setMapStyle('hybrid')}
              style={{
                backgroundColor: mapStyle === 'hybrid' ? '#ea580c' : '#ffffff',
                color: mapStyle === 'hybrid' ? '#ffffff' : '#334155'
              }}
              className="px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-xs"
              title="Satellite Earth Hybrid Layout"
            >
              Satellite
            </button>
          </div>

          {/* Floating Island Group Quick-Jump Navigator & Reset View */}
          <div className="flex items-center gap-1 bg-white/75 backdrop-blur-md border border-white/60 p-1 rounded-2xl shadow-xl shadow-slate-900/10">
            <span className="text-[10px] font-extrabold text-slate-600 uppercase tracking-wider px-2">Jump:</span>
            {(['Luzon', 'Visayas', 'Mindanao'] as const).map(island => (
              <button
                key={island}
                onClick={() => handleJumpToIsland(island)}
                className="px-2.5 py-1 text-xs font-semibold rounded-xl bg-white/80 hover:bg-orange-500 text-slate-800 hover:text-white border border-slate-200/80 hover:border-orange-500 transition-all shadow-2xs cursor-pointer"
              >
                {island}
              </button>
            ))}
            <div className="w-px h-4 bg-slate-300 mx-0.5" />
            <button
              onClick={handleResetView}
              className="px-2.5 py-1 text-xs font-bold rounded-xl bg-orange-500 hover:bg-orange-600 text-white transition-all shadow-xs flex items-center gap-1 cursor-pointer"
              title="Reset view to whole Philippines"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Full Interactive Google Map Container */}
        <div className="absolute inset-0 w-full h-full bg-slate-900">
          <APIProvider apiKey={apiKey}>
            <Map
              key={mapStyle}
              defaultCenter={{ lat: 12.2000, lng: 117.8000 }}
              defaultZoom={6.0}
              minZoom={5.0}
              maxZoom={20}
              gestureHandling={isMapUnlocked ? "greedy" : "none"}
              mapTypeId={mapStyle}
              mapId="TUNOG_PINAS_ORIGINAL_MAP"
              internalUsageAttributionIds={["gmp_mcp_codeassist_v1_aistudio"]}
              disableDefaultUI={true}
              zoomControl={false}
              mapTypeControl={false}
              streetViewControl={false}
              fullscreenControl={false}
              className="w-full h-full"
            >
              <MapCameraController target={cameraTarget} />
              <MapStyleController mapStyle={mapStyle} />

              {/* ARTIST HOMETOWN LOCATION PINS */}
              {allArtistPins.map(({ artist, region, coordinates }) => {
                const isHovered = hoveredArtistId === artist.id;
                const isSelected = selectedArtistId === artist.id;

                return (
                  <AdvancedMarker
                    key={`artist-${region.id}-${artist.id}`}
                    position={coordinates}
                    onClick={() => {
                      if (!isMapUnlocked) return;
                      handlePinClick(region, artist, coordinates);
                    }}
                    zIndex={isHovered ? 100 : isSelected ? 90 : 10}
                  >
                    <div 
                      onMouseEnter={() => isMapUnlocked && setHoveredArtistId(artist.id)}
                      onMouseLeave={() => isMapUnlocked && setHoveredArtistId(null)}
                      className={`group select-none flex flex-col items-center ${isMapUnlocked ? 'cursor-pointer' : 'cursor-default'}`}
                    >
                      <div className="relative flex flex-col items-center">
                        {(isHovered || isSelected) && isMapUnlocked && (
                          <div className="absolute -top-8 px-2.5 py-0.5 rounded-lg bg-slate-950/95 backdrop-blur-md border border-orange-500/50 shadow-xl text-white text-[11px] font-bold whitespace-nowrap z-30 pointer-events-none animate-in fade-in zoom-in-95 duration-150 flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
                            <span>{artist.name}</span>
                          </div>
                        )}

                        {isHovered && isMapUnlocked && (
                          <div className="absolute -inset-1.5 rounded-full bg-orange-500/40 animate-ping pointer-events-none" />
                        )}

                        <div className={`relative p-[2.5px] rounded-full bg-gradient-to-br from-amber-400 via-orange-500 to-orange-600 shadow-xl border-2 border-white flex items-center justify-center transform transition-all duration-200 ${
                          isSelected ? 'ring-4 ring-orange-400 scale-125 shadow-orange-500/60 z-20' : isMapUnlocked ? 'group-hover:scale-120' : ''
                        }`}>
                          <ArtistPinAvatar name={artist.name} avatar={artist.avatar} />
                        </div>

                        <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-orange-600 -mt-0.5 drop-shadow-md" />
                        <div className="w-3.5 h-1 bg-black/60 rounded-full blur-[1px] mt-0.5" />
                      </div>
                    </div>
                  </AdvancedMarker>
                );
              })}
            </Map>
          </APIProvider>

          {/* Locked Map Overlay */}
          {!isMapUnlocked && (
            <div className="absolute inset-0 z-10 bg-slate-950/20 backdrop-blur-[1px] cursor-default" />
          )}
        </div>

        {/* Left Half White Glassmorphism Panel (Initial Map Locked View) */}
        {!isMapUnlocked && (
          <div className="absolute top-0 left-0 bottom-0 z-30 w-full md:w-1/2 bg-white/30 backdrop-blur-xl border-r border-white/50 ring-1 ring-inset ring-white/30 p-6 sm:p-10 md:p-12 shadow-[0_8px_32px_0_rgba(15,23,42,0.12)] flex flex-col justify-center items-start gap-6 text-slate-900 transition-all duration-300 overflow-y-auto">
            <div>
              <span className="text-xs sm:text-sm font-black uppercase tracking-widest text-orange-600 bg-white/80 px-3.5 py-1 rounded-full border border-white/80 backdrop-blur-md shadow-xs">
                TUNOG PINAS REGIONAL MUSIC MAP
              </span>
            </div>

            <div className="flex flex-col gap-3 max-w-xl">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-display tracking-tight text-slate-950 leading-tight">
                Philippine Regional Artist Hometown Map
              </h2>
              <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
                Locate exact artist hometowns, birthplaces, and municipal origins across Luzon, Visayas, and Mindanao. Discover the roots of your favorite Filipino solo artists and bands.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={() => {
                  setIsMapUnlocked(true);
                  setSidebarOpen(true);
                  setCameraTarget({ lat: 12.7000, lng: 122.0000, zoom: 6.8 });
                }}
                className="inline-flex w-auto items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 via-orange-500 to-amber-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-black text-sm sm:text-base tracking-wide shadow-xl shadow-orange-950/20 hover:scale-[1.03] active:scale-[0.98] transition-all group cursor-pointer border border-white/60 shrink-0"
              >
                <Compass className="w-4 h-4 sm:w-5 sm:h-5 text-slate-950 group-hover:rotate-45 transition-transform" />
                <span>Explore Interactive Map</span>
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-slate-950 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        )}

        {/* Quick Re-open Directory Button */}
        {isMapUnlocked && !sidebarOpen && (
          <button
            onClick={() => setSidebarOpen(true)}
            className="absolute top-4 left-4 z-20 px-4 py-2.5 rounded-2xl bg-slate-950/90 backdrop-blur-md border border-orange-500/40 text-white text-xs font-bold shadow-xl flex items-center gap-2 hover:bg-slate-900 hover:border-orange-400 transition-all cursor-pointer"
          >
            <Compass className="w-4 h-4 text-orange-400" />
            <span>Open Regional Directory</span>
          </button>
        )}

        {/* Floating Quick Explorer Sidebar */}
        <div 
          className={`absolute top-4 left-4 bottom-4 z-20 w-80 sm:w-96 bg-[#e0f2fe]/90 backdrop-blur-2xl border border-white/90 rounded-3xl shadow-2xl shadow-slate-900/20 flex flex-col transition-all duration-300 overflow-hidden text-slate-900 ${
            sidebarOpen ? 'translate-x-0 opacity-100 pointer-events-auto' : '-translate-x-[120%] opacity-0 pointer-events-none'
          }`}
        >
          {/* Sidebar Header */}
          <div className="p-4 border-b border-slate-200/60 flex flex-col gap-3 shrink-0 bg-white/40 backdrop-blur-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 shrink-0">
                  <Compass className="w-3.5 h-3.5" />
                </div>
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-900">
                  Philippine Music Directory
                </h3>
              </div>

              <button
                onClick={() => setSidebarOpen(false)}
                className="w-7 h-7 rounded-full bg-white/80 hover:bg-white text-slate-600 hover:text-slate-900 flex items-center justify-center transition-colors border border-slate-200/80 shadow-sm cursor-pointer"
                title="Close Directory"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Island Group Filter Buttons */}
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-none text-[11px] pt-1">
              {(['All', 'Luzon', 'Visayas', 'Mindanao'] as const).map(island => (
                <button
                  key={island}
                  onClick={() => setSelectedIsland(island)}
                  className={`px-3.5 py-1.5 rounded-xl font-bold transition-all whitespace-nowrap cursor-pointer ${
                    selectedIsland === island
                      ? 'bg-orange-500 text-white shadow-md font-extrabold'
                      : 'bg-white/80 hover:bg-white text-slate-800 border border-slate-200/60'
                  }`}
                >
                  {island}
                </button>
              ))}
            </div>
          </div>

          {/* Directory Content List */}
          <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2.5 custom-orange-scroll">
            {filteredRegions.length === 0 ? (
              <div className="text-center py-12 px-4 text-slate-600 flex flex-col items-center gap-2">
                <Music className="w-8 h-8 text-slate-400" />
                <p className="text-xs font-medium">No artists or cities match your query.</p>
                <button
                  onClick={() => { setSearchQuery(''); setSelectedIsland('All'); }}
                  className="text-xs text-orange-600 underline font-semibold mt-1 cursor-pointer"
                >
                  Reset search filter
                </button>
              </div>
            ) : (
              filteredRegions.map((region) => {
                const isRegionSelected = selectedRegionId === region.id;
                return (
                  <div
                    key={region.id}
                    className={`group p-3 rounded-2xl border transition-all flex flex-col gap-2.5 backdrop-blur-md ${
                      isRegionSelected
                        ? 'bg-white/80 border-2 border-orange-400 shadow-md'
                        : 'bg-white/70 border border-orange-300/80 hover:border-orange-400 hover:bg-white/90 shadow-sm'
                    }`}
                  >
                    <div 
                      onClick={() => handleSelectCity(region)}
                      className="flex items-center justify-between cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-lg bg-orange-500 text-white shadow-sm">
                          {region.islandGroup}
                        </span>
                        <h4 className="text-xs font-extrabold text-orange-600 group-hover:text-orange-700 transition-colors">
                          {region.name}
                        </h4>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5 pt-1 border-t border-slate-200/60">
                      {region.artists.map((artist) => {
                        const isArtistActive = selectedArtistId === artist.id;
                        return (
                          <button
                            key={artist.id}
                            id={`artist-item-${artist.id}`}
                            onClick={() => handleSelectArtistFromDirectory(region, artist)}
                            className={`flex items-center justify-between p-2.5 rounded-xl transition-all text-left group/artist cursor-pointer ${
                              isArtistActive
                                ? 'bg-orange-500 border-2 border-orange-600 text-white shadow-md font-black'
                                : 'bg-white/80 hover:bg-white text-slate-900 border border-slate-100/80'
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0 pr-2">
                              <div className="w-7 h-7 rounded-full overflow-hidden shrink-0 bg-slate-800 border border-orange-200/80 shadow-xs flex items-center justify-center">
                                <img
                                  src={artist.avatar}
                                  alt={artist.name}
                                  loading="lazy"
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover rounded-full"
                                  onError={(e) => {
                                    (e.currentTarget as HTMLElement).style.display = 'none';
                                  }}
                                />
                              </div>
                              <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                                <span className={`text-xs font-bold ${isArtistActive ? 'text-white font-black' : 'text-slate-900 group-hover/artist:text-orange-900'}`}>
                                  {artist.name}
                                </span>
                                <span 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleLocateArtist(artist, region);
                                  }}
                                  title="Zoom in on map"
                                  className={`text-[10px] font-semibold px-1.5 py-0.5 rounded cursor-pointer hover:scale-105 transition-transform flex items-center gap-0.5 ${
                                    isArtistActive 
                                      ? 'bg-orange-600/90 text-orange-100 border border-orange-400/60 font-bold' 
                                      : 'bg-orange-50 text-orange-700 border border-orange-200/60 hover:bg-orange-100'
                                  }`}
                                >
                                  <MapPin className="w-2.5 h-2.5 shrink-0" />
                                  <span>{getArtistMunicipality(artist, region)}</span>
                                </span>
                              </div>
                            </div>

                            {isArtistActive ? (
                              <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-lg text-orange-600 bg-white font-extrabold shadow-xs hover:bg-orange-50 shrink-0">
                                <BookOpen className="w-2.5 h-2.5" />
                                <span>Read</span>
                              </span>
                            ) : (
                              <span 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleLocateArtist(artist, region);
                                }}
                                className="p-1 text-orange-500 hover:text-orange-600 hover:scale-125 transition-transform shrink-0 flex items-center justify-center bg-transparent border-0 cursor-pointer"
                                title="Zoom to location on map"
                              >
                                <MapPin className="w-4 h-4 fill-orange-500 text-orange-500" />
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })
            )}

          </div>

          {/* Sidebar Footer Hint */}
          <div className="p-3 bg-[#fdecdb] border-t border-orange-200/90 text-[10px] text-slate-600 flex items-center justify-between shrink-0 font-bold">
            <span>Powered by Google Maps Platform</span>
            <span className="text-orange-600 font-extrabold">Tunog Pinas 2026</span>
          </div>
        </div>

        {/* Bottom Floating Legend & Guidance Card */}
        <div className="hidden md:flex absolute bottom-4 right-4 z-10 bg-white/80 backdrop-blur-md border border-white/60 px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-3 text-xs text-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-orange-500 flex items-center justify-center shadow-xs">
              <MapPin className="w-2.5 h-2.5 text-white fill-white" />
            </div>
            <span className="font-bold text-slate-900">Orange Pin:</span>
            <span className="text-slate-600">Artist Hometown</span>
          </div>
        </div>
      </div>

      {/* Pop-up Modal showing details of the selected artist */}
      <ArtistDetailModal
        region={audioDetailRegion}
        initialArtistId={audioDetailArtistId}
        onClose={() => setAudioDetailRegion(null)}
        onLocateArtist={handleLocateArtist}
      />
    </div>
  );
};

export default PhilippineMapPage;
