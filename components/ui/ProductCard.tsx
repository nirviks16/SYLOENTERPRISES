"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import Button from "./Button";

interface ProductCardProps {
  label: string;
  name: string;
  tagline: string;
  description: string;
  price?: string;
  ctaText: string;
  ctaHref: string;
  isPulsing?: boolean;
  slideFrom?: "left" | "right";
}

export default function ProductCard({
  label,
  name,
  tagline,
  description,
  price,
  ctaText,
  ctaHref,
  isPulsing = false,
  slideFrom = "left",
}: ProductCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        prefersReducedMotion
          ? false
          : { opacity: 0, x: slideFrom === "left" ? -40 : 40 }
      }
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="group relative bg-surface/50 backdrop-blur-xl border border-border rounded-2xl p-6 sm:p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(201,168,76,0.15)] hover:border-gold-dim/30"
    >
      {/* Label */}
      <div className="flex items-center gap-2 mb-4">
        {isPulsing && (
          <span className="w-2 h-2 rounded-full bg-gold animate-pulse-dot" />
        )}
        <span className="font-mono text-xs tracking-[0.2em] uppercase text-gold">
          {label}
        </span>
      </div>

      {/* Name */}
      <h3 className="font-display text-4xl sm:text-5xl text-white mb-2">
        {name}
      </h3>

      {/* Tagline */}
      <p className="font-body italic text-muted text-lg mb-4">{tagline}</p>

      {/* Description */}
      <p className="font-body text-white/70 text-sm leading-relaxed mb-6">
        {description}
      </p>

      {/* Price */}
      {price && (
        <p className="font-mono text-sm text-gold mb-6">{price}</p>
      )}

      {/* CTA */}
      <Button href={ctaHref} variant="primary">
        {ctaText}
      </Button>
    </motion.div>
  );
}
