import * as THREE from 'three';
import { Album } from '../data/albums';

// Cache generated textures to prevent re-creation
const textureCache = new Map<string, THREE.CanvasTexture>();

/**
 * Creates a razor-sharp procedural spine texture for an album block.
 * Features vertical title & artist text, color background, and studio spine accents.
 */
export function createSpineTexture(album: Album, maxAnisotropy: number = 8): THREE.CanvasTexture {
  const cacheKey = `spine_v6_${album.id}_${album.spineColor}_${album.spineTextColor}_${album.title}_${album.artist}`;
  if (textureCache.has(cacheKey)) {
    return textureCache.get(cacheKey)!;
  }

  // Canvas aspect ratio (256 x 7000) matched 1:1 to physical 3D spine face ratio (0.15 x 4.1)
  // This eliminates asynchronous UV stretching/squishing so text renders 100% natural and readable
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 7000;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const spineBgColor = album.spineColor || '#1e293b';
    const spineTxtColor = album.spineTextColor || '#ffffff';

    // 1. Spine background color fill
    ctx.fillStyle = spineBgColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 2. High-contrast metallic reflection gradient
    const grad = ctx.createLinearGradient(0, 0, canvas.width, 0);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.4)');
    grad.addColorStop(0.15, 'rgba(255, 255, 255, 0.15)');
    grad.addColorStop(0.5, 'rgba(0, 0, 0, 0.0)');
    grad.addColorStop(0.85, 'rgba(0, 0, 0, 0.25)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0.25)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 3. Top and bottom spine cap stripes
    ctx.fillStyle = spineTxtColor;
    ctx.globalAlpha = 0.6;
    ctx.fillRect(30, 140, canvas.width - 60, 30);
    ctx.fillRect(30, canvas.height - 170, canvas.width - 60, 30);

    // Record logo mark near top of spine
    ctx.fillRect(canvas.width / 2 - 24, 240, 48, 48);
    ctx.fillStyle = spineBgColor;
    ctx.fillRect(canvas.width / 2 - 15, 249, 30, 30);
    ctx.fillStyle = spineTxtColor;
    ctx.fillRect(canvas.width / 2 - 6, 258, 12, 12);
    ctx.globalAlpha = 1.0;

    // Catalog number / Year at bottom
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height - 380);
    ctx.rotate(-Math.PI / 2);
    ctx.font = 'bold 110px "Courier New", monospace';
    ctx.fillStyle = spineTxtColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`MX-${album.year || 2026} · STEREO`, 0, 0);
    ctx.restore();

    // 4. Main Vertical Title & Artist Spine Text (Aspect-matched 1:1 typography, razor sharp & 100% readable)
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(Math.PI / 2);

    const spineText = `${album.title}  —  ${album.artist}`;

    // 170px font on 256px width maps to ~66% of spine width with clean side margins and zero squishing
    let fontSize = 170;
    ctx.font = `900 ${fontSize}px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    
    // Auto-fit string length along canvas height (7000px)
    const maxSpineLength = canvas.height - 1200;
    while (ctx.measureText(spineText).width > maxSpineLength && fontSize > 90) {
      fontSize -= 6;
      ctx.font = `900 ${fontSize}px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    }

    ctx.fillStyle = spineTxtColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // Dark outline stroke & drop shadow for high contrast definition
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.lineWidth = 14;
    ctx.strokeText(spineText, 0, 0);

    ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 4;

    ctx.fillText(spineText, 0, 0);
    ctx.restore();

    // Bottom shadow gradient for each spine
    const spineBottomShadow = ctx.createLinearGradient(0, canvas.height - 1200, 0, canvas.height);
    spineBottomShadow.addColorStop(0, 'rgba(0, 0, 0, 0)');
    spineBottomShadow.addColorStop(0.6, 'rgba(0, 0, 0, 0.4)');
    spineBottomShadow.addColorStop(1, 'rgba(0, 0, 0, 0.85)');
    ctx.fillStyle = spineBottomShadow;
    ctx.fillRect(0, canvas.height - 1200, canvas.width, 1200);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  textureCache.set(cacheKey, texture);
  return texture;
}

/**
 * Creates a procedural back cover texture with tracklist & details.
 */
export function createBackTexture(album: Album, maxAnisotropy: number = 8): THREE.CanvasTexture {
  const cacheKey = `back_${album.id}`;
  if (textureCache.has(cacheKey)) {
    return textureCache.get(cacheKey)!;
  }

  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Background fill
    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtly tinted overlay
    ctx.fillStyle = album.spineColor || '#1e293b';
    ctx.globalAlpha = 0.25;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.globalAlpha = 1.0;

    // Border frame
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 12;
    ctx.strokeRect(40, 40, canvas.width - 80, canvas.height - 80);

    // Album Title & Artist
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 44px system-ui, sans-serif';
    ctx.fillText(album.title, 80, 120);

    ctx.fillStyle = album.spineTextColor || '#fbbf24';
    ctx.font = '600 32px system-ui, sans-serif';
    ctx.fillText(album.artist, 80, 170);

    // Divider line
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(80, 200);
    ctx.lineTo(canvas.width - 80, 200);
    ctx.stroke();

    // Tracklist
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '500 26px system-ui, monospace';
    album.tracks.slice(0, 8).forEach((track, i) => {
      const y = 260 + i * 46;
      ctx.fillText(`${i + 1}.  ${track.title}`, 80, y);
      ctx.fillText(track.duration, canvas.width - 200, y);
    });

    // Barcode at bottom right
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(canvas.width - 320, canvas.height - 180, 240, 90);
    ctx.fillStyle = '#000000';
    for (let x = canvas.width - 300; x < canvas.width - 100; x += Math.random() * 8 + 3) {
      ctx.fillRect(x, canvas.height - 170, Math.random() * 4 + 2, 70);
    }

    // Record Company Legal Footer
    ctx.fillStyle = '#94a3b8';
    ctx.font = '400 18px sans-serif';
    ctx.fillText(`© ${album.year} MusicMax Records Inc. All rights reserved.`, 80, canvas.height - 120);
    if (album.municipality) {
      ctx.fillText(`Recorded & Produced in ${album.municipality}`, 80, canvas.height - 90);
    }

    // Bottom shadow gradient for back cover
    const backBottomShadow = ctx.createLinearGradient(0, canvas.height - 350, 0, canvas.height);
    backBottomShadow.addColorStop(0, 'rgba(0, 0, 0, 0)');
    backBottomShadow.addColorStop(1, 'rgba(0, 0, 0, 0.85)');
    ctx.fillStyle = backBottomShadow;
    ctx.fillRect(0, canvas.height - 350, canvas.width, 350);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  textureCache.set(cacheKey, texture);
  return texture;
}

/**
 * Creates high resolution CanvasTexture from cover artwork image URL with procedural fallback.
 */
export function createCoverTexture(
  album: Album, 
  maxAnisotropy: number = 8, 
  onUpdate?: () => void,
  rankNumber: number = 1
): THREE.CanvasTexture {
  const cacheKey = `cover_v7_${album.id}_${album.coverUrl}_rank${rankNumber}`;
  if (textureCache.has(cacheKey)) {
    return textureCache.get(cacheKey)!;
  }

  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;

  // Helper to render the album information inside the cover
  const drawCoverInfo = () => {
    if (!ctx) return;

    // 1. Top-left dark gradient scrim for upper-left rank badge readability
    const topGrad = ctx.createRadialGradient(80, 80, 0, 80, 80, 360);
    topGrad.addColorStop(0, 'rgba(0, 0, 0, 0.85)');
    topGrad.addColorStop(0.55, 'rgba(0, 0, 0, 0.4)');
    topGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = topGrad;
    ctx.fillRect(0, 0, 450, 350);

    // 2. Upper-left Rank Number (Big, prominent rank display)
    ctx.save();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';

    const rankStr = `#${rankNumber}`;
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 96px system-ui, -apple-system, sans-serif';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.95)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    ctx.fillText(rankStr, 65, 55);

    // 3. Album Name (Large bold typography in lower section)
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 68px system-ui, -apple-system, sans-serif';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 4;
    ctx.fillText(album.title, 75, canvas.height - 230);

    // 4. Artist Name
    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.font = '500 44px system-ui, -apple-system, sans-serif';
    ctx.shadowBlur = 8;
    ctx.fillText(album.artist, 75, canvas.height - 145);

    ctx.restore();
  };

  // Render initial fallback canvas immediately
  const renderFallback = () => {
    if (!ctx) return;
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, album.spineColor || '#1e1b4b');
    grad.addColorStop(1, '#0f172a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Decorative vinyl circle
    ctx.beginPath();
    ctx.arc(canvas.width / 2, canvas.height / 2 - 120, 260, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.lineWidth = 16;
    ctx.stroke();

    drawCoverInfo();

    texture.needsUpdate = true;
    if (onUpdate) onUpdate();
  };

  renderFallback();

  // Asynchronously load real image onto cover canvas
  if (album.coverUrl) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (ctx) {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        // Subtle jewel-case gloss sheen
        const gloss = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gloss.addColorStop(0, 'rgba(255, 255, 255, 0.18)');
        gloss.addColorStop(0.3, 'rgba(255, 255, 255, 0.04)');
        gloss.addColorStop(1, 'rgba(0, 0, 0, 0.22)');
        ctx.fillStyle = gloss;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Left hinge bar line shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
        ctx.fillRect(0, 0, 24, canvas.height);

        // Render the album info inside the lower part of the cover
        drawCoverInfo();

        texture.needsUpdate = true;
        if (onUpdate) onUpdate();
      }
    };
    img.src = album.coverUrl;
  }

  textureCache.set(cacheKey, texture);
  return texture;
}

/**
 * Creates soft contact shadow radial gradient texture for the floor plane.
 */
export function createContactShadowTexture(): THREE.CanvasTexture {
  const cacheKey = 'contact_shadow_floor';
  if (textureCache.has(cacheKey)) {
    return textureCache.get(cacheKey)!;
  }

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Ultra-smooth multi-stop radial gradient with dense contact center and soft feathered rim
    const grad = ctx.createRadialGradient(256, 256, 0, 256, 256, 250);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.95)');
    grad.addColorStop(0.2, 'rgba(0, 0, 0, 0.82)');
    grad.addColorStop(0.45, 'rgba(0, 0, 0, 0.52)');
    grad.addColorStop(0.72, 'rgba(0, 0, 0, 0.22)');
    grad.addColorStop(0.9, 'rgba(0, 0, 0, 0.06)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  textureCache.set(cacheKey, texture);
  return texture;
}

/**
 * Creates a wide, diffused ambient floor shadow texture for enhanced depth and realism.
 */
export function createSoftAmbientShadowTexture(): THREE.CanvasTexture {
  const cacheKey = 'ambient_soft_shadow_floor_v2';
  if (textureCache.has(cacheKey)) {
    return textureCache.get(cacheKey)!;
  }

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const grad = ctx.createRadialGradient(256, 256, 0, 256, 256, 256);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.7)');
    grad.addColorStop(0.25, 'rgba(0, 0, 0, 0.45)');
    grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.2)');
    grad.addColorStop(0.82, 'rgba(0, 0, 0, 0.05)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  textureCache.set(cacheKey, texture);
  return texture;
}
