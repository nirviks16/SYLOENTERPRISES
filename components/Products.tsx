"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import ProductCard from "./ui/ProductCard";

export default function Products() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="products" className="relative bg-dark py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-xs tracking-[0.3em] text-gold uppercase mb-4">
            What We Build
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white">
            Our Products
          </h2>
        </motion.div>

        {/* Product Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ProductCard
            label="iOS App"
            name="Fruitful"
            tagline="Build habits. Build yourself."
            description="A beautifully designed habit tracking app with glassmorphism UI, streak tracking, and smart reminders. Your daily rituals, elevated."
            price="$3.99 / month"
            ctaText="Download on App Store"
            ctaHref="https://fruitfulhabittracker.com/"
            slideFrom="left"
          />
          <ProductCard
            label="Coming Soon"
            name="StudioSync"
            tagline="Your studio. Fully in sync."
            description="A booking and business management platform built for independent beauty professionals. Say goodbye to Instagram DMs. Hello to seamless scheduling."
            ctaText="Coming Soon"
            ctaHref="mailto:nirviks16@gmail.com?subject=StudioSync%20Waitlist"
            isPulsing
            slideFrom="right"
          />
        </div>
      </div>
    </section>
  );
}
