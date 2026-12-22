import React from "react";

/**
 * React Bits-style Aurora background (https://github.com/DavidHDev/react-bits)
 * Smooth, GPU-accelerated ambient aurora layers with zero WebGL crash risk.
 */
export default function Aurora() {
  return (
    <div className="rb-aurora" aria-hidden="true">
      <div className="rb-aurora-blob rb-aurora-1" />
      <div className="rb-aurora-blob rb-aurora-2" />
      <div className="rb-aurora-blob rb-aurora-3" />
      <div className="rb-aurora-grid" />
    </div>
  );
}
