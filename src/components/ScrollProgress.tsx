"use client";
import {
  motion,
  useScroll,
  useSpring,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useState } from "react";
export default function ScrollProgress() {
  const { scrollYProgress, scrollY } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 160, damping: 30 });
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  useMotionValueEvent(scrollY, "change", (value) => setVisible(value > 650));
  return (
    <>
      <motion.div
        aria-hidden="true"
        className="scroll-progress"
        style={{ scaleX: reduced ? scrollYProgress : smooth }}
      />
      {visible && (
        <a href="#top" aria-label="Back to top" className="back-to-top">
          <ArrowUp size={18} />
        </a>
      )}
    </>
  );
}
