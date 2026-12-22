import React, { useRef, useState } from "react";

/**
 * React Bits-style SpotlightCard (https://github.com/DavidHDev/react-bits)
 */
export default function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(56, 189, 248, 0.18)",
  as: Component = "div",
  ...props
}) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <Component
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      onFocus={() => setOpacity(1)}
      onBlur={() => setOpacity(0)}
      className={`rb-spotlight-card ${className}`}
      style={{
        "--spot-x": `${position.x}px`,
        "--spot-y": `${position.y}px`,
        "--spot-opacity": opacity,
        "--spot-color": spotlightColor,
      }}
      {...props}
    >
      <div className="rb-spotlight-overlay" aria-hidden="true" />
      <div className="rb-spotlight-content">{children}</div>
    </Component>
  );
}
