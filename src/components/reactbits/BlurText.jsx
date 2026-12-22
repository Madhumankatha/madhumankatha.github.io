import React from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * React Bits-style BlurText reveal (https://github.com/DavidHDev/react-bits)
 */
export default function BlurText({ text, className = "", delay = 0 }) {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(" ");

  return (
    <span className={`rb-blur-text ${className}`}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={
            shouldReduceMotion
              ? { opacity: 1 }
              : { filter: "blur(8px)", opacity: 0, y: 14 }
          }
          animate={
            shouldReduceMotion
              ? { opacity: 1 }
              : { filter: "blur(0px)", opacity: 1, y: 0 }
          }
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : {
                  duration: 0.5,
                  delay: delay + idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }
          }
          style={{ display: "inline-block", marginRight: "0.28em" }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}
