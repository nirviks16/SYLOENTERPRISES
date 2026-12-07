"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { MeshSurfaceSampler } from "three/examples/jsm/math/MeshSurfaceSampler.js";

/**
 * Gold particle field that morphs between shapes as you scroll:
 * knot (hero) → sphere (products/work) → wave (about) → helix (founder) → galaxy (contact).
 * One draw call; every shape lives in its own attribute and the shader blends them.
 */

type Pose = { shape: number; d: [number, number, number, number]; m: [number, number, number, number] };
/* [x, y, scale, intensity] for desktop (d) and phones (m) */
const POSES: Record<string, Pose> = {
  hero: { shape: 0, d: [1.85, 0, 0.82, 1], m: [0, 1.75, 0.5, 1] },
  top: { shape: 1, d: [3.4, 1.4, 0.6, 0.4], m: [1.1, 2.1, 0.38, 0.35] },
  low: { shape: 2, d: [0, -1.6, 1, 0.65], m: [0, -1.9, 0.6, 0.55] },
  side: { shape: 3, d: [3.4, 0, 0.8, 0.5], m: [1.2, -1.8, 0.45, 0.4] },
  close: { shape: 4, d: [0, 0.1, 1.25, 0.45], m: [0, 0.1, 0.75, 0.4] },
};
const SHAPES = 5;

function knot(n: number) {
  const mesh = new THREE.Mesh(new THREE.TorusKnotGeometry(1.05, 0.3, 220, 32, 2, 3));
  const sampler = new MeshSurfaceSampler(mesh).build();
  const out = new Float32Array(n * 3);
  const v = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    sampler.sample(v);
    out.set([v.x, v.y, v.z], i * 3);
  }
  mesh.geometry.dispose();
  return out;
}

function sphere(n: number) {
  const out = new Float32Array(n * 3);
  const g = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const R = 1.45 + (Math.random() - 0.5) * 0.06;
    out.set([Math.cos(g * i) * r * R, y * R, Math.sin(g * i) * r * R], i * 3);
  }
  return out;
}

function wave(n: number) {
  const out = new Float32Array(n * 3);
  const side = Math.ceil(Math.sqrt(n));
  for (let i = 0; i < n; i++) {
    const x = ((i % side) / side - 0.5) * 7;
    const z = (Math.floor(i / side) / side - 0.5) * 7;
    const y = Math.sin(x * 1.3) * 0.25 + Math.cos(z * 1.1 + x * 0.4) * 0.25;
    out.set([x, y, z], i * 3);
  }
  return out;
}

function helix(n: number) {
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const t = Math.random();
    const strand = i % 3;
    if (strand === 2) {
      // rungs between the two strands
      const k = Math.random() * 2 - 1;
      const step = Math.round(t * 40) / 40;
      const b = step * Math.PI * 7;
      out.set([Math.cos(b) * 0.8 * k, (step - 0.5) * 4.2, Math.sin(b) * 0.8 * k], i * 3);
    } else {
      const a = t * Math.PI * 7 + (strand === 1 ? Math.PI : 0);
      const j = 0.06;
      out.set([Math.cos(a) * 0.8 + (Math.random() - 0.5) * j, (t - 0.5) * 4.2, Math.sin(a) * 0.8 + (Math.random() - 0.5) * j], i * 3);
    }
  }
  return out;
}

function galaxy(n: number) {
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const arm = i % 3;
    const r = Math.pow(Math.random(), 1.6) * 2.6 + 0.08;
    const a = (arm / 3) * Math.PI * 2 + r * 1.7;
    const spread = (0.35 * (2.6 - r)) / 2.6 + 0.05;
    out.set(
      [Math.cos(a) * r + (Math.random() - 0.5) * spread, (Math.random() - 0.5) * spread * 0.6, Math.sin(a) * r + (Math.random() - 0.5) * spread],
      i * 3,
    );
  }
  return out;
}

/** Drops render resolution if frames run slow (big external displays, integrated GPUs). */
function AdaptiveDpr() {
  const setDpr = useThree((s) => s.setDpr);
  const acc = useRef({ t: 0, n: 0, dpr: 1 });
  useFrame((_, dt) => {
    const a = acc.current;
    a.t += dt;
    a.n++;
    if (a.n < 60) return;
    const avg = a.t / a.n;
    a.t = 0;
    a.n = 0;
    if (avg > 1 / 50 && a.dpr > 0.6) {
      a.dpr = Math.max(0.6, a.dpr - 0.2);
      setDpr(a.dpr);
    }
  });
  return null;
}

/** Which [data-sigil] section is under the middle of the viewport. */
function usePoseTarget() {
  const target = useRef("hero");
  useEffect(() => {
    let els: HTMLElement[] = [];
    const refresh = () => (els = Array.from(document.querySelectorAll<HTMLElement>("[data-sigil]")));
    const pick = () => {
      if (!els.length) refresh();
      const mid = innerHeight / 2;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.top <= mid && r.bottom >= mid) {
          target.current = el.dataset.sigil || "hero";
          return;
        }
      }
    };
    refresh();
    pick();
    addEventListener("scroll", pick, { passive: true });
    addEventListener("resize", refresh);
    return () => {
      removeEventListener("scroll", pick);
      removeEventListener("resize", refresh);
    };
  }, []);
  return target;
}

function Field({ lite }: { lite: boolean }) {
  const group = useRef<THREE.Group>(null);
  const target = usePoseTarget();
  const st = useRef({ x: 2, y: 0, s: 0.4, i: 0, w: [1, 0, 0, 0, 0] });
  const { viewport } = useThree();
  const local = useMemo(() => new THREE.Vector3(), []);
  const inv = useMemo(() => new THREE.Matrix4(), []);

  const geo = useMemo(() => {
    const n = lite ? 6000 : 14000;
    const g = new THREE.BufferGeometry();
    const shapes = [knot(n), sphere(n), wave(n), helix(n), galaxy(n)];
    g.setAttribute("position", new THREE.BufferAttribute(shapes[0], 3));
    shapes.forEach((s, i) => g.setAttribute(`aP${i}`, new THREE.BufferAttribute(s, 3)));
    const seed = new Float32Array(n).map(() => Math.random());
    const dir = new Float32Array(n * 3).map(() => Math.random() * 2 - 1);
    g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    g.setAttribute("aDir", new THREE.BufferAttribute(dir, 3));
    return g;
  }, [lite]);

  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uW: { value: [1, 0, 0, 0, 0] },
          uChaos: { value: 0 },
          uInt: { value: 1 },
          uPx: { value: 1 },
          uMouse: { value: new THREE.Vector3(99, 99, 99) },
        },
        vertexShader: /* glsl */ `
          attribute vec3 aP0; attribute vec3 aP1; attribute vec3 aP2; attribute vec3 aP3; attribute vec3 aP4;
          attribute float aSeed; attribute vec3 aDir;
          uniform float uTime; uniform float uW[${SHAPES}]; uniform float uChaos; uniform float uPx; uniform vec3 uMouse;
          varying float vSeed; varying float vGlow;
          void main(){
            vec3 p = aP0*uW[0] + aP1*uW[1] + aP2*uW[2] + aP3*uW[3] + aP4*uW[4];
            // the wave keeps rolling
            p.y += uW[2]*sin(p.x*1.3 + uTime*.9)*.18;
            // scatter outward mid-morph, then reform
            p += normalize(aDir + 1e-4)*uChaos*(.8 + aSeed*1.6);
            // breathing shimmer
            p += aDir*.025*sin(uTime*1.4 + aSeed*30.);
            // push away from the pointer
            vec3 d = p - uMouse;
            float f = exp(-dot(d,d)*3.)*.45;
            p += normalize(d + 1e-4)*f;
            vGlow = f*2.;
            vSeed = aSeed;
            vec4 mv = modelViewMatrix*vec4(p,1.);
            gl_PointSize = (1.5 + aSeed*2.6 + vGlow*3.)*uPx*(6./-mv.z);
            gl_Position = projectionMatrix*mv;
          }`,
        fragmentShader: /* glsl */ `
          uniform float uInt; uniform float uTime;
          varying float vSeed; varying float vGlow;
          void main(){
            float d = length(gl_PointCoord - .5);
            if(d > .5) discard;
            float a = smoothstep(.5, 0., d);
            vec3 deep = vec3(.55,.38,.12);
            vec3 gold = vec3(.86,.68,.3);
            vec3 hi = vec3(1.,.93,.75);
            vec3 c = mix(deep, gold, vSeed);
            c = mix(c, hi, clamp(step(.93, vSeed) + vGlow, 0., 1.));
            float tw = .55 + .45*sin(uTime*2. + vSeed*60.);
            gl_FragColor = vec4(c, a*tw*uInt);
          }`,
      }),
    [],
  );

  useFrame((three, dt) => {
    const t = three.clock.elapsedTime;
    dt = Math.min(dt, 0.05);
    const s = st.current;
    const pose = POSES[target.current] ?? POSES.hero;
    const [px, py, ps, pi] = pose[viewport.aspect < 0.9 ? "m" : "d"];
    const k = 1 - Math.exp(-dt * 2.2);
    s.x += (px - s.x) * k;
    s.y += (py - s.y) * k;
    s.s += (ps - s.s) * k;
    s.i += (pi - s.i) * k;

    // Blend shape weights toward the target; chaos peaks while two shapes share the field.
    const km = 1 - Math.exp(-dt * 1.8);
    let max = 0;
    for (let j = 0; j < SHAPES; j++) {
      s.w[j] += ((j === pose.shape ? 1 : 0) - s.w[j]) * km;
      max = Math.max(max, s.w[j]);
    }
    const sum = s.w.reduce((a, b) => a + b, 0);
    for (let j = 0; j < SHAPES; j++) mat.uniforms.uW.value[j] = s.w[j] / sum;
    mat.uniforms.uChaos.value = Math.pow(1 - max, 1.4) * 1.6;

    const g = group.current!;
    g.position.set(s.x, s.y, 0);
    g.scale.setScalar(s.s);
    g.rotation.y = t * 0.08 + scrollY * 0.0004;
    g.rotation.x = 0.35 + Math.sin(t * 0.2) * 0.08;

    // Pointer projected onto the z=0 plane, then into the field's local space
    local.set(three.pointer.x, three.pointer.y, 0.5).unproject(three.camera).sub(three.camera.position).normalize();
    local.multiplyScalar(-three.camera.position.z / local.z).add(three.camera.position);
    g.updateMatrixWorld();
    local.applyMatrix4(inv.copy(g.matrixWorld).invert());
    mat.uniforms.uMouse.value.lerp(local, 0.2);

    mat.uniforms.uTime.value = t;
    mat.uniforms.uInt.value = s.i;
    mat.uniforms.uPx.value = three.gl.getPixelRatio();

    three.camera.position.x += (three.pointer.x * 0.25 - three.camera.position.x) * k;
    three.camera.position.y += (three.pointer.y * 0.15 - three.camera.position.y) * k;
    three.camera.lookAt(0, 0, 0);
  });

  return (
    <group ref={group}>
      <points geometry={geo} material={mat} frustumCulled={false} />
    </group>
  );
}

export default function Scene({ lite, still, paused }: { lite: boolean; still: boolean; paused: boolean }) {
  return (
    <Canvas
      dpr={1}
      frameloop={still || paused ? "demand" : "always"}
      camera={{ position: [0, 0, 6], fov: 40 }}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      eventSource={typeof document !== "undefined" ? document.body : undefined}
      eventPrefix="client"
    >
      <Field lite={lite} />
      <AdaptiveDpr />
    </Canvas>
  );
}
