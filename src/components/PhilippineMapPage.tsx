/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  APIProvider, 
  Map, 
  AdvancedMarker,
  Pin,
  RenderingType,
  useMap 
} from '@vis.gl/react-google-maps';
import {
  Map3D,
  MapMode,
  Marker3D,
  GestureHandling,
  Map3DCameraChangedEvent
} from '@vis.gl/react-google-maps/3d';
import { Performance3DWorldOverlay } from './Performance3DWorldOverlay';
import { 
  Compass, 
  ChevronRight, 
  ChevronDown,
  ChevronUp,
  X, 
  MapPin,
  Search,
  Users,
  User,
  RotateCcw,
  RotateCw,
  Box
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
  tilt?: number;
  heading?: number;
  timestamp?: number;
}

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

// Helper component to smoothly fly/zoom map camera between locations with an interactive arc
const MapCameraController: React.FC<{ target: CameraTarget | null }> = ({ target }) => {
  const map = useMap();
  const rafRef = useRef<number | null>(null);

  React.useEffect(() => {
    if (!map || !target) return;

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    const startCenter = map.getCenter();
    const startZoom = map.getZoom();

    if (!startCenter || startZoom === undefined) {
      map.panTo({ lat: target.lat, lng: target.lng });
      if (target.zoom !== undefined) {
        map.setZoom(target.zoom);
      }
      return;
    }

    const startLat = startCenter.lat();
    const startLng = startCenter.lng();
    const endLat = target.lat;
    const endLng = target.lng;
    const endZoom = target.zoom ?? startZoom;

    const startTilt = map.getTilt?.() ?? 0;
    const startHeading = map.getHeading?.() ?? 0;
    const endTilt = target.tilt ?? 0;
    const endHeading = target.heading ?? 0;

    const distDeg = Math.hypot(endLat - startLat, endLng - startLng);

    if (
      distDeg < 0.0002 &&
      Math.abs(endZoom - startZoom) < 0.05 &&
      Math.abs(endTilt - startTilt) < 0.5 &&
      Math.abs(endHeading - startHeading) < 0.5
    ) {
      return;
    }

    // Parabolic zoom-out arc when flying between distant zoomed-in locations
    const shouldArc = startZoom >= 10.5 && distDeg > 0.25;
    const arcDip = shouldArc ? Math.min(5.0, distDeg * 1.4) : 0;
    const peakDipZoom = Math.max(6.8, Math.min(startZoom, endZoom) - arcDip);

    const duration = Math.min(1300, Math.max(550, 550 + distDeg * 110));
    let startTime: number | null = null;
    let cancelled = false;

    const dragListener = map.addListener('dragstart', () => {
      cancelled = true;
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    });

    const step = (now: number) => {
      if (cancelled) return;
      if (startTime === null) startTime = now;

      const elapsed = now - startTime;
      const rawT = Math.min(1, elapsed / duration);
      const easedT = easeInOutCubic(rawT);

      const lat = startLat + (endLat - startLat) * easedT;
      const lng = startLng + (endLng - startLng) * easedT;

      const linearZoom = startZoom + (endZoom - startZoom) * easedT;
      const dipAmount = shouldArc
        ? Math.max(0, linearZoom - peakDipZoom) * Math.sin(Math.PI * rawT)
        : 0;
      const zoom = linearZoom - dipAmount;

      // When pitching into 3D cityscape view from overview, reach street zoom first so Google Maps does not clamp max tilt
      const tiltProgress = endTilt > startTilt
        ? easeInOutCubic(Math.min(1, Math.max(0, (rawT - 0.3) / 0.7)))
        : easedT;
      const tilt = startTilt + (endTilt - startTilt) * tiltProgress;
      const heading = startHeading + (endHeading - startHeading) * easedT;

      if (typeof map.moveCamera === 'function') {
        map.moveCamera({ center: { lat, lng }, zoom, tilt, heading });
      } else {
        map.setCenter({ lat, lng });
        map.setZoom(zoom);
        if (typeof map.setTilt === 'function') map.setTilt(tilt);
        if (typeof map.setHeading === 'function') map.setHeading(heading);
      }

      if (rawT < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        const applyFinalCamera = () => {
          if (cancelled) return;
          if (typeof map.moveCamera === 'function') {
            map.moveCamera({
              center: { lat: endLat, lng: endLng },
              zoom: endZoom,
              tilt: endTilt,
              heading: endHeading,
            });
          } else {
            map.setCenter({ lat: endLat, lng: endLng });
            map.setZoom(endZoom);
            if (typeof map.setTilt === 'function') map.setTilt(endTilt);
            if (typeof map.setHeading === 'function') map.setHeading(endHeading);
          }
        };

        applyFinalCamera();
        // If switching from terrain->roadmap vector tiles clamped tilt mid-flight, re-apply once idle
        if (endTilt > 0 && typeof google !== 'undefined' && google.maps?.event?.addListenerOnce) {
          google.maps.event.addListenerOnce(map, 'idle', () => {
            if (!cancelled && Math.abs((map.getTilt?.() ?? 0) - endTilt) > 2) {
              applyFinalCamera();
            }
          });
        }
        rafRef.current = null;
        dragListener.remove();
      }
    };

    rafRef.current = requestAnimationFrame(step);

    return () => {
      cancelled = true;
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      dragListener.remove();
    };
  }, [map, target]);

  return null;
};

// Helper controller to apply standard map styles (terrain, roadmap, hybrid) and 3D interactions
const MapStyleController: React.FC<{ 
  mapStyle: MapStyleOption;
  gestureHandling: 'none' | 'greedy' | 'cooperative' | 'auto';
}> = ({ mapStyle, gestureHandling }) => {
  const map = useMap();
  const prevStyleRef = useRef<MapStyleOption | null>(null);

  useEffect(() => {
    if (!map) return;
    try {
      map.setOptions({
        gestureHandling,
        tiltInteractionEnabled: true,
        headingInteractionEnabled: true,
      });
    } catch (err) {
      console.warn('Error setting map options', err);
    }
  }, [map, gestureHandling]);

  useEffect(() => {
    if (!map) return;
    if (prevStyleRef.current === mapStyle) return;
    prevStyleRef.current = mapStyle;
    try {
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
  isActivePage?: boolean;
}

export const PhilippineMapPage: React.FC<PhilippineMapPageProps> = ({
  isEmbedded = false,
  isActivePage = false,
}) => {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || 'AIzaSyCu-3JxVWKptDGSYWTnV8cH4c-6xOhATY0';

  // Selected artist filter ('ALL' or specific artist id like 'bini', 'sb19')
  const [selectedArtistId, setSelectedArtistId] = useState<string>('ALL');

  // Expanded/collapsed state for each artist card in the performance directory
  const [expandedArtistIds, setExpandedArtistIds] = useState<Record<string, boolean>>({});
  
  // Artist type / ranking filter
  const [artistTypeFilter, setArtistTypeFilter] = useState<'ALL' | 'Group' | 'Solo' | 'MOST_PERFORMANCE'>('ALL');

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

  // Map style (Default: Terrain for overview, automatically switches to Vector 3D Roadmap when focusing a city)
  const [mapStyle, setMapStyle] = useState<MapStyleOption>('terrain');

  // 3D perspective camera state for focused performance cities
  const [is3DView, setIs3DView] = useState(false);
  const [cameraHeading, setCameraHeading] = useState(35);
  const [map3DUnavailable, setMap3DUnavailable] = useState(false);
  const [map3DCamera, setMap3DCamera] = useState({
    center: { lat: 14.5995, lng: 120.9842, altitude: 0 },
    range: 1150,
    tilt: 65,
    heading: 35,
    roll: 0,
  });

  const showPhotorealistic3D = Boolean(activePinCity) && mapStyle === 'hybrid' && !map3DUnavailable;

  // Sidebar visibility (initially closed while hero overlay is active)
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Retained Hero Overview Glassmorphism overlay state (as referenced in image_182fff40.png)
  const [showHeroOverlay, setShowHeroOverlay] = useState(true);

  // Map unlock state
  const [isMapUnlocked] = useState(true);

  // Opening transition state when arriving on the 3rd page ('idle' -> 'mapReveal' -> 'panel' -> 'ready')
  const [sequencePhase, setSequencePhase] = useState<'idle' | 'mapReveal' | 'panel' | 'ready'>('idle');
  const openingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Refs for root map section and sidebar scroll container (prevents page/footer scroll bleed)
  const mapRootRef = useRef<HTMLDivElement | null>(null);
  const sidebarScrollRef = useRef<HTMLDivElement | null>(null);
  const artistCardRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Trigger opening transition when user arrives on the third page
  useEffect(() => {
    if (!isEmbedded) {
      setSequencePhase((prev) => (prev === 'idle' ? 'mapReveal' : prev));
      return;
    }
    if (!mapRootRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (
            (entry.isIntersecting && entry.intersectionRatio >= 0.72) ||
            (isActivePage && entry.intersectionRatio >= 0.5)
          ) {
            setSequencePhase((prev) => (prev === 'idle' ? 'mapReveal' : prev));
          }
        });
      },
      { threshold: [0.5, 0.72, 0.9] }
    );

    observer.observe(mapRootRef.current);
    return () => observer.disconnect();
  }, [isEmbedded, isActivePage]);

  // Fallback trigger when activePage becomes true
  useEffect(() => {
    if (isActivePage && sequencePhase === 'idle') {
      setSequencePhase('mapReveal');
    }
  }, [isActivePage, sequencePhase]);

  // Stepwise opening choreography: 'mapReveal' -> (220ms) -> 'panel' -> (180ms) -> 'ready'
  useEffect(() => {
    if (openingTimerRef.current) clearTimeout(openingTimerRef.current);

    if (sequencePhase === 'mapReveal') {
      openingTimerRef.current = setTimeout(() => {
        setSequencePhase('panel');
      }, 220);
    } else if (sequencePhase === 'panel') {
      openingTimerRef.current = setTimeout(() => {
        setSequencePhase('ready');
      }, 180);
    }

    return () => {
      if (openingTimerRef.current) clearTimeout(openingTimerRef.current);
    };
  }, [sequencePhase]);

  // Reset opening transition cleanly when navigating away from the 3rd page
  useEffect(() => {
    if (!isEmbedded) return;
    if (!isActivePage) {
      if (openingTimerRef.current) clearTimeout(openingTimerRef.current);
      setSequencePhase('idle');
    }
  }, [isEmbedded, isActivePage]);

  const isMapRevealed = sequencePhase !== 'idle';
  const isPanelVisible = sequencePhase === 'panel' || sequencePhase === 'ready';
  const isContentReady = sequencePhase === 'ready';

  const ensureMapInView = useCallback(() => {
    if (!isEmbedded || !mapRootRef.current) return;
    const rect = mapRootRef.current.getBoundingClientRect();
    // If user is partially scrolled down into the footer or shifted off the 4th page, snap cleanly back to page 4
    if (Math.abs(rect.top) > 4) {
      mapRootRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [isEmbedded]);

  const scrollToArtistCard = useCallback((artistId: string) => {
    requestAnimationFrame(() => {
      setTimeout(() => {
        const container = sidebarScrollRef.current;
        const el = artistCardRefs.current[artistId];
        if (container && el) {
          const containerRect = container.getBoundingClientRect();
          const elRect = el.getBoundingClientRect();
          const nextTop = container.scrollTop + (elRect.top - containerRect.top) - 12;
          container.scrollTo({ top: Math.max(0, nextTop), behavior: 'smooth' });
        }
      }, 60);
    });
  }, []);

  // Selected Artist Data object
  const activeArtistObj = useMemo(() => {
    if (selectedArtistId === 'ALL') return null;
    return OPM_PERFORMING_ARTISTS.find(a => a.id === selectedArtistId) || null;
  }, [selectedArtistId]);

  // Filtered Artists for Sidebar
  const filteredArtists = useMemo(() => {
    const list = OPM_PERFORMING_ARTISTS.filter(artist => {
      const matchesType =
        artistTypeFilter === 'ALL' ||
        artistTypeFilter === 'MOST_PERFORMANCE' ||
        artist.type === artistTypeFilter;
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

    if (artistTypeFilter === 'MOST_PERFORMANCE') {
      return [...list].sort((a, b) => {
        if (b.totalPerformances !== a.totalPerformances) {
          return b.totalPerformances - a.totalPerformances;
        }
        return a.name.localeCompare(b.name);
      });
    }

    return list;
  }, [artistTypeFilter, searchQuery, selectedIsland]);

  // Performance Pins list to render on Google Map
  const performancePins = useMemo(() => {
    const rawPins = getPerformancePinList(selectedArtistId);
    
    // Apply region filter if active
    let pins = rawPins;
    if (selectedIsland !== 'ALL') {
      pins = pins.filter(p => p.regionGroup === selectedIsland);
    }
    if (artistTypeFilter === 'Group' || artistTypeFilter === 'Solo') {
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
    ensureMapInView();
    setSelectedArtistId(artist.id);
    setActivePinCity(null);
    setIs3DView(false);
    setExpandedArtistIds({ [artist.id]: true });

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
          tilt: 0,
          heading: 0,
          timestamp: Date.now()
        });
      }
    }
  }, [ensureMapInView]);

  // Toggle collapse/expand (hide/show) for an individual artist directory card
  const handleToggleArtistCollapse = useCallback((e: React.MouseEvent, artistId: string) => {
    e.stopPropagation();
    setExpandedArtistIds((prev) => (prev[artistId] ? {} : { [artistId]: true }));
  }, []);

  // Handle clicking a specific city inside the selected artist's performance location list
  const handleFocusCity = useCallback((
    e: React.MouseEvent,
    artist: OPMArtistData,
    cityName: string,
    regionGroup: string
  ) => {
    e.stopPropagation();
    ensureMapInView();
    if (selectedIsland !== 'ALL' && selectedIsland !== regionGroup) {
      setSelectedIsland('ALL');
    }
    const coords = CITY_COORDINATES[cityName];
    if (coords) {
      setMapStyle('roadmap');
      setIs3DView(true);
      setCameraHeading(35);
      setMap3DCamera({
        center: { lat: coords.lat, lng: coords.lng, altitude: 0 },
        range: 1150,
        tilt: 65,
        heading: 35,
        roll: 0,
      });
      setCameraTarget({
        lat: coords.lat,
        lng: coords.lng,
        zoom: 17.6,
        tilt: 65,
        heading: 35,
        timestamp: Date.now()
      });
      const existingPin = performancePins.find(p => p.cityName === cityName);
      if (existingPin) {
        setActivePinCity(existingPin);
      } else {
        const avatar = getArtistAvatar(artist.id, artist.name, artist.type);
        setActivePinCity({
          cityName,
          regionGroup,
          artists: [artist.name],
          artistDetails: [{ id: artist.id, name: artist.name, type: artist.type, avatar }],
          primaryAvatar: avatar,
          coords
        });
      }
      if (typeof window !== 'undefined' && window.innerWidth < 768) {
        setSidebarOpen(false);
      }
    }
  }, [ensureMapInView, performancePins, selectedIsland]);

  // Rotate / toggle 3D angle while inspecting a specific city
  const handleRotate3D = useCallback((deltaHeading: number) => {
    if (!activePinCity) return;
    const nextHeading = (cameraHeading + deltaHeading + 360) % 360;
    setCameraHeading(nextHeading);
    setMap3DCamera((prev) => ({
      ...prev,
      heading: nextHeading,
      tilt: is3DView ? 65 : 0,
    }));
    setCameraTarget({
      lat: activePinCity.coords.lat,
      lng: activePinCity.coords.lng,
      zoom: is3DView ? 17.6 : 16.5,
      tilt: is3DView ? 65 : 0,
      heading: nextHeading,
      timestamp: Date.now(),
    });
  }, [activePinCity, cameraHeading, is3DView]);

  const handleToggle3DPerspective = useCallback(() => {
    if (!activePinCity) return;
    const next3D = !is3DView;
    setIs3DView(next3D);
    if (next3D && mapStyle === 'terrain') {
      setMapStyle('roadmap');
    }
    setMap3DCamera({
      center: { lat: activePinCity.coords.lat, lng: activePinCity.coords.lng, altitude: 0 },
      range: next3D ? 1150 : 1650,
      tilt: next3D ? 65 : 0,
      heading: next3D ? cameraHeading : 0,
      roll: 0,
    });
    setCameraTarget({
      lat: activePinCity.coords.lat,
      lng: activePinCity.coords.lng,
      zoom: next3D ? 17.6 : 16.5,
      tilt: next3D ? 65 : 0,
      heading: next3D ? cameraHeading : 0,
      timestamp: Date.now(),
    });
  }, [activePinCity, cameraHeading, is3DView, mapStyle]);

  // Handle Explore The Map: dismiss overlay, keep viewport framed strictly on page 4, pan center to Philippines
  const handleExploreInteractiveMap = useCallback(() => {
    ensureMapInView();
    setShowHeroOverlay(false);
    setSidebarOpen(true);
    setIs3DView(false);
    // Smoothly pan camera to center of Philippines and zoom in
    setCameraTarget({
      lat: 12.8000,
      lng: 122.0000,
      zoom: 6.8,
      tilt: 0,
      heading: 0,
      timestamp: Date.now()
    });
  }, [ensureMapInView]);

  // Handle toggling Hometown Map overview
  const handleToggleHometownMap = useCallback(() => {
    setShowHeroOverlay(prev => {
      const next = !prev;
      setIs3DView(false);
      if (next) {
        setSidebarOpen(false);
        setActivePinCity(null);
        // Shift map camera west so the Philippines is positioned cleanly on the right half, slightly zoomed in
        setCameraTarget({
          lat: 12.6000,
          lng: 114.2000,
          zoom: 6.2,
          tilt: 0,
          heading: 0,
          timestamp: Date.now()
        });
      } else {
        ensureMapInView();
        setSidebarOpen(true);
        setCameraTarget({
          lat: 12.8000,
          lng: 122.0000,
          zoom: 6.8,
          tilt: 0,
          heading: 0,
          timestamp: Date.now()
        });
      }
      return next;
    });
  }, [ensureMapInView]);

  // Handle Reset View
  const handleResetView = () => {
    ensureMapInView();
    setSelectedArtistId('ALL');
    setSelectedIsland('ALL');
    setArtistTypeFilter('ALL');
    setActivePinCity(null);
    setIs3DView(false);
    setMapStyle('terrain');
    if (showHeroOverlay) {
      setCameraTarget({ lat: 12.6000, lng: 114.2000, zoom: 6.2, tilt: 0, heading: 0, timestamp: Date.now() });
    } else {
      setCameraTarget({ lat: 12.8000, lng: 122.0000, zoom: 6.8, tilt: 0, heading: 0, timestamp: Date.now() });
    }
  };

  // Jump to specific island
  const handleJumpToIsland = (region: 'Luzon' | 'Visayas' | 'Mindanao' | 'Metro Manila') => {
    ensureMapInView();
    setSelectedIsland(region);
    setActivePinCity(null);
    setIs3DView(false);
    if (region === 'Metro Manila') {
      setCameraTarget({ lat: 14.5800, lng: 121.0200, zoom: 11.2, tilt: 0, heading: 0, timestamp: Date.now() });
    } else if (region === 'Luzon') {
      setCameraTarget({ lat: 15.8000, lng: 121.0000, zoom: 7.2, tilt: 0, heading: 0, timestamp: Date.now() });
    } else if (region === 'Visayas') {
      setCameraTarget({ lat: 10.7000, lng: 123.5000, zoom: 7.8, tilt: 0, heading: 0, timestamp: Date.now() });
    } else if (region === 'Mindanao') {
      setCameraTarget({ lat: 7.8000, lng: 124.8000, zoom: 7.5, tilt: 0, heading: 0, timestamp: Date.now() });
    }
  };

  return (
    <div
      ref={mapRootRef}
      className={`relative w-full max-w-full ${isEmbedded ? 'h-[100dvh]' : 'h-[calc(100dvh-68px)]'} min-h-[540px] bg-slate-950 text-slate-100 flex flex-col overflow-hidden transition-all duration-300`}
    >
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
        <div className={`absolute ${
          !showHeroOverlay && !sidebarOpen
            ? 'top-[114px] sm:top-[76px] max-w-[calc(100vw-1rem)] sm:max-w-[calc(100vw-16.5rem)]'
            : 'top-[68px] sm:top-[76px] max-w-[calc(100vw-1rem)] sm:max-w-[calc(100vw-26.5rem)]'
        } right-2 sm:right-4 z-20 flex flex-wrap items-center justify-end gap-1.5 sm:gap-2 transition-all duration-300 ${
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
              onClick={() => {
                setMapStyle('terrain');
                if (activePinCity) {
                  setIs3DView(false);
                  setCameraTarget({
                    lat: activePinCity.coords.lat,
                    lng: activePinCity.coords.lng,
                    zoom: 16.5,
                    tilt: 0,
                    heading: 0,
                    timestamp: Date.now(),
                  });
                }
              }}
              style={{
                backgroundColor: mapStyle === 'terrain' ? '#ea580c' : '#ffffff',
                color: mapStyle === 'terrain' ? '#ffffff' : '#334155'
              }}
              className="px-2 sm:px-3 py-1 rounded-xl text-[11px] sm:text-xs font-bold transition-all cursor-pointer shadow-xs"
            >
              Terrain
            </button>
            <button
              onClick={() => {
                setMapStyle('roadmap');
                if (activePinCity) {
                  setIs3DView(true);
                  setCameraTarget({
                    lat: activePinCity.coords.lat,
                    lng: activePinCity.coords.lng,
                    zoom: 17.6,
                    tilt: 65,
                    heading: cameraHeading,
                    timestamp: Date.now(),
                  });
                }
              }}
              style={{
                backgroundColor: mapStyle === 'roadmap' ? '#ea580c' : '#ffffff',
                color: mapStyle === 'roadmap' ? '#ffffff' : '#334155'
              }}
              className="px-2 sm:px-3 py-1 rounded-xl text-[11px] sm:text-xs font-bold transition-all cursor-pointer shadow-xs"
            >
              Roadmap
            </button>
            <button
              onClick={() => {
                setMapStyle('hybrid');
                if (activePinCity) {
                  setIs3DView(true);
                  setMap3DCamera({
                    center: { lat: activePinCity.coords.lat, lng: activePinCity.coords.lng, altitude: 0 },
                    range: 1150,
                    tilt: 65,
                    heading: cameraHeading,
                    roll: 0,
                  });
                  setCameraTarget({
                    lat: activePinCity.coords.lat,
                    lng: activePinCity.coords.lng,
                    zoom: 17.6,
                    tilt: 45,
                    heading: cameraHeading,
                    timestamp: Date.now(),
                  });
                }
              }}
              style={{
                backgroundColor: mapStyle === 'hybrid' ? '#ea580c' : '#ffffff',
                color: mapStyle === 'hybrid' ? '#ffffff' : '#334155'
              }}
              className="px-2 sm:px-3 py-1 rounded-xl text-[11px] sm:text-xs font-bold transition-all cursor-pointer shadow-xs"
            >
              Satellite
            </button>
          </div>

          {/* Region Jump Navigator */}
          <div className="flex items-center gap-1 bg-white/85 backdrop-blur-md border border-white/70 p-1 rounded-2xl shadow-xl">
            <span className="hidden sm:inline text-[10px] font-black text-slate-700 uppercase tracking-wider px-2">JUMP:</span>
            {(['Luzon', 'Visayas', 'Mindanao'] as const).map(reg => (
              <button
                key={reg}
                onClick={() => handleJumpToIsland(reg)}
                className={`px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs font-bold rounded-xl transition-all cursor-pointer ${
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
              className="px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs font-bold rounded-xl bg-orange-500 hover:bg-orange-600 text-white transition-all shadow-xs flex items-center gap-1 cursor-pointer"
              title="Reset view to whole Philippines"
            >
              <Compass className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>Reset</span>
            </button>
          </div>

          {/* Performance Map Info Button to toggle/reopen the hero panel */}
          <button
            onClick={handleToggleHometownMap}
            className={`px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-bold rounded-xl transition-all cursor-pointer shadow-xl flex items-center gap-1.5 backdrop-blur-md ${
              showHeroOverlay
                ? 'bg-orange-500 text-white shadow-orange-500/30'
                : 'bg-white/95 hover:bg-white text-slate-800 hover:text-orange-600 border border-white/90'
            }`}
            title="Toggle Performance Map Overview Card"
          >
            <Compass className="w-3.5 h-3.5 text-orange-500" />
            <span className="hidden sm:inline">Performance Map</span>
            <span className="sm:hidden">Overview</span>
          </button>
        </div>

        {/* Full Interactive Google Map Container (compositor-only transition, avoids full-screen WebGL filter blur lag) */}
        <div className={`absolute inset-0 w-full h-full bg-slate-900 transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[transform,opacity] ${
          !isMapRevealed
            ? 'opacity-35 scale-[1.03] pointer-events-none [&_*]:!pointer-events-none'
            : showHeroOverlay
              ? 'opacity-95 scale-[1.01] pointer-events-none [&_*]:!pointer-events-none'
              : 'opacity-100 scale-100 pointer-events-auto'
        }`}>
          <APIProvider apiKey={apiKey} libraries={['maps3d', 'marker', 'elevation', 'places']}>
            <Map
              defaultCenter={{ lat: 12.6000, lng: 114.2000 }}
              defaultZoom={6.2}
              minZoom={5.0}
              maxZoom={20}
              gestureHandling={showHeroOverlay || showPhotorealistic3D ? "none" : (isMapUnlocked ? "greedy" : "none")}
              mapTypeId={mapStyle}
              mapId="DEMO_MAP_ID"
              renderingType={RenderingType.VECTOR}
              tiltInteractionEnabled={true}
              headingInteractionEnabled={true}
              internalUsageAttributionIds={["gmp_mcp_codeassist_v1_aistudio"]}
              disableDefaultUI={true}
              className="w-full h-full"
            >
              <MapCameraController target={cameraTarget} />
              <MapStyleController
                mapStyle={mapStyle}
                gestureHandling={showHeroOverlay || showPhotorealistic3D ? 'none' : (isMapUnlocked ? 'greedy' : 'none')}
              />
              <Performance3DWorldOverlay
                cityName={activePinCity?.cityName ?? null}
                coords={activePinCity?.coords ?? null}
                enabled={Boolean(activePinCity) && is3DView && mapStyle === 'roadmap' && isActivePage}
              />

              {/* OPM ARTIST PERFORMANCE LOCATION PINS */}
              {performancePins.map((pin) => {
                const isHovered = hoveredPinId === pin.cityName;
                const isSelected = activePinCity?.cityName === pin.cityName;

                return (
                  <AdvancedMarker
                    key={`perf-pin-${pin.cityName}`}
                    position={pin.coords}
                    onClick={() => {
                      ensureMapInView();
                      setActivePinCity(pin);
                      setMapStyle('roadmap');
                      setIs3DView(true);
                      setCameraHeading(35);
                      setMap3DCamera({
                        center: { lat: pin.coords.lat, lng: pin.coords.lng, altitude: 0 },
                        range: 1150,
                        tilt: 65,
                        heading: 35,
                        roll: 0,
                      });
                      setCameraTarget({
                        lat: pin.coords.lat,
                        lng: pin.coords.lng,
                        zoom: 17.6,
                        tilt: 65,
                        heading: 35,
                        timestamp: Date.now()
                      });

                      const matchedArtist =
                        (selectedArtistId !== 'ALL'
                          ? pin.artistDetails.find((a) => a.id === selectedArtistId)
                          : undefined) || pin.artistDetails[0];

                      if (matchedArtist) {
                        setSelectedArtistId(matchedArtist.id);
                        setExpandedArtistIds({ [matchedArtist.id]: true });
                        if (typeof window === 'undefined' || window.innerWidth >= 768) {
                          setSidebarOpen(true);
                          scrollToArtistCard(matchedArtist.id);
                        } else {
                          setSidebarOpen(false);
                        }
                        if (!filteredArtists.some((a) => a.id === matchedArtist.id)) {
                          setSearchQuery('');
                          setArtistTypeFilter('ALL');
                          setSelectedIsland('ALL');
                        }
                      }
                    }}
                    zIndex={isSelected ? 100 : isHovered ? 90 : 10}
                  >
                    <div 
                      onMouseEnter={() => setHoveredPinId(pin.cityName)}
                      onMouseLeave={() => setHoveredPinId(null)}
                      className="group select-none flex flex-col items-center cursor-pointer transition-transform duration-200 hover:scale-110"
                    >
                      <div className="relative flex flex-col items-center">
                        
                        {/* Hover / Selected Tooltip Label matching reference pill */}
                        <AnimatePresence>
                          {(isHovered || isSelected) && (
                            <motion.div
                              initial={{ opacity: 0, y: 6, scale: 0.9 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 4, scale: 0.9 }}
                              transition={{ duration: 0.18, ease: 'easeOut' }}
                              className={`absolute px-3.5 py-1.5 rounded-full bg-neutral-950/95 backdrop-blur-md border border-white/25 shadow-2xl text-white text-xs font-bold whitespace-nowrap z-40 pointer-events-none flex items-center gap-2 ${
                                isSelected ? '-top-12' : '-top-11'
                              }`}
                            >
                              <span className="w-2 h-2 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.9)] shrink-0" />
                              <span>{pin.cityName}</span>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {/* Outer Glow Ring with Active Pulse */}
                        <div className="relative flex items-center justify-center">
                          {isSelected && (
                            <span
                              aria-hidden="true"
                              className="absolute inset-0 rounded-full bg-orange-500/45 animate-ping pointer-events-none"
                            />
                          )}
                          <div className={`relative p-1 rounded-full shadow-2xl border-2 border-white flex items-center justify-center transition-all duration-300 ease-out ${
                            isSelected 
                              ? 'bg-gradient-to-br from-amber-400 to-orange-600 ring-4 ring-orange-400 scale-105 z-50' 
                              : 'bg-gradient-to-br from-amber-500 via-orange-500 to-orange-600 group-hover:ring-2 group-hover:ring-amber-300'
                          }`}>
                            <div className={`relative rounded-full bg-slate-950 overflow-hidden shrink-0 border border-white/80 shadow-md flex items-center justify-center transition-all duration-300 ease-out ${
                              isSelected ? 'w-10 h-10 sm:w-12 sm:h-12' : 'w-6 h-6 sm:w-7 sm:h-7'
                            }`}>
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
                        </div>

                        {/* Pin Pointer Stem */}
                        <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-orange-600 -mt-0.5 drop-shadow-md" />
                        <div className="w-3.5 h-1 bg-black/35 rounded-full mt-0.5" />
                      </div>
                    </div>
                  </AdvancedMarker>
                );
              })}
            </Map>

            {/* Photorealistic 3D Mesh View (renders real 3D mountains, trees & houses in Satellite mode) */}
            {showPhotorealistic3D && activePinCity && (
              <div className="absolute inset-0 z-10 w-full h-full">
                <Map3D
                  id="tunog-pinas-map3d"
                  mode={MapMode.HYBRID}
                  center={map3DCamera.center}
                  range={map3DCamera.range}
                  tilt={map3DCamera.tilt}
                  heading={map3DCamera.heading}
                  roll={map3DCamera.roll}
                  defaultUIHidden={true}
                  gestureHandling={showHeroOverlay ? GestureHandling.COOPERATIVE : GestureHandling.GREEDY}
                  internalUsageAttributionIds={["gmp_mcp_codeassist_v1_aistudio"]}
                  onCameraChanged={(ev: Map3DCameraChangedEvent) => {
                    const { center, range, heading, tilt, roll } = ev.detail;
                    setMap3DCamera({ center, range, heading, tilt, roll });
                    setCameraHeading(Math.round(heading));
                  }}
                  onError={() => setMap3DUnavailable(true)}
                  className="w-full h-full"
                >
                  <Marker3D
                    position={{
                      lat: activePinCity.coords.lat,
                      lng: activePinCity.coords.lng,
                      altitude: 28,
                    }}
                    altitudeMode="RELATIVE_TO_GROUND"
                    extruded={true}
                    label={activePinCity.cityName}
                  >
                    <Pin
                      background="#ea580c"
                      borderColor="#ffffff"
                      glyphColor="#ffffff"
                      scale={1.15}
                    />
                  </Marker3D>
                </Map3D>
              </div>
            )}
          </APIProvider>

          {/* Active Performance Pin Detail Popup Card + 3D Orbit Controls */}
          <AnimatePresence mode="wait">
            {activePinCity && (
              <motion.div
                key={activePinCity.cityName}
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                className="absolute bottom-3 sm:bottom-6 left-1/2 transform -translate-x-1/2 z-30 w-[calc(100%-1rem)] sm:w-11/12 max-w-lg flex flex-col items-center gap-1.5 sm:gap-2"
              >
                {/* 3D Orbit & Tilt Control Pill */}
                <div className="flex items-center gap-1 sm:gap-1.5 bg-neutral-950/90 backdrop-blur-md border border-white/20 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-full shadow-xl text-white text-[10.5px] sm:text-[11px] font-bold">
                  <button
                    type="button"
                    onClick={() => handleRotate3D(-45)}
                    className="px-2 py-0.5 rounded-full hover:bg-white/15 transition-colors flex items-center gap-1 cursor-pointer"
                    title="Rotate 3D view left"
                  >
                    <RotateCcw className="w-3 h-3 text-orange-400" />
                    <span>-45°</span>
                  </button>
                  <div className="w-px h-3.5 bg-white/20" />
                  <button
                    type="button"
                    onClick={handleToggle3DPerspective}
                    className={`px-2 sm:px-2.5 py-0.5 rounded-full transition-colors flex items-center gap-1 sm:gap-1.5 cursor-pointer ${
                      is3DView
                        ? 'bg-orange-500 text-white shadow-xs'
                        : 'bg-white/10 hover:bg-white/20 text-white/85'
                    }`}
                    title="Toggle 3D perspective tilt"
                  >
                    <Box className="w-3 h-3" />
                    <span>{is3DView ? '3D City View' : '2D Top-Down'}</span>
                  </button>
                  <div className="w-px h-3.5 bg-white/20" />
                  <button
                    type="button"
                    onClick={() => handleRotate3D(45)}
                    className="px-2 py-0.5 rounded-full hover:bg-white/15 transition-colors flex items-center gap-1 cursor-pointer"
                    title="Rotate 3D view right"
                  >
                    <span>+45°</span>
                    <RotateCw className="w-3 h-3 text-orange-400" />
                  </button>
                </div>

                <div className="w-full bg-white/85 backdrop-blur-2xl border border-white/90 p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl shadow-[0_20px_50px_rgba(15,23,42,0.18)] text-slate-900">
                  <div className="flex items-start justify-between gap-2.5 sm:gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl sm:rounded-2xl bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center text-white font-black shadow-md shrink-0">
                        <MapPin className="w-4 h-4 sm:w-5 sm:h-5 fill-white" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-base sm:text-lg font-black text-slate-900 leading-tight">
                            {activePinCity.cityName}
                          </h3>
                          <span className="px-2 py-0.5 rounded-full bg-orange-100 border border-orange-300 text-orange-700 font-extrabold text-[10px] uppercase">
                            {activePinCity.regionGroup}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 font-medium mt-0.5">
                          Confirmed OPM Concert & Event Performance Location
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => setActivePinCity(null)}
                      className="p-1.5 rounded-xl bg-white/80 hover:bg-white border border-slate-200 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Atmospheric Opening Curtain Veil (parts smoothly upon entering the 3rd page) */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 z-25 pointer-events-none transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[transform,opacity] ${
            isMapRevealed ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
          }`}
          style={{
            background:
              'radial-gradient(circle at 65% 50%, rgba(234, 88, 12, 0.22) 0%, rgba(15, 23, 42, 0.72) 55%, rgba(24, 8, 3, 0.92) 100%)',
          }}
        />

        {/* Transparent scroll-passthrough shield over the map while overview overlay is visible */}
        {showHeroOverlay && (
          <div
            aria-hidden="true"
            className="absolute inset-0 z-25 bg-transparent touch-pan-y"
          />
        )}

        {/* Retained Philippine Regional Artist Hometown Map Hero Glassmorphic Left Half Panel */}
        <div 
          className={`absolute top-0 bottom-0 left-0 w-full lg:w-1/2 z-30 bg-white/65 backdrop-blur-md border-r border-white/60 shadow-[20px_0_60px_rgba(0,0,0,0.12)] px-6 sm:px-14 lg:px-20 pt-20 sm:pt-24 pb-8 sm:py-12 overflow-y-auto flex flex-col justify-center transition-[transform,opacity] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[transform,opacity] ${
            showHeroOverlay && isPanelVisible
              ? 'translate-x-0 opacity-100 pointer-events-auto'
              : '-translate-x-full opacity-0 pointer-events-none'
          }`}
        >
          {/* Minimize / Close button */}
          <button
            onClick={handleExploreInteractiveMap}
            className={`absolute top-[74px] sm:top-[82px] right-4 sm:right-6 w-8 h-8 rounded-full bg-slate-900/10 hover:bg-slate-900/20 text-slate-700 hover:text-slate-900 flex items-center justify-center transition-all duration-500 cursor-pointer ${
              isContentReady ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
            }`}
            title="Minimize overview and explore map"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Pill Badge */}
          <div className={`inline-flex items-center px-3.5 sm:px-4 py-1.5 rounded-full bg-white text-[#ea580c] font-black text-[11px] sm:text-[13px] tracking-wider uppercase shadow-xs w-fit mb-4 sm:mb-6 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isContentReady ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}>
            OPM ARTIST PERFORMANCE MAP
          </div>

          {/* Main Title */}
          <h2 className={`text-2xl sm:text-4xl md:text-5xl lg:text-[54px] font-black text-[#0f172a] tracking-tight leading-[1.08] font-display mb-4 sm:mb-5 transition-all duration-700 delay-100 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isContentReady ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}>
            Philippine OPM Artist<br className="hidden sm:inline" /> Performance Map
          </h2>

          {/* Subtitle / Paragraph */}
          <p className={`text-sm sm:text-base md:text-[17px] text-[#334155] font-medium leading-relaxed max-w-lg mb-6 sm:mb-8 transition-all duration-700 delay-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isContentReady ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}>
            Explore the live performance locations of the Top 100 OPM artists, based on The Fourth Wall’s 12-month study.
          </p>

          {/* Explore Interactive Map CTA Button */}
          <div className={`transition-all duration-700 delay-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isContentReady ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}>
            <button
              type="button"
              onClick={handleExploreInteractiveMap}
              className="w-fit px-7 sm:px-8 py-3 sm:py-3.5 rounded-full font-extrabold text-xs sm:text-sm tracking-wider uppercase bg-white hover:bg-[#c2410c] text-[#c2410c] hover:text-white border border-white hover:border-[#c2410c] shadow-[0_10px_25px_rgba(0,0,0,0.3)] hover:shadow-[0_12px_30px_rgba(194,65,12,0.45)] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
            >
              EXPLORE THE MAP
            </button>
          </div>
        </div>

        {/* Quick Re-open Sidebar Button */}
        {!sidebarOpen && !showHeroOverlay && (
          <button
            onClick={() => {
              ensureMapInView();
              setSidebarOpen(true);
            }}
            className="absolute top-[68px] sm:top-[76px] left-2 sm:left-4 z-20 px-3 sm:px-4 py-2 sm:py-2.5 rounded-2xl bg-white/85 backdrop-blur-xl border border-white/90 text-slate-900 text-xs font-bold shadow-xl flex items-center gap-1.5 sm:gap-2 hover:bg-white hover:border-orange-400 transition-all cursor-pointer"
          >
            <Compass className="w-4 h-4 text-orange-500 shrink-0" />
            <span><span className="hidden sm:inline">Open Performance </span>Directory</span>
          </button>
        )}

        {/* Floating Explorer Sidebar - Clear White Glassmorphism (mounted only once user explores map) */}
        {!showHeroOverlay && (
          <div 
            className={`absolute top-[68px] sm:top-[76px] bottom-2 sm:bottom-4 left-2 right-2 sm:right-auto sm:left-4 z-20 w-auto sm:w-96 bg-white/85 backdrop-blur-xl border border-white/90 rounded-2xl sm:rounded-3xl shadow-2xl shadow-slate-900/15 flex flex-col transition-[transform,opacity] duration-300 will-change-[transform,opacity] overflow-hidden text-slate-900 ${
              sidebarOpen ? 'translate-x-0 opacity-100 pointer-events-auto' : '-translate-x-[120%] opacity-0 pointer-events-none'
            }`}
          >
          {/* Sidebar Header */}
          <div className="p-4 border-b border-slate-200/70 flex flex-col gap-3 shrink-0 bg-white/40 backdrop-blur-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div>
                  <h3 className="text-xs font-black uppercase tracking-wider text-orange-600">
                    OPM Artist Performance Locations
                  </h3>
                  <p className="text-[10px] text-slate-600 font-semibold">
                    Top 100 Bands & Solos Concert City List
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSidebarOpen(false)}
                className="w-7 h-7 rounded-full bg-white/80 hover:bg-white text-slate-600 hover:text-slate-900 flex items-center justify-center transition-colors border border-slate-200/80 shadow-xs cursor-pointer"
                title="Close Directory"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search artist or city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-white/80 border border-slate-200/90 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 transition-colors shadow-2xs"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-800 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* Artist Type & Ranking Filter Tabs */}
            <div className="grid grid-cols-2 gap-1.5 text-xs pt-0.5">
              <button
                type="button"
                onClick={() => {
                  setArtistTypeFilter('ALL');
                  sidebarScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`py-1.5 px-2 rounded-xl font-bold transition-all text-[11px] cursor-pointer ${
                  artistTypeFilter === 'ALL'
                    ? 'bg-orange-500 text-white font-extrabold shadow-sm'
                    : 'bg-white/80 hover:bg-white text-slate-700 border border-slate-200/80'
                }`}
              >
                All Artists ({OPM_PERFORMING_ARTISTS.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  setArtistTypeFilter('MOST_PERFORMANCE');
                  sidebarScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`py-1.5 px-2 rounded-xl font-bold transition-all text-[10.5px] tracking-wide uppercase cursor-pointer ${
                  artistTypeFilter === 'MOST_PERFORMANCE'
                    ? 'bg-orange-500 text-white font-extrabold shadow-sm'
                    : 'bg-white/80 hover:bg-white text-slate-700 border border-slate-200/80'
                }`}
              >
                MOST PERFORMANCE
              </button>
              <button
                type="button"
                onClick={() => {
                  setArtistTypeFilter('Group');
                  sidebarScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`py-1.5 px-2 rounded-xl font-bold transition-all text-[11px] flex items-center justify-center gap-1 cursor-pointer ${
                  artistTypeFilter === 'Group'
                    ? 'bg-orange-500 text-white font-extrabold shadow-sm'
                    : 'bg-white/80 hover:bg-white text-slate-700 border border-slate-200/80'
                }`}
              >
                <Users className="w-3 h-3" />
                <span>Groups</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setArtistTypeFilter('Solo');
                  sidebarScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`py-1.5 px-2 rounded-xl font-bold transition-all text-[11px] flex items-center justify-center gap-1 cursor-pointer ${
                  artistTypeFilter === 'Solo'
                    ? 'bg-orange-500 text-white font-extrabold shadow-sm'
                    : 'bg-white/80 hover:bg-white text-slate-700 border border-slate-200/80'
                }`}
              >
                <User className="w-3 h-3" />
                <span>Solos</span>
              </button>
            </div>
          </div>

          {/* Directory Artists List */}
          <div
            ref={sidebarScrollRef}
            className="flex-1 overflow-y-auto overscroll-contain p-3 flex flex-col gap-2 custom-orange-scroll"
          >
            
            {/* Show All Artists Option */}
            <button
              onClick={() => {
                setSelectedArtistId('ALL');
                setActivePinCity(null);
                setIs3DView(false);
                setCameraTarget({ lat: 12.7000, lng: 122.0000, zoom: 6.5, tilt: 0, heading: 0, timestamp: Date.now() });
              }}
              className={`p-3 rounded-2xl border transition-all text-left flex items-center justify-between cursor-pointer ${
                selectedArtistId === 'ALL'
                  ? 'bg-orange-50/90 border-2 border-orange-500 text-slate-900 shadow-md'
                  : 'bg-white/70 border-slate-200/80 hover:bg-white/95 hover:border-orange-300 text-slate-800'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-orange-100 border border-orange-300 flex items-center justify-center text-orange-600 font-bold text-xs">
                  🗺️
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-900">Show All Performance Pins</h4>
                  <p className="text-[10px] text-slate-600 font-medium">Pin all performance cities nationwide</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-orange-500" />
            </button>

            {/* Collapse All button when any artist directory card is expanded */}
            {Object.values(expandedArtistIds).some(Boolean) && (
              <div className="flex items-center justify-end px-1">
                <button
                  type="button"
                  onClick={() => setExpandedArtistIds({})}
                  className="px-2.5 py-1 rounded bg-white hover:bg-orange-500 border border-slate-200 hover:border-orange-600 text-orange-700 hover:text-white text-[10px] font-bold flex items-center gap-1 shadow-2xs transition-colors cursor-pointer"
                >
                  <ChevronUp className="w-3 h-3" />
                  <span>Collapse All Artists</span>
                </button>
              </div>
            )}

            {filteredArtists.length === 0 ? (
              <div className="text-center py-12 px-4 text-slate-600 flex flex-col items-center gap-2">
                <p className="text-xs font-medium">No OPM artists match your search query.</p>
                <button
                  onClick={() => { setSearchQuery(''); setArtistTypeFilter('ALL'); setSelectedIsland('ALL'); }}
                  className="text-xs text-orange-600 underline font-semibold mt-1 cursor-pointer"
                >
                  Reset search filters
                </button>
              </div>
            ) : (
              filteredArtists.map((artist) => {
                const isSelected = selectedArtistId === artist.id;
                const isExpanded = !!expandedArtistIds[artist.id];
                return (
                  <div
                    key={artist.id}
                    ref={(el) => {
                      artistCardRefs.current[artist.id] = el;
                    }}
                    onClick={() => handleSelectArtist(artist)}
                    className={`p-3 rounded-2xl border transition-colors flex flex-col gap-2 cursor-pointer scroll-mt-3 ${
                      isSelected
                        ? 'bg-orange-50/95 border-2 border-orange-500 shadow-lg shadow-orange-500/10'
                        : 'bg-white/85 border-slate-200/80 hover:border-orange-300 hover:bg-white shadow-xs'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-20 h-14 sm:w-24 sm:h-16 rounded overflow-hidden shrink-0 bg-slate-100 shadow-sm">
                          <img 
                            src={getArtistAvatar(artist.id, artist.name, artist.type)} 
                            alt={artist.name} 
                            className="w-full h-full object-cover object-center"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                        <div className="min-w-0">
                          <h4 className={`text-sm font-extrabold leading-tight truncate ${isSelected ? 'text-orange-700' : 'text-slate-900'}`}>
                            {artist.name}
                          </h4>
                          <span className={`text-[10px] font-black uppercase ${
                            artist.type === 'Group' ? 'text-amber-600' : 'text-orange-600'
                          }`}>
                            {artist.type}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-1.5 shrink-0">
                        <span className="text-[10px] font-extrabold text-orange-700 bg-white border border-slate-200 px-2 py-0.5 rounded flex items-center gap-1">
                          <MapPin className="w-2.5 h-2.5" />
                          <span>{artist.totalPerformances} Cities</span>
                        </span>

                        <button
                          type="button"
                          onClick={(e) => handleToggleArtistCollapse(e, artist.id)}
                          className={`px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1 border transition-colors cursor-pointer ${
                            isExpanded
                              ? 'bg-white text-orange-700 border-slate-200 hover:bg-orange-500 hover:text-white hover:border-orange-600'
                              : 'bg-white text-slate-700 border-slate-200 hover:bg-orange-500 hover:text-white hover:border-orange-600'
                          }`}
                          title={isExpanded ? 'Collapse / Hide locations' : 'Expand locations'}
                        >
                          {isExpanded ? (
                            <>
                              <ChevronUp className="w-3 h-3" />
                              <span>Hide</span>
                            </>
                          ) : (
                            <>
                              <ChevronDown className="w-3 h-3" />
                              <span>Cities</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Regional breakdown pill tags */}
                    <div className="flex flex-wrap items-center gap-1 pt-1 text-[10px]">
                      {artist.metroManila.length > 0 && (
                        <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700 font-semibold">
                          NCR: {artist.metroManila.length}
                        </span>
                      )}
                      {artist.luzon.length > 0 && (
                        <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700 font-semibold">
                          Luzon: {artist.luzon.length}
                        </span>
                      )}
                      {artist.visayas.length > 0 && (
                        <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700 font-semibold">
                          Visayas: {artist.visayas.length}
                        </span>
                      )}
                      {artist.mindanao.length > 0 && (
                        <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700 font-semibold">
                          Mindanao: {artist.mindanao.length}
                        </span>
                      )}
                    </div>

                    {artist.notes && (
                      <p className="text-[10px] text-amber-800 italic bg-amber-50/80 border border-amber-200/80 rounded px-2 py-1 line-clamp-2">
                        {artist.notes}
                      </p>
                    )}

                    {/* Expanded list of all performance locations when artist directory is expanded */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="mt-1 pt-2.5 border-t border-orange-200/80 flex flex-col gap-2.5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[10px] font-black uppercase tracking-wider text-orange-700">
                                All Performance Locations ({artist.totalPerformances})
                              </span>
                              <button
                                type="button"
                                onClick={(e) => handleToggleArtistCollapse(e, artist.id)}
                                className="px-2 py-0.5 rounded bg-white hover:bg-orange-500 border border-slate-200 hover:border-orange-600 text-orange-700 hover:text-white text-[9px] font-bold flex items-center gap-0.5 transition-colors cursor-pointer shrink-0"
                                title="Collapse locations"
                              >
                                <ChevronUp className="w-2.5 h-2.5" />
                                <span>Collapse</span>
                              </button>
                            </div>

                            <div className="flex flex-col gap-2 max-h-60 overflow-y-auto overscroll-contain custom-orange-scroll pr-1">
                              {[
                                { label: 'Metro Manila (NCR)', cities: artist.metroManila, regionKey: 'Metro Manila' },
                                { label: 'Luzon', cities: artist.luzon, regionKey: 'Luzon' },
                                { label: 'Visayas', cities: artist.visayas, regionKey: 'Visayas' },
                                { label: 'Mindanao', cities: artist.mindanao, regionKey: 'Mindanao' },
                              ]
                                .filter((group) => group.cities.length > 0)
                                .map((group) => (
                                  <div key={group.regionKey} className="flex flex-col gap-1">
                                    <span className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500">
                                      {group.label} ({group.cities.length})
                                    </span>
                                    <div className="flex flex-wrap gap-1">
                                      {group.cities.map((city, cIdx) => {
                                        const isCityActive = activePinCity?.cityName === city;
                                        return (
                                          <button
                                            key={`${group.regionKey}-${city}-${cIdx}`}
                                            type="button"
                                            onClick={(e) => handleFocusCity(e, artist, city, group.regionKey)}
                                            className={`group px-2 py-1 rounded text-[10px] font-bold flex items-center gap-1 transition-all duration-200 active:scale-95 cursor-pointer border ${
                                              isCityActive
                                                ? 'bg-orange-500 text-white border-orange-600 shadow-xs ring-2 ring-orange-300/80'
                                                : 'bg-white hover:bg-orange-500 text-slate-800 hover:text-white border-slate-200 hover:border-orange-600'
                                            }`}
                                          >
                                            <MapPin className={`w-2.5 h-2.5 shrink-0 transition-colors ${isCityActive ? 'text-white' : 'text-orange-500 group-hover:text-white'}`} />
                                            <span className="text-left leading-tight">{city}</span>
                                          </button>
                                        );
                                      })}
                                    </div>
                                  </div>
                                ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })
            )}

          </div>

          {/* Sidebar Footer */}
          <div className="p-3 bg-white/50 border-t border-slate-200/70 text-[10px] text-slate-600 flex items-center justify-between shrink-0 font-semibold">
            <span>Source: PDF OPM Performance Dataset</span>
            <span className="text-orange-600 font-bold">Tunog Pinas 2026</span>
          </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default PhilippineMapPage;
