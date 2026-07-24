"use client";

import React, { useState, useEffect } from "react";

const SoundMixer = ({ audioEngine }) => {
  const [isInitialized, setIsInitialized] = useState(false);
  const [masterVol, setMasterVol] = useState(70);
  const [droneVol, setDroneVol] = useState(50);
  const [rainVol, setRainVol] = useState(0);
  const [chimesVol, setChimesVol] = useState(0);

  const handleInitAudio = () => {
    if (audioEngine) {
      audioEngine.init();
      audioEngine.resumeContext();
      
      // Sync starting values to engine
      audioEngine.setVolume("master", masterVol / 100);
      audioEngine.setVolume("drone", droneVol / 100);
      audioEngine.setVolume("rain", rainVol / 100);
      audioEngine.setVolume("chimes", chimesVol / 100);
      
      setIsInitialized(true);
    }
  };

  const handleVolumeChange = (type, value) => {
    const numericVal = parseInt(value, 10);
    if (type === "master") {
      setMasterVol(numericVal);
      if (isInitialized) audioEngine.setVolume("master", numericVal / 100);
    } else if (type === "drone") {
      setDroneVol(numericVal);
      if (isInitialized) audioEngine.setVolume("drone", numericVal / 100);
    } else if (type === "rain") {
      setRainVol(numericVal);
      if (isInitialized) audioEngine.setVolume("rain", numericVal / 100);
    } else if (type === "chimes") {
      setChimesVol(numericVal);
      if (isInitialized) audioEngine.setVolume("chimes", numericVal / 100);
    }
  };

  const toggleSound = (type, currentVol, setVol) => {
    if (currentVol > 0) {
      handleVolumeChange(type, 0);
    } else {
      handleVolumeChange(type, 50); // Default to 50% volume when turning on
    }
  };

  return (
    <div className="glass-card">
      <h3 className="card-title">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#a78bfa"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
          <path d="M19 10v1a7 7 0 0 1-14 0v-1" />
          <line x1="12" x2="12" y1="19" y2="22" />
        </svg>
        Ambient Space Soundscape
      </h3>

      {!isInitialized ? (
        <div style={{ textAlign: "center", padding: "1rem 0" }}>
          <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "1.25rem", lineHeight: "1.4" }}>
            Experience procedural generative sounds. Enable Web Audio to synthesize space textures.
          </p>
          <button className="audio-master-btn" onClick={handleInitAudio}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            Activate Soundscape
          </button>
        </div>
      ) : (
        <div className="sound-layers">
          {/* Master Volume */}
          <div className="sound-row" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: "1rem" }}>
            <button
              className={`sound-btn ${masterVol > 0 ? "active" : ""}`}
              onClick={() => toggleSound("master", masterVol, setMasterVol)}
            >
              {masterVol === 0 ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="1" y1="1" x2="23" y2="23"></line><path d="M9 9v6a3 3 0 0 0 6 0v-6a3 3 0 0 0-6 0Z"></path><path d="M12 2a3 3 0 0 0-3 3v1.5M9 12v3a3 3 0 0 0 5.12 2.12M19 10v1a7 7 0 0 1-1.39 4.19M12 19v3"></path></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
              )}
            </button>
            <span className={`sound-label ${masterVol > 0 ? "active" : ""}`}>Master</span>
            <input
              type="range"
              min="0"
              max="100"
              value={masterVol}
              onChange={(e) => handleVolumeChange("master", e.target.value)}
              className="volume-slider"
            />
          </div>

          {/* Space Drone */}
          <div className="sound-row">
            <button
              className={`sound-btn ${droneVol > 0 ? "active" : ""}`}
              onClick={() => toggleSound("drone", droneVol, setDroneVol)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="4"></circle></svg>
            </button>
            <span className={`sound-label ${droneVol > 0 ? "active" : ""}`}>Cosmic Pad</span>
            <input
              type="range"
              min="0"
              max="100"
              value={droneVol}
              onChange={(e) => handleVolumeChange("drone", e.target.value)}
              className="volume-slider"
            />
          </div>

          {/* Cosmic Rain */}
          <div className="sound-row">
            <button
              className={`sound-btn ${rainVol > 0 ? "active" : ""}`}
              onClick={() => toggleSound("rain", rainVol, setRainVol)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 17.58A5 5 0 0 0 18 8h-1.26A8 8 0 1 0 4 16.25M8 16v6M12 18v4M16 16v6M8 22l-2-2M12 22l-2-2M16 22l-2-2"></path></svg>
            </button>
            <span className={`sound-label ${rainVol > 0 ? "active" : ""}`}>Solar Wind</span>
            <input
              type="range"
              min="0"
              max="100"
              value={rainVol}
              onChange={(e) => handleVolumeChange("rain", e.target.value)}
              className="volume-slider"
            />
          </div>

          {/* Chimes */}
          <div className="sound-row">
            <button
              className={`sound-btn ${chimesVol > 0 ? "active" : ""}`}
              onClick={() => toggleSound("chimes", chimesVol, setChimesVol)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5v14M7 9v6M22 12h-4M6 12H2"></path></svg>
            </button>
            <span className={`sound-label ${chimesVol > 0 ? "active" : ""}`}>Aether Chimes</span>
            <input
              type="range"
              min="0"
              max="100"
              value={chimesVol}
              onChange={(e) => handleVolumeChange("chimes", e.target.value)}
              className="volume-slider"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default SoundMixer;
