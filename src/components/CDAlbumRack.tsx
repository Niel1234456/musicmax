import React, { useState, useRef, useEffect, useCallback, useMemo, memo } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  ChevronLeft, 
  ChevronRight, 
  Disc, 
  MapPin, 
  Sparkles, 
  X, 
  Search, 
  Sliders, 
  Maximize2,
  ChevronDown,
  ChevronUp,
  Eye,
  Layers,
  RotateCcw
} from 'lucide-react';
import { ALBUMS_DATA, Album, Song } from '../data/albums';
import { 
  createSpineTexture, 
  createCoverTexture, 
  createBackTexture, 
  createContactShadowTexture,
  createSoftAmbientShadowTexture
} from '../utils/textureGenerator';

interface FontStyleConfig {
  fontFamily: string;
  className: string;
}

const ARTIST_FONT_STYLES: FontStyleConfig[] = [
  {
    fontFamily: "'Playfair Display', Georgia, serif",
    className: 'italic font-normal text-white tracking-normal px-1 sm:px-2 drop-shadow-md',
  },
  {
    fontFamily: "'Space Grotesk', system-ui, sans-serif",
    className: 'font-extrabold uppercase tracking-widest text-white px-1 sm:px-2 drop-shadow-md',
  },
  {
    fontFamily: "'Caveat', cursive",
    className: 'font-bold text-white text-[1.15em] lowercase px-1 sm:px-2 rotate-[-2deg] inline-block drop-shadow-md',
  },
  {
    fontFamily: "'Syne', sans-serif",
    className: 'font-black uppercase tracking-tighter text-white px-1 sm:px-2 scale-105 inline-block drop-shadow-md',
  },
  {
    fontFamily: "'Cinzel', serif",
    className: 'font-black uppercase tracking-[0.18em] text-white px-1 sm:px-2 drop-shadow-md',
  },
  {
    // 6th & Final Font: Plus Jakarta Sans
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    className: 'font-black tracking-tight text-white px-1 sm:px-2 inline-block drop-shadow-md',
  }
];


const TopTitleHeader = memo(function TopTitleHeader({ shouldAnimate }: { shouldAnimate: boolean }) {
  const [currentFontIndex, setCurrentFontIndex] = useState<number>(0);

  // 1. Font Interval Loop: 1-second interval, stops at 6th font (Plus Jakarta Sans)
  useEffect(() => {
    if (!shouldAnimate) {
        setCurrentFontIndex(0);
        return;
    }

    if (currentFontIndex >= ARTIST_FONT_STYLES.length - 1) {
      // Reached the final font (Plus Jakarta Sans), stay on it
      return;
    }

    const fontTimer = setInterval(() => {
      setCurrentFontIndex((prevIndex) => {
        if (prevIndex < ARTIST_FONT_STYLES.length - 1) {
          return prevIndex + 1;
        }
        return prevIndex;
      });
    }, 1000); // 1-second interval

    return () => clearInterval(fontTimer);
  }, [shouldAnimate, currentFontIndex]);

  return (
    <div className={`relative z-30 w-full max-w-[1440px] mx-auto flex flex-col items-center text-center pt-4 sm:pt-6 lg:pt-8 pb-2 px-4 transition-all duration-1000 ${shouldAnimate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white font-display tracking-tight flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-3">
        <span>Top 10</span>
        
        {/* Dynamic Cycling Word 'Artists' */}
        <span 
          className={`transition-all duration-300 ease-in-out inline-block ${ARTIST_FONT_STYLES[currentFontIndex].className}`}
          style={{ fontFamily: ARTIST_FONT_STYLES[currentFontIndex].fontFamily }}
        >
          Artists
        </span>

        <span>of the Week</span>
      </h1>

      <p className="text-xs sm:text-sm font-medium text-amber-100/90 max-w-2xl mt-2 leading-relaxed">
        Discover the most streamed music, trending tracks, and standout chart-topping performers making waves across the music scene this week.
      </p>
    </div>
  );
});

export function CDAlbumRack() {
  const [albums, setAlbums] = useState<Album[]>(ALBUMS_DATA);
  const [selectedIndex, setSelectedIndex] = useState<number>(0); // First album by default
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Animation state
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const shouldAnimateRef = useRef(false);

  useEffect(() => {
    shouldAnimateRef.current = shouldAnimate;
  }, [shouldAnimate]);

  useEffect(() => {
    const page2Element = document.getElementById('glass-page');
    if (!page2Element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShouldAnimate(true);
          } else {
            setShouldAnimate(false);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(page2Element);
    return () => observer.disconnect();
  }, []);

  // Perspective & View Mode Controls
  // 'edge-on' = central blocks viewed edge-on with narrow spines facing camera (default per user request)
  // 'straight' = straight facing forward with zero tilt
  // 'front-facing' = central block facing front, flanks angled outward
  const [viewMode, setViewMode] = useState<'straight' | 'edge-on' | 'front-facing'>('edge-on');
  const [cameraAngleTilt, setCameraAngleTilt] = useState<number>(0); // vertical tilt angle (default 0 for straight)
  const [isDockCollapsed, setIsDockCollapsed] = useState<boolean>(false);

  // Player state
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeSong, setActiveSong] = useState<Song | null>(null);
  const [songProgress, setSongProgress] = useState<number>(20);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  
  // Expanded 3D Case Inspector Modal
  const [isCaseOpenModal, setIsCaseOpenModal] = useState<boolean>(false);
  const [modalAlbum, setModalAlbum] = useState<Album | null>(null);
  const [isHingeOpen, setIsHingeOpen] = useState<boolean>(false);

  // Canvas & Three.js Refs
  const mountRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const albumGroupRef = useRef<THREE.Group | null>(null);
  const albumMeshesRef = useRef<THREE.Mesh[]>([]);
  const slideProgressRef = useRef<number>(10); // Start at 10 (right)

  // Smooth scroll tracking
  const targetScrollRef = useRef<number>(0);
  const currentScrollRef = useRef<number>(0);
  const isDraggingRef = useRef<boolean>(false);
  const dragStartXRef = useRef<number>(0);
  const dragStartScrollRef = useRef<number>(0);

  // Filtered albums (memoized to prevent 3D mesh teardowns on state updates)
  const filteredAlbums = useMemo(() => {
    return albums.filter((alb) => {
      const matchesCategory = selectedCategory === 'All' || alb.genre === selectedCategory;
      const matchesSearch = alb.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            alb.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            (alb.municipality && alb.municipality.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [albums, selectedCategory, searchQuery]);

  const activeAlbum = filteredAlbums[selectedIndex] || filteredAlbums[0] || albums[0];

  // Cached AudioContext to eliminate main thread interaction latency
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Sound feedback synthesizer
  const playSoundEffect = (type: 'tick' | 'click' | 'eject') => {
    try {
      if (!audioCtxRef.current) {
        const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioCtxClass) {
          audioCtxRef.current = new AudioCtxClass();
        }
      }
      const ctx = audioCtxRef.current;
      if (!ctx) return;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'tick') {
        osc.frequency.setValueAtTime(750, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(320, ctx.currentTime + 0.04);
        gain.gain.setValueAtTime(0.04, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
        osc.start();
        osc.stop(ctx.currentTime + 0.04);
      } else if (type === 'click') {
        osc.frequency.setValueAtTime(450, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.06);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
        osc.start();
        osc.stop(ctx.currentTime + 0.06);
      } else if (type === 'eject') {
        osc.frequency.setValueAtTime(220, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(650, ctx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.06, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
        osc.start();
        osc.stop(ctx.currentTime + 0.12);
      }
    } catch (e) {
      // AudioContext fallback
    }
  };

  // Keep targetScroll bounded when filters change
  useEffect(() => {
    if (filteredAlbums.length > 0) {
      const clamped = Math.min(Math.max(0, selectedIndex), filteredAlbums.length - 1);
      setSelectedIndex(clamped);
      targetScrollRef.current = clamped;
    }
  }, [filteredAlbums.length, selectedCategory, searchQuery]);

  // Audio progress simulation
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setSongProgress((prev) => (prev >= 100 ? 0 : prev + 1));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Keep refs synchronized to prevent WebGLRenderer teardowns on state updates
  const filteredAlbumsRef = useRef(filteredAlbums);
  useEffect(() => {
    filteredAlbumsRef.current = filteredAlbums;
  }, [filteredAlbums]);

  const selectedIndexRef = useRef(selectedIndex);
  useEffect(() => {
    selectedIndexRef.current = selectedIndex;
  }, [selectedIndex]);

  // Handle manual navigation with instant 0ms response
  const handleNextAlbum = useCallback(() => {
    const list = filteredAlbumsRef.current;
    if (list.length === 0) return;
    const nextIdx = Math.min(list.length - 1, Math.round(targetScrollRef.current) + 1);
    targetScrollRef.current = nextIdx;
    setSelectedIndex(nextIdx);
    setTimeout(() => playSoundEffect('tick'), 0);
  }, []);

  const handlePrevAlbum = useCallback(() => {
    const list = filteredAlbumsRef.current;
    if (list.length === 0) return;
    const prevIdx = Math.max(0, Math.round(targetScrollRef.current) - 1);
    targetScrollRef.current = prevIdx;
    setSelectedIndex(prevIdx);
    setTimeout(() => playSoundEffect('tick'), 0);
  }, []);

  const handleSelectIndex = useCallback((idx: number) => {
    const list = filteredAlbumsRef.current;
    const clamped = Math.min(Math.max(0, idx), list.length - 1);
    targetScrollRef.current = clamped;
    setSelectedIndex(clamped);
    setTimeout(() => playSoundEffect('tick'), 0);
  }, []);

  const handleOpenModal = (album: Album) => {
    playSoundEffect('eject');
    setModalAlbum(album);
    setIsCaseOpenModal(true);
    setIsHingeOpen(false);
    setActiveSong(album.tracks[0] || null);
    setIsPlaying(true);
    setTimeout(() => setIsHingeOpen(true), 350);
  };

  // Three.js Scene Setup & Animation Loop
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Software WebGL Detection
    const isSoftwareGl = (() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = container.clientWidth;
    const height = container.clientHeight;

    // 2. Renderer initialization
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: true
    });
    renderer.debug.checkShaderErrors = false;
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    // 3. Scene & Camera (Straight eye level perspective)
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 9.8);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // 4. Studio Environment Map
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    // 5. Studio Lighting Rig
    const keyLight = new THREE.DirectionalLight(0xfffaee, 2.4);
    keyLight.position.set(6, 8, 7);
    keyLight.castShadow = !isSoftwareGl;
    if (keyLight.castShadow) {
      keyLight.shadow.mapSize.width = 1024;
      keyLight.shadow.mapSize.height = 1024;
      keyLight.shadow.bias = -0.0003;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const fillLight = new THREE.HemisphereLight(0xbae6fd, 0x0f172a, 1.2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xf59e0b, 1.1);
    rimLight.position.set(-7, 4, -4);
    scene.add(rimLight);

    // 7. Group to hold Album Blocks
    const albumGroup = new THREE.Group();
    scene.add(albumGroup);
    albumGroupRef.current = albumGroup;

    // Rebuild album 3D meshes - Sleek Thin Album Blocks (matching reference image)
    albumMeshesRef.current = [];
    const blockWidth = 3.2;
    const blockHeight = 4.1;
    const blockDepth = 0.15;
    const boxGeo = new THREE.BoxGeometry(blockWidth, blockHeight, blockDepth);

    // Render continuous refresh callback for cover image loads
    const requestRefresh = () => {
      renderer.render(scene, camera);
    };

    filteredAlbums.forEach((album, index) => {
      const coverTex = createCoverTexture(album, maxAnisotropy, requestRefresh, index + 1);
      const backTex = createBackTexture(album, maxAnisotropy);
      const spineTex = createSpineTexture(album, maxAnisotropy);

      // Material for 6 faces:
      // 0: +X (Right spine face)
      // 1: -X (Left spine face)
      // 2: +Y (Top plastic/paper edge)
      // 3: -Y (Bottom edge)
      // 4: +Z (Front Cover Graphic)
      // 5: -Z (Back Cover Graphic)
      const materials = [
        new THREE.MeshStandardMaterial({
          map: spineTex,
          roughness: 0.25,
          metalness: 0.15
        }),
        new THREE.MeshStandardMaterial({
          map: spineTex,
          roughness: 0.25,
          metalness: 0.15
        }),
        new THREE.MeshStandardMaterial({
          color: 0x1e293b,
          roughness: 0.6,
          metalness: 0.1
        }),
        new THREE.MeshStandardMaterial({
          color: 0x0f172a,
          roughness: 0.8
        }),
        new THREE.MeshStandardMaterial({
          map: coverTex,
          roughness: 0.2,
          metalness: 0.1
        }),
        new THREE.MeshStandardMaterial({
          map: backTex,
          roughness: 0.35,
          metalness: 0.05
        })
      ];

      const mesh = new THREE.Mesh(boxGeo, materials);
      mesh.castShadow = !isSoftwareGl;
      mesh.receiveShadow = !isSoftwareGl;
      mesh.userData = { album, index };

      // Dual-tier enhanced floor shadows underneath each CD album:
      // 1. Core contact occlusion shadow (crisp, deep & grounding)
      const coreShadowGeo = new THREE.PlaneGeometry(blockWidth * 1.35, blockDepth * 12);
      const coreShadowMat = new THREE.MeshBasicMaterial({
        map: createContactShadowTexture(),
        transparent: true,
        opacity: 0.92,
        depthWrite: false
      });
      const coreShadowMesh = new THREE.Mesh(coreShadowGeo, coreShadowMat);
      coreShadowMesh.rotation.x = -Math.PI / 2;
      coreShadowMesh.position.set(0, -blockHeight / 2 - 0.015, 0);
      mesh.add(coreShadowMesh);

      // 2. Wide soft ambient drop shadow (photographic atmospheric blur)
      const ambientShadowGeo = new THREE.PlaneGeometry(blockWidth * 1.7, blockDepth * 24);
      const ambientShadowMat = new THREE.MeshBasicMaterial({
        map: createSoftAmbientShadowTexture(),
        transparent: true,
        opacity: 0.65,
        depthWrite: false
      });
      const ambientShadowMesh = new THREE.Mesh(ambientShadowGeo, ambientShadowMat);
      ambientShadowMesh.rotation.x = -Math.PI / 2;
      ambientShadowMesh.position.set(0, -blockHeight / 2 - 0.035, 0);
      mesh.add(ambientShadowMesh);

      albumGroup.add(mesh);
      albumMeshesRef.current.push(mesh);
    });
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handleCanvasClick = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(albumMeshesRef.current);

      if (intersects.length > 0) {
        const hitMesh = intersects[0].object as THREE.Mesh;
        const clickedIdx = hitMesh.userData.index;

        if (clickedIdx === selectedIndexRef.current) {
          handleOpenModal(hitMesh.userData.album);
        } else {
          handleSelectIndex(clickedIdx);
        }
      }
    };

    // Keyboard Arrow key navigation for instant response
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrevAlbum();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNextAlbum();
      }
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('click', handleCanvasClick);
    window.addEventListener('keydown', handleKeyDown);

    // 9. Render Loop with Instant Kinematics (Zero Delay Lerp)
    let animId = 0;
    let lastTime = performance.now();

    const animate = () => {
      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      // Much smoother organic lerp (8 = buttery momentum)
      currentScrollRef.current = THREE.MathUtils.damp(
        currentScrollRef.current,
        targetScrollRef.current,
        8,
        delta
      );

      const curScroll = currentScrollRef.current;

      // Update Camera position smoothly
      camera.position.y = THREE.MathUtils.damp(camera.position.y, cameraAngleTilt * 0.05, 8, delta);
      camera.lookAt(0, 0, 0);

      // Position each upright album block in the 3D row
      const targetSlideOffset = shouldAnimateRef.current ? 0 : 10;
      slideProgressRef.current = THREE.MathUtils.damp(slideProgressRef.current, targetSlideOffset, 4, delta);
      const slideOffset = slideProgressRef.current;

      albumMeshesRef.current.forEach((mesh, idx) => {
        const offset = idx - curScroll;
        const absOffset = Math.abs(offset);
        
        // FIXED SPINE-FACING FRONT DISPLAY (Spine facing front, zero rotation on slide)
        // Dynamic spacing that opens up a gap in the center for the front-facing album
        const baseSpacing = 1.3;
        // PUSH LOGIC: Re-introducing a controlled gap to prevent overlap with the wide front-facing album
        // We only push albums that are not the active one (offset != 0) to create clearance
        const clearanceGap = 2.2;
        const posX = (offset * baseSpacing + Math.tanh(offset * 2.0) * clearanceGap) - 2.8 + slideOffset;
        
        // STRAIGHT POSITION: Flatter linear recede with an elevated forward pop for the active album
        const forwardPop = 1.8 * Math.exp(-Math.pow(absOffset, 2) * 4);
        const posZ = forwardPop - (absOffset * 0.1); 
        const posY = -0.5;

        mesh.position.set(posX, posY, posZ);

        // Fixed rotation: Active album faces directly front (0), others have a 3/4 perspective (1.2 or -1.2)
        const targetRotationY = absOffset < 0.45 ? 0 : (offset > 0 ? 1.2 : -1.2);
        mesh.rotation.y = THREE.MathUtils.damp(mesh.rotation.y, targetRotationY, 7, delta);
        mesh.rotation.x = 0;
        mesh.rotation.z = 0;

        // Active album elevated focus scale highlight & extra forward pop
        const targetScale = Math.max(0.88, (absOffset < 0.45 ? 1.12 : 1.05) - absOffset * 0.05);
        mesh.scale.setScalar(THREE.MathUtils.damp(mesh.scale.x, targetScale, 9, delta));
        
        // Apply opacity/fade effect
        (mesh.material as THREE.MeshStandardMaterial[]).forEach(mat => {
          mat.transparent = true;
          mat.opacity = THREE.MathUtils.damp(mat.opacity, shouldAnimateRef.current ? 1 : 0, 4, delta);
        });
      });

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        animId = window.setTimeout(animate, 60);
      } else {
        animId = requestAnimationFrame(animate);
      }
    };

    animate();

    // 10. Window Resize Handler
    const handleResize = () => {
      if (!container || !rendererRef.current || !cameraRef.current) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup ONLY when component unmounts from page
    return () => {
      if (isSoftwareGl) clearTimeout(animId);
      else cancelAnimationFrame(animId);

      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
      domEl.removeEventListener('click', handleCanvasClick);

      if (rendererRef.current && rendererRef.current.domElement) {
        rendererRef.current.dispose();
        if (container.contains(rendererRef.current.domElement)) {
          container.removeChild(rendererRef.current.domElement);
        }
      }
    };
  }, []); // Run ONLY once on mount to keep WebGL GPU context persistent

  // Rebuild 3D album meshes when search/filter changes (without destroying WebGLRenderer)
  useEffect(() => {
    const scene = sceneRef.current;
    const albumGroup = albumGroupRef.current;
    const renderer = rendererRef.current;
    if (!scene || !albumGroup || !renderer) return;

    // Clear previous meshes
    while (albumGroup.children.length > 0) {
      const obj = albumGroup.children[0] as THREE.Mesh;
      albumGroup.remove(obj);
      if (obj.geometry) obj.geometry.dispose();
      if (Array.isArray(obj.material)) {
        obj.material.forEach((m) => m.dispose());
      }
    }
    albumMeshesRef.current = [];

    const isSoftwareGl = false;
    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const blockWidth = 3.2;
    const blockHeight = 4.1;
    const blockDepth = 0.15;
    const boxGeo = new THREE.BoxGeometry(blockWidth, blockHeight, blockDepth);

    const requestRefresh = () => {
      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
    };

    filteredAlbums.forEach((album, index) => {
      const coverTex = createCoverTexture(album, maxAnisotropy, requestRefresh, index + 1);
      const backTex = createBackTexture(album, maxAnisotropy);
      const spineTex = createSpineTexture(album, maxAnisotropy);

      const materials = [
        new THREE.MeshStandardMaterial({ map: spineTex, roughness: 0.25, metalness: 0.15 }),
        new THREE.MeshStandardMaterial({ map: spineTex, roughness: 0.25, metalness: 0.15 }),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6, metalness: 0.1 }),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8 }),
        new THREE.MeshStandardMaterial({ map: coverTex, roughness: 0.2, metalness: 0.1 }),
        new THREE.MeshStandardMaterial({ map: backTex, roughness: 0.35, metalness: 0.05 })
      ];

      const mesh = new THREE.Mesh(boxGeo, materials);
      mesh.castShadow = !isSoftwareGl;
      mesh.receiveShadow = !isSoftwareGl;
      mesh.userData = { album, index };

      // Dual-tier enhanced floor shadows underneath each CD album:
      // 1. Core contact occlusion shadow (crisp, deep & grounding)
      const coreShadowGeo = new THREE.PlaneGeometry(blockWidth * 1.35, blockDepth * 12);
      const coreShadowMat = new THREE.MeshBasicMaterial({
        map: createContactShadowTexture(),
        transparent: true,
        opacity: 0.92,
        depthWrite: false
      });
      const coreShadowMesh = new THREE.Mesh(coreShadowGeo, coreShadowMat);
      coreShadowMesh.rotation.x = -Math.PI / 2;
      coreShadowMesh.position.set(0, -blockHeight / 2 - 0.015, 0);
      mesh.add(coreShadowMesh);

      // 2. Wide soft ambient drop shadow (photographic atmospheric blur)
      const ambientShadowGeo = new THREE.PlaneGeometry(blockWidth * 1.7, blockDepth * 24);
      const ambientShadowMat = new THREE.MeshBasicMaterial({
        map: createSoftAmbientShadowTexture(),
        transparent: true,
        opacity: 0.65,
        depthWrite: false
      });
      const ambientShadowMesh = new THREE.Mesh(ambientShadowGeo, ambientShadowMat);
      ambientShadowMesh.rotation.x = -Math.PI / 2;
      ambientShadowMesh.position.set(0, -blockHeight / 2 - 0.035, 0);
      mesh.add(ambientShadowMesh);

      albumGroup.add(mesh);
      albumMeshesRef.current.push(mesh);
    });
  }, [filteredAlbums]);

  return (
    <div className="relative w-full min-h-full flex flex-col justify-between pt-12 sm:pt-16 lg:pt-20 pb-4 px-4 sm:px-8 z-20 text-slate-100 select-none">

      {/* Isolated Top Title Header with Font Loop */}
      <TopTitleHeader shouldAnimate={shouldAnimate} />

      {/* Main 3D WebGL Canvas Container */}
      <div className="relative w-full max-w-[1440px] mx-auto flex-1 flex flex-col items-center justify-center py-2">
        
        {/* Nav Left Arrow */}
        <button
          onClick={handlePrevAlbum}
          disabled={selectedIndex === 0}
          className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-2xl bg-slate-900/80 hover:bg-amber-400 hover:text-slate-950 disabled:opacity-30 disabled:pointer-events-none text-white border border-white/20 backdrop-blur-md flex items-center justify-center shadow-2xl transition-all hover:scale-110 active:scale-95 group"
          title="Previous Album"
        >
          <ChevronLeft className="w-6 h-6 group-hover:-translate-x-0.5 transition-transform" />
        </button>

        {/* Nav Right Arrow */}
        <button
          onClick={handleNextAlbum}
          disabled={selectedIndex === filteredAlbums.length - 1}
          className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-2xl bg-slate-900/80 hover:bg-amber-400 hover:text-slate-950 disabled:opacity-30 disabled:pointer-events-none text-white border border-white/20 backdrop-blur-md flex items-center justify-center shadow-2xl transition-all hover:scale-110 active:scale-95 group"
          title="Next Album"
        >
          <ChevronRight className="w-6 h-6 group-hover:translate-x-0.5 transition-transform" />
        </button>

        {/* Unobstructed Three.js 3D Viewport Mount */}
        <div 
          ref={mountRef}
          className="w-full h-[400px] sm:h-[460px] lg:h-[500px] relative cursor-default overflow-hidden"
        >
          {filteredAlbums.length === 0 && (
            <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-slate-950/80 backdrop-blur-md p-6 text-center">
              <Disc className="w-12 h-12 text-slate-500 mb-3" />
              <h3 className="text-lg font-bold text-white">No Albums Found</h3>
              <p className="text-xs text-slate-400 mt-1">Try clearing search or genre filter.</p>
              <button 
                onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                className="mt-4 px-4 py-2 bg-amber-400 text-slate-950 font-bold text-xs rounded-xl"
              >
                Reset Search
              </button>
            </div>
          )}
        </div>

      </div>



      {/* Interactive Open 3D CD Jewel Case Inspector Modal */}
      {isCaseOpenModal && modalAlbum && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 animate-fadeIn overflow-y-auto">
          <div className="relative w-full max-w-4xl bg-slate-900 border border-white/20 rounded-3xl p-6 sm:p-10 shadow-2xl flex flex-col gap-8 my-auto overflow-hidden">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                  Interactive CD Jewel Case
                </span>
              </div>

              <button 
                onClick={() => setIsCaseOpenModal(false)}
                className="w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Interactive 3D Case Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              
              {/* Left Column: 3D Jewel Case Door Hinge Opening */}
              <div className="relative w-full h-[320px] sm:h-[360px] flex items-center justify-center preserve-3d" style={{ perspective: '1000px' }}>
                
                {/* Back Tray Base */}
                <div className="relative w-[260px] h-[260px] bg-slate-950 border-2 border-white/20 rounded-2xl shadow-2xl p-4 flex flex-col items-center justify-center">
                  
                  {/* The Holographic CD */}
                  <div 
                    className={`relative w-[220px] h-[220px] rounded-full border-4 border-slate-700 shadow-2xl transition-transform duration-1000 flex items-center justify-center overflow-hidden cursor-pointer ${
                      isHingeOpen ? 'translate-x-12 rotate-45 scale-105' : 'translate-x-0'
                    }`}
                    style={{
                      background: 'radial-gradient(circle at 30% 30%, #f1f5f9 0%, #cbd5e1 30%, #94a3b8 60%, #475569 100%)',
                      boxShadow: '0 0 35px rgba(255,255,255,0.2)',
                    }}
                    onClick={() => {
                      playSoundEffect('click');
                      setIsPlaying(!isPlaying);
                    }}
                  >
                    {/* Rainbow Holographic Shine Ring */}
                    <div 
                      className="absolute inset-0 rounded-full pointer-events-none opacity-70"
                      style={{
                        background: 'conic-gradient(from 0deg, rgba(255,0,0,0.4), rgba(255,154,0,0.4), rgba(208,255,0,0.4), rgba(0,255,108,0.4), rgba(0,178,255,0.4), rgba(178,0,255,0.4), rgba(255,0,128,0.4), rgba(255,0,0,0.4))'
                      }}
                    />

                    {/* Disc Center Hole Plastic Hub */}
                    <div className="w-16 h-16 rounded-full bg-slate-950 border-4 border-slate-400/80 flex items-center justify-center shadow-inner z-10">
                      <div className="w-6 h-6 rounded-full bg-slate-800 border border-slate-500" />
                    </div>

                    {/* Album Title Printed on Disc */}
                    <div className="absolute top-6 text-[10px] font-black uppercase tracking-widest text-slate-900 drop-shadow">
                      {modalAlbum.title}
                    </div>
                  </div>

                  {/* Front Plastic Hinge Door */}
                  <div 
                    className={`absolute inset-0 bg-slate-900 border-2 border-white/30 rounded-2xl shadow-2xl overflow-hidden transition-transform duration-1000 ease-out preserve-3d origin-left ${
                      isHingeOpen ? '-rotate-y-120 opacity-80 pointer-events-none' : 'rotate-y-0'
                    }`}
                  >
                    <img src={modalAlbum.coverUrl} alt={modalAlbum.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-black/40 pointer-events-none" />
                  </div>
                </div>

              </div>

              {/* Right Column: Album Details & Tracklist */}
              <div className="flex flex-col gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-amber-400">{modalAlbum.genre}</span>
                    <span className="text-xs text-slate-400">· {modalAlbum.year}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
                    {modalAlbum.title}
                  </h3>
                  <p className="text-base font-semibold text-slate-300">
                    {modalAlbum.artist}
                  </p>
                  {modalAlbum.municipality && (
                    <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-amber-300 bg-amber-500/10 px-3 py-1 rounded-lg border border-amber-500/20">
                      <MapPin className="w-3.5 h-3.5 text-orange-400" />
                      <span>{modalAlbum.municipality}</span>
                    </div>
                  )}
                </div>

                <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3.5 rounded-2xl border border-white/10">
                  {modalAlbum.description}
                </p>

                {/* Tracklist Table */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Tracklist</h4>
                  <div className="space-y-1.5 max-h-48 overflow-y-auto pr-2 no-scrollbar">
                    {modalAlbum.tracks.map((song, i) => {
                      const isCurrentSong = activeSong?.id === song.id;
                      return (
                        <div 
                          key={song.id}
                          onClick={() => {
                            setActiveSong(song);
                            setIsPlaying(true);
                            playSoundEffect('click');
                          }}
                          className={`p-2.5 rounded-xl text-xs flex items-center justify-between cursor-pointer transition-all ${
                            isCurrentSong 
                              ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30 font-bold' 
                              : 'bg-slate-950/40 text-slate-300 hover:bg-white/5 border border-white/5'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-slate-500 font-mono w-4">{i + 1}</span>
                            <span>{song.title}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-[10px] text-slate-400">{song.plays} plays</span>
                            <span className="font-mono text-slate-400">{song.duration}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
