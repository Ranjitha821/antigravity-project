"use client";

import React, { useEffect, useState } from "react";

const AuraCanvas = ({ focus, serenity, passion, wisdom }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // Calculate percentages and properties based on values (0-100)
  const total = (focus + serenity + passion + wisdom) || 1;
  const focusRatio = focus / total;
  const serenityRatio = serenity / total;
  const passionRatio = passion / total;
  const wisdomRatio = wisdom / total;

  // Combine values to affect the speed of animations
  const speed = 10 + (100 - (focus + serenity + passion + wisdom) / 4) * 0.3; // ranges from ~10s (fast) to ~22s (slow)

  return (
    <div className="aura-container">
      {/* Dynamic Animated Blobs */}
      <div
        style={{
          position: "absolute",
          top: "-10%",
          left: "-10%",
          width: "70%",
          height: "70%",
          borderRadius: "50%",
          background: `radial-gradient(circle, var(--glow-focus) 0%, transparent 70%)`,
          opacity: 0.15 + focusRatio * 0.65,
          transform: `scale(${0.6 + focus / 100})`,
          filter: "blur(80px)",
          animation: `float-slow-1 ${speed}s infinite ease-in-out`,
          mixBlendMode: "screen",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-10%",
          right: "-10%",
          width: "75%",
          height: "75%",
          borderRadius: "50%",
          background: `radial-gradient(circle, var(--glow-serenity) 0%, transparent 70%)`,
          opacity: 0.15 + serenityRatio * 0.65,
          transform: `scale(${0.6 + serenity / 100})`,
          filter: "blur(90px)",
          animation: `float-slow-2 ${speed * 1.2}s infinite ease-in-out`,
          mixBlendMode: "screen",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "30%",
          right: "-15%",
          width: "65%",
          height: "65%",
          borderRadius: "50%",
          background: `radial-gradient(circle, var(--glow-passion) 0%, transparent 70%)`,
          opacity: 0.15 + passionRatio * 0.65,
          transform: `scale(${0.6 + passion / 100})`,
          filter: "blur(85px)",
          animation: `float-slow-3 ${speed * 0.8}s infinite ease-in-out`,
          mixBlendMode: "screen",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          left: "-15%",
          width: "60%",
          height: "60%",
          borderRadius: "50%",
          background: `radial-gradient(circle, var(--glow-wisdom) 0%, transparent 70%)`,
          opacity: 0.15 + wisdomRatio * 0.65,
          transform: `scale(${0.6 + wisdom / 100})`,
          filter: "blur(75px)",
          animation: `float-slow-4 ${speed * 1.1}s infinite ease-in-out`,
          mixBlendMode: "screen",
        }}
      />

      {/* SVG Noise overlay for dynamic grain and turbulence */}
      <svg className="aura-svg" xmlns="http://www.w3.org/2000/svg">
        <filter id="noise-filter">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.015"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.1
                    0 0 0 0 0.1
                    0 0 0 0 0.15
                    0.07 0 0 0 0" 
          />
          <feBlend mode="overlay" in="SourceGraphic" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise-filter)" opacity="0.35" />
      </svg>

      {/* Embedded local CSS for blob floating keyframes */}
      <style jsx global>{`
        @keyframes float-slow-1 {
          0%, 100% { transform: translate(0, 0) scale(${0.6 + focus / 100}); }
          33% { transform: translate(5%, 10%) scale(${0.75 + focus / 100}); }
          66% { transform: translate(-5%, 5%) scale(${0.5 + focus / 100}); }
        }
        @keyframes float-slow-2 {
          0%, 100% { transform: translate(0, 0) scale(${0.6 + serenity / 100}); }
          33% { transform: translate(-10%, -5%) scale(${0.5 + serenity / 100}); }
          66% { transform: translate(5%, -12%) scale(${0.8 + serenity / 100}); }
        }
        @keyframes float-slow-3 {
          0%, 100% { transform: translate(0, 0) scale(${0.6 + passion / 100}); }
          50% { transform: translate(-8%, 8%) scale(${0.75 + passion / 100}); }
        }
        @keyframes float-slow-4 {
          0%, 100% { transform: translate(0, 0) scale(${0.6 + wisdom / 100}); }
          50% { transform: translate(12%, -8%) scale(${0.75 + wisdom / 100}); }
        }
      `}</style>
    </div>
  );
};

export default AuraCanvas;
