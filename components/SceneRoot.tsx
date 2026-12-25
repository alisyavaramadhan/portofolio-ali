"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { loadLogoClouds, type LogoCloud } from "@/lib/logo-cloud";

const CHAPTERS = [
  "hero",
  "work",
  "capabilities",
  "about",
  "experience",
  "contact",
] as const;

const INTENSITY = [1, 0.5, 0.58, 0.42, 0.55, 0.85];

const LOGO_HOLD = 10;
const LOGO_DURATION = 1;
const CHAPTER_SETTLE = 0.3;
const REVEAL_DURATION = 0.6;
const CAMERA_Z = 5;
const LOGO_Z = -0.45;
const HALF_FOV_TAN = Math.tan(THREE.MathUtils.degToRad(22.5));

const VERT = `
uniform float uTime;
uniform float uMorph;
uniform float uSpin;
uniform float uSize;
uniform float uScale;
uniform float uIntensity;
uniform float uReveal;
uniform float uWaveFrom;
uniform float uLogoSize;
uniform float uDepth;
uniform float uZCenter;
uniform vec2 uLogoCenter;
attribute vec3 aTo;
attribute vec3 aSeed;
varying float vAlpha;
varying float vHi;

#define PI 3.141592653589793
#define TAU 6.283185307179586

vec3 waveShape(vec3 s, float t) {
  float x = mix(-0.86, 0.86, s.x);
  float strand = s.y - 0.5;
  float ripple = sin(x * 4.0 + strand * 3.4 + t * 0.42);
  float swell = cos(x * 1.8 - t * 0.26 + strand * 1.2);
  float y = strand * 0.62 + ripple * (0.1 + 0.055 * swell) + 0.085 * swell;
  float z = mix(-0.5, 0.5, s.z) + cos(x * 2.8 + strand * 3.0 + t * 0.2) * 0.16;
  return vec3(x, y, z);
}

void main() {
  vec3 s = aSeed;
  float m = clamp(uMorph, 0.0, 1.0);
  float e = m * m * (3.0 - 2.0 * m);
  float bulge = sin(PI * e);
  vec3 wave = waveShape(s, uTime);
  vec3 from = mix(position, wave, uWaveFrom);

  // Spin progress eases to a slow glide in the middle of the transition.
  float spin = m + (0.62 / TAU) * sin(TAU * m);
  float angle = TAU * 2.0 * uSpin * spin;
  float twist = (s.x - 0.5) * 0.45 * bulge;

  vec2 p = mix(from.xy, aTo.xy, e);
  float c = cos(angle + twist);
  float sn = sin(angle + twist);
  p = vec2(p.x * c - p.y * sn, p.x * sn + p.y * c);
  p *= 1.0 + 0.055 * bulge * (0.5 + s.y);

  // Expand into a tumbling ball that spins around three axes, then collapse
  // into the next logo.
  float phi = acos(1.0 - 2.0 * s.y);
  float theta = s.x * TAU;
  float sp = sin(phi);
  vec3 ball = vec3(sp * cos(theta), cos(phi), sp * sin(theta));
  float cy = cos(angle);
  float sy = sin(angle);
  ball.xz = vec2(ball.x * cy - ball.z * sy, ball.x * sy + ball.z * cy);
  float cx = cos(angle * 0.62);
  float sx = sin(angle * 0.62);
  ball.yz = vec2(ball.y * cx - ball.z * sx, ball.y * sx + ball.z * cx);
  float rzc = cos(angle * 0.27);
  float rzs = sin(angle * 0.27);
  ball.xy = vec2(ball.x * rzc - ball.y * rzs, ball.x * rzs + ball.y * rzc);
  ball *= 0.37;

  p = mix(p, ball.xy, bulge);
  float zMorph = mix(from.z, aTo.z, e) * uDepth + uZCenter;
  float z = mix(zMorph, ball.z * uLogoSize + uZCenter, bulge);

  float live = smoothstep(0.9, 1.0, e);
  float sway = (0.055 * sin(uTime * 0.38) + 0.018 * sin(uTime * 0.83 + 0.6)) * live;
  float sc = cos(sway);
  float ss = sin(sway);
  p = vec2(p.x * sc - p.y * ss, p.x * ss + p.y * sc);
  p *= 1.0 + live * (0.02 * sin(uTime * 0.46 + 0.4) + 0.01 * sin(uTime * 0.95));
  p += live * 0.006 * vec2(-sin(uTime * 0.55), cos(uTime * 0.55));
  p.y += live * 0.016 * sin(uTime * 0.41 + 0.8);
  z += live * (
    0.022 * sin(p.x * 4.6 + p.y * 3.2 + uTime * 0.85)
    + 0.01 * sin(uTime * 0.55 + s.x * TAU)
  );
  vec2 center = uLogoCenter * (1.0 - 0.04 * bulge);
  vec3 world = vec3(p * uLogoSize + center, z);
  vec4 mv = modelViewMatrix * vec4(world, 1.0);
  gl_Position = projectionMatrix * mv;
  float twinkle = 0.86 + 0.14 * sin(uTime * 0.8 + s.x * 40.0 + s.y * 17.0);
  float depth = clamp(1.25 - (-mv.z - 3.0) * 0.22, 0.4, 1.15);
  float a = mix(0.46 + 0.36 * s.z, 0.18 + 0.56 * s.z, uWaveFrom);
  vAlpha = a * depth * twinkle * uIntensity * uReveal;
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
  logos,
}: {
  chapterRef: MutableRefObject<number>;
  reduced: boolean;
  logos: string[];
}) {
  const size = useThree((s) => s.size);
  const dpr = useThree((s) => s.viewport.dpr);
  const invalidate = useThree((s) => s.invalidate);
  const time = useRef(0);
  const mix = useRef(0);
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;

  const count = useMemo(
    () =>
      typeof window !== "undefined" && window.innerWidth < 760 ? 1800 : 4200,
    [],
  );

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const to = new Float32Array(count * 3);
    const seed = new Float32Array(count * 3);
    let state = 0x9e3779b9;
    for (let i = 0; i < count * 3; i++) {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      seed[i] = state / 4294967296;
    }
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aTo", new THREE.BufferAttribute(to, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 3));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 12);
    return g;
  }, [count]);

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
          uMorph: { value: 0 },
          uSpin: { value: 1 },
          uSize: { value: 3.5 },
          uScale: { value: 1 },
          uIntensity: { value: 1 },
          uReveal: { value: 1 },
          uWaveFrom: { value: 1 },
          uLogoSize: { value: 2.9 },
          uDepth: { value: 0.1 },
          uZCenter: { value: LOGO_Z },
          uLogoCenter: { value: new THREE.Vector2(2.05, 0) },
          uColorInk: { value: new THREE.Vector3(0.741, 0.862, 0.969) },
          uColorAccent: { value: new THREE.Vector3(0.419, 0.796, 0.968) },
        },
      }),
    [],
  );

  const layoutsRef = useRef<LogoCloud[]>([]);
  const currentRef = useRef(0);
  const targetRef = useRef(0);
  const morphRef = useRef(0);
  const animatingRef = useRef(false);
  const queuedRef = useRef(0);
  const elapsedRef = useRef(0);
  const revealRef = useRef(1);
  const waveFromRef = useRef(1);
  const spinSignRef = useRef(1);
  const stableChapterRef = useRef<number | null>(null);
  const candidateChapterRef = useRef(0);
  const chapterTimerRef = useRef(0);

  const setTargets = (from: Float32Array, to: Float32Array) => {
    const posAttr = geometry.getAttribute("position") as THREE.BufferAttribute;
    const toAttr = geometry.getAttribute("aTo") as THREE.BufferAttribute;
    (posAttr.array as Float32Array).set(from);
    (toAttr.array as Float32Array).set(to);
    posAttr.needsUpdate = true;
    toAttr.needsUpdate = true;
  };

  const beginTransition = (nextIndex: number) => {
    const layouts = layoutsRef.current;
    const from = layouts[currentRef.current];
    const to = layouts[nextIndex];
    if (!from || !to) return;
    setTargets(from.positions, to.positions);
    targetRef.current = nextIndex;
    morphRef.current = 0;
    animatingRef.current = true;
    spinSignRef.current = -spinSignRef.current;
    material.uniforms.uSpin.value = spinSignRef.current;
    material.uniforms.uMorph.value = 0;
    invalidate();
  };

  const advance = () => {
    const layouts = layoutsRef.current;
    if (!layouts.length) return;
    elapsedRef.current = 0;
    if (animatingRef.current) {
      queuedRef.current = 1;
      return;
    }
    const next = (targetRef.current + 1) % layouts.length;
    beginTransition(next);
  };

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  const logoKey = logos.join("|");

  useEffect(() => {
    if (!logoKey) return;
    let cancelled = false;
    loadLogoClouds(logoKey.split("|"), count).then((clouds) => {
      if (cancelled || !clouds.length) return;
      layoutsRef.current = clouds;
      currentRef.current = 0;
      targetRef.current = 0;
      queuedRef.current = 0;
      elapsedRef.current = 0;
      const immediate = reducedRef.current;
      morphRef.current = immediate ? 1 : 0;
      waveFromRef.current = immediate ? 0 : 1;
      animatingRef.current = !immediate;
      revealRef.current = 1;
      spinSignRef.current = 1;
      stableChapterRef.current = chapterRef.current;
      candidateChapterRef.current = chapterRef.current;
      chapterTimerRef.current = 0;
      setTargets(clouds[0].positions, clouds[0].positions);
      material.uniforms.uSpin.value = 1;
      material.uniforms.uMorph.value = morphRef.current;
      material.uniforms.uReveal.value = revealRef.current;
      material.uniforms.uWaveFrom.value = waveFromRef.current;
      invalidate();
    });
    return () => {
      cancelled = true;
    };
  }, [logoKey, count, chapterRef, invalidate, material]);

  useEffect(() => {
    invalidate();
  }, [invalidate, reduced, size.width, size.height]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const u = material.uniforms;
    const layouts = layoutsRef.current;

    const aspect = size.width / Math.max(1, size.height);
    const distance = CAMERA_Z - LOGO_Z;
    const halfH = HALF_FOV_TAN * distance;
    const halfW = halfH * aspect;
    if (aspect < 0.85) {
      u.uLogoSize.value = Math.min(halfW * 1.2, 1.35);
      u.uLogoCenter.value.set(halfW * 0.18, -0.04);
    } else {
      u.uLogoSize.value = Math.min(halfW * 0.8, 2.95);
      u.uLogoCenter.value.set(halfW * 0.56, 0.18);
    }

    if (!reduced) {
      time.current += dt;
    }

    if (layouts.length && !reduced) {
      revealRef.current = Math.min(
        1,
        revealRef.current + dt / REVEAL_DURATION,
      );

      if (animatingRef.current) {
        morphRef.current = Math.min(1, morphRef.current + dt / LOGO_DURATION);
      }

      const chapter = chapterRef.current;
      if (stableChapterRef.current === null) {
        stableChapterRef.current = chapter;
        candidateChapterRef.current = chapter;
      } else if (chapter !== stableChapterRef.current) {
        if (chapter !== candidateChapterRef.current) {
          candidateChapterRef.current = chapter;
          chapterTimerRef.current = 0;
        } else {
          chapterTimerRef.current += dt;
          if (chapterTimerRef.current >= CHAPTER_SETTLE) {
            stableChapterRef.current = chapter;
            chapterTimerRef.current = 0;
            advance();
          }
        }
      } else {
        candidateChapterRef.current = chapter;
        chapterTimerRef.current = 0;
      }

      elapsedRef.current += dt;
      if (elapsedRef.current >= LOGO_HOLD) {
        elapsedRef.current = 0;
        advance();
      }

      if (animatingRef.current && morphRef.current >= 1) {
        animatingRef.current = false;
        morphRef.current = 1;
        waveFromRef.current = 0;
        currentRef.current = targetRef.current;
        if (queuedRef.current > 0) {
          queuedRef.current = 0;
          if (layouts.length > 1) {
            const next = (currentRef.current + 1) % layouts.length;
            const from = layouts[currentRef.current];
            const to = layouts[next];
            setTargets(from.positions, to.positions);
            targetRef.current = next;
            morphRef.current = 0;
            animatingRef.current = true;
            spinSignRef.current = -spinSignRef.current;
            u.uSpin.value = spinSignRef.current;
          }
        }
      }
    } else if (layouts.length && reduced) {
      if (animatingRef.current) {
        animatingRef.current = false;
        waveFromRef.current = 0;
        targetRef.current = currentRef.current;
        queuedRef.current = 0;
        morphRef.current = 1;
        setTargets(
          layouts[currentRef.current].positions,
          layouts[currentRef.current].positions,
        );
      }
      revealRef.current = 1;
    }

    u.uTime.value = reduced ? 4.2 : time.current;
    u.uMorph.value = morphRef.current;
    u.uReveal.value = revealRef.current;
    u.uWaveFrom.value = waveFromRef.current;

    const targetChapter = Math.max(
      0,
      Math.min(CHAPTERS.length - 1, chapterRef.current),
    );
    if (reduced) {
      mix.current = targetChapter;
      u.uIntensity.value = INTENSITY[Math.round(mix.current)] ?? 0.6;
    } else {
      mix.current += (targetChapter - mix.current) * Math.min(1, dt * 2.4);
      if (Math.abs(targetChapter - mix.current) < 0.001) {
        mix.current = targetChapter;
      }
      const targetIntensity = INTENSITY[Math.round(mix.current)] ?? 0.6;
      u.uIntensity.value +=
        (targetIntensity - u.uIntensity.value) * Math.min(1, dt * 2);
    }
    u.uScale.value = (size.height * dpr) / 900;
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

export default function SceneRoot({ logos = [] }: { logos?: string[] }) {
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
          <Field chapterRef={chapterRef} reduced={reduced} logos={logos} />
        </Canvas>
      ) : state === "fallback" ? (
        <Fallback2D />
      ) : null}
    </div>
  );
}
