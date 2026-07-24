"use client";

import React, { useState, useEffect } from "react";
import AuraCanvas from "../components/AuraCanvas";
import SoundMixer from "../components/SoundMixer";
import BreathingGuide from "../components/BreathingGuide";
import IntentionBoard from "../components/IntentionBoard";

export default function Home() {
  const [audioEngine, setAudioEngine] = useState(null);

  // Aura levels
  const [focus, setFocus] = useState(50);
  const [serenity, setSerenity] = useState(50);
  const [passion, setPassion] = useState(50);
  const [wisdom, setWisdom] = useState(50);

  // Safely initialize the client-only Audio Engine
  useEffect(() => {
    if (typeof window !== "undefined") {
      const Engine = require("../components/audioEngine").default;
      setAudioEngine(new Engine());
    }
  }, []);

  return (
    <div className="dashboard-wrapper">
      {/* Visual background canvas mapped to Aura states */}
      <AuraCanvas
        focus={focus}
        serenity={serenity}
        passion={passion}
        wisdom={wisdom}
      />

      {/* Header */}
      <header className="app-header">
        <div className="logo-group">
          <div className="logo-icon"></div>
          <div>
            <h1 className="logo-text">AETHERIA WEBSITE - Version 2</h1>
            <p className="subtitle">Cosmic Aura & Ambient Space</p>
          </div>
        </div>
        <div style={{ textTransform: "uppercase", fontSize: "0.7rem", letterSpacing: "2px", color: "var(--text-secondary)", fontFamily: "var(--font-mono)" }}>
          Digital Sanctuary
        </div>
      </header>

      {/* Main dashboard grid */}
      <main className="dashboard-grid">
        {/* Left Column: Controls & Audio */}
        <section className="sidebar-panel">
          {/* Aura Generator Sliders */}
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
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                <path d="M2 12h20" />
              </svg>
              Aura Synthesizer
            </h3>
            <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginBottom: "1.25rem", lineHeight: "1.4" }}>
              Tune the coordinates of your internal space to morph the visual color fields and sound speed.
            </p>

            <div className="slider-group">
              {/* Focus */}
              <div className="slider-container">
                <div className="slider-info">
                  <span className="slider-name" style={{ color: "#38bdf8" }}>Focus</span>
                  <span className="slider-value">{focus}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={focus}
                  onChange={(e) => setFocus(parseInt(e.target.value))}
                  className="slider-input slider-focus"
                />
              </div>

              {/* Serenity */}
              <div className="slider-container">
                <div className="slider-info">
                  <span className="slider-name" style={{ color: "#34d399" }}>Serenity</span>
                  <span className="slider-value">{serenity}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={serenity}
                  onChange={(e) => setSerenity(parseInt(e.target.value))}
                  className="slider-input slider-serenity"
                />
              </div>

              {/* Passion */}
              <div className="slider-container">
                <div className="slider-info">
                  <span className="slider-name" style={{ color: "#fb7185" }}>Passion</span>
                  <span className="slider-value">{passion}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={passion}
                  onChange={(e) => setPassion(parseInt(e.target.value))}
                  className="slider-input slider-passion"
                />
              </div>

              {/* Wisdom */}
              <div className="slider-container">
                <div className="slider-info">
                  <span className="slider-name" style={{ color: "#a78bfa" }}>Wisdom</span>
                  <span className="slider-value">{wisdom}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={wisdom}
                  onChange={(e) => setWisdom(parseInt(e.target.value))}
                  className="slider-input slider-wisdom"
                />
              </div>
            </div>
          </div>

          {/* Procedural Soundscape mixer */}
          <SoundMixer audioEngine={audioEngine} />
        </section>

        {/* Right Column: Breathing & Intention space */}
        <section className="main-content-panel">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }} className="responsive-split">
            {/* Breathing Guide */}
            <BreathingGuide audioEngine={audioEngine} />

            {/* Aesthetic card / space overview */}
            <div className="glass-card" style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "2rem" }}>
              <div style={{ fontSize: "1.75rem", fontWeight: "300", lineHeight: "1.3", color: "#fff", marginBottom: "1rem" }}>
                "The universe is not outside of you. Look inside yourself; everything that you want, you already are."
              </div>
              <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)", fontFamily: "var(--font-mono)" }}>
                — Rumi, Cosmic Perspective
              </div>
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", marginTop: "1.5rem", paddingTop: "1rem", display: "flex", gap: "1.5rem" }}>
                <div>
                  <div style={{ fontSize: "0.7rem", color: "var(--text-secondary)", textTransform: "uppercase" }}>Energy State</div>
                  <div style={{ fontSize: "1.1rem", fontWeight: "600", color: "#a78bfa" }}>Harmonic</div>
                </div>
                <div>
                  <div style={{ fontSize: "0.7rem", color: "var(--text-secondary)", textTransform: "uppercase" }}>Aether Speed</div>
                  <div style={{ fontSize: "1.1rem", fontWeight: "600", color: "#38bdf8" }}>
                    {Math.round(22 - (focus + serenity + passion + wisdom) / 20)}s
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Intention board (Constellation board) */}
          <IntentionBoard />
        </section>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        Aetheria Ambient Space Sanctuary • Built with Next.js, React, and Web Audio Synthesizers
      </footer>
      <footer className="footer">
  <h2>Contact Us</h2>

  <p>
    <strong>Email:</strong><br />
    support@aetheria.com
  </p>

  <p>
    <strong>Phone:</strong><br />
    +91 9876543210
  </p>

  <p>
    <strong>Address:</strong><br />
    Bengaluru, Karnataka
  </p>
</footer>

      {/* Style overrides for columns spacing on responsive layout */}
      <style jsx>{`
        @media (max-width: 768px) {
          .responsive-split {
            grid-template-columns: 1fr !important;
          }
        }
      `}
      </style>
    </div>
  );
}
