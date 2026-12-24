export type LogoCloud = {
  url: string;
  count: number;
  positions: Float32Array;
};

const MAX_SIDE = 320;
const ALPHA_THRESHOLD = 96;

function hashString(value: string) {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function mulberry32(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function loadImage(url: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.decoding = "async";
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Unable to load logo ${url}`));
    image.src = url;
  });
}

function sampleLogo(
  image: HTMLImageElement,
  count: number,
  seed: number,
): Float32Array | null {
  const sourceWidth = image.naturalWidth || image.width;
  const sourceHeight = image.naturalHeight || image.height;
  if (!sourceWidth || !sourceHeight) return null;

  const scale = Math.min(1, MAX_SIDE / Math.max(sourceWidth, sourceHeight));
  const width = Math.max(1, Math.round(sourceWidth * scale));
  const height = Math.max(1, Math.round(sourceHeight * scale));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;

  ctx.drawImage(image, 0, 0, width, height);
  const { data } = ctx.getImageData(0, 0, width, height);

  const pixels: number[] = [];
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;
  let luminanceSum = 0;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const offset = (y * width + x) * 4;
      if (data[offset + 3] < ALPHA_THRESHOLD) continue;
      pixels.push(y * width + x);
      luminanceSum +=
        0.299 * data[offset] +
        0.587 * data[offset + 1] +
        0.114 * data[offset + 2];
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }

  if (!pixels.length) return null;
  const meanLuminance = luminanceSum / pixels.length;

  const boxWidth = maxX - minX + 1;
  const boxHeight = maxY - minY + 1;
  const boxMax = Math.max(boxWidth, boxHeight);
  const centerX = (minX + maxX + 1) / 2;
  const centerY = (minY + maxY + 1) / 2;

  const opaqueAt = (x: number, y: number) =>
    x >= 0 &&
    y >= 0 &&
    x < width &&
    y < height &&
    data[(y * width + x) * 4 + 3] >= ALPHA_THRESHOLD;

  const differsAt = (x: number, y: number, nx: number, ny: number) => {
    if (!opaqueAt(nx, ny)) return true;
    const a = (y * width + x) * 4;
    const b = (ny * width + nx) * 4;
    return (
      Math.max(
        Math.abs(data[a] - data[b]),
        Math.abs(data[a + 1] - data[b + 1]),
        Math.abs(data[a + 2] - data[b + 2]),
      ) > 36
    );
  };

  const rng = mulberry32(seed);

  // Weight silhouette and color edges, then bright or dark accents, and keep
  // only a sparse fill so lettering and emblem outlines stay legible.
  const pool: number[] = [];
  for (const pixel of pixels) {
    const px = pixel % width;
    const py = Math.floor(pixel / width);
    const offset = pixel * 4;
    const edge =
      differsAt(px, py, px - 1, py) ||
      differsAt(px, py, px + 1, py) ||
      differsAt(px, py, px, py - 1) ||
      differsAt(px, py, px, py + 1);
    const luminance =
      0.299 * data[offset] +
      0.587 * data[offset + 1] +
      0.114 * data[offset + 2];
    if (edge) {
      pool.push(pixel, pixel, pixel);
    } else if (Math.abs(luminance - meanLuminance) > 40) {
      pool.push(pixel, pixel);
    } else if (rng() < 0.25) {
      pool.push(pixel);
    }
  }

  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const swap = pool[i];
    pool[i] = pool[j];
    pool[j] = swap;
  }

  const raw = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const reusable = i >= pool.length;
    const pixel = pool[i % pool.length];
    const px = pixel % width;
    const py = Math.floor(pixel / width);
    const jitterScale = reusable ? 0.8 : 0.4;
    const jitterX = (rng() - 0.5) * jitterScale;
    const jitterY = (rng() - 0.5) * jitterScale;
    raw[i * 3] = (px + 0.5 + jitterX - centerX) / boxMax;
    raw[i * 3 + 1] = -(py + 0.5 + jitterY - centerY) / boxMax;
    raw[i * 3 + 2] = rng() - 0.5;
  }

  // Sort by polar angle so particles travel in a coherent vortex between logos.
  const order = Array.from({ length: count }, (_, index) => index);
  order.sort((a, b) => {
    const ax = raw[a * 3];
    const ay = raw[a * 3 + 1];
    const bx = raw[b * 3];
    const by = raw[b * 3 + 1];
    const angleDiff = Math.atan2(ay, ax) - Math.atan2(by, bx);
    if (Math.abs(angleDiff) > 1e-6) return angleDiff;
    return ax * ax + ay * ay - (bx * bx + by * by);
  });

  const sorted = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const source = order[i] * 3;
    sorted[i * 3] = raw[source];
    sorted[i * 3 + 1] = raw[source + 1];
    sorted[i * 3 + 2] = raw[source + 2];
  }
  return sorted;
}

export async function loadLogoClouds(
  urls: string[],
  count: number,
): Promise<LogoCloud[]> {
  const results = await Promise.allSettled(
    urls.map(async (url) => {
      const image = await loadImage(url);
      const positions = sampleLogo(image, count, hashString(url));
      return positions ? { url, count, positions } : null;
    }),
  );

  return results.flatMap((result) =>
    result.status === "fulfilled" && result.value ? [result.value] : [],
  );
}
