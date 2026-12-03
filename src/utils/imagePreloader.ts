/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

const MAX_CONCURRENT_PRELOADS = 4;

const loadedUrls = new Set<string>();
const failedUrls = new Set<string>();
const inFlightUrls = new Map<string, Promise<void>>();
const queuedSet = new Set<string>();
const highPriorityQueue: string[] = [];
const normalPriorityQueue: string[] = [];
// Retain preloaded Image instances so decoded bitmaps stay warm across tab switches
const retainedImages = new Map<string, HTMLImageElement>();

let activeCount = 0;

export function isImagePreloaded(url: string): boolean {
  return Boolean(url) && loadedUrls.has(url);
}

export function markImageLoaded(url: string): void {
  if (!url) return;
  loadedUrls.add(url);
  failedUrls.delete(url);
}

function loadSingleImage(url: string): Promise<void> {
  if (!url || typeof window === 'undefined' || typeof Image === 'undefined') {
    return Promise.resolve();
  }

  if (loadedUrls.has(url)) {
    return Promise.resolve();
  }

  const existing = inFlightUrls.get(url);
  if (existing) {
    return existing;
  }

  const promise = new Promise<void>((resolve) => {
    const img = new Image();
    img.decoding = 'async';

    let settled = false;
    const finish = (success: boolean) => {
      if (settled) return;
      settled = true;
      inFlightUrls.delete(url);
      if (success) {
        loadedUrls.add(url);
        failedUrls.delete(url);
        retainedImages.set(url, img);
      } else {
        failedUrls.add(url);
      }
      resolve();
    };

    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().catch(() => undefined).finally(() => finish(true));
      } else {
        finish(true);
      }
    };

    img.onerror = () => {
      finish(false);
    };

    img.src = url;

    if (img.complete && img.naturalWidth > 0) {
      if (typeof img.decode === 'function') {
        img.decode().catch(() => undefined).finally(() => finish(true));
      } else {
        finish(true);
      }
    }
  });

  inFlightUrls.set(url, promise);
  return promise;
}

function pumpQueue(): void {
  while (activeCount < MAX_CONCURRENT_PRELOADS) {
    const nextUrl = highPriorityQueue.shift() ?? normalPriorityQueue.shift();
    if (!nextUrl) {
      return;
    }

    queuedSet.delete(nextUrl);

    if (loadedUrls.has(nextUrl) || inFlightUrls.has(nextUrl)) {
      continue;
    }

    activeCount += 1;
    void loadSingleImage(nextUrl).finally(() => {
      activeCount = Math.max(0, activeCount - 1);
      pumpQueue();
    });
  }
}

export function preloadImage(url: string, highPriority = false): Promise<void> {
  if (!url) return Promise.resolve();
  if (loadedUrls.has(url)) return Promise.resolve();

  const existing = inFlightUrls.get(url);
  if (existing) return existing;

  if (highPriority) {
    return loadSingleImage(url);
  }

  preloadImageBatch([url], false);
  return inFlightUrls.get(url) ?? Promise.resolve();
}

export function preloadImageBatch(urls: readonly string[], highPriority = false): void {
  if (typeof window === 'undefined' || urls.length === 0) return;

  const uniqueIncoming: string[] = [];
  const seenInCall = new Set<string>();

  for (const url of urls) {
    if (!url || seenInCall.has(url)) continue;
    seenInCall.add(url);
    if (loadedUrls.has(url) || inFlightUrls.has(url)) continue;
    uniqueIncoming.push(url);
  }

  if (uniqueIncoming.length === 0) return;

  if (highPriority) {
    // Promote any matching normal-priority URLs and push requested batch in order to the front
    for (let i = uniqueIncoming.length - 1; i >= 0; i -= 1) {
      const url = uniqueIncoming[i];
      if (queuedSet.has(url)) {
        const normalIdx = normalPriorityQueue.indexOf(url);
        if (normalIdx !== -1) {
          normalPriorityQueue.splice(normalIdx, 1);
          highPriorityQueue.unshift(url);
        } else {
          const highIdx = highPriorityQueue.indexOf(url);
          if (highIdx !== -1) {
            highPriorityQueue.splice(highIdx, 1);
            highPriorityQueue.unshift(url);
          }
        }
      } else {
        queuedSet.add(url);
        highPriorityQueue.unshift(url);
      }
    }
  } else {
    for (const url of uniqueIncoming) {
      if (queuedSet.has(url)) continue;
      queuedSet.add(url);
      normalPriorityQueue.push(url);
    }
  }

  pumpQueue();
}
