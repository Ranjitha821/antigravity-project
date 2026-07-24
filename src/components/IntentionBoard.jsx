"use client";

import React, { useState, useEffect, useRef } from "react";

const INITIAL_MOCK_INTENTIONS = [
  {
    id: "mock-1",
    text: "Cultivate absolute clarity and calm focus in my programming and design.",
    timestamp: "Jul 23, 2026",
    x: 25,
    y: 35,
    color: "#38bdf8", // Focus sky blue
  },
  {
    id: "mock-2",
    text: "Find peace in stillness and breathe deeply throughout the day.",
    timestamp: "Jul 23, 2026",
    x: 50,
    y: 70,
    color: "#34d399", // Serenity emerald
  },
  {
    id: "mock-3",
    text: "Unleash bold creative energy and create software that makes people smile.",
    timestamp: "Jul 23, 2026",
    x: 75,
    y: 45,
    color: "#fb7185", // Passion rose
  },
];

const STAR_COLORS = ["#38bdf8", "#34d399", "#fb7185", "#a78bfa"];

const IntentionBoard = () => {
  const [intentions, setIntentions] = useState([]);
  const [inputText, setInputText] = useState("");
  const [activeStar, setActiveStar] = useState(null);
  const [staticStars, setStaticStars] = useState([]);
  const containerRef = useRef(null);

  // Load intentions and generate static background stars on mount
  useEffect(() => {
    const saved = localStorage.getItem("aetheria-intentions");
    if (saved) {
      try {
        setIntentions(JSON.parse(saved));
      } catch (e) {
        setIntentions(INITIAL_MOCK_INTENTIONS);
      }
    } else {
      setIntentions(INITIAL_MOCK_INTENTIONS);
      localStorage.setItem("aetheria-intentions", JSON.stringify(INITIAL_MOCK_INTENTIONS));
    }

    // Generate 40 random tiny static stars for background decoration
    const stars = Array.from({ length: 45 }).map((_, i) => ({
      id: `static-${i}`,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 0.5 + Math.random() * 1.5,
      delay: Math.random() * 4,
      opacity: 0.2 + Math.random() * 0.7,
    }));
    setStaticStars(stars);
  }, []);

  const saveIntentions = (updated) => {
    setIntentions(updated);
    localStorage.setItem("aetheria-intentions", JSON.stringify(updated));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    // Distribute stars nicely across the map
    // We want coordinates to not crowd right on the borders, so let's bound between 10% and 90%
    const x = 10 + Math.random() * 80;
    const y = 15 + Math.random() * 70;
    const color = STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)];
    
    const newIntention = {
      id: `intent-${Date.now()}`,
      text: inputText.trim(),
      timestamp: new Date().toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }),
      x,
      y,
      color,
    };

    const updated = [...intentions, newIntention];
    saveIntentions(updated);
    setInputText("");
    setActiveStar(newIntention);
  };

  const handleDelete = (id) => {
    const updated = intentions.filter((item) => item.id !== id);
    saveIntentions(updated);
    setActiveStar(null);
  };

  return (
    <div className="glass-card" style={{ display: "flex", flexDirection: "column", flex: 1 }}>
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
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
        Constellation of Intentions & Dreams
      </h3>

      <div className="intention-board-container">
        {/* Intention Input form */}
        <form className="intention-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Write a dream, wish, or intention to project into the sky..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="intention-input"
            maxLength={120}
          />
          <button type="submit" className="intention-submit">
            Cast Star
          </button>
        </form>

        {/* Sky View Canvas */}
        <div className="canvas-sky-container" ref={containerRef}>
          <svg className="sky-canvas" xmlns="http://www.w3.org/2000/svg">
            {/* Draw twinkling background stars */}
            {staticStars.map((star) => (
              <circle
                key={star.id}
                cx={`${star.x}%`}
                cy={`${star.y}%`}
                r={star.size}
                fill="#ffffff"
                opacity={star.opacity}
                style={{
                  animation: `twinkle 3s infinite ease-in-out`,
                  animationDelay: `${star.delay}s`,
                }}
              />
            ))}

            {/* Draw constellation lines connecting intentions chronologically */}
            {intentions.map((intent, index) => {
              if (index === 0) return null;
              const prev = intentions[index - 1];
              return (
                <line
                  key={`line-${intent.id}`}
                  x1={`${prev.x}%`}
                  y1={`${prev.y}%`}
                  x2={`${intent.x}%`}
                  y2={`${intent.y}%`}
                  stroke="rgba(255, 255, 255, 0.12)"
                  strokeWidth="1"
                  className="star-line"
                />
              );
            })}

            {/* Draw interactive intention stars */}
            {intentions.map((intent) => {
              const isActive = activeStar?.id === intent.id;
              return (
                <g key={intent.id} onClick={() => setActiveStar(intent)}>
                  {/* Outer glow aura */}
                  <circle
                    cx={`${intent.x}%`}
                    cy={`${intent.y}%`}
                    r={isActive ? 16 : 8}
                    fill={intent.color}
                    opacity={isActive ? 0.35 : 0.15}
                    style={{
                      transition: "all 0.3s ease",
                    }}
                  />
                  {/* Inner star node */}
                  <circle
                    cx={`${intent.x}%`}
                    cy={`${intent.y}%`}
                    r={isActive ? 6 : 4}
                    fill="#ffffff"
                    stroke={intent.color}
                    strokeWidth="2.5"
                    className="star-element"
                    style={{
                      filter: `drop-shadow(0 0 5px ${intent.color})`,
                    }}
                  />
                </g>
              );
            })}
          </svg>

          {/* Interactive detailing panel */}
          <div className={`intention-detail-card ${activeStar ? "active" : ""}`}>
            {activeStar && (
              <>
                <div className="detail-header">
                  <span>Star Coordinate [{Math.round(activeStar.x)}, {Math.round(activeStar.y)}] • {activeStar.timestamp}</span>
                  <button className="detail-close" onClick={() => setActiveStar(null)}>
                    ✕ Close
                  </button>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "1rem" }}>
                  <div className="detail-body">
                    "{activeStar.text}"
                  </div>
                  <button
                    onClick={() => handleDelete(activeStar.id)}
                    style={{
                      background: "none",
                      border: "none",
                      color: "#ef4444",
                      fontSize: "0.75rem",
                      cursor: "pointer",
                      padding: "0.2rem",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    Delete Star
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.9; }
        }
      `}</style>
    </div>
  );
};

export default IntentionBoard;
