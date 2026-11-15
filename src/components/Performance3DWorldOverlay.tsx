/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useMap, useMapsLibrary } from '@vis.gl/react-google-maps';

interface Coords {
  lat: number;
  lng: number;
}

interface ElevationGridData {
  centerElev: number;
  minElev: number;
  maxElev: number;
  gridSize: number;
  halfSpanMeters: number;
  elevations: number[];
}

interface NearbyFeaturePoint {
  lat: number;
  lng: number;
  primaryType: string;
}

interface CityEnvironmentData {
  elevation: ElevationGridData | null;
  greenSpots: NearbyFeaturePoint[];
  houseSpots: NearbyFeaturePoint[];
}

interface Disposables {
  geos: THREE.BufferGeometry[];
  mats: THREE.Material[];
  textures: THREE.Texture[];
}

// 21x21 = 441 elevation points in 1 API call (well within Google's 512-point request limit)
const GRID_SIZE = 21;
const HALF_SPAN_METERS = 1500;
const RELIEF_EXAGGERATION = 1.38;

function seededUnit(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

// Deterministic 2D value noise & fBm for organic ridge/rock micro-relief on real hills
function hash2D(ix: number, iy: number): number {
  const n = Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function valueNoise2D(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);

  const a = hash2D(ix, iy);
  const b = hash2D(ix + 1, iy);
  const c = hash2D(ix, iy + 1);
  const d = hash2D(ix + 1, iy + 1);

  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm2D(x: number, y: number): number {
  let value = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < 4; i++) {
    value += amp * (valueNoise2D(x * freq, y * freq) * 2 - 1);
    freq *= 2.05;
    amp *= 0.48;
  }
  return value;
}

function getMetersPerDegree(lat: number) {
  return {
    latMeters: 110540,
    lngMeters: 111320 * Math.cos((lat * Math.PI) / 180),
  };
}

function sampleRawElevationAtXY(
  grid: ElevationGridData | null,
  xMeters: number,
  yMeters: number
): number {
  if (!grid) return 0;
  const { gridSize, halfSpanMeters, elevations, centerElev } = grid;
  const u = THREE.MathUtils.clamp(
    ((xMeters + halfSpanMeters) / (2 * halfSpanMeters)) * (gridSize - 1),
    0,
    gridSize - 1
  );
  const v = THREE.MathUtils.clamp(
    ((yMeters + halfSpanMeters) / (2 * halfSpanMeters)) * (gridSize - 1),
    0,
    gridSize - 1
  );

  const ix = Math.min(gridSize - 2, Math.floor(u));
  const iy = Math.min(gridSize - 2, Math.floor(v));
  const fx = u - ix;
  const fy = v - iy;

  const e00 = elevations[iy * gridSize + ix] ?? centerElev;
  const e10 = elevations[iy * gridSize + (ix + 1)] ?? centerElev;
  const e01 = elevations[(iy + 1) * gridSize + ix] ?? centerElev;
  const e11 = elevations[(iy + 1) * gridSize + (ix + 1)] ?? centerElev;

  const e0 = e00 * (1 - fx) + e10 * fx;
  const e1 = e01 * (1 - fx) + e11 * fx;
  const elev = e0 * (1 - fy) + e1 * fy;

  return Math.max(0, elev - centerElev);
}

// Single source of truth for sculpted mountain height so terrain, trees, rocks, and hillside houses sit flush
function getSculptedTerrainZ(
  grid: ElevationGridData | null,
  xMeters: number,
  yMeters: number
): number {
  if (!grid) return 0;
  const dist = Math.hypot(xMeters, yMeters);
  let z = sampleRawElevationAtXY(grid, xMeters, yMeters) * RELIEF_EXAGGERATION;

  // Keep the central city performance beacon/streets clean and flat
  if (dist < 125) {
    z *= THREE.MathUtils.smoothstep(dist, 45, 125);
  }

  // Smoothly taper perimeter down into the surrounding street grid without hard cutoffs
  if (dist > grid.halfSpanMeters * 0.68) {
    const edgeT =
      1 - THREE.MathUtils.smoothstep(dist, grid.halfSpanMeters * 0.68, grid.halfSpanMeters * 0.96);
    z *= edgeT;
  }

  // Add sculpted ridge/crag detail ONLY where real terrain rises above flat streets
  if (z > 4) {
    const detailMask = THREE.MathUtils.smoothstep(z, 4, 34);
    const ridgeNoise = 1 - Math.abs(fbm2D(xMeters * 0.0045 + 11.3, yMeters * 0.0045 + 5.7));
    const microCrag = fbm2D(xMeters * 0.014 - 3.2, yMeters * 0.014 + 8.1);
    const sculpturalOffset = (ridgeNoise * 16 - 5 + microCrag * 6.5) * detailMask;
    z = Math.max(0, z + sculpturalOffset);
  }

  return z;
}

// Procedural high-detail terrain albedo + bump + roughness maps (zero external files)
function createTerrainTextures(disposables: Disposables) {
  const size = 512;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  const cImg = cCtx.createImageData(size, size);
  const bImg = bCtx.createImageData(size, size);

  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      // Seamless periodic domain coordinates
      const u = px / size;
      const v = py / size;
      const nx = Math.cos(u * Math.PI * 2) * 2.2;
      const ny = Math.sin(u * Math.PI * 2) * 2.2;
      const nz = Math.cos(v * Math.PI * 2) * 2.2;
      const nw = Math.sin(v * Math.PI * 2) * 2.2;

      const macro = valueNoise2D(nx * 2.5 + nz * 1.4, ny * 2.5 + nw * 1.4);
      const mid = valueNoise2D(nx * 7.2 + nw * 4.1, ny * 7.2 + nz * 4.1);
      const fine = hash2D(px * 1.7 + py * 0.3, py * 1.9 - px * 0.7);

      // Subtle grassy foliage clumps + organic strata texture (multiplicative tint over vertex biome colors)
      const foliageClump = 0.78 + macro * 0.24 + mid * 0.14 + (fine - 0.5) * 0.14;
      const clamped = THREE.MathUtils.clamp(foliageClump, 0.62, 1.15);

      // Slight warm/cool tonal shifts for natural organic variety
      const r = Math.min(255, Math.max(0, Math.round(234 * clamped + (mid - 0.5) * 22)));
      const g = Math.min(255, Math.max(0, Math.round(244 * clamped + (macro - 0.5) * 18)));
      const b = Math.min(255, Math.max(0, Math.round(226 * clamped - (fine - 0.5) * 16)));

      const idx = (py * size + px) * 4;
      cImg.data[idx] = r;
      cImg.data[idx + 1] = g;
      cImg.data[idx + 2] = b;
      cImg.data[idx + 3] = 255;

      // Height/bump intensity for sunlit rocky strata & leafy canopy micro-shadows
      const heightVal = Math.min(
        255,
        Math.max(0, Math.round(128 + (macro - 0.5) * 95 + (mid - 0.5) * 70 + (fine - 0.5) * 40))
      );
      bImg.data[idx] = heightVal;
      bImg.data[idx + 1] = heightVal;
      bImg.data[idx + 2] = heightVal;
      bImg.data[idx + 3] = 255;
    }
  }

  cCtx.putImageData(cImg, 0, 0);
  bCtx.putImageData(bImg, 0, 0);

  // Subtle topographic terrace contour grain overlay in Canvas2D
  cCtx.strokeStyle = 'rgba(20, 65, 35, 0.12)';
  cCtx.lineWidth = 1.5;
  for (let i = 0; i < 14; i++) {
    cCtx.beginPath();
    const yBase = (i / 14) * size;
    cCtx.moveTo(0, yBase);
    for (let x = 0; x <= size; x += 32) {
      const wave = Math.sin((x / size) * Math.PI * 2 + i * 0.9) * 10;
      cCtx.lineTo(x, yBase + wave);
    }
    cCtx.stroke();
  }

  const albedoTex = new THREE.CanvasTexture(colorCanvas);
  albedoTex.colorSpace = THREE.SRGBColorSpace;
  albedoTex.wrapS = THREE.RepeatWrapping;
  albedoTex.wrapT = THREE.RepeatWrapping;
  albedoTex.needsUpdate = true;

  const bumpTex = new THREE.CanvasTexture(bumpCanvas);
  bumpTex.wrapS = THREE.RepeatWrapping;
  bumpTex.wrapT = THREE.RepeatWrapping;
  bumpTex.needsUpdate = true;

  disposables.textures.push(albedoTex, bumpTex);
  return { albedoTex, bumpTex };
}

function buildMountainTerrainGroup(
  grid: ElevationGridData,
  disposables: Disposables
): THREE.Group | null {
  const relief = grid.maxElev - grid.minElev;
  if (relief <= 9) return null;

  const segs = 76;
  const span = grid.halfSpanMeters * 2;
  const cols = segs + 1;

  const rawPositions: number[] = [];
  const rawHeights: number[] = [];
  const rawUVs: number[] = [];

  for (let iy = 0; iy <= segs; iy++) {
    const y = -grid.halfSpanMeters + (iy / segs) * span;
    for (let ix = 0; ix <= segs; ix++) {
      const x = -grid.halfSpanMeters + (ix / segs) * span;
      const z = getSculptedTerrainZ(grid, x, y);

      rawPositions.push(x, y, z);
      rawHeights.push(z);
      // Tile procedural rock/foliage texture every ~210 meters for crisp close-up detail
      rawUVs.push((x + grid.halfSpanMeters) / 210, (y + grid.halfSpanMeters) / 210);
    }
  }

  const hasVisibleMountain = rawHeights.some((h) => h >= 6.5);
  if (!hasVisibleMountain) return null;

  const indices: number[] = [];
  for (let iy = 0; iy < segs; iy++) {
    for (let ix = 0; ix < segs; ix++) {
      const a = iy * cols + ix;
      const b = a + 1;
      const c = (iy + 1) * cols + ix;
      const d = c + 1;

      // Only emit triangles over elevated hillsides/mountains; leave flat urban streets crisp & clear
      if (Math.max(rawHeights[a], rawHeights[b], rawHeights[c]) >= 3.2) {
        indices.push(a, b, c);
      }
      if (Math.max(rawHeights[b], rawHeights[d], rawHeights[c]) >= 3.2) {
        indices.push(b, d, c);
      }
    }
  }

  if (indices.length === 0) return null;

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(rawPositions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(rawUVs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  // Biome color shading driven by real elevation + real cliff slope (normal.z)
  const normalAttr = geo.getAttribute('normal');
  const colors = new Float32Array(cols * cols * 3);

  const footholdGrass = new THREE.Color('#86efac');
  const valleyMeadow = new THREE.Color('#4ade80');
  const midForest = new THREE.Color('#16a34a');
  const deepCanopy = new THREE.Color('#166534');
  const cliffStone = new THREE.Color('#78716c');
  const paleLimestone = new THREE.Color('#a8a29e');
  const summitRidge = new THREE.Color('#d6d3d1');
  const tempColor = new THREE.Color();

  for (let i = 0; i < rawHeights.length; i++) {
    const h = rawHeights[i];
    const nz = THREE.MathUtils.clamp(normalAttr ? normalAttr.getZ(i) : 1, 0, 1);
    const ix = i % cols;
    const iy = Math.floor(i / cols);
    const x = -grid.halfSpanMeters + (ix / segs) * span;
    const y = -grid.halfSpanMeters + (iy / segs) * span;

    // 1. Elevation-driven tropical greenery ramp
    if (h < 18) {
      tempColor.lerpColors(footholdGrass, valleyMeadow, THREE.MathUtils.clamp(h / 18, 0, 1));
    } else if (h < 52) {
      tempColor.lerpColors(valleyMeadow, midForest, THREE.MathUtils.clamp((h - 18) / 34, 0, 1));
    } else if (h < 105) {
      tempColor.lerpColors(midForest, deepCanopy, THREE.MathUtils.clamp((h - 52) / 53, 0, 1));
    } else {
      tempColor.lerpColors(deepCanopy, summitRidge, THREE.MathUtils.clamp((h - 105) / 85, 0, 1));
    }

    // 2. Expose rocky cliff strata on steep slopes (where surface normal tilts away from +Z)
    const rockNoise = valueNoise2D(x * 0.012 + 4.1, y * 0.012 - 2.3);
    const slopeSteepness = 1 - nz; // 0 = flat, > 0.22 = steep slope/cliff
    const rockMask = THREE.MathUtils.smoothstep(slopeSteepness + (rockNoise - 0.5) * 0.08, 0.14, 0.34);

    if (rockMask > 0.01 && h > 10) {
      const stoneShade = tempColor.clone().lerp(
        rockNoise > 0.55 ? paleLimestone : cliffStone,
        rockMask * 0.88
      );
      tempColor.copy(stoneShade);
    }

    // 3. Subtle contour band lines every 22m of elevation for architectural 3D readability
    const contourMod = Math.abs(((h % 22) / 22) - 0.5) * 2;
    if (h > 8 && contourMod < 0.09) {
      tempColor.multiplyScalar(0.84);
    }

    colors[i * 3] = tempColor.r;
    colors[i * 3 + 1] = tempColor.g;
    colors[i * 3 + 2] = tempColor.b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const { albedoTex, bumpTex } = createTerrainTextures(disposables);

  // Solid opaque textured PBR terrain gives sharp ridge occlusion instead of a blurry transparent film
  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    map: albedoTex,
    bumpMap: bumpTex,
    bumpScale: 4.5,
    roughness: 0.91,
    metalness: 0.03,
    side: THREE.DoubleSide,
  });

  disposables.geos.push(geo);
  disposables.mats.push(mat);

  const mesh = new THREE.Mesh(geo, mat);
  const group = new THREE.Group();
  group.add(mesh);
  return group;
}

function create3DRockOutcropGroup(
  seed: number,
  sharedAssets: {
    rockGeo: THREE.DodecahedronGeometry;
    rockMats: THREE.MeshStandardMaterial[];
  }
): THREE.Group {
  const cluster = new THREE.Group();
  const matA = sharedAssets.rockMats[Math.floor(seededUnit(seed * 3.7) * sharedAssets.rockMats.length)];
  const matB = sharedAssets.rockMats[Math.floor(seededUnit(seed * 7.1) * sharedAssets.rockMats.length)];

  // Primary crag boulder
  const mainBoulder = new THREE.Mesh(sharedAssets.rockGeo, matA);
  const sx = 1.1 + seededUnit(seed * 2.3) * 0.9;
  const sy = 0.9 + seededUnit(seed * 4.1) * 0.8;
  const sz = 0.75 + seededUnit(seed * 5.3) * 0.75;
  mainBoulder.scale.set(sx, sy, sz);
  mainBoulder.position.z = sz * 2.2;
  mainBoulder.rotation.set(
    seededUnit(seed * 1.9) * 0.4,
    seededUnit(seed * 2.9) * 0.4,
    seededUnit(seed * 3.3) * Math.PI * 2
  );
  cluster.add(mainBoulder);

  // Companion shoulder stone
  const sideStone = new THREE.Mesh(sharedAssets.rockGeo, matB);
  const s2 = 0.55 + seededUnit(seed * 8.3) * 0.45;
  sideStone.scale.set(s2 * 1.2, s2, s2 * 0.85);
  sideStone.position.set(
    (seededUnit(seed * 6.1) - 0.5) * 12,
    (seededUnit(seed * 6.7) - 0.5) * 12,
    s2 * 1.6
  );
  sideStone.rotation.z = seededUnit(seed * 9.1) * Math.PI * 2;
  cluster.add(sideStone);

  return cluster;
}

function create3DTreeGroup(
  seed: number,
  scaleMultiplier: number,
  sharedAssets: {
    trunkGeo: THREE.CylinderGeometry;
    crownLowerGeo: THREE.ConeGeometry;
    crownMidGeo: THREE.ConeGeometry;
    crownTopGeo: THREE.IcosahedronGeometry;
    shadowGeo: THREE.CircleGeometry;
    trunkMat: THREE.MeshStandardMaterial;
    foliageMats: THREE.MeshStandardMaterial[];
    shadowMat: THREE.MeshBasicMaterial;
  }
): THREE.Group {
  const tree = new THREE.Group();
  const scale = (0.85 + seededUnit(seed * 3.1) * 0.5) * scaleMultiplier;
  const foliageMat =
    sharedAssets.foliageMats[Math.floor(seededUnit(seed * 7.3) * sharedAssets.foliageMats.length)];

  // Ground contact shadow
  const shadow = new THREE.Mesh(sharedAssets.shadowGeo, sharedAssets.shadowMat);
  shadow.position.z = 0.3;
  tree.add(shadow);

  // Trunk (aligned along +Z up)
  const trunk = new THREE.Mesh(sharedAssets.trunkGeo, sharedAssets.trunkMat);
  trunk.rotation.x = Math.PI / 2;
  trunk.position.z = 3.5;
  tree.add(trunk);

  // Lower canopy tier
  const lower = new THREE.Mesh(sharedAssets.crownLowerGeo, foliageMat);
  lower.rotation.x = Math.PI / 2;
  lower.position.z = 8.4;
  tree.add(lower);

  // Mid canopy tier
  const mid = new THREE.Mesh(sharedAssets.crownMidGeo, foliageMat);
  mid.rotation.x = Math.PI / 2;
  mid.position.z = 11.8;
  tree.add(mid);

  // Upper leafy crown accent
  const top = new THREE.Mesh(sharedAssets.crownTopGeo, foliageMat);
  top.position.z = 14.6;
  tree.add(top);

  tree.scale.set(scale, scale, scale);
  tree.rotation.z = seededUnit(seed * 11.7) * Math.PI * 2;
  return tree;
}

function create3DHouseGroup(
  seed: number,
  sharedAssets: {
    plinthGeo: THREE.BoxGeometry;
    bodyGeo: THREE.BoxGeometry;
    glassGeo: THREE.BoxGeometry;
    roofGeo: THREE.ConeGeometry;
    chimneyGeo: THREE.BoxGeometry;
    plinthMat: THREE.MeshStandardMaterial;
    wallMat: THREE.MeshStandardMaterial;
    glassMat: THREE.MeshStandardMaterial;
    roofMats: THREE.MeshStandardMaterial[];
    chimneyMat: THREE.MeshStandardMaterial;
  }
): THREE.Group {
  const house = new THREE.Group();
  const scale = 0.85 + seededUnit(seed * 5.9) * 0.35;
  const roofMat =
    sharedAssets.roofMats[Math.floor(seededUnit(seed * 13.1) * sharedAssets.roofMats.length)];

  const plinth = new THREE.Mesh(sharedAssets.plinthGeo, sharedAssets.plinthMat);
  plinth.position.z = 0.7;
  house.add(plinth);

  const body = new THREE.Mesh(sharedAssets.bodyGeo, sharedAssets.wallMat);
  body.position.z = 5.2;
  house.add(body);

  const glass = new THREE.Mesh(sharedAssets.glassGeo, sharedAssets.glassMat);
  glass.position.z = 5.6;
  house.add(glass);

  const roof = new THREE.Mesh(sharedAssets.roofGeo, roofMat);
  roof.rotation.x = Math.PI / 2;
  roof.rotation.y = Math.PI / 4;
  roof.position.z = 11.7;
  house.add(roof);

  const chimney = new THREE.Mesh(sharedAssets.chimneyGeo, sharedAssets.chimneyMat);
  chimney.position.set(3.2, -2.2, 12.1);
  house.add(chimney);

  house.scale.set(scale, scale, scale);
  house.rotation.z = Math.floor(seededUnit(seed * 17.3) * 4) * (Math.PI / 2);
  return house;
}

function create3DTowerGroup(
  seed: number,
  sharedAssets: {
    podiumGeo: THREE.BoxGeometry;
    towerBodyGeo: THREE.BoxGeometry;
    towerGlassGeo: THREE.BoxGeometry;
    crownGeo: THREE.BoxGeometry;
    plinthMat: THREE.MeshStandardMaterial;
    wallMat: THREE.MeshStandardMaterial;
    glassMat: THREE.MeshStandardMaterial;
  }
): THREE.Group {
  const tower = new THREE.Group();
  const heightScale = 0.9 + seededUnit(seed * 9.3) * 0.7;

  const podium = new THREE.Mesh(sharedAssets.podiumGeo, sharedAssets.plinthMat);
  podium.position.z = 2.0;
  tower.add(podium);

  const body = new THREE.Mesh(sharedAssets.towerBodyGeo, sharedAssets.wallMat);
  body.position.z = 15.0;
  body.scale.z = heightScale;
  tower.add(body);

  const glassBand = new THREE.Mesh(sharedAssets.towerGlassGeo, sharedAssets.glassMat);
  glassBand.position.z = 15.0 * heightScale;
  glassBand.scale.z = heightScale;
  tower.add(glassBand);

  const crown = new THREE.Mesh(sharedAssets.crownGeo, sharedAssets.glassMat);
  crown.position.z = 27.5 * heightScale + 1.5;
  tower.add(crown);

  tower.rotation.z = seededUnit(seed * 2.7) * Math.PI;
  return tower;
}

export const Performance3DWorldOverlay: React.FC<{
  cityName: string | null;
  coords: Coords | null;
  enabled: boolean;
}> = ({ cityName, coords, enabled }) => {
  const map = useMap();
  const elevationLib = useMapsLibrary('elevation');
  const placesLib = useMapsLibrary('places');

  // Session cache by city key to avoid redundant API calls while panning/rotating
  const sessionCacheRef = useRef<Record<string, CityEnvironmentData>>({});

  useEffect(() => {
    if (!map || !coords || !enabled || !cityName) return;
    if (typeof google === 'undefined' || typeof google.maps?.WebGLOverlayView !== 'function') {
      return;
    }

    let overlay: google.maps.WebGLOverlayView | null = null;
    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    let environmentGroup: THREE.Group | null = null;
    let outerRingMesh: THREE.Mesh | null = null;
    let animId: number | null = null;
    let disposed = false;

    const disposables: Disposables = {
      geos: [],
      mats: [],
      textures: [],
    };

    const cleanupDisposables = () => {
      disposables.geos.forEach((g) => g.dispose());
      disposables.mats.forEach((m) => m.dispose());
      disposables.textures.forEach((t) => t.dispose());
      disposables.geos.length = 0;
      disposables.mats.length = 0;
      disposables.textures.length = 0;
    };

    const populateEnvironmentMeshes = (data: CityEnvironmentData) => {
      if (disposed || !scene || !environmentGroup) return;

      while (environmentGroup.children.length > 0) {
        environmentGroup.remove(environmentGroup.children[0]);
      }

      // 1. Sculpted, Textured 3D Mountains & Elevation Relief
      if (data.elevation) {
        const mountainGroup = buildMountainTerrainGroup(data.elevation, disposables);
        if (mountainGroup) {
          environmentGroup.add(mountainGroup);
        }
      }

      const { latMeters, lngMeters } = getMetersPerDegree(coords.lat);

      // Shared geometries & PBR materials for Trees, Rock Outcrops & Houses
      const trunkGeo = new THREE.CylinderGeometry(0.8, 1.35, 7, 7);
      const crownLowerGeo = new THREE.ConeGeometry(4.8, 6.2, 8);
      const crownMidGeo = new THREE.ConeGeometry(3.8, 5.2, 8);
      const crownTopGeo = new THREE.IcosahedronGeometry(2.6, 0);
      const shadowGeo = new THREE.CircleGeometry(4.6, 16);
      const rockGeo = new THREE.DodecahedronGeometry(6.5, 0);

      const trunkMat = new THREE.MeshStandardMaterial({
        color: 0x78350f,
        roughness: 0.92,
        metalness: 0.02,
      });
      const foliageMats = [
        new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.78, metalness: 0.02 }),
        new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.76, metalness: 0.02 }),
        new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.74, metalness: 0.02 }),
        new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.82, metalness: 0.02 }),
      ];
      const shadowMat = new THREE.MeshBasicMaterial({
        color: 0x14532d,
        transparent: true,
        opacity: 0.22,
        depthWrite: false,
      });
      const rockMats = [
        new THREE.MeshStandardMaterial({ color: 0x78716c, roughness: 0.93, metalness: 0.05 }),
        new THREE.MeshStandardMaterial({ color: 0xa8a29e, roughness: 0.89, metalness: 0.06 }),
        new THREE.MeshStandardMaterial({ color: 0x57534e, roughness: 0.95, metalness: 0.04 }),
      ];

      const plinthGeo = new THREE.BoxGeometry(16, 13, 1.4);
      const bodyGeo = new THREE.BoxGeometry(14.5, 11.5, 7.6);
      const glassGeo = new THREE.BoxGeometry(14.7, 11.7, 2.2);
      const roofGeo = new THREE.ConeGeometry(11.6, 5.4, 4);
      const chimneyGeo = new THREE.BoxGeometry(1.8, 1.8, 3.2);

      const plinthMat = new THREE.MeshStandardMaterial({
        color: 0xcbd5e1,
        roughness: 0.9,
        metalness: 0.05,
      });
      const wallMat = new THREE.MeshStandardMaterial({
        color: 0xf4efe6,
        roughness: 0.82,
        metalness: 0.04,
      });
      const glassMat = new THREE.MeshStandardMaterial({
        color: 0x7dd3fc,
        roughness: 0.16,
        metalness: 0.32,
      });
      const roofMats = [
        new THREE.MeshStandardMaterial({ color: 0xc2410c, roughness: 0.68, metalness: 0.06 }),
        new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.65, metalness: 0.12 }),
        new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.7, metalness: 0.05 }),
      ];
      const chimneyMat = new THREE.MeshStandardMaterial({
        color: 0x9a3412,
        roughness: 0.86,
        metalness: 0.04,
      });

      const podiumGeo = new THREE.BoxGeometry(22, 22, 4.0);
      const towerBodyGeo = new THREE.BoxGeometry(18, 18, 24);
      const towerGlassGeo = new THREE.BoxGeometry(18.4, 18.4, 18);
      const crownGeo = new THREE.BoxGeometry(12, 12, 3.2);

      disposables.geos.push(
        trunkGeo,
        crownLowerGeo,
        crownMidGeo,
        crownTopGeo,
        shadowGeo,
        rockGeo,
        plinthGeo,
        bodyGeo,
        glassGeo,
        roofGeo,
        chimneyGeo,
        podiumGeo,
        towerBodyGeo,
        towerGlassGeo,
        crownGeo
      );
      disposables.mats.push(
        trunkMat,
        ...foliageMats,
        shadowMat,
        ...rockMats,
        plinthMat,
        wallMat,
        glassMat,
        ...roofMats,
        chimneyMat
      );

      const treeAssets = {
        trunkGeo,
        crownLowerGeo,
        crownMidGeo,
        crownTopGeo,
        shadowGeo,
        trunkMat,
        foliageMats,
        shadowMat,
      };
      const rockAssets = { rockGeo, rockMats };

      // 2. 3D Trees at real parks/green spots
      data.greenSpots.forEach((spot, idx) => {
        const baseX = (spot.lng - coords.lng) * lngMeters;
        const baseY = (spot.lat - coords.lat) * latMeters;
        if (Math.hypot(baseX, baseY) > HALF_SPAN_METERS * 0.9) return;

        for (let k = 0; k < 5; k++) {
          const angle = seededUnit(idx * 19 + k * 7) * Math.PI * 2;
          const offsetR = k === 0 ? 0 : 14 + seededUnit(idx * 13 + k * 5) * 22;
          const tx = baseX + Math.cos(angle) * offsetR;
          const ty = baseY + Math.sin(angle) * offsetR;
          if (Math.hypot(tx, ty) < 42) continue;
          const tz = getSculptedTerrainZ(data.elevation, tx, ty);
          const tree = create3DTreeGroup(idx * 10 + k + 1, 1.35, treeAssets);
          tree.position.set(tx, ty, Math.max(0, tz - 0.4));
          environmentGroup!.add(tree);
        }
      });

      // 3. Dense upland forest groves & 3D rock outcrops anchored along real mountain slopes
      if (data.elevation && data.elevation.maxElev - data.elevation.minElev > 9) {
        for (let i = 0; i < 85; i++) {
          const angle = seededUnit(i * 23 + 3) * Math.PI * 2;
          const radius = 155 + seededUnit(i * 31 + 11) * (HALF_SPAN_METERS * 0.72);
          const tx = Math.cos(angle) * radius;
          const ty = Math.sin(angle) * radius;
          const tz = getSculptedTerrainZ(data.elevation, tx, ty);

          if (tz >= 5.5) {
            const treeScale = 1.65 + seededUnit(i * 17 + 5) * 1.15;
            const tree = create3DTreeGroup(i + 500, treeScale, treeAssets);
            // Seat slightly into slope so tilted trunk base never reveals an uphill gap
            tree.position.set(tx, ty, tz - 1.0);
            environmentGroup.add(tree);
          }
        }

        // Sculpted boulder outcrops on mid-to-high mountain slopes
        for (let r = 0; r < 28; r++) {
          const angle = seededUnit(r * 41 + 9) * Math.PI * 2;
          const radius = 190 + seededUnit(r * 29 + 13) * (HALF_SPAN_METERS * 0.68);
          const rx = Math.cos(angle) * radius;
          const ry = Math.sin(angle) * radius;
          const rz = getSculptedTerrainZ(data.elevation, rx, ry);

          if (rz >= 14) {
            const outcrop = create3DRockOutcropGroup(r + 900, rockAssets);
            outcrop.position.set(rx, ry, rz - 1.5);
            environmentGroup.add(outcrop);
          }
        }
      }

      // 4. 3D Houses & Architectural Towers anchored at real residential/building places
      const houseAssets = {
        plinthGeo,
        bodyGeo,
        glassGeo,
        roofGeo,
        chimneyGeo,
        plinthMat,
        wallMat,
        glassMat,
        roofMats,
        chimneyMat,
      };
      const towerAssets = {
        podiumGeo,
        towerBodyGeo,
        towerGlassGeo,
        crownGeo,
        plinthMat,
        wallMat,
        glassMat,
      };

      data.houseSpots.forEach((spot, idx) => {
        const hx = (spot.lng - coords.lng) * lngMeters;
        const hy = (spot.lat - coords.lat) * latMeters;
        const dist = Math.hypot(hx, hy);
        if (dist < 42 || dist > HALF_SPAN_METERS * 0.85) return;

        const hz = getSculptedTerrainZ(data.elevation, hx, hy);
        const isTower =
          spot.primaryType === 'apartment_building' ||
          spot.primaryType === 'condominium_complex' ||
          spot.primaryType === 'resort_hotel' ||
          spot.primaryType === 'shopping_mall';

        const structure = isTower
          ? create3DTowerGroup(idx + 1, towerAssets)
          : create3DHouseGroup(idx + 1, houseAssets);
        structure.position.set(hx, hy, Math.max(0, hz - 0.5));
        environmentGroup!.add(structure);
      });

      overlay?.requestRedraw();
    };

    try {
      overlay = new google.maps.WebGLOverlayView();

      overlay.onAdd = () => {
        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera();

        // Warm late-afternoon 3-point outdoor light rig to sculpt mountain ridges & cliffs clearly
        const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x334155, 0.72);
        scene.add(hemi);

        const sun = new THREE.DirectionalLight(0xfff7ed, 1.45);
        sun.position.set(520, -380, 620);
        scene.add(sun);

        const rimFill = new THREE.DirectionalLight(0x93c5fd, 0.42);
        rimFill.position.set(-480, 420, 260);
        scene.add(rimFill);

        // Stage Beacon at (0, 0, 0)
        const outerGeo = new THREE.RingGeometry(36, 48, 48);
        const outerMat = new THREE.MeshBasicMaterial({
          color: 0xf97316,
          transparent: true,
          opacity: 0.65,
          side: THREE.DoubleSide,
          depthWrite: false,
        });
        outerRingMesh = new THREE.Mesh(outerGeo, outerMat);
        outerRingMesh.position.z = 1.2;
        scene.add(outerRingMesh);

        const innerGeo = new THREE.CircleGeometry(22, 36);
        const innerMat = new THREE.MeshBasicMaterial({
          color: 0xfb923c,
          transparent: true,
          opacity: 0.25,
          side: THREE.DoubleSide,
          depthWrite: false,
        });
        const innerDiscMesh = new THREE.Mesh(innerGeo, innerMat);
        innerDiscMesh.position.z = 0.8;
        scene.add(innerDiscMesh);

        const beamHeight = 72;
        const beamGeo = new THREE.CylinderGeometry(2.5, 11, beamHeight, 24, 1, true);
        const beamMat = new THREE.MeshBasicMaterial({
          color: 0xf97316,
          transparent: true,
          opacity: 0.16,
          side: THREE.DoubleSide,
          depthWrite: false,
        });
        const beamMesh = new THREE.Mesh(beamGeo, beamMat);
        beamMesh.rotation.x = Math.PI / 2;
        beamMesh.position.z = beamHeight / 2;
        scene.add(beamMesh);

        disposables.geos.push(outerGeo, innerGeo, beamGeo);
        disposables.mats.push(outerMat, innerMat, beamMat);

        environmentGroup = new THREE.Group();
        scene.add(environmentGroup);

        const cached = sessionCacheRef.current[cityName];
        if (cached) {
          populateEnvironmentMeshes(cached);
        }
      };

      overlay.onContextRestored = ({ gl }) => {
        if (disposed) return;
        try {
          renderer = new THREE.WebGLRenderer({
            canvas: gl.canvas,
            context: gl,
            ...gl.getContextAttributes(),
          });
          renderer.autoClear = false;
          renderer.outputColorSpace = THREE.SRGBColorSpace;
          renderer.toneMapping = THREE.ACESFilmicToneMapping;
          renderer.toneMappingExposure = 1.05;
        } catch {
          renderer = null;
        }

        const startTime = performance.now();
        const animate = () => {
          if (disposed) return;
          const t = ((performance.now() - startTime) % 2200) / 2200;
          if (outerRingMesh) {
            const scale = 0.85 + t * 0.75;
            outerRingMesh.scale.set(scale, scale, 1);
            (outerRingMesh.material as THREE.MeshBasicMaterial).opacity = 0.65 * (1 - t);
          }
          overlay?.requestRedraw();
          animId = requestAnimationFrame(animate);
        };
        animId = requestAnimationFrame(animate);
      };

      overlay.onDraw = ({ transformer }) => {
        if (!renderer || !scene || !camera) return;
        const matrix = transformer.fromLatLngAltitude({
          lat: coords.lat,
          lng: coords.lng,
          altitude: 0,
        });
        camera.projectionMatrix = new THREE.Matrix4().fromArray(matrix);
        renderer.render(scene, camera);
        renderer.resetState();
      };

      overlay.onContextLost = () => {
        if (animId !== null) {
          cancelAnimationFrame(animId);
          animId = null;
        }
      };

      overlay.onRemove = () => {
        if (animId !== null) {
          cancelAnimationFrame(animId);
          animId = null;
        }
        cleanupDisposables();
        renderer?.dispose();
        renderer = null;
      };

      overlay.setMap(map);
    } catch {
      // Gracefully skip if WebGL2 is unavailable
    }

    const loadCityEnvironment = async () => {
      const existing = sessionCacheRef.current[cityName];
      if (existing && (!existing.elevation || existing.elevation.gridSize === GRID_SIZE)) {
        populateEnvironmentMeshes(existing);
        return;
      }

      const { latMeters, lngMeters } = getMetersPerDegree(coords.lat);

      const fetchElevation = async (): Promise<ElevationGridData | null> => {
        if (!elevationLib) return null;
        try {
          const service = new elevationLib.ElevationService();
          const locations: google.maps.LatLngLiteral[] = [];
          const step = (HALF_SPAN_METERS * 2) / (GRID_SIZE - 1);

          for (let iy = 0; iy < GRID_SIZE; iy++) {
            const dy = -HALF_SPAN_METERS + iy * step;
            for (let ix = 0; ix < GRID_SIZE; ix++) {
              const dx = -HALF_SPAN_METERS + ix * step;
              locations.push({
                lat: coords.lat + dy / latMeters,
                lng: coords.lng + dx / lngMeters,
              });
            }
          }

          const res = await service.getElevationForLocations({ locations });
          if (!res?.results || res.results.length !== locations.length) return null;

          const elevations = res.results.map((r) => r.elevation);
          const centerIndex = Math.floor(GRID_SIZE / 2) * GRID_SIZE + Math.floor(GRID_SIZE / 2);
          const centerElev = elevations[centerIndex] ?? elevations[0] ?? 0;
          const minElev = Math.min(...elevations);
          const maxElev = Math.max(...elevations);

          return {
            centerElev,
            minElev,
            maxElev,
            gridSize: GRID_SIZE,
            halfSpanMeters: HALF_SPAN_METERS,
            elevations,
          };
        } catch {
          return null;
        }
      };

      const fetchPlacesByTypes = async (
        includedTypes: string[],
        radius: number,
        maxResultCount: number
      ): Promise<NearbyFeaturePoint[]> => {
        if (!placesLib?.Place?.searchNearby) return [];
        try {
          const { places } = await placesLib.Place.searchNearby({
            locationRestriction: { center: coords, radius },
            includedTypes,
            maxResultCount,
            fields: ['id', 'location', 'primaryType'],
          });

          const points: NearbyFeaturePoint[] = [];
          (places ?? []).forEach((p) => {
            const loc = p.location;
            if (!loc) return;
            const lat =
              typeof loc.lat === 'function' ? loc.lat() : (loc as unknown as { lat: number }).lat;
            const lng =
              typeof loc.lng === 'function' ? loc.lng() : (loc as unknown as { lng: number }).lng;
            if (typeof lat === 'number' && typeof lng === 'number') {
              points.push({
                lat,
                lng,
                primaryType: p.primaryType || 'building',
              });
            }
          });
          return points;
        } catch {
          return [];
        }
      };

      const [elevation, greenSpots, houseSpots] = await Promise.all([
        fetchElevation(),
        fetchPlacesByTypes(
          ['park', 'national_park', 'garden', 'botanical_garden', 'hiking_area', 'campground', 'playground'],
          1200,
          15
        ),
        fetchPlacesByTypes(
          [
            'lodging',
            'apartment_building',
            'condominium_complex',
            'housing_development',
            'bed_and_breakfast',
            'cottage',
            'resort_hotel',
            'school',
            'church',
          ],
          1050,
          20
        ),
      ]);

      if (disposed) return;

      const envData: CityEnvironmentData = { elevation, greenSpots, houseSpots };
      sessionCacheRef.current[cityName] = envData;
      populateEnvironmentMeshes(envData);
    };

    void loadCityEnvironment();

    return () => {
      disposed = true;
      if (animId !== null) {
        cancelAnimationFrame(animId);
        animId = null;
      }
      if (overlay) {
        overlay.setMap(null);
      }
      cleanupDisposables();
      renderer?.dispose();
    };
  }, [map, coords, cityName, enabled, elevationLib, placesLib]);

  return null;
};
