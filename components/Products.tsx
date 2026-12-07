"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowUpRight } from "lucide-react";
import { Fade, Rise, spot } from "./motion";
import { PRODUCTS } from "@/lib/site";

const Showcase = dynamic(() => import("./three/Showcase"), { ssr: false });
const SCREENS = PRODUCTS.map((p) => ({ name: p.name, url: p.url, image: p.image }));

export default function Products() {
  const stage = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [near, setNear] = useState(false); // mount once it's close
  const [active, setActive] = useState(false); // render only while visible

  useEffect(() => {
    const el = stage.current!;
    const io = new IntersectionObserver(([e]) => {
      setActive(e.isIntersecting);
      dispatchEvent(new CustomEvent("showcase", { detail: e.isIntersecting }));
      if (e.isIntersecting) setNear(true);
    }, { rootMargin: "300px 0px" });
    io.observe(el);
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      progress.current = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)));
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section id="products" data-sigil="top" className="relative py-24 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="label mb-5 text-gold">What we build</p>
        <h2 className="font-display text-[17vw] leading-[0.86] text-white sm:text-8xl lg:text-9xl">
          <Rise>Our</Rise>
          <Rise delay={0.08}>
            <span className="gold-text">products.</span>
          </Rise>
        </h2>
      </div>

      {/* 3D stage: both live sites as curved, floating screens */}
      <div ref={stage} className="relative mx-auto mt-6 h-[78svh] max-h-[760px] min-h-[520px] w-full max-w-[1500px] md:h-[62vh] md:min-h-[480px]">
        <div className="absolute inset-x-[10%] bottom-[12%] top-[20%] rounded-full bg-gold/10 blur-[100px]" aria-hidden />
        {near && <Showcase screens={SCREENS} progress={progress} active={active} />}
        <p className="label pointer-events-none absolute inset-x-0 bottom-2 text-center text-white/40">
          <span className="hidden md:inline">Move your cursor · click a screen to visit</span>
          <span className="md:hidden">Tap a screen to visit</span>
        </p>
      </div>

      <div className="mx-auto mt-10 grid max-w-7xl grid-cols-1 gap-6 px-5 sm:px-8 lg:grid-cols-2 lg:gap-8">
        {PRODUCTS.map((p, i) => (
          <Fade key={p.name} delay={i * 0.1}>
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              onPointerMove={spot}
              className="spot glass group flex h-full flex-col rounded-[28px] p-7 transition-transform duration-500 hover:-translate-y-1.5 sm:p-10"
            >
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-gold" />
                <span className="label text-gold">Live · {p.kind}</span>
              </div>
              <h3 className="mt-4 font-display text-5xl text-white sm:text-6xl">{p.name}</h3>
              <p className="mt-2 font-body text-xl italic text-white/60">{p.tagline}</p>
              <p className="mt-4 max-w-lg flex-1 font-body text-lg leading-relaxed text-white/75">{p.body}</p>
              <span className="btn btn-ghost mt-8 self-start">
                Visit {p.name} <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>
          </Fade>
        ))}
      </div>
    </section>
  );
}
