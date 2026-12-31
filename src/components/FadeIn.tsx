"use client";
import { motion, useReducedMotion } from "framer-motion";
import React, { type ReactNode } from "react";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  scale?: number;
  className?: string;
  style?: React.CSSProperties;
}

const FadeIn = ({
  children,
  delay = 0,
  duration = 0.65,
  x = 0,
  y = 36,
  scale = 0.98,
  className,
  style,
}: FadeInProps) => {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, x, y, scale }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px", amount: 0 }}
      transition={{
        delay,
        duration: reducedMotion ? 0 : duration,
        ease: [0.16, 1, 0.3, 1], // Custom expoOut easing for premium feel
      }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
};

export default FadeIn;
