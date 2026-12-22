import React, { useRef, useState } from "react";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * React Bits-style TiltedCard (https://github.com/DavidHDev/react-bits)
 */
export default function TiltedCard({ children, maxTilt = 10, className = "" }) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e) => {
    if (!ref.current || prefersReducedMotion()) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * maxTilt, ry: px * maxTilt });
  };

  const handleLeave = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`rb-tilted-wrap ${className}`}
      style={{ perspective: "900px" }}
    >
      <div
        className="rb-tilted-inner"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition:
            tilt.rx === 0 && tilt.ry === 0
              ? "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)"
              : "transform 0.08s linear",
          willChange: "transform",
        }}
      >
        {children}
      </div>
    </div>
  );
}
