"use client";

import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const CHAPTERS = [
  "hero",
  "work",
  "capabilities",
  "about",
  "experience",
  "contact",
] as const;

const INTENSITY = [1, 0.5, 0.58, 0.42, 0.55, 0.85];

const VERT = `
uniform float uTime;
uniform float uA;
uniform float uB;
uniform float uT;
uniform float uSize;
uniform float uScale;
uniform float uIntensity;
uniform float uAspect;
attribute vec3 aSeed;
varying float vAlpha;
varying float vHi;

#define PI 3.141592653589793

vec3 shapeWave(float u, float v, float w, float t) {
  float x = mix(-0.4, 4.5, u);
  float strand = (v - 0.5) * 1.9;
  float ripple = sin(x * 1.25 + strand * 1.1 + t * 0.42);
  float swell = cos(x * 0.55 - t * 0.26 + strand * 0.4);
  float y = strand * 0.55 + ripple * (0.4 + 0.2 * swell) + 0.32 * swell;
  float z = mix(-2.0, 1.2, w) + cos(x * 0.9 + strand + t * 0.2) * 0.25;
  return vec3(x, y, z);
}

vec3 shapeDrift(float u, float v, float w, float t) {
  float lane = floor(v * 9.0);
  float lv = fract(v * 9.0);
  float x = mix(0.1, 4.7, u) + sin(t * 0.12 + lane) * 0.2;
  float y = (lane - 4.0) * 0.34 + (lv - 0.5) * 0.18 + sin(x * 0.8 + lane * 1.3 + t * 0.3) * 0.11;
  float z = mix(-1.8, 0.9, w);
  return vec3(x, y, z);
}

vec3 shapeLattice(float u, float v, float w, float t) {
  float ix = floor(u * 13.0);
  float iy = floor(v * 8.0);
  float iz = floor(w * 5.0);
  vec3 p = vec3((ix - 6.0) * 0.3, (iy - 3.5) * 0.36, (iz - 2.0) * 0.34);
  float ang = t * 0.09 + 0.55;
  float c = cos(ang);
  float s = sin(ang);
  p = vec3(p.x * c - p.z * s, p.y + p.x * 0.08, p.x * s + p.z * c);
  return p + vec3(2.15, 0.0, -0.4);
}

vec3 shapeOrbit(float u, float v, float w, float t) {
  float ring = floor(v * 5.0);
  float a = u * PI * 6.0 + ring * 1.1 + t * (0.05 + 0.03 * mod(ring, 2.0));
  float r = 0.36 + ring * 0.3 + (fract(v * 5.0) - 0.5) * 0.08;
  float tilt = 0.35 + ring * 0.28;
  vec3 p = vec3(cos(a) * r, sin(a) * r * sin(tilt) * 0.72, sin(a) * r * cos(tilt) * 0.55 + (w - 0.5) * 0.25);
  return p + vec3(2.15, 0.05, -0.5);
}

vec3 shapeHelix(float u, float v, float w, float t) {
  float along = u;
  float strand = step(0.5, v);
  float ang = along * 13.0 + strand * PI + t * 0.42;
  float r = 0.62 + 0.12 * sin(along * 5.0 - t * 0.3);
  float x = cos(ang) * r;
  float z = sin(ang) * r * 0.85;
  float y = mix(-2.6, 2.6, along);
  if (w > 0.86) {
    x = (fract(v * 7.0) - 0.5) * 1.6;
    z = sin(along * 13.0 + t * 0.42) * 0.15;
  }
  return vec3(x + 2.25, y, z - 0.4);
}

vec3 shapeBloom(float u, float v, float w, float t) {
  float theta = u * PI * 2.0;
  float phi = acos(clamp(2.0 * v - 1.0, -1.0, 1.0));
  float pulse = 0.5 + 0.5 * sin(t * 0.5 + w * 5.0);
  float r = 0.22 + pow(w, 0.62) * (2.3 + 0.25 * pulse);
  vec3 p = vec3(sin(phi) * cos(theta) * r, sin(phi) * sin(theta) * r * 0.85, cos(phi) * r * 0.7);
  return p + vec3(2.25, 0.0, -0.6);
}

vec3 shapeAt(float idx, vec3 s, float t) {
  if (idx < 0.5) return shapeWave(s.x, s.y, s.z, t);
  if (idx < 1.5) return shapeDrift(s.x, s.y, s.z, t);
  if (idx < 2.5) return shapeLattice(s.x, s.y, s.z, t);
  if (idx < 3.5) return shapeOrbit(s.x, s.y, s.z, t);
  if (idx < 4.5) return shapeHelix(s.x, s.y, s.z, t);
  return shapeBloom(s.x, s.y, s.z, t);
}

float alphaAt(float idx, vec3 s) {
  if (idx > 1.5 && idx < 2.5) {
    vec3 cell = floor(s * vec3(13.0, 8.0, 5.0));
    float keep = step(0.44, fract(sin(dot(cell, vec3(12.9898, 78.233, 37.719))) * 43758.5453));
    return 0.35 + 0.65 * keep;
  }
  if (idx > 4.5) return 0.45 + 0.55 * smoothstep(0.0, 0.35, s.z);
  if (idx > 0.5 && idx < 1.5) return 0.6 + 0.4 * (0.5 + 0.5 * sin(s.x * 14.0));
  return 1.0;
}

void main() {
  vec3 s = aSeed;
  vec3 pA = shapeAt(uA, s, uTime);
  vec3 pB = shapeAt(uB, s, uTime);
  float m = smoothstep(0.0, 1.0, uT);
  vec3 p = mix(pA, pB, m);
  float mask = smoothstep(-0.45, 1.1, p.x);
  float squeeze = mix(0.36, 1.0, smoothstep(0.5, 1.5, uAspect));
  p.x *= squeeze;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float twinkle = 0.74 + 0.26 * sin(uTime * 0.8 + s.x * 40.0 + s.y * 17.0);
  float depth = clamp(1.25 - (-mv.z - 3.0) * 0.22, 0.4, 1.15);
  float a = mix(alphaAt(uA, s), alphaAt(uB, s), m);
  vAlpha = (0.16 + 0.56 * s.z) * mask * depth * twinkle * a * uIntensity;
  vHi = step(0.9, fract(sin(dot(s, vec3(91.7, 37.3, 53.1))) * 43758.5453));
  float sz = uSize * uScale * (5.2 / max(0.4, -mv.z));
  gl_PointSize = clamp(sz, 1.0, 26.0);
}
`;

const FRAG = `
precision mediump float;
uniform vec3 uColorInk;
uniform vec3 uColorAccent;
varying float vAlpha;
varying float vHi;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  if (d > 0.5) discard;
  float soft = smoothstep(0.5, 0.18, d);
  vec3 col = mix(uColorInk, uColorAccent, clamp(vHi, 0.0, 1.0));
  gl_FragColor = vec4(col, soft * vAlpha);
}
`;

function Field({
  chapterRef,
  reduced,
}: {
  chapterRef: MutableRefObject<number>;
  reduced: boolean;
}) {
  const size = useThree((s) => s.size);
  const dpr = useThree((s) => s.viewport.dpr);
  const invalidate = useThree((s) => s.invalidate);
  const time = useRef(0);
  const mix = useRef(0);

  const geometry = useMemo(() => {
    const count =
      typeof window !== "undefined" && window.innerWidth < 760 ? 1200 : 2600;
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const seed = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) seed[i] = Math.random();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 3));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 12);
    return g;
  }, []);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        blending: THREE.NormalBlending,
        uniforms: {
          uTime: { value: 0 },
          uA: { value: 0 },
          uB: { value: 1 },
          uT: { value: 0 },
          uSize: { value: 3.6 },
          uScale: { value: 1 },
          uIntensity: { value: 1 },
          uAspect: { value: 1.6 },
          uColorInk: { value: new THREE.Vector3(0.741, 0.862, 0.969) },
          uColorAccent: { value: new THREE.Vector3(0.419, 0.796, 0.968) },
        },
      }),
    [],
  );

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useEffect(() => {
    invalidate();
  }, [invalidate, reduced, size.width, size.height]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!reduced) time.current += dt;
    const target = Math.max(0, Math.min(CHAPTERS.length - 1, chapterRef.current));
    mix.current += (target - mix.current) * Math.min(1, dt * 2.4);
    if (Math.abs(target - mix.current) < 0.001) mix.current = target;
    const a = Math.min(CHAPTERS.length - 2, Math.floor(mix.current + 0.0001));
    const t = Math.min(1, Math.max(0, mix.current - a));
    const u = material.uniforms;
    u.uTime.value = reduced ? 4.2 : time.current;
    u.uA.value = a;
    u.uB.value = a + 1;
    u.uT.value = t;
    const targetIntensity = INTENSITY[Math.round(mix.current)] ?? 0.6;
    u.uIntensity.value +=
      (targetIntensity - u.uIntensity.value) * Math.min(1, dt * 2);
    u.uScale.value = (size.height * dpr) / 900;
    u.uAspect.value = size.width / Math.max(1, size.height);
  });

  return <points geometry={geometry} material={material} frustumCulled={false} />;
}

function Fallback2D() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const n = w < 760 ? 380 : 760;
      for (let i = 0; i < n; i++) {
        const u = Math.random();
        const v = Math.random();
        const r = Math.random();
        const x = (0.36 + 0.64 * u) * w;
        const y = h * (0.18 + 0.64 * v) + Math.sin(u * 9 + v * 4) * h * 0.045;
        const azure = i % 11 === 0;
        ctx.globalAlpha = 0.1 + 0.45 * r;
        ctx.fillStyle = azure ? "#6bcbf7" : "#bddcf7";
        ctx.beginPath();
        ctx.arc(x, y, 0.9 + r * 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    draw();
    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, []);

  return <canvas ref={ref} className="scene__fallback" aria-hidden="true" />;
}

export default function SceneRoot() {
  const [state, setState] = useState<"pending" | "webgl" | "fallback" | "off">(
    "pending",
  );
  const [reduced, setReduced] = useState(false);
  const [active, setActive] = useState(true);
  const chapterRef = useRef(0);

  useEffect(() => {
    const conn = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    if (conn?.saveData) {
      setState("off");
      return;
    }
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onMotion = () => setReduced(mq.matches);
    mq.addEventListener?.("change", onMotion);

    let gl: WebGL2RenderingContext | null = null;
    try {
      const probe = document.createElement("canvas");
      gl = probe.getContext("webgl2");
      const lose = gl?.getExtension("WEBGL_lose_context");
      lose?.loseContext();
    } catch {
      gl = null;
    }
    setState(gl ? "webgl" : "fallback");

    return () => mq.removeEventListener?.("change", onMotion);
  }, []);

  useEffect(() => {
    if (state !== "webgl" && state !== "fallback") return;
    let raf = 0;
    const measure = () => {
      const line = window.innerHeight * 0.55;
      let index = 0;
      document.querySelectorAll<HTMLElement>("[data-chapter]").forEach((el) => {
        const i = CHAPTERS.indexOf(
          el.dataset.chapter as (typeof CHAPTERS)[number],
        );
        if (i >= 0 && el.getBoundingClientRect().top <= line) index = i;
      });
      chapterRef.current = index;
    };
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        measure();
      });
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [state]);

  useEffect(() => {
    const onVisibility = () => setActive(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  return (
    <div className="scene" aria-hidden="true">
      {state === "webgl" ? (
        <Canvas
          dpr={[1, 1.5]}
          frameloop={reduced ? "demand" : active ? "always" : "never"}
          gl={{
            antialias: false,
            alpha: true,
            powerPreference: "low-power",
          }}
          camera={{ position: [0, 0, 5], fov: 45, near: 0.1, far: 30 }}
        >
          <Field chapterRef={chapterRef} reduced={reduced} />
        </Canvas>
      ) : state === "fallback" ? (
        <Fallback2D />
      ) : null}
    </div>
  );
}
