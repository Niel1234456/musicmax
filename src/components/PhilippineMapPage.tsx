/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useCallback, useMemo } from 'react';
import { 
  APIProvider, 
  Map, 
  AdvancedMarker,
  useMap 
} from '@vis.gl/react-google-maps';
import { 
  Music, 
  Compass, 
  ChevronRight, 
  X, 
  MapPin,
  Search,
  Filter,
  Users,
  User,
  Sparkles,
  Info
} from 'lucide-react';
import { 
  OPM_PERFORMING_ARTISTS, 
  OPMArtistData, 
  getPerformancePinList,
  CITY_COORDINATES
} from '../data/opmPerformanceCities';
import { getArtistAvatar } from '../utils/artistAvatars';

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

interface PhilippineMapPageProps {
  onBackToHome?: () => void;
  isEmbedded?: boolean;
}

export const PhilippineMapPage: React.FC<PhilippineMapPageProps> = ({ isEmbedded = false }) => {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || 'AIzaSyCu-3JxVWKptDGSYWTnV8cH4c-6xOhATY0';

  // Selected artist filter ('ALL' or specific artist id like 'bini', 'sb19')
  const [selectedArtistId, setSelectedArtistId] = useState<string>('ALL');
  
  // Artist type filter
  const [artistTypeFilter, setArtistTypeFilter] = useState<'ALL' | 'Group' | 'Solo'>('ALL');

  // Search query for sidebar directory
  const [searchQuery, setSearchQuery] = useState('');
  
  // Island filter
  const [selectedIsland, setSelectedIsland] = useState<'ALL' | 'Metro Manila' | 'Luzon' | 'Visayas' | 'Mindanao'>('ALL');

  // Active performance pin clicked on map
  const [activePinCity, setActivePinCity] = useState<{
    cityName: string;
    regionGroup: string;
    artists: string[];
    artistDetails: Array<{ id: string; name: string; type: 'Group' | 'Solo'; avatar: string }>;
    primaryAvatar: string;
    coords: { lat: number; lng: number };
  } | null>(null);

  // Hover state for map pin
  const [hoveredPinId, setHoveredPinId] = useState<string | null>(null);

  // Camera control target
  const [cameraTarget, setCameraTarget] = useState<CameraTarget | null>(null);

  // Map style (Default: Terrain)
  const [mapStyle, setMapStyle] = useState<MapStyleOption>('terrain');

  // Sidebar visibility (initially closed while hero overlay is active)
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Retained Hero Overview Glassmorphism overlay state (as referenced in image_182fff40.png)
  const [showHeroOverlay, setShowHeroOverlay] = useState(true);

  // Map unlock state
  const [isMapUnlocked, setIsMapUnlocked] = useState(true);

  // Selected Artist Data object
  const activeArtistObj = useMemo(() => {
    if (selectedArtistId === 'ALL') return null;
    return OPM_PERFORMING_ARTISTS.find(a => a.id === selectedArtistId) || null;
  }, [selectedArtistId]);

  // Filtered Artists for Sidebar
  const filteredArtists = useMemo(() => {
    return OPM_PERFORMING_ARTISTS.filter(artist => {
      const matchesType = artistTypeFilter === 'ALL' || artist.type === artistTypeFilter;
      const q = searchQuery.toLowerCase().trim();
      
      const matchesName = !q || artist.name.toLowerCase().includes(q);
      const matchesCity = !q || [
        ...artist.metroManila,
        ...artist.luzon,
        ...artist.visayas,
        ...artist.mindanao
      ].some(c => c.toLowerCase().includes(q));

      const matchesRegion = selectedIsland === 'ALL' || (
        (selectedIsland === 'Metro Manila' && artist.metroManila.length > 0) ||
        (selectedIsland === 'Luzon' && artist.luzon.length > 0) ||
        (selectedIsland === 'Visayas' && artist.visayas.length > 0) ||
        (selectedIsland === 'Mindanao' && artist.mindanao.length > 0)
      );

      return matchesType && matchesRegion && (matchesName || matchesCity);
    });
  }, [artistTypeFilter, searchQuery, selectedIsland]);

  // Performance Pins list to render on Google Map
  const performancePins = useMemo(() => {
    const rawPins = getPerformancePinList(selectedArtistId);
    
    // Apply region filter if active
    let pins = rawPins;
    if (selectedIsland !== 'ALL') {
      pins = pins.filter(p => p.regionGroup === selectedIsland);
    }
    if (artistTypeFilter !== 'ALL') {
      pins = pins.filter(p => p.artistType === artistTypeFilter);
    }

    // Group pins by unique city so multiple artists in same city share one map marker
    const cityMap: Record<string, {
      cityName: string;
      regionGroup: 'Metro Manila' | 'Luzon' | 'Visayas' | 'Mindanao';
      coords: { lat: number; lng: number };
      artists: string[];
      artistDetails: Array<{ id: string; name: string; type: 'Group' | 'Solo'; avatar: string }>;
      primaryAvatar: string;
    }> = {};

    pins.forEach(pin => {
      const avatar = getArtistAvatar(pin.artistId, pin.artistName, pin.artistType);
      if (!cityMap[pin.cityName]) {
        cityMap[pin.cityName] = {
          cityName: pin.cityName,
          regionGroup: pin.regionGroup,
          coords: pin.coords,
          artists: [pin.artistName],
          artistDetails: [{ id: pin.artistId, name: pin.artistName, type: pin.artistType, avatar }],
          primaryAvatar: avatar
        };
      } else if (!cityMap[pin.cityName].artists.includes(pin.artistName)) {
        cityMap[pin.cityName].artists.push(pin.artistName);
        cityMap[pin.cityName].artistDetails.push({ id: pin.artistId, name: pin.artistName, type: pin.artistType, avatar });
      }
    });

    return Object.values(cityMap);
  }, [selectedArtistId, selectedIsland, artistTypeFilter]);

  // Handle clicking an artist in sidebar
  const handleSelectArtist = useCallback((artist: OPMArtistData) => {
    setSelectedArtistId(artist.id);
    setActivePinCity(null);

    // Find first available city coordinates to pan camera
    const allCities = [
      ...artist.metroManila,
      ...artist.luzon,
      ...artist.visayas,
      ...artist.mindanao
    ];
    
    if (allCities.length > 0) {
      const firstCity = allCities[0];
      const coords = CITY_COORDINATES[firstCity];
      if (coords) {
        setCameraTarget({
          lat: coords.lat,
          lng: coords.lng,
          zoom: 8.5,
          timestamp: Date.now()
        });
      }
    }
  }, []);

  // Handle Explore Interactive Map: dismiss overlay, pan center to Philippines, and zoom in slightly
  const handleExploreInteractiveMap = useCallback(() => {
    setShowHeroOverlay(false);
    setSidebarOpen(true);
    // Smoothly pan camera to center of Philippines and zoom in
    setCameraTarget({
      lat: 12.8000,
      lng: 122.0000,
      zoom: 6.8,
      timestamp: Date.now()
    });
  }, []);

  // Handle toggling Hometown Map overview
  const handleToggleHometownMap = useCallback(() => {
    setShowHeroOverlay(prev => {
      const next = !prev;
      if (next) {
        setSidebarOpen(false);
        // Shift map camera west so the Philippines is positioned cleanly on the right half, slightly zoomed in
        setCameraTarget({
          lat: 12.6000,
          lng: 114.2000,
          zoom: 6.2,
          timestamp: Date.now()
        });
      } else {
        setSidebarOpen(true);
        setCameraTarget({
          lat: 12.8000,
          lng: 122.0000,
          zoom: 6.8,
          timestamp: Date.now()
        });
      }
      return next;
    });
  }, []);

  // Handle Reset View
  const handleResetView = () => {
    setSelectedArtistId('ALL');
    setSelectedIsland('ALL');
    setArtistTypeFilter('ALL');
    setActivePinCity(null);
    if (showHeroOverlay) {
      setCameraTarget({ lat: 12.6000, lng: 114.2000, zoom: 6.2, timestamp: Date.now() });
    } else {
      setCameraTarget({ lat: 12.8000, lng: 122.0000, zoom: 6.8, timestamp: Date.now() });
    }
  };

  // Jump to specific island
  const handleJumpToIsland = (region: 'Luzon' | 'Visayas' | 'Mindanao' | 'Metro Manila') => {
    setSelectedIsland(region);
    if (region === 'Metro Manila') {
      setCameraTarget({ lat: 14.5800, lng: 121.0200, zoom: 11.2, timestamp: Date.now() });
    } else if (region === 'Luzon') {
      setCameraTarget({ lat: 15.8000, lng: 121.0000, zoom: 7.2, timestamp: Date.now() });
    } else if (region === 'Visayas') {
      setCameraTarget({ lat: 10.7000, lng: 123.5000, zoom: 7.8, timestamp: Date.now() });
    } else if (region === 'Mindanao') {
      setCameraTarget({ lat: 7.8000, lng: 124.8000, zoom: 7.5, timestamp: Date.now() });
    }
  };

  return (
    <div className={`relative w-full max-w-full ${isEmbedded ? 'h-screen' : 'h-[calc(100vh-68px)]'} min-h-[640px] bg-slate-950 text-slate-100 flex flex-col overflow-hidden transition-all duration-300`}>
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
        
        {/* Top Controls Bar - Disabled and unclickable until user clicks Explore Interactive Map */}
        <div className={`absolute top-4 right-4 z-20 flex flex-wrap items-center justify-end gap-2 max-w-[calc(100vw-2rem)] transition-all duration-300 ${
          showHeroOverlay
            ? 'pointer-events-none opacity-40 select-none grayscale cursor-not-allowed'
            : 'pointer-events-auto opacity-100 select-auto'
        }`}>
          
          {/* Active Artist Quick Indicator */}
          {activeArtistObj && (
            <div className="flex flex-col gap-1 bg-gradient-to-r from-orange-500 to-amber-500 text-white px-3 py-1.5 rounded-2xl shadow-xl text-xs max-w-sm">
              <div className="flex items-center justify-between gap-2 font-bold">
                <div className="flex items-center gap-2 truncate">
                  <div className="w-5 h-5 rounded-full overflow-hidden border border-white/80 shrink-0 bg-slate-950 shadow-xs">
                    <img 
                      src={getArtistAvatar(activeArtistObj.id, activeArtistObj.name, activeArtistObj.type)} 
                      alt={activeArtistObj.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="truncate">{activeArtistObj.name} ({activeArtistObj.totalPerformances} cities)</span>
                </div>
                <button 
                  onClick={() => setSelectedArtistId('ALL')}
                  className="p-0.5 rounded-full hover:bg-white/20 transition-colors shrink-0"
                  title="Show all artists"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              {activeArtistObj.notes && (
                <div className="text-[10px] text-amber-100/90 font-medium italic border-t border-white/20 pt-1 leading-snug">
                  Note: {activeArtistObj.notes}
                </div>
              )}
            </div>
          )}

          {/* Map Layout Style Switcher */}
          <div className="flex items-center bg-white/95 backdrop-blur-md border border-white/90 p-1 rounded-2xl shadow-xl gap-1">
            <button
              onClick={() => setMapStyle('terrain')}
              style={{
                backgroundColor: mapStyle === 'terrain' ? '#ea580c' : '#ffffff',
                color: mapStyle === 'terrain' ? '#ffffff' : '#334155'
              }}
              className="px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-xs"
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
            >
              Satellite
            </button>
          </div>

          {/* Region Jump Navigator */}
          <div className="flex items-center gap-1 bg-white/85 backdrop-blur-md border border-white/70 p-1 rounded-2xl shadow-xl">
            <span className="text-[10px] font-black text-slate-700 uppercase tracking-wider px-2">JUMP:</span>
            {(['Luzon', 'Visayas', 'Mindanao'] as const).map(reg => (
              <button
                key={reg}
                onClick={() => handleJumpToIsland(reg)}
                className={`px-2.5 py-1 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                  selectedIsland === reg 
                    ? 'bg-orange-500 text-white shadow-sm' 
                    : 'bg-white/80 hover:bg-orange-50 text-slate-800 hover:text-orange-600'
                }`}
              >
                {reg}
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

          {/* Hometown Map Info Button to toggle/reopen the reference hero panel */}
          <button
            onClick={handleToggleHometownMap}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer shadow-xl flex items-center gap-1.5 backdrop-blur-md ${
              showHeroOverlay
                ? 'bg-orange-500 text-white shadow-orange-500/30'
                : 'bg-white/95 hover:bg-white text-slate-800 hover:text-orange-600 border border-white/90'
            }`}
            title="Toggle Hometown Map Overview Card"
          >
            <Compass className="w-3.5 h-3.5 text-orange-500" />
            <span>Hometown Map</span>
          </button>
        </div>

        {/* Full Interactive Google Map Container */}
        <div className={`absolute inset-0 w-full h-full bg-slate-900 transition-all duration-700 ease-out ${
          showHeroOverlay ? 'filter blur-[2px] scale-[1.01] pointer-events-none' : 'filter-none pointer-events-auto'
        }`}>
          <APIProvider apiKey={apiKey}>
            <Map
              key={mapStyle}
              defaultCenter={{ lat: 12.6000, lng: 114.2000 }}
              defaultZoom={6.2}
              minZoom={5.0}
              maxZoom={20}
              gestureHandling={showHeroOverlay ? "none" : (isMapUnlocked ? "greedy" : "none")}
              mapTypeId={mapStyle}
              mapId="TUNOG_PINAS_PERFORMANCE_MAP"
              internalUsageAttributionIds={["gmp_mcp_codeassist_v1_aistudio"]}
              disableDefaultUI={true}
              className="w-full h-full"
            >
              <MapCameraController target={cameraTarget} />
              <MapStyleController mapStyle={mapStyle} />

              {/* OPM ARTIST PERFORMANCE LOCATION PINS */}
              {performancePins.map((pin) => {
                const isHovered = hoveredPinId === pin.cityName;
                const isSelected = activePinCity?.cityName === pin.cityName;

                return (
                  <AdvancedMarker
                    key={`perf-pin-${pin.cityName}`}
                    position={pin.coords}
                    onClick={() => {
                      setActivePinCity(pin);
                      setCameraTarget({
                        lat: pin.coords.lat,
                        lng: pin.coords.lng,
                        zoom: 12,
                        timestamp: Date.now()
                      });
                    }}
                    zIndex={isSelected ? 100 : isHovered ? 90 : 10}
                  >
                    <div 
                      onMouseEnter={() => setHoveredPinId(pin.cityName)}
                      onMouseLeave={() => setHoveredPinId(null)}
                      className="group select-none flex flex-col items-center cursor-pointer transform transition-all duration-200 hover:scale-110"
                    >
                      <div className="relative flex flex-col items-center">
                        
                        {/* Hover Tooltip Label */}
                        {(isHovered || isSelected) && (
                          <div className="absolute -top-10 px-3 py-1 rounded-xl bg-slate-950/95 backdrop-blur-md border border-orange-500/60 shadow-2xl text-white text-[11px] font-extrabold whitespace-nowrap z-40 pointer-events-none animate-in fade-in zoom-in-95 duration-150 flex items-center gap-1.5">
                            <MapPin className="w-3 h-3 text-orange-400 fill-orange-400" />
                            <span>{pin.cityName}</span>
                            <span className="px-1.5 py-0.2 rounded bg-orange-500 text-[9px] font-black uppercase text-slate-950">
                              {pin.artists.length} {pin.artists.length === 1 ? 'Artist' : 'Artists'}
                            </span>
                          </div>
                        )}

                        {/* Outer Glow Ring */}
                        <div className={`p-1 rounded-full shadow-2xl border-2 border-white flex items-center justify-center transition-all ${
                          isSelected 
                            ? 'bg-gradient-to-br from-amber-400 to-orange-600 ring-4 ring-orange-400 scale-125 z-50' 
                            : 'bg-gradient-to-br from-amber-500 via-orange-500 to-orange-600 group-hover:ring-2 group-hover:ring-amber-300'
                        }`}>
                          <div className="relative w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-slate-950 overflow-hidden shrink-0 border border-white/80 shadow-md flex items-center justify-center">
                            <img 
                              src={pin.primaryAvatar} 
                              alt={pin.artists[0]} 
                              className="w-full h-full object-cover rounded-full"
                              loading="lazy"
                            />
                            {pin.artists.length > 1 && (
                              <span className="absolute -bottom-0.5 -right-0.5 px-1 py-0.2 rounded-full bg-orange-600 border border-white text-white text-[8px] font-black shadow-md leading-none">
                                +{pin.artists.length}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Pin Pointer Stem */}
                        <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-orange-600 -mt-0.5 drop-shadow-md" />
                        <div className="w-3.5 h-1 bg-black/60 rounded-full blur-[1px] mt-0.5" />
                      </div>
                    </div>
                  </AdvancedMarker>
                );
              })}
            </Map>
          </APIProvider>

          {/* Active Performance Pin Detail Popup Card */}
          {activePinCity && (
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-30 w-11/12 max-w-lg bg-slate-950/95 backdrop-blur-xl border-2 border-orange-500/80 p-4 sm:p-5 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] text-white animate-in slide-in-from-bottom-5 duration-200">
              <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-3 mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center text-slate-950 font-black shadow-md shrink-0">
                    <MapPin className="w-5 h-5 fill-slate-950" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base sm:text-lg font-black text-white leading-tight">
                        {activePinCity.cityName}
                      </h3>
                      <span className="px-2 py-0.5 rounded-full bg-orange-500/20 border border-orange-500/50 text-orange-400 font-extrabold text-[10px] uppercase">
                        {activePinCity.regionGroup}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 font-medium mt-0.5">
                      Confirmed OPM Concert & Event Performance Location
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setActivePinCity(null)}
                  className="p-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div>
                <div className="text-[11px] font-black uppercase text-amber-400 tracking-wider mb-2 flex items-center gap-1.5">
                  <Music className="w-3.5 h-3.5" />
                  <span>OPM Artists Who Performed Here ({activePinCity.artists.length}):</span>
                </div>
                
                <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto custom-orange-scroll pr-1">
                  {activePinCity.artistDetails.map(art => (
                    <span 
                      key={art.id}
                      className="px-2.5 py-1 rounded-xl bg-slate-900 border border-orange-500/30 text-slate-100 text-xs font-bold hover:border-orange-400 transition-colors flex items-center gap-2"
                    >
                      <div className="w-4 h-4 rounded-full overflow-hidden border border-amber-400/80 shrink-0 bg-slate-950">
                        <img src={art.avatar} alt={art.name} className="w-full h-full object-cover rounded-full" />
                      </div>
                      <span>{art.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Retained Philippine Regional Artist Hometown Map Hero Glassmorphic Left Half Panel (Reference: image_1e02d2db.png) */}
        <div 
          className={`absolute top-0 bottom-0 left-0 w-full lg:w-1/2 z-30 bg-white/40 backdrop-blur-3xl border-r border-white/60 shadow-[20px_0_60px_rgba(0,0,0,0.12)] px-8 sm:px-14 lg:px-20 py-12 flex flex-col justify-center transition-transform duration-500 ease-in-out ${
            showHeroOverlay ? 'translate-x-0 pointer-events-auto' : '-translate-x-full pointer-events-none'
          }`}
        >
          {/* Minimize / Close button */}
          <button
            onClick={handleExploreInteractiveMap}
            className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-900/10 hover:bg-slate-900/20 text-slate-700 hover:text-slate-900 flex items-center justify-center transition-colors cursor-pointer"
            title="Minimize overview and explore map"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Pill Badge */}
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white text-[#ea580c] font-black text-xs sm:text-[13px] tracking-wider uppercase shadow-xs w-fit mb-6">
            TUNOG PINAS REGIONAL MUSIC MAP
          </div>

          {/* Main Title */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-black text-[#0f172a] tracking-tight leading-[1.08] font-display mb-5">
            Philippine Regional Artist<br className="hidden sm:inline" /> Hometown Map
          </h2>

          {/* Subtitle / Paragraph */}
          <p className="text-sm sm:text-base md:text-[17px] text-[#334155] font-medium leading-relaxed max-w-lg mb-8">
            Locate exact artist hometowns, birthplaces, and municipal origins across Luzon, Visayas, and Mindanao. Discover the roots of your favorite Filipino solo artists and bands.
          </p>

          {/* Explore Interactive Map CTA Button */}
          <button
            onClick={handleExploreInteractiveMap}
            className="inline-flex items-center gap-3 px-7 sm:px-8 py-3.5 sm:py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-extrabold text-sm sm:text-base shadow-[0_12px_28px_rgba(234,88,12,0.45)] hover:shadow-[0_16px_36px_rgba(234,88,12,0.6)] transition-all duration-300 hover:scale-[1.03] active:scale-95 cursor-pointer w-fit"
          >
            <Compass className="w-5 h-5 shrink-0" />
            <span>Explore Interactive Map</span>
            <ChevronRight className="w-5 h-5 ml-0.5 shrink-0" />
          </button>
        </div>

        {/* Quick Re-open Sidebar Button */}
        {!sidebarOpen && !showHeroOverlay && (
          <button
            onClick={() => setSidebarOpen(true)}
            className="absolute top-4 left-4 z-20 px-4 py-2.5 rounded-2xl bg-slate-950/90 backdrop-blur-md border border-orange-500/40 text-white text-xs font-bold shadow-xl flex items-center gap-2 hover:bg-slate-900 hover:border-orange-400 transition-all cursor-pointer"
          >
            <Compass className="w-4 h-4 text-orange-400" />
            <span>Open Performance Directory</span>
          </button>
        )}

        {/* Floating Explorer Sidebar */}
        <div 
          className={`absolute top-4 left-4 bottom-4 z-20 w-80 sm:w-96 bg-slate-950/95 backdrop-blur-2xl border border-slate-800 rounded-3xl shadow-2xl flex flex-col transition-all duration-300 overflow-hidden text-slate-100 ${
            sidebarOpen && !showHeroOverlay ? 'translate-x-0 opacity-100 pointer-events-auto' : '-translate-x-[120%] opacity-0 pointer-events-none'
          }`}
        >
          {/* Sidebar Header */}
          <div className="p-4 border-b border-slate-800/80 flex flex-col gap-3 shrink-0 bg-slate-900/60">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-xl bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-400 shrink-0">
                  <Music className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-black uppercase tracking-wider text-amber-400">
                    OPM Artist Performance Locations
                  </h3>
                  <p className="text-[10px] text-slate-400 font-semibold">
                    Top 100 Bands & Solos Concert City List
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSidebarOpen(false)}
                className="w-7 h-7 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-slate-700 cursor-pointer"
                title="Close Directory"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Quick Hometown Map Intro Reopen Button */}
            <button
              onClick={handleToggleHometownMap}
              className="px-3 py-1.5 rounded-xl bg-orange-500/10 hover:bg-orange-500/20 border border-orange-500/30 text-orange-400 hover:text-orange-300 text-xs font-bold transition-all flex items-center justify-between cursor-pointer"
            >
              <div className="flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" />
                <span>View Hometown Map Overview</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search artist or city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* Artist Type Filter Tabs */}
            <div className="flex items-center gap-1.5 text-xs pt-0.5">
              <button
                onClick={() => setArtistTypeFilter('ALL')}
                className={`flex-1 py-1.5 rounded-xl font-bold transition-all text-[11px] cursor-pointer ${
                  artistTypeFilter === 'ALL'
                    ? 'bg-orange-500 text-white font-extrabold shadow-sm'
                    : 'bg-slate-900 hover:bg-slate-800 text-slate-400 border border-slate-800'
                }`}
              >
                All Artists ({OPM_PERFORMING_ARTISTS.length})
              </button>
              <button
                onClick={() => setArtistTypeFilter('Group')}
                className={`flex-1 py-1.5 rounded-xl font-bold transition-all text-[11px] flex items-center justify-center gap-1 cursor-pointer ${
                  artistTypeFilter === 'Group'
                    ? 'bg-orange-500 text-white font-extrabold shadow-sm'
                    : 'bg-slate-900 hover:bg-slate-800 text-slate-400 border border-slate-800'
                }`}
              >
                <Users className="w-3 h-3" />
                <span>Bands</span>
              </button>
              <button
                onClick={() => setArtistTypeFilter('Solo')}
                className={`flex-1 py-1.5 rounded-xl font-bold transition-all text-[11px] flex items-center justify-center gap-1 cursor-pointer ${
                  artistTypeFilter === 'Solo'
                    ? 'bg-orange-500 text-white font-extrabold shadow-sm'
                    : 'bg-slate-900 hover:bg-slate-800 text-slate-400 border border-slate-800'
                }`}
              >
                <User className="w-3 h-3" />
                <span>Solos</span>
              </button>
            </div>
          </div>

          {/* Directory Artists List */}
          <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2 custom-orange-scroll">
            
            {/* Show All Artists Option */}
            <button
              onClick={() => {
                setSelectedArtistId('ALL');
                setActivePinCity(null);
                setCameraTarget({ lat: 12.7000, lng: 122.0000, zoom: 6.5, timestamp: Date.now() });
              }}
              className={`p-3 rounded-2xl border transition-all text-left flex items-center justify-between cursor-pointer ${
                selectedArtistId === 'ALL'
                  ? 'bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-amber-500/20 border-orange-500 text-white shadow-md'
                  : 'bg-slate-900/60 border-slate-800/80 hover:border-slate-700 text-slate-300'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-orange-500/20 border border-orange-500/50 flex items-center justify-center text-orange-400 font-bold text-xs">
                  🗺️
                </div>
                <div>
                  <h4 className="text-xs font-black text-white">Show All Performance Pins</h4>
                  <p className="text-[10px] text-slate-400 font-medium">Pin all performance cities nationwide</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-orange-400" />
            </button>

            {filteredArtists.length === 0 ? (
              <div className="text-center py-12 px-4 text-slate-400 flex flex-col items-center gap-2">
                <Music className="w-8 h-8 text-slate-600" />
                <p className="text-xs font-medium">No OPM artists match your search query.</p>
                <button
                  onClick={() => { setSearchQuery(''); setArtistTypeFilter('ALL'); setSelectedIsland('ALL'); }}
                  className="text-xs text-orange-400 underline font-semibold mt-1 cursor-pointer"
                >
                  Reset search filters
                </button>
              </div>
            ) : (
              filteredArtists.map((artist) => {
                const isSelected = selectedArtistId === artist.id;
                return (
                  <div
                    key={artist.id}
                    onClick={() => handleSelectArtist(artist)}
                    className={`p-3 rounded-2xl border transition-all flex flex-col gap-2 cursor-pointer ${
                      isSelected
                        ? 'bg-gradient-to-r from-orange-950/60 to-slate-900 border-2 border-orange-500 shadow-lg shadow-orange-950/30'
                        : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full overflow-hidden border border-orange-500/60 shrink-0 bg-slate-950 shadow-md">
                          <img 
                            src={getArtistAvatar(artist.id, artist.name, artist.type)} 
                            alt={artist.name} 
                            className="w-full h-full object-cover rounded-full"
                            loading="lazy"
                          />
                        </div>
                        <div>
                          <h4 className={`text-xs font-extrabold ${isSelected ? 'text-amber-400' : 'text-white'}`}>
                            {artist.name}
                          </h4>
                          <span className={`text-[9px] font-black uppercase ${
                            artist.type === 'Group' ? 'text-amber-300/90' : 'text-orange-300/90'
                          }`}>
                            {artist.type}
                          </span>
                        </div>
                      </div>

                      <span className="text-[10px] font-extrabold text-orange-400 bg-orange-950/80 border border-orange-800/80 px-2 py-0.5 rounded-lg flex items-center gap-1 shrink-0">
                        <MapPin className="w-2.5 h-2.5" />
                        <span>{artist.totalPerformances} Cities</span>
                      </span>
                    </div>

                    {/* Regional breakdown pill tags */}
                    <div className="flex flex-wrap items-center gap-1 pt-1 text-[10px]">
                      {artist.metroManila.length > 0 && (
                        <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-semibold">
                          NCR: {artist.metroManila.length}
                        </span>
                      )}
                      {artist.luzon.length > 0 && (
                        <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-semibold">
                          Luzon: {artist.luzon.length}
                        </span>
                      )}
                      {artist.visayas.length > 0 && (
                        <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-semibold">
                          Visayas: {artist.visayas.length}
                        </span>
                      )}
                      {artist.mindanao.length > 0 && (
                        <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-semibold">
                          Mindanao: {artist.mindanao.length}
                        </span>
                      )}
                    </div>

                    {artist.notes && (
                      <p className="text-[10px] text-amber-300/80 italic bg-amber-950/30 border border-amber-900/30 rounded-lg px-2 py-1 line-clamp-2">
                        {artist.notes}
                      </p>
                    )}
                  </div>
                );
              })
            )}

          </div>

          {/* Sidebar Footer */}
          <div className="p-3 bg-slate-900 border-t border-slate-800 text-[10px] text-slate-400 flex items-center justify-between shrink-0 font-semibold">
            <span>Source: PDF OPM Performance Dataset</span>
            <span className="text-orange-400 font-bold">Tunog Pinas 2026</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default PhilippineMapPage;
