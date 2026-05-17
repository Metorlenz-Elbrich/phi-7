/**
 * Procedural geometry for the PhiBrain logo-brain.
 *
 * The original logo is a brain split down the middle:
 *   LEFT  hemisphere = circuit traces (structured, engineered)
 *   RIGHT hemisphere = a connected node network (organic, fluid)
 *
 * We rebuild that exact idea in 3D as two point sets + edge lists so the
 * silhouette stays unmistakably "a brain", not an abstract sculpture.
 */

export type Vec3 = [number, number, number];

function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Brain lobe profile: an ellipsoid squashed into a recognisable brain bulk. */
function lobePoint(
  rnd: () => number,
  side: 1 | -1,
): Vec3 {
  // Spherical sampling, then deformed.
  const u = rnd();
  const v = rnd();
  const theta = u * Math.PI * 2;
  const phi = Math.acos(2 * v - 1);

  let x = Math.sin(phi) * Math.cos(theta);
  let y = Math.sin(phi) * Math.sin(theta);
  let z = Math.cos(phi);

  // Brain proportions: wide, medium tall, flatter bottom.
  x *= 1.55;
  y *= 1.18;
  z *= 1.28;

  // Flatten the underside (brain stem area) for a real silhouette.
  if (y < 0) y *= 0.62;

  // Gyri / sulci ripples so it reads as a brain, not a ball.
  const ripple =
    0.11 * Math.sin(x * 5.0 + side) +
    0.09 * Math.sin(z * 6.0) +
    0.07 * Math.cos(y * 7.0 + x);
  const r = 1 + ripple;
  x *= r;
  y *= r;
  z *= r;

  // Split into two hemispheres with a longitudinal fissure gap.
  const gap = 0.16;
  x = side * (Math.abs(x) * 0.5 + gap);

  return [x, y, z];
}

export interface BrainData {
  left: Float32Array; // circuit hemisphere positions
  right: Float32Array; // network hemisphere positions
  leftEdges: Float32Array; // line segment pairs (xyz xyz ...)
  rightEdges: Float32Array;
  rightCount: number;
}

function nearestEdges(points: Vec3[], k: number, maxDist: number): number[][] {
  const edges: number[][] = [];
  for (let i = 0; i < points.length; i++) {
    const dists: { j: number; d: number }[] = [];
    for (let j = 0; j < points.length; j++) {
      if (i === j) continue;
      const dx = points[i][0] - points[j][0];
      const dy = points[i][1] - points[j][1];
      const dz = points[i][2] - points[j][2];
      const d = dx * dx + dy * dy + dz * dz;
      dists.push({ j, d });
    }
    dists.sort((a, b) => a.d - b.d);
    for (let n = 0; n < k && n < dists.length; n++) {
      if (dists[n].d < maxDist * maxDist && i < dists[n].j) {
        edges.push([i, dists[n].j]);
      }
    }
  }
  return edges;
}

export function buildBrain(
  count = 260,
  seed = 7,
): BrainData {
  const rnd = mulberry32(seed);
  const leftPts: Vec3[] = [];
  const rightPts: Vec3[] = [];

  for (let i = 0; i < count; i++) leftPts.push(lobePoint(rnd, -1));
  for (let i = 0; i < count; i++) rightPts.push(lobePoint(rnd, 1));

  // Left = tight, structured circuit (more, shorter links).
  const lE = nearestEdges(leftPts, 3, 0.62);
  // Right = looser, organic web (fewer, longer connective links).
  const rE = nearestEdges(rightPts, 2, 0.95);

  const flat = (pts: Vec3[]) => {
    const a = new Float32Array(pts.length * 3);
    pts.forEach((p, i) => {
      a[i * 3] = p[0];
      a[i * 3 + 1] = p[1];
      a[i * 3 + 2] = p[2];
    });
    return a;
  };

  const flatEdges = (pts: Vec3[], edges: number[][]) => {
    const a = new Float32Array(edges.length * 6);
    edges.forEach((e, i) => {
      a.set(pts[e[0]], i * 6);
      a.set(pts[e[1]], i * 6 + 3);
    });
    return a;
  };

  return {
    left: flat(leftPts),
    right: flat(rightPts),
    leftEdges: flatEdges(leftPts, lE),
    rightEdges: flatEdges(rightPts, rE),
    rightCount: rightPts.length,
  };
}
