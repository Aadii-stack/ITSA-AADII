import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion';
import { aboutData } from '../../data/aboutData';
import './Timeline.css';

const TOTAL_POINTS = 216;
const CODE_GLYPHS = ['{', '}', '<', '>', '/', '0', '1', ';', '=', '[', ']', 'λ'];

/**
 * Helper to add a segmented line between two 3D points and wire edges sequentially.
 */
function addSegmentedEdge(points, edges, a, b, segments, accent = false) {
  const startIdx = points.length;
  for (let s = 0; s <= segments; s++) {
    const t = s / segments;
    points.push([
      a[0] + (b[0] - a[0]) * t,
      a[1] + (b[1] - a[1]) * t,
      a[2] + (b[2] - a[2]) * t,
    ]);
    if (s > 0) {
      edges.push([startIdx + s - 1, startIdx + s, accent ? 1 : 0]);
    }
  }
}

/**
 * Helper to add an extruded 3D geometric polygon (front face + back face + depth struts).
 */
function addExtrudedPoly(points, edges, poly2D, halfDepth, segsPerEdge) {
  const frontCorners = [];
  const backCorners = [];

  for (let i = 0; i < poly2D.length; i++) {
    const a = poly2D[i];
    const b = poly2D[(i + 1) % poly2D.length];
    const segs = Array.isArray(segsPerEdge) ? segsPerEdge[i] : segsPerEdge;

    const fStart = points.length;
    frontCorners.push(fStart);
    for (let s = 0; s < segs; s++) {
      const t = s / segs;
      points.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, halfDepth]);
    }

    const bStart = points.length;
    backCorners.push(bStart);
    for (let s = 0; s < segs; s++) {
      const t = s / segs;
      points.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, -halfDepth]);
    }
  }

  for (let i = 0; i < poly2D.length; i++) {
    const segs = Array.isArray(segsPerEdge) ? segsPerEdge[i] : segsPerEdge;
    const fBase = frontCorners[i];
    const fNext = frontCorners[(i + 1) % poly2D.length];
    const bBase = backCorners[i];
    const bNext = backCorners[(i + 1) % poly2D.length];

    for (let s = 0; s < segs; s++) {
      edges.push([fBase + s, s + 1 < segs ? fBase + s + 1 : fNext, 1]);
      edges.push([bBase + s, s + 1 < segs ? bBase + s + 1 : bNext, 0]);
    }

    edges.push([fBase, bBase, 1]);
  }
}

/**
 * Guarantees every shape has exactly TOTAL_POINTS vertices for 1:1 morphing.
 */
function normalizeShape(points, edges, glyphNodes) {
  const outPoints = points.slice(0, TOTAL_POINTS);
  while (outPoints.length < TOTAL_POINTS) {
    const idx = outPoints.length;
    const ref = outPoints[idx % Math.max(1, points.length)] || [0, 0, 0];
    outPoints.push([ref[0], ref[1], ref[2]]);
  }
  const validEdges = edges.filter(([u, v]) => u < TOTAL_POINTS && v < TOTAL_POINTS);
  return { points: outPoints, edges: validEdges, glyphNodes };
}

/**
 * 01: Foundation & Charter — 3D Kernel Tesseract (Nested Processor Core)
 */
function buildKernelTesseract() {
  const points = [];
  const edges = [];

  const makeCube = (h) => [
    [-h, -h, -h],
    [h, -h, -h],
    [h, h, -h],
    [-h, h, -h],
    [-h, -h, h],
    [h, -h, h],
    [h, h, h],
    [-h, h, h],
  ];

  const cubePairs = [
    [0, 1], [1, 2], [2, 3], [3, 0],
    [4, 5], [5, 6], [6, 7], [7, 4],
    [0, 4], [1, 5], [2, 6], [3, 7],
  ];

  const outer = makeCube(0.76);
  const inner = makeCube(0.37);

  // Outer cube edges (12 * 8 = 96 pts)
  cubePairs.forEach(([i, j]) => addSegmentedEdge(points, edges, outer[i], outer[j], 7, true));
  // Inner core cube edges (12 * 5 = 60 pts)
  cubePairs.forEach(([i, j]) => addSegmentedEdge(points, edges, inner[i], inner[j], 4, true));
  // 8 Hypercube data buses linking inner core to outer shell (8 * 4 = 32 pts)
  for (let c = 0; c < 8; c++) {
    addSegmentedEdge(points, edges, inner[c], outer[c], 3, false);
  }
  // 3 Clean internal processor axis cross-bars (3 * 9 = 27 pts -> total 215, padded cleanly)
  addSegmentedEdge(points, edges, [-0.37, 0, 0], [0.37, 0, 0], 8, false);
  addSegmentedEdge(points, edges, [0, -0.37, 0], [0, 0.37, 0], 8, false);
  addSegmentedEdge(points, edges, [0, 0, -0.37], [0, 0, 0.37], 8, false);

  const glyphNodes = [0, 8, 16, 24, 32, 40, 48, 56, 96, 106, 116, 126];
  return normalizeShape(points, edges, glyphNodes);
}

/**
 * 02: Hands-on Culture — 3D Extruded `< / >` Code Monolith + IDE Frame Brackets
 */
function buildCodeEmblem() {
  const points = [];
  const edges = [];

  const leftChevron = [
    [-0.42, -0.46],
    [-0.96, 0.0],
    [-0.42, 0.46],
    [-0.30, 0.34],
    [-0.70, 0.0],
    [-0.30, -0.34],
  ];
  addExtrudedPoly(points, edges, leftChevron, 0.15, 5);

  const slash = [
    [0.11, -0.58],
    [0.25, -0.58],
    [-0.11, 0.58],
    [-0.25, 0.58],
  ];
  addExtrudedPoly(points, edges, slash, 0.15, [2, 8, 2, 8]);

  const rightChevron = leftChevron.map(([x, y]) => [-x, y]);
  addExtrudedPoly(points, edges, rightChevron, 0.15, 5);

  // Clean 3D IDE corner brackets framing `< / >` (8 * 7 = 56 pts -> exact 216!)
  const bx = 1.14;
  const by = 0.72;
  const bl = 0.24;
  const bracketDefs = [
    [[-bx, -by + bl, 0], [-bx, -by, 0]],
    [[-bx, -by, 0], [-bx + bl, -by, 0]],
    [[bx - bl, -by, 0], [bx, -by, 0]],
    [[bx, -by, 0], [bx, -by + bl, 0]],
    [[-bx, by - bl, 0], [-bx, by, 0]],
    [[-bx, by, 0], [-bx + bl, by, 0]],
    [[bx - bl, by, 0], [bx, by, 0]],
    [[bx, by, 0], [bx, by - bl, 0]],
  ];
  bracketDefs.forEach(([a, b]) => addSegmentedEdge(points, edges, a, b, 6, false));

  const glyphNodes = [0, 10, 20, 30, 60, 74, 100, 110, 120, 130, 160, 174];
  return normalizeShape(points, edges, glyphNodes);
}

/**
 * 03: Flagship Evolution (Meta Summit) — 3D Geodesic Network Cluster
 */
function buildNetworkCluster() {
  const points = [];
  const edges = [];

  const outerCount = 104;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < outerCount; i++) {
    const y = 1 - (i / (outerCount - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    const radius = 0.92 + (i % 7 === 0 ? 0.1 : 0);
    points.push([Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius]);
  }

  const edgeSet = new Set();
  for (let i = 0; i < outerCount; i++) {
    const dists = [];
    const [xi, yi, zi] = points[i];
    for (let j = 0; j < outerCount; j++) {
      if (i === j) continue;
      const [xj, yj, zj] = points[j];
      const d = (xi - xj) ** 2 + (yi - yj) ** 2 + (zi - zj) ** 2;
      dists.push([d, j]);
    }
    dists.sort((a, b) => a[0] - b[0]);
    for (let k = 0; k < 3; k++) {
      const target = dists[k][1];
      const key = i < target ? `${i}-${target}` : `${target}-${i}`;
      if (!edgeSet.has(key)) {
        edgeSet.add(key);
        edges.push([i, target, (i + target) % 4 === 0 ? 1 : 0]);
      }
    }
  }

  const coreStart = points.length;
  const coreCount = 40;
  for (let i = 0; i < coreCount; i++) {
    const y = 1 - (i / (coreCount - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i * 1.4;
    points.push([Math.cos(theta) * r * 0.4, y * 0.4, Math.sin(theta) * r * 0.4]);
  }

  for (let i = 0; i < coreCount; i++) {
    const next = (i + 1) % coreCount;
    edges.push([coreStart + i, coreStart + next, 0]);
  }

  for (let b = 0; b < 18; b++) {
    const outerIdx = Math.floor((b / 18) * outerCount);
    const innerIdx = coreStart + Math.floor((b / 18) * coreCount);
    addSegmentedEdge(points, edges, points[innerIdx], points[outerIdx], 3, true);
  }

  const glyphNodes = [0, 7, 14, 21, 28, 35, 42, 49, 56, 63, 70, 77];
  return normalizeShape(points, edges, glyphNodes);
}

/**
 * 04: Continuous Innovation — 3D Double-Helix Binary Data Stream
 */
function buildBinaryHelix() {
  const points = [];
  const edges = [];

  const strandLen = 54;
  const turns = 2.15;
  const radius = 0.58;
  const heightSpan = 1.96;

  for (let i = 0; i < strandLen; i++) {
    const t = i / (strandLen - 1);
    const angle = t * Math.PI * 2 * turns;
    const y = (t - 0.5) * heightSpan;
    points.push([Math.cos(angle) * radius, y, Math.sin(angle) * radius]);
    if (i > 0) edges.push([i - 1, i, 1]);
  }

  for (let i = 0; i < strandLen; i++) {
    const t = i / (strandLen - 1);
    const angle = t * Math.PI * 2 * turns + Math.PI;
    const y = (t - 0.5) * heightSpan;
    points.push([Math.cos(angle) * radius, y, Math.sin(angle) * radius]);
    if (i > 0) edges.push([strandLen + i - 1, strandLen + i, 1]);
  }

  const rungCount = 18;
  for (let r = 0; r < rungCount; r++) {
    const idx = Math.min(strandLen - 1, Math.round((r / (rungCount - 1)) * (strandLen - 1)));
    const ptA = points[idx];
    const ptB = points[strandLen + idx];
    const start = points.length;
    for (let s = 1; s <= 4; s++) {
      const f = s / 5;
      points.push([
        ptA[0] + (ptB[0] - ptA[0]) * f,
        ptA[1] + (ptB[1] - ptA[1]) * f,
        ptA[2] + (ptB[2] - ptA[2]) * f,
      ]);
    }
    edges.push([idx, start, 0]);
    edges.push([start, start + 1, 0]);
    edges.push([start + 1, start + 2, 0]);
    edges.push([start + 2, start + 3, 0]);
    edges.push([start + 3, strandLen + idx, 0]);
  }

  // Smooth continuous outer data stream helix wrapping the core (36 pts)
  const remaining = TOTAL_POINTS - points.length;
  const orbitStart = points.length;
  for (let i = 0; i < remaining; i++) {
    const t = i / Math.max(1, remaining - 1);
    const angle = t * Math.PI * 2 * 1.5 + 0.7;
    const y = (t - 0.5) * 1.82;
    points.push([Math.cos(angle) * 0.9, y, Math.sin(angle) * 0.9]);
    if (i > 0) {
      edges.push([orbitStart + i - 1, orbitStart + i, 0]);
    }
  }

  const glyphNodes = [4, 12, 20, 28, 36, 44, 58, 66, 74, 82, 90, 98];
  return normalizeShape(points, edges, glyphNodes);
}

const SCULPTURES = [
  buildKernelTesseract(),
  buildCodeEmblem(),
  buildNetworkCluster(),
  buildBinaryHelix(),
];

function smoothstep(t) {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

/**
 * Interactive 60fps 3D Coding Sculpture Canvas.
 * Restores the crisp holographic wireframe + luminous vertex points + clean
 * traveling packets & Hero-matched syntax glyphs, with zero stray filler dots
 * and smooth zero-snap hover/drag physics.
 */
function MorphingSculptureCanvas({ targetMorphRef, reducedMotion }) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({
    dragging: false,
    justGrabbed: false,
    lastX: 0,
    lastY: 0,
    pendingDX: 0,
    pendingDY: 0,
    velY: 0,
    velX: 0,
    targetHoverX: 0,
    targetHoverY: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    let currentMorph = targetMorphRef.current || 0;
    let rotY = 0.42;
    let rotX = 0.24;
    let smoothHoverX = 0;
    let smoothHoverY = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const projected = new Array(TOTAL_POINTS);

    const drawEdges = (edges, alphaScale) => {
      if (alphaScale <= 0.01) return;
      ctx.lineCap = 'round';
      for (let e = 0; e < edges.length; e++) {
        const [u, v, isAccent] = edges[e];
        const pA = projected[u];
        const pB = projected[v];
        const avgZ = (pA.z + pB.z) * 0.5;
        const depth = Math.max(0, Math.min(1, (1.45 - avgZ) / 2.9));
        const baseAlpha = isAccent ? 0.16 + depth * 0.58 : 0.06 + depth * 0.28;
        const alpha = baseAlpha * alphaScale;

        ctx.beginPath();
        ctx.moveTo(pA.sx, pA.sy);
        ctx.lineTo(pB.sx, pB.sy);
        ctx.strokeStyle =
          isAccent && depth > 0.68
            ? `rgba(241, 228, 253, ${alpha})`
            : `rgba(183, 147, 210, ${alpha})`;
        ctx.lineWidth = isAccent ? 0.85 + depth * 0.85 : 0.6 + depth * 0.4;
        ctx.stroke();
      }
    };

    const renderFrame = (now) => {
      const dt = Math.max(0, Math.min(0.05, (now - lastTime) / 1000));
      lastTime = now;

      const p = pointerRef.current;
      const targetMorph = targetMorphRef.current;

      if (reducedMotion) {
        currentMorph = Math.round(targetMorph);
      } else {
        currentMorph += (targetMorph - currentMorph) * Math.min(1, dt * 7.2);
        elapsed += dt;
      }

      if (p.justGrabbed) {
        rotY += smoothHoverX * 0.28;
        rotX = Math.max(-1.1, Math.min(1.1, rotX + smoothHoverY * 0.22));
        smoothHoverX = 0;
        smoothHoverY = 0;
        p.justGrabbed = false;
      }

      const hoverDamp = Math.min(1, dt * 4.5);
      const goalHoverX = p.dragging || reducedMotion ? 0 : p.targetHoverX;
      const goalHoverY = p.dragging || reducedMotion ? 0 : p.targetHoverY;
      smoothHoverX += (goalHoverX - smoothHoverX) * hoverDamp;
      smoothHoverY += (goalHoverY - smoothHoverY) * hoverDamp;

      if (p.dragging) {
        rotY += p.pendingDX * 0.0085;
        rotX = Math.max(-1.1, Math.min(1.1, rotX + p.pendingDY * 0.0065));
        p.pendingDX = 0;
        p.pendingDY = 0;
      } else if (!reducedMotion) {
        rotY += dt * 0.24 + p.velY;
        rotX = Math.max(-1.1, Math.min(1.1, rotX + p.velX));
        p.velY *= 0.92;
        p.velX *= 0.92;

        const baseTiltX = 0.24 + Math.sin(elapsed * 0.55) * 0.07;
        rotX += (baseTiltX - rotX) * Math.min(1, dt * 1.8);
      }

      const effectiveRotY = rotY + smoothHoverX * 0.28;
      const effectiveRotX = Math.max(-1.15, Math.min(1.15, rotX + smoothHoverY * 0.22));

      const maxIdx = SCULPTURES.length - 1;
      const clamped = Math.max(0, Math.min(maxIdx, currentMorph));
      const idxA = Math.floor(clamped);
      const idxB = Math.min(maxIdx, idxA + 1);
      const rawBlend = clamped - idxA;
      const blend = smoothstep(rawBlend);

      const shapeA = SCULPTURES[idxA];
      const shapeB = SCULPTURES[idxB];

      const cosY = Math.cos(effectiveRotY);
      const sinY = Math.sin(effectiveRotY);
      const cosX = Math.cos(effectiveRotX);
      const sinX = Math.sin(effectiveRotX);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const scale = Math.min(width, height) * 0.32;
      const fov = 3.5;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // Subtle atmospheric violet glow behind the sculpture
      const halo = ctx.createRadialGradient(cx, cy, scale * 0.06, cx, cy, scale * 1.5);
      halo.addColorStop(0, 'rgba(183, 147, 210, 0.14)');
      halo.addColorStop(0.5, 'rgba(128, 86, 172, 0.045)');
      halo.addColorStop(1, 'rgba(8, 7, 11, 0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, width, height);

      // Delicate architectural equatorial reference ring
      ctx.save();
      ctx.beginPath();
      const ringSteps = 64;
      for (let s = 0; s <= ringSteps; s++) {
        const a = (s / ringSteps) * Math.PI * 2;
        const rx = Math.cos(a) * 1.24;
        const rz = Math.sin(a) * 1.24;
        const r1x = rx * cosY - rz * sinY;
        const r1z = rx * sinY + rz * cosY;
        const r2y = -r1z * sinX;
        const r2z = r1z * cosX;
        const persp = fov / (fov + r2z);
        const sx = cx + r1x * scale * persp;
        const sy = cy + r2y * scale * persp;
        if (s === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.strokeStyle = 'rgba(183, 147, 210, 0.11)';
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 7]);
      ctx.stroke();
      ctx.restore();

      const transitionBurst = reducedMotion ? 0 : Math.sin(blend * Math.PI);

      for (let k = 0; k < TOTAL_POINTS; k++) {
        const a = shapeA.points[k];
        const b = shapeB.points[k];

        const localT = smoothstep(Math.max(0, Math.min(1, rawBlend * 1.22 - (k / TOTAL_POINTS) * 0.22)));
        const t = idxA === idxB ? 0 : localT;

        let x = a[0] + (b[0] - a[0]) * t;
        let y = a[1] + (b[1] - a[1]) * t;
        let z = a[2] + (b[2] - a[2]) * t;

        if (transitionBurst > 0.01) {
          const swirlAngle = transitionBurst * 0.24 * (k % 2 === 0 ? 1 : -1);
          const cs = Math.cos(swirlAngle);
          const sn = Math.sin(swirlAngle);
          const nx = x * cs - z * sn;
          const nz = x * sn + z * cs;
          x = nx * (1 + transitionBurst * 0.06);
          z = nz * (1 + transitionBurst * 0.06);
        }

        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;

        const persp = fov / (fov + z2);
        projected[k] = {
          sx: cx + x1 * scale * persp,
          sy: cy + y2 * scale * persp,
          z: z2,
          persp,
        };
      }

      // 1. Crisp cross-faded wireframe topologies
      if (idxA === idxB) {
        drawEdges(shapeA.edges, 1);
      } else {
        drawEdges(shapeA.edges, 1 - blend);
        drawEdges(shapeB.edges, blend);
      }

      // 2. Crisp traveling data packets along edges (smooth sine envelope, zero teleporting)
      const dominantShape = blend < 0.5 ? shapeA : shapeB;
      const packetAlpha = idxA === idxB ? 1 : Math.abs(blend - 0.5) * 2;
      if (!reducedMotion && dominantShape.edges.length > 0 && packetAlpha > 0.15) {
        const packetCount = 14;
        const edgeLen = dominantShape.edges.length;
        for (let pk = 0; pk < packetCount; pk++) {
          const speed = 0.5 + (pk % 4) * 0.12;
          const phase = elapsed * speed + pk * 1.618;
          const cycle = Math.floor(phase);
          const travel = phase - cycle;
          const envelope = Math.sin(travel * Math.PI);
          const edgeIdx = (((pk * 17 + cycle * 7) % edgeLen) + edgeLen) % edgeLen;
          const edge = dominantShape.edges[edgeIdx];
          if (!edge) continue;
          const [u, v] = edge;
          const pA = projected[u];
          const pB = projected[v];
          const px = pA.sx + (pB.sx - pA.sx) * travel;
          const py = pA.sy + (pB.sy - pA.sy) * travel;
          const pz = pA.z + (pB.z - pA.z) * travel;
          const depth = Math.max(0, Math.min(1, (1.45 - pz) / 2.9));

          if (depth > 0.3 && envelope > 0.05) {
            ctx.beginPath();
            ctx.arc(px, py, 1.45 + depth * 1.15, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(249, 241, 255, ${(0.3 + depth * 0.65) * envelope * packetAlpha})`;
            ctx.fill();
          }
        }
      }

      // 3. Subtle luminous vertex points (clean structural pinpoint energy)
      for (let k = 0; k < TOTAL_POINTS; k += 2) {
        const pt = projected[k];
        const depth = Math.max(0, Math.min(1, (1.45 - pt.z) / 2.9));
        if (depth < 0.28) continue;

        const r = 0.9 + depth * 0.95;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, r, 0, Math.PI * 2);
        ctx.fillStyle =
          depth > 0.72
            ? `rgba(248, 240, 255, ${0.42 + depth * 0.44})`
            : `rgba(196, 160, 224, ${0.18 + depth * 0.42})`;
        ctx.fill();
      }

      // 4. Smoothly depth-faded monospace code glyphs anchored to key front nodes
      const glyphAnchors = dominantShape.glyphNodes || [];
      if (glyphAnchors.length > 0 && packetAlpha > 0.2) {
        ctx.font = '600 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let g = 0; g < glyphAnchors.length; g++) {
          const nodeIdx = glyphAnchors[g];
          const pt = projected[nodeIdx];
          if (!pt) continue;
          const depth = Math.max(0, Math.min(1, (1.45 - pt.z) / 2.9));
          const fade = smoothstep((depth - 0.5) / 0.32);
          if (fade <= 0.02) continue;

          const glyph = CODE_GLYPHS[g % CODE_GLYPHS.length];
          ctx.fillStyle = `rgba(232, 212, 249, ${fade * 0.68 * packetAlpha})`;
          ctx.fillText(glyph, pt.sx + 9, pt.sy - 8);
        }
      }

      ctx.restore();
      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [targetMorphRef, reducedMotion]);

  const handlePointerDown = (e) => {
    const p = pointerRef.current;
    p.dragging = true;
    p.justGrabbed = true;
    p.lastX = e.clientX;
    p.lastY = e.clientY;
    p.pendingDX = 0;
    p.pendingDY = 0;
    p.velX = 0;
    p.velY = 0;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const p = pointerRef.current;
    p.targetHoverX = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2));
    p.targetHoverY = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2));

    if (p.dragging) {
      const dx = e.clientX - p.lastX;
      const dy = e.clientY - p.lastY;
      p.lastX = e.clientX;
      p.lastY = e.clientY;
      p.pendingDX += dx;
      p.pendingDY += dy;
      p.velY = dx * 0.007;
      p.velX = dy * 0.005;
    }
  };

  const handlePointerUp = (e) => {
    pointerRef.current.dragging = false;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  const handlePointerLeave = () => {
    const p = pointerRef.current;
    p.dragging = false;
    p.targetHoverX = 0;
    p.targetHoverY = 0;
  };

  return (
    <canvas
      ref={canvasRef}
      className="continuum-sculpture-canvas"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      aria-label="Interactive 3D coding sculpture morphing between a kernel tesseract, code emblem, network cluster, and binary data helix. Drag to rotate."
      role="img"
    />
  );
}

const ENTRY_HOLD = 0.08;
const EXIT_HOLD = 0.84;

function mapRunwayToProgress(raw) {
  if (raw <= ENTRY_HOLD) return 0;
  if (raw >= EXIT_HOLD) return 1;
  return (raw - ENTRY_HOLD) / (EXIT_HOLD - ENTRY_HOLD);
}

export default function Timeline() {
  const { timeline = [] } = aboutData;
  const runwayRef = useRef(null);
  const targetMorphRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  const timelineProgress = useSpring(0, {
    stiffness: 150,
    damping: 26,
    mass: 0.4,
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (timeline.length <= 1) return;
    if (typeof window !== 'undefined' && window.innerWidth <= 900) return;

    const mapped = mapRunwayToProgress(latest);
    timelineProgress.set(mapped);

    const continuous = mapped * (timeline.length - 1);
    targetMorphRef.current = continuous;
    const nearest = Math.round(continuous);
    setActiveIndex((prev) => (prev === nearest ? prev : nearest));
  });

  if (timeline.length === 0) return null;

  const handleSelectChapter = (idx) => {
    const ratio = timeline.length > 1 ? idx / (timeline.length - 1) : 0;
    targetMorphRef.current = idx;
    setActiveIndex(idx);
    timelineProgress.set(ratio);

    if (typeof window !== 'undefined' && window.innerWidth > 900 && runwayRef.current) {
      const runwayEl = runwayRef.current;
      const rect = runwayEl.getBoundingClientRect();
      const runwayTop = window.scrollY + rect.top;
      const scrollable = Math.max(0, runwayEl.offsetHeight - window.innerHeight);
      const runwayRatio = ENTRY_HOLD + ratio * (EXIT_HOLD - ENTRY_HOLD);
      window.scrollTo({
        top: runwayTop + runwayRatio * scrollable,
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
      });
    }
  };

  const activeItem = timeline[activeIndex] || timeline[0];

  return (
    <section
      ref={runwayRef}
      className="continuum-timeline-runway"
      aria-labelledby="timeline-heading"
    >
      <div className="continuum-sticky-viewport">
        <div className="container-wide">
          <div className="continuum-grid">
            {/* LEFT COLUMN: 3D Coding Sculpture Stage (Pinned Center-Left) */}
            <div className="continuum-stage-col">
              <div className="continuum-header">
                <span className="about-section-label font-mono">Evolution in Motion</span>
                <h2 id="timeline-heading" className="about-section-title">
                  The ITSA Journey
                </h2>
              </div>

              <div className="continuum-canvas-frame">
                <MorphingSculptureCanvas
                  targetMorphRef={targetMorphRef}
                  reducedMotion={Boolean(shouldReduceMotion)}
                />
              </div>

              {/* Minimal Unboxed Era Scrubber & Caption */}
              <div className="continuum-controls">
                <div
                  className="continuum-scrubber-row"
                  role="tablist"
                  aria-label="Jump to timeline chapter"
                >
                  {timeline.map((item, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={item.phase}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => handleSelectChapter(idx)}
                        className={`continuum-index-btn font-mono ${isActive ? 'is-active' : ''}`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </button>
                    );
                  })}
                  <span className="continuum-drag-hint font-mono">Drag to orbit</span>
                </div>

                <div className="continuum-progress-rail" aria-hidden="true">
                  <motion.div
                    className="continuum-progress-fill"
                    style={{
                      scaleX: shouldReduceMotion
                        ? (activeIndex + 1) / timeline.length
                        : timelineProgress,
                    }}
                  />
                </div>

                <p className="continuum-active-caption font-mono" aria-live="polite">
                  {String(activeIndex + 1).padStart(2, '0')} · {activeItem.phase}
                </p>
              </div>
            </div>

            {/* RIGHT COLUMN: Locked In-Place Scroll-Driven Timeline Stack */}
            <div className="continuum-chapters-col">
              <div className="continuum-chapters-inner">
                <div className="continuum-spine-track" aria-hidden="true">
                  <motion.div
                    className="continuum-spine-beam"
                    style={{
                      scaleY: shouldReduceMotion
                        ? (activeIndex + 1) / timeline.length
                        : timelineProgress,
                    }}
                  />
                </div>

                <ol className="continuum-chapter-list">
                  {timeline.map((item, idx) => {
                    const isActive = idx === activeIndex;
                    const isPassed = idx < activeIndex;
                    const numeral = String(idx + 1).padStart(2, '0');

                    return (
                      <li
                        key={item.phase}
                        className={`continuum-chapter ${isActive ? 'is-active' : ''} ${
                          isPassed ? 'is-passed' : ''
                        }`}
                      >
                        <button
                          type="button"
                          className="continuum-chapter-trigger"
                          onClick={() => handleSelectChapter(idx)}
                          aria-current={isActive ? 'step' : undefined}
                          aria-expanded={isActive}
                        >
                          <span className="continuum-chapter-node" aria-hidden="true" />

                          <div className="continuum-chapter-meta font-mono">
                            <span className="continuum-chapter-num">{numeral}</span>
                            <span className="continuum-chapter-sep" aria-hidden="true">
                              /
                            </span>
                            <span className="continuum-chapter-phase">{item.phase}</span>
                          </div>

                          <h3 className="continuum-chapter-title">{item.title}</h3>

                          <div className="continuum-detail-collapse">
                            <div className="continuum-detail-inner">
                              <p className="continuum-chapter-detail">{item.detail}</p>
                            </div>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
