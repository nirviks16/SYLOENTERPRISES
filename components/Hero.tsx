"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Button from "./ui/Button";
import ParallaxWrapper from "./ui/ParallaxWrapper";

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, ease: "easeOut" as const, delay },
        };

  return (
    <section
      id="hero"
      className="relative h-screen min-h-[600px] overflow-hidden bg-black flex items-center justify-center"
    >
      {/* Layer 0: Radial gradient (static) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, #1E3A5F 0%, #05060A 70%)",
        }}
      />

      {/* Layer 1: Dot grid (parallax 0.2x) */}
      <ParallaxWrapper speed={0.2} className="absolute inset-0">
        <div
          className="w-full h-full opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #C9A84C 1px, transparent 1px)",
            backgroundSize: "30px 30px",
            maskImage:
              "radial-gradient(ellipse at 50% 50%, black 30%, transparent 70%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at 50% 50%, black 30%, transparent 70%)",
          }}
        />
      </ParallaxWrapper>

      {/* Layer 2: Blurred orbs (parallax 0.4x) */}
      <ParallaxWrapper speed={0.4} className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 -left-20 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] rounded-full bg-blue-deep opacity-30"
          style={{ filter: "blur(80px)" }}
          animate={
            prefersReducedMotion
              ? {}
              : {
                  x: [0, 20, -10, 0],
                  y: [0, -15, 10, 0],
                }
          }
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut" as const,
          }}
        />
        <motion.div
          className="absolute bottom-1/4 -right-20 w-[250px] h-[250px] sm:w-[350px] sm:h-[350px] rounded-full bg-gold/15 opacity-50"
          style={{ filter: "blur(80px)" }}
          animate={
            prefersReducedMotion
              ? {}
              : {
                  x: [0, -15, 10, 0],
                  y: [0, 10, -20, 0],
                }
          }
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut" as const,
          }}
        />
      </ParallaxWrapper>

      {/* Layer 3: Text content (parallax 0.8x) */}
      <ParallaxWrapper
        speed={0.8}
        className="relative z-10 text-center px-4"
      >
        <div className="max-w-3xl mx-auto">
          {/* Eyebrow */}
          <motion.p
            {...fadeUp(0.3)}
            className="font-mono text-xs sm:text-sm tracking-[0.3em] text-gold uppercase mb-6"
          >
            Building the Future of Software
          </motion.p>

          {/* Title */}
          <motion.h1 {...fadeUp(0.5)} className="mb-2">
            <span className="block font-display text-[clamp(5rem,14vw,12rem)] leading-[0.9] text-white">
              SYLO
            </span>
            <span className="block font-display text-[clamp(5rem,14vw,12rem)] leading-[0.9] text-gold">
              ENTERPRISE
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            {...fadeUp(0.7)}
            className="font-body italic text-muted text-lg sm:text-xl max-w-lg mx-auto mt-6 mb-10"
          >
            Crafting products that matter, for people who demand more.
          </motion.p>

          {/* Buttons */}
          <motion.div
            {...fadeUp(0.9)}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button variant="primary" href="#products">
              Explore Products
            </Button>
            <Button variant="ghost" href="#founder">
              Meet the Founder
            </Button>
          </motion.div>
        </div>
      </ParallaxWrapper>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={prefersReducedMotion ? {} : { y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown className="text-muted w-6 h-6" />
      </motion.div>
    </section>
  );
}
