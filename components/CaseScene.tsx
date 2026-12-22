"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { Scene } from "@/lib/schema";

const MODE: Record<Scene, number> = {
  heatmap: 0,
  waveform: 1,
  grid: 2,
};

const VERT = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uMode;
uniform vec3 uInk;
uniform vec3 uAccent;
varying vec2 vUv;

float hash21(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

void main() {
  vec2 uv = vUv;
  float aspect = uRes.x / max(uRes.y, 1.0);
  float t = uTime;
  vec3 col = uInk;
  float a = 0.0;

  if (uMode < 0.5) {
    /* heatmap: a lattice of prediction-density dots over a crack-like ridge */
    vec2 res = vec2(floor(30.0 * aspect / 1.55), 17.0);
    vec2 gv = uv * res;
    vec2 f = fract(gv) - 0.5;
    vec2 cu = (floor(gv) + 0.5) / res;
    float d = 0.0;
    float ridgeY = 0.30 + 0.38 * cu.x + 0.035 * sin(cu.x * 24.0 + 0.8);
    d += 0.50 * exp(-pow((cu.y - ridgeY) * 9.0, 2.0));
    for (int i = 0; i < 4; i++) {
      float fi = float(i);
      vec2 c = vec2(
        0.26 + 0.17 * fi + 0.022 * sin(t * 0.35 + fi * 1.7),
        0.30 + 0.14 * mod(fi, 3.0) + 0.028 * cos(t * 0.3 + fi * 2.1)
      );
      vec2 dd = (cu - c) * vec2(aspect, 1.0);
      d += 0.44 * exp(-dot(dd, dd) * 44.0);
    }
    d = clamp(d, 0.0, 1.0);
    float r = 0.13 + 0.25 * smoothstep(0.10, 0.90, d);
    float disc = smoothstep(r, r - 0.08, length(f));
    float edge = smoothstep(0.50, 0.45, max(abs(f.x), abs(f.y)));
    float faint = 0.045 * edge;
    float amt = disc * (0.20 + 0.78 * smoothstep(0.14, 0.84, d));
    col = mix(uInk, uAccent, smoothstep(0.46, 0.80, d));
    a = max(faint, amt);
  } else if (uMode < 1.5) {
    /* waveform: four fault-class lanes of amplitude bars */
    float lanes = 4.0;
    float li = floor(uv.y * lanes);
    float ly = fract(uv.y * lanes) - 0.5;
    float bars = 64.0;
    float bi = floor(uv.x * bars);
    float fx = fract(uv.x * bars);
    float x = (bi + 0.5) / bars;
    float env = exp(-pow((x - 0.5) * 2.9, 2.0)) * (0.64 + 0.36 * sin(li * 1.9 + 0.7));
    float wave = 0.5 + 0.5 * sin(x * (26.0 + li * 7.0) + t * 1.15 + li * 2.2);
    float grain = hash21(vec2(bi, li));
    float amp = 0.045 + 0.27 * env * wave + 0.06 * env * grain;
    float bar = step(0.17, fx) * step(fx, 0.83) * step(abs(ly), amp);
    float hot = smoothstep(0.34, 0.72, env * wave);
    col = mix(uInk, uAccent, hot);
    a = bar * (0.28 + 0.62 * env * wave);
    float base = smoothstep(1.6 * lanes / uRes.y, 0.0, abs(ly));
    float baseA = base * step(0.2, fract(uv.x * 64.0)) * 0.30 * (0.5 + 0.5 * env);
    if (baseA > a) { col = uInk; a = baseA; }
  } else {
    /* grid: inventory rows with check-out status blocks */
    vec2 res = vec2(12.0, 8.0);
    vec2 gv = uv * res;
    vec2 gcell = floor(gv);
    vec2 f = fract(gv);
    vec2 cid = vec2(gcell.x, res.y - 1.0 - gcell.y);
    float edgeY = smoothstep(0.0, 0.045, min(f.y, 1.0 - f.y));
    float edgeX = smoothstep(0.0, 0.028, min(f.x, 1.0 - f.x));
    float line = (1.0 - edgeY * edgeX) * 0.15;
    col = uInk;
    a = line;

    float h1 = hash21(cid + 4.3);
    float h2 = hash21(cid + 9.7);
    float h3 = hash21(cid + 2.1);

    bool headerRow = cid.y < 0.5;
    bool idCol = cid.x < 0.5;

    if (headerRow) {
      float bw = 0.20 + 0.34 * h1;
      float bar = step(0.20, f.x) * step(f.x, 0.20 + bw) * step(0.42, f.y) * step(f.y, 0.60);
      if (bar > 0.5) { col = uInk; a = 0.46 + 0.14 * h2; }
    } else if (idCol) {
      float bar = step(0.24, f.x) * step(f.x, 0.66) * step(0.40, f.y) * step(f.y, 0.60);
      if (bar > 0.5) { col = uInk; a = 0.30; }
    } else {
      if (h1 > 0.58) {
        float bx1 = step(0.16, f.x);
        float bx2 = step(f.x, 0.16 + 0.16 + 0.26 * h3);
        float by1 = step(0.30, f.y);
        float by2 = step(f.y, 0.70);
        if (bx1 * bx2 * by1 * by2 > 0.5) { col = uInk; a = 0.56; }
      }
      if (h2 > 0.54) {
        float tx1 = step(0.70, f.x);
        float tx2 = step(f.x, 0.86);
        float ty1 = step(0.38, f.y);
        float ty2 = step(f.y, 0.62);
        if (tx1 * tx2 * ty1 * ty2 > 0.5) {
          col = h3 > 0.80 ? uAccent : uInk;
          a = h3 > 0.80 ? 0.96 : 0.72;
        }
      }
    }
  }

  if (a < 0.004) discard;
  gl_FragColor = vec4(col, a);
}
`;

export default function CaseScene({ scene }: { scene: Scene }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);

    const uniforms = {
      uRes: { value: new THREE.Vector2(1, 1) },
      uTime: { value: 0 },
      uMode: { value: MODE[scene] },
      uInk: { value: new THREE.Vector3(0.741, 0.862, 0.969) },
      uAccent: { value: new THREE.Vector3(0.419, 0.796, 0.968) },
    };
    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.frustumCulled = false;
    const scene3 = new THREE.Scene();
    scene3.add(mesh);
    const camera = new THREE.Camera();

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = mq.matches;
    let visible = true;
    let raf = 0;
    let last = 0;
    let time = 2.6;

    const resize = () => {
      const parent = canvas.parentElement;
      const w = Math.max(1, parent?.clientWidth ?? canvas.clientWidth);
      const h = Math.max(1, parent?.clientHeight ?? canvas.clientHeight);
      renderer.setSize(w, h, false);
      uniforms.uRes.value.set(w * dpr, h * dpr);
      renderer.render(scene3, camera);
    };

    const frame = (now: number) => {
      raf = 0;
      if (!reduced && visible && !document.hidden) {
        const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
        time += dt;
        uniforms.uTime.value = time;
        renderer.render(scene3, camera);
      }
      last = now;
      if (!reduced) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      if (reduced) {
        uniforms.uTime.value = 2.6;
        renderer.render(scene3, camera);
      } else {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };

    const onMotion = () => {
      reduced = mq.matches;
      start();
    };

    resize();
    start();

    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: "120px" },
    );
    io.observe(canvas);
    mq.addEventListener?.("change", onMotion);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mq.removeEventListener?.("change", onMotion);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, [scene]);

  return <canvas ref={canvasRef} aria-hidden="true" />;
}
