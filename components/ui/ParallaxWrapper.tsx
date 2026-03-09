"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";

type UseScrollOptions = Parameters<typeof useScroll>[0];
type OffsetType = NonNullable<UseScrollOptions>["offset"];

interface ParallaxWrapperProps {
  children: React.ReactNode;
  speed?: number;
  className?: string;
  offset?: OffsetType;
}

export default function ParallaxWrapper({
  children,
  speed = 0.2,
  className = "",
  offset = ["start end", "end start"],
}: ParallaxWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset,
  });

  const range = 100 * speed;
  const y = useTransform(scrollYProgress, [0, 1], [-range, range]);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}
