"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";

interface AnimatedStatProps {
  value: string;
  label: string;
  prefix?: string;
  suffix?: string;
}

function AnimatedNumber({
  target,
  prefix = "",
  suffix = "",
  inView,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  inView: boolean;
}) {
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { damping: 30, stiffness: 100 });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (inView) {
      motionValue.set(target);
    }
  }, [inView, motionValue, target]);

  useEffect(() => {
    const unsubscribe = springValue.on("change", (latest) => {
      setDisplay(Math.round(latest).toString());
    });
    return unsubscribe;
  }, [springValue]);

  return (
    <span>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

export default function AnimatedStat({
  value,
  label,
  prefix = "",
  suffix = "",
}: AnimatedStatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const prefersReducedMotion = useReducedMotion();

  const numericValue = parseInt(value, 10);
  const isNumeric = !isNaN(numericValue) && value.trim() === numericValue.toString();

  return (
    <motion.div
      ref={ref}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="text-center"
    >
      <div className="font-display text-4xl sm:text-5xl text-gold mb-2">
        {isNumeric ? (
          <AnimatedNumber
            target={numericValue}
            prefix={prefix}
            suffix={suffix}
            inView={isInView && !prefersReducedMotion}
          />
        ) : (
          <span>
            {prefix}
            {value}
            {suffix}
          </span>
        )}
      </div>
      <div className="font-mono text-xs tracking-[0.2em] uppercase text-muted">
        {label}
      </div>
    </motion.div>
  );
}
