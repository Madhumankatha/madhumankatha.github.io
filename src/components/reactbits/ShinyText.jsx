import React from "react";

/**
 * React Bits-style ShinyText (https://github.com/DavidHDev/react-bits)
 */
export default function ShinyText({ text, className = "" }) {
  return <span className={`rb-shiny-text ${className}`}>{text}</span>;
}
