"use client";

import React, { useState, useEffect, useRef } from "react";

const BREATH_MODES = {
  box: {
    name: "Box Breathing",
    desc: "Used by Navy SEALs for stress relief",
    pattern: [
      { type: "inhale", duration: 4, label: "Breathe In" },
      { type: "hold", duration: 4, label: "Hold" },
      { type: "exhale", duration: 4, label: "Breathe Out" },
      { type: "hold", duration: 4, label: "Hold" },
    ],
  },
  relax: {
    name: "4-7-8 Relax",
    desc: "Helps calm the nervous system",
    pattern: [
      { type: "inhale", duration: 4, label: "Breathe In" },
      { type: "hold", duration: 7, label: "Hold" },
      { type: "exhale", duration: 8, label: "Breathe Out" },
    ],
  },
  equal: {
    name: "Equal Flow",
    desc: "Balances energy levels and focus",
    pattern: [
      { type: "inhale", duration: 5, label: "Breathe In" },
      { type: "exhale", duration: 5, label: "Breathe Out" },
    ],
  },
};

const BreathingGuide = ({ audioEngine }) => {
  const [selectedMode, setSelectedMode] = useState("box");
  const [isPlaying, setIsPlaying] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [orbScale, setOrbScale] = useState(1);
  
  const timerRef = useRef(null);
  const activePattern = BREATH_MODES[selectedMode].pattern;
  const currentPhase = activePattern[phaseIndex];

  // Reset when changing mode
  useEffect(() => {
    setIsPlaying(false);
    setPhaseIndex(0);
    setTimeLeft(activePattern[0].duration);
    setOrbScale(1);
    if (timerRef.current) clearInterval(timerRef.current);
  }, [selectedMode]);

  // Handle Play/Pause
  const handleToggle = () => {
    if (isPlaying) {
      setIsPlaying(false);
      if (timerRef.current) clearInterval(timerRef.current);
    } else {
      setIsPlaying(true);
      setTimeLeft(currentPhase.duration);
      triggerPhaseEffects(currentPhase.type, currentPhase.duration);
    }
  };

  // Play audio cue and configure visual scale target
  const triggerPhaseEffects = (phaseType, duration) => {
    if (audioEngine) {
      audioEngine.playBreathingCue(phaseType);
    }

    // Set scale targets for smooth CSS transitions
    if (phaseType === "inhale") {
      setOrbScale(1.7); // Expand
    } else if (phaseType === "exhale") {
      setOrbScale(1.0); // Shrink to base
    } else if (phaseType === "hold") {
      // Maintain current size
    }
  };

  // Timer loop
  useEffect(() => {
    if (!isPlaying) return;

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Advance phase
          const nextIndex = (phaseIndex + 1) % activePattern.length;
          setPhaseIndex(nextIndex);
          const nextPhase = activePattern[nextIndex];
          triggerPhaseEffects(nextPhase.type, nextPhase.duration);
          return nextPhase.duration;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, phaseIndex, selectedMode]);

  const getOrbBackground = () => {
    if (!isPlaying) return "radial-gradient(circle, rgba(167, 139, 250, 0.6) 0%, rgba(56, 189, 248, 0.3) 70%, transparent 100%)";
    switch (currentPhase.type) {
      case "inhale":
        return "radial-gradient(circle, rgba(56, 189, 248, 0.8) 0%, rgba(167, 139, 250, 0.4) 60%, transparent 100%)";
      case "hold":
        return "radial-gradient(circle, rgba(167, 139, 250, 0.8) 0%, rgba(251, 113, 133, 0.4) 60%, transparent 100%)";
      case "exhale":
        return "radial-gradient(circle, rgba(52, 211, 153, 0.8) 0%, rgba(56, 189, 248, 0.4) 60%, transparent 100%)";
      default:
        return "radial-gradient(circle, rgba(167, 139, 250, 0.8) 0%, rgba(56, 189, 248, 0.4) 60%, transparent 100%)";
    }
  };

  return (
    <div className="glass-card breathing-card">
      <h3 className="card-title" style={{ alignSelf: "flex-start", width: "100%" }}>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
          <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8" />
        </svg>
        Soma Breathing Guide
      </h3>

      <div className="breathing-modes">
        {Object.keys(BREATH_MODES).map((modeKey) => (
          <button
            key={modeKey}
            className={`mode-chip ${selectedMode === modeKey ? "active" : ""}`}
            onClick={() => setSelectedMode(modeKey)}
          >
            {BREATH_MODES[modeKey].name}
          </button>
        ))}
      </div>

      <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginBottom: "1rem" }}>
        {BREATH_MODES[selectedMode].desc}
      </p>

      {/* Pulsing breathing bubble */}
      <div className="breathing-orb-container">
        <div
          className="breathing-orb"
          style={{
            transform: `scale(${orbScale})`,
            background: getOrbBackground(),
            transition: isPlaying
              ? `transform ${currentPhase.duration}s cubic-bezier(0.4, 0, 0.2, 1), background 1s ease`
              : "transform 1s ease, background 1s ease",
            filter: "blur(20px) drop-shadow(0 0 15px rgba(255,255,255,0.15))",
          }}
        />
        <div className="breathing-guide-text">
          {isPlaying ? currentPhase.label : "Ready"}
        </div>
      </div>

      <div className="breathing-subtext">
        {isPlaying && (
          <span>
            {currentPhase.type.toUpperCase()} • {timeLeft}s remaining
          </span>
        )}
      </div>

      <div className="breathing-controls">
        <button className="control-btn" onClick={handleToggle}>
          {isPlaying ? "Pause Session" : "Begin Session"}
        </button>
      </div>
    </div>
  );
};

export default BreathingGuide;
