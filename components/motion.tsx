"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const Scene = dynamic(() => import("./three/Scene"), { ssr: false });

/** Fixed 3D backdrop. Loads after the page is idle; lighter on phones, still for reduced motion. */
export function Background() {
  const [mode, setMode] = useState<{ lite: boolean; still: boolean } | null>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const onShowcase = (e: Event) => setPaused((e as CustomEvent<boolean>).detail);
    addEventListener("showcase", onShowcase);
    return () => removeEventListener("showcase", onShowcase);
  }, []);
  useEffect(() => {
    const start = () =>
      setMode({
        lite: matchMedia("(max-width: 767px), (pointer: coarse)").matches || (navigator.hardwareConcurrency ?? 8) <= 4,
        still: matchMedia("(prefers-reduced-motion: reduce)").matches,
      });
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(start, { timeout: 1200 });
    else setTimeout(start, 300);
  }, []);
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      <div className="absolute inset-0 bg-[radial-gradient(60%_55%_at_72%_45%,#1a1608_0%,#05060A_70%)] max-md:bg-[radial-gradient(90%_45%_at_50%_28%,#1a1608_0%,#05060A_75%)]" />
      {mode && (
        <motion.div className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.8 }}>
          <Scene {...mode} paused={paused} />
        </motion.div>
      )}
      <div className="absolute inset-0 bg-[radial-gradient(120%_85%_at_50%_50%,transparent_55%,#05060A_100%)]" />
    </div>
  );
}

/** Smooth-scroll to an in-page anchor. */
export function goTo(hash: string) {
  document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
}

/** Text that rises out of a mask when it scrolls into view. */
export function Rise({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.span className={`block overflow-hidden pb-[0.06em] ${className}`} initial={reduce ? false : "hidden"} whileInView="show" viewport={{ once: true, margin: "-40px" }}>
      <motion.span className="block" variants={{ hidden: { y: "110%" }, show: { y: "0%", transition: { duration: 1, delay, ease: EASE_OUT } } }}>
        {children}
      </motion.span>
    </motion.span>
  );
}

export function Fade({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

/** Words light up one by one as the paragraph scrolls through. */
export function ScrollWords({ text, accent, className = "" }: { text: string; accent?: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 50%"] });
  const all = [...text.split(" ").map((w) => ({ w, a: false })), ...(accent ? accent.split(" ").map((w) => ({ w, a: true })) : [])];
  return (
    <p ref={ref} className={className}>
      {all.map((item, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / all.length, (i + 1) / all.length]} accent={item.a}>
          {item.w}
        </Word>
      ))}
    </p>
  );
}

function Word({ children, progress, range, accent }: { children: string; progress: MotionValue<number>; range: [number, number]; accent: boolean }) {
  const reduce = useReducedMotion();
  const opacity = useTransform(progress, range, [reduce ? 1 : 0.12, 1]);
  return (
    <motion.span style={{ opacity }} className={`mr-[0.25em] inline-block ${accent ? "gold-text" : ""}`}>
      {children}
    </motion.span>
  );
}

/** Pulls toward the pointer while hovered (mouse only). */
export function Magnetic({ children, strength = 0.3, className = "inline-block" }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(0, { stiffness: 220, damping: 18, mass: 0.4 });
  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      className={className}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/** Sets --mx/--my so .spot borders follow the pointer. */
export const spot = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};
