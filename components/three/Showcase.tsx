"use client";

import { Canvas, useFrame, useLoader, useThree, type ThreeEvent } from "@react-three/fiber";
import { Suspense, useMemo, useRef, useState, type RefObject } from "react";
import * as THREE from "three";

export type Screen = { name: string; url: string; image: string };

/** Plane bent around a vertical cylinder so screens read as curved glass. */
function curvedPlane(w: number, h: number, bend: number) {
  const g = new THREE.PlaneGeometry(w, h, 48, 1);
  const pos = g.attributes.position;
  const R = w / bend;
  for (let i = 0; i < pos.count; i++) {
    const a = pos.getX(i) / R;
    pos.setXYZ(i, Math.sin(a) * R, pos.getY(i), (Math.cos(a) - 1) * R);
  }
  g.computeVertexNormals();
  return g;
}

const screenVert = /* glsl */ `
  varying vec2 vUv; varying vec3 vN; varying vec3 vView;
  void main(){
    vUv = uv;
    vec4 mv = modelViewMatrix*vec4(position,1.);
    vN = normalize(normalMatrix*normal);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix*mv;
  }`;

function Panel({
  screen,
  w,
  pos,
  rotY,
  delay,
  progress,
  reflect,
}: {
  screen: Screen;
  reflect: boolean;
  w: number;
  pos: [number, number];
  rotY: number;
  delay: number;
  progress: RefObject<number>;
}) {
  const tex = useLoader(THREE.TextureLoader, screen.image);
  const gl = useThree((s) => s.gl);
  useMemo(() => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
  }, [tex, gl]);

  const h = w / 1.6;
  const geo = useMemo(() => curvedPlane(w, h, 0.45), [w, h]);
  const frameGeo = useMemo(() => curvedPlane(w + 0.07, h + 0.07, 0.45), [w, h]);
  const ref = useRef<THREE.Group>(null);
  const [hover, setHover] = useState(false);
  const hv = useRef(0);

  const screenMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uTex: { value: tex }, uTime: { value: 0 }, uHover: { value: 0 } },
        vertexShader: screenVert,
        fragmentShader: /* glsl */ `
          uniform sampler2D uTex; uniform float uTime; uniform float uHover;
          varying vec2 vUv; varying vec3 vN; varying vec3 vView;
          void main(){
            vec3 c = texture2D(uTex, vUv).rgb;
            // glossy sheen sweeping across the glass
            float band = vUv.x*1.2 + vUv.y*.5 - mod(uTime*.18, 2.6) + .4;
            float sheen = smoothstep(.0,.08,band)*smoothstep(.22,.08,band);
            float f = pow(1. - max(dot(normalize(vN), vView), 0.), 2.);
            c = c*(.9 + uHover*.1) + vec3(1.,.93,.75)*(sheen*.09 + f*.18);
            gl_FragColor = vec4(c, 1.);
            #include <colorspace_fragment>
          }`,
      }),
    [tex],
  );

  const frameMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 }, uHover: { value: 0 } },
        vertexShader: screenVert,
        fragmentShader: /* glsl */ `
          uniform float uTime; uniform float uHover;
          varying vec2 vUv;
          void main(){
            float a = atan(vUv.y - .5, vUv.x - .5);
            float run = .5 + .5*sin(a*2. - uTime*1.6);
            vec3 c = mix(vec3(.45,.33,.1), vec3(1.,.86,.5), run*(.5 + uHover*.5));
            gl_FragColor = vec4(c, 1.);
          }`,
      }),
    [],
  );

  const reflMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { uTex: { value: tex }, uO: { value: 0 } },
        vertexShader: screenVert,
        fragmentShader: /* glsl */ `
          uniform sampler2D uTex; uniform float uO; varying vec2 vUv;
          void main(){
            vec3 c = texture2D(uTex, vUv).rgb;
            gl_FragColor = vec4(c, pow(1. - vUv.y, 4.)*.22*uO);
            #include <colorspace_fragment>
          }`,
      }),
    [tex],
  );

  useFrame((st, dt) => {
    const t = st.clock.elapsedTime;
    // Fly in from depth as the section scrolls into view
    const p = THREE.MathUtils.clamp(((progress.current ?? 0) - delay) / 0.3, 0, 1);
    const e = 1 - Math.pow(1 - p, 3);
    hv.current += ((hover ? 1 : 0) - hv.current) * (1 - Math.exp(-dt * 8));
    const g = ref.current!;
    g.position.set(pos[0] * (0.6 + 0.4 * e), pos[1] + Math.sin(t * 0.8 + delay * 9) * 0.05, -4 * (1 - e) + hv.current * 0.25);
    g.rotation.set(0, rotY + (1 - e) * rotY * 2.5, 0);
    g.scale.setScalar(0.92 + 0.08 * e + hv.current * 0.03);
    screenMat.uniforms.uTime.value = t;
    screenMat.uniforms.uHover.value = hv.current;
    frameMat.uniforms.uTime.value = t;
    frameMat.uniforms.uHover.value = hv.current;
    reflMat.uniforms.uO.value = e;
  });

  const over = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHover(true);
    document.body.style.cursor = "pointer";
  };
  const out = () => {
    setHover(false);
    document.body.style.cursor = "";
  };

  return (
    <group ref={ref}>
      <mesh geometry={frameGeo} material={frameMat} position={[0, 0, -0.012]} />
      <mesh
        geometry={geo}
        material={screenMat}
        onPointerOver={over}
        onPointerOut={out}
        onClick={() => window.open(screen.url, "_blank", "noopener")}
      />
      {reflect && <mesh geometry={geo} material={reflMat} position={[0, -h - 0.12, 0]} scale={[1, -1, 1]} />}
    </group>
  );
}

function Rig({ screens, progress }: { screens: Screen[]; progress: RefObject<number> }) {
  const { viewport } = useThree();
  const rig = useRef<THREE.Group>(null);
  const stacked = viewport.aspect < 1;
  const w = stacked ? Math.min(viewport.width * 0.86, 3.2) : Math.min((viewport.width - 0.8) / 2.1, 3.4);
  const h = w / 1.6;

  useFrame((st, dt) => {
    const k = 1 - Math.exp(-dt * 3);
    const g = rig.current!;
    const sweep = ((progress.current ?? 0) - 0.5) * 0.35;
    g.rotation.y += (st.pointer.x * 0.18 + sweep - g.rotation.y) * k;
    g.rotation.x += (-st.pointer.y * 0.1 - g.rotation.x) * k;
  });

  return (
    <group ref={rig}>
      {screens.map((s, i) => {
        const side = i === 0 ? -1 : 1;
        const pos: [number, number] = stacked ? [0, -side * (h / 2 + 0.35) + 0.25] : [side * (w / 2 + 0.25), 0.25];
        return <Panel key={s.url} screen={s} w={w} pos={pos} rotY={stacked ? 0 : -side * 0.28} delay={i * 0.1} progress={progress} reflect={!stacked || i === screens.length - 1} />;
      })}
    </group>
  );
}

export default function Showcase({
  screens,
  progress,
  active,
}: {
  screens: Screen[];
  progress: RefObject<number>;
  active: boolean;
}) {
  return (
    <Canvas
      dpr={[1, 1.25]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 6.2], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <Suspense fallback={null}>
        <Rig screens={screens} progress={progress} />
      </Suspense>
    </Canvas>
  );
}
