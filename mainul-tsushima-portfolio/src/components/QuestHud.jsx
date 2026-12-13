import React from "react";
import { Compass, Sparkles } from "lucide-react";

export default function QuestHud({
  visitedIds,
  totalTowers,
  nearbyTower,
  onOpenTower,
  onTeleport
}) {
  const currentObjective = nearbyTower
    ? `Enter ${nearbyTower.name} (Press E or Click)`
    : visitedIds.length === totalTowers
    ? "All Towers Visited — Relax at the Tea & Art Tower"
    : "Walk around & explore the 5 Portfolio Towers";

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 10,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "24px 32px"
      }}
    >
      {/* Top Bar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        {/* Left Portfolio Title & Guide */}
        <div
          style={{
            background: "linear-gradient(90deg, rgba(12,10,9,0.78) 0%, rgba(12,10,9,0) 100%)",
            padding: "12px 24px 12px 14px",
            borderLeft: "3px solid #dc2626"
          }}
        >
          <div
            className="cinematic-font"
            style={{
              fontSize: "14px",
              letterSpacing: "0.18em",
              color: "#ffffff",
              fontWeight: 700,
              textTransform: "uppercase"
            }}
          >
            MD MAINUL HOQUE — PORTFOLIO
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginTop: "6px",
              fontSize: "14px",
              color: "#fbbf24"
            }}
          >
            <span style={{ color: "#f59e0b", fontSize: "12px" }}>◆</span>
            <span>{currentObjective}</span>
          </div>
        </div>

        {/* Right Exploration Counter */}
        <div
          style={{
            background: "rgba(12, 10, 9, 0.72)",
            border: "1px solid rgba(255,255,255,0.12)",
            backdropFilter: "blur(8px)",
            padding: "10px 18px",
            borderRadius: "6px",
            textAlign: "right"
          }}
        >
          <div style={{ fontSize: "11px", letterSpacing: "0.15em", color: "#a8a29e" }}>
            TOWERS EXPLORED
          </div>
          <div className="cinematic-font" style={{ fontSize: "18px", fontWeight: 700, color: "#fef3c7" }}>
            {visitedIds.length} / {totalTowers}
          </div>
        </div>
      </div>

      {/* Center Proximity Prompt */}
      {nearbyTower && (
        <div style={{ alignSelf: "center", pointerEvents: "auto" }}>
          <button
            onClick={() => onOpenTower(nearbyTower)}
            className="cinematic-font"
            style={{
              background: "rgba(15, 12, 10, 0.9)",
              border: `1px solid ${nearbyTower.accentColor}`,
              color: "#fff",
              padding: "12px 26px",
              borderRadius: "4px",
              fontSize: "14px",
              letterSpacing: "0.12em",
              cursor: "pointer",
              boxShadow: `0 0 25px ${nearbyTower.accentColor}55`,
              display: "flex",
              alignItems: "center",
              gap: "10px"
            }}
          >
            <Sparkles size={16} color={nearbyTower.accentColor} />
            <span>[E] OPEN {nearbyTower.name}</span>
          </button>
        </div>
      )}

      {/* Bottom Bar: Controls & Quick Navigation */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          flexWrap: "wrap",
          gap: "12px"
        }}
      >
        <div
          style={{
            background: "rgba(12, 10, 9, 0.72)",
            border: "1px solid rgba(255,255,255,0.1)",
            padding: "8px 14px",
            borderRadius: "6px",
            fontSize: "12px",
            color: "#d6d3d1"
          }}
        >
          <strong>WASD / Arrows</strong>: Walk &nbsp;|&nbsp; <strong>E / Click Tower</strong>: Open &nbsp;|&nbsp; <strong>Drag Mouse</strong>: Look Around
        </div>

        {/* Quick Jump Buttons */}
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", pointerEvents: "auto" }}>
          {[
            { id: "study", label: "Study", pos: [-4.5, 0, -10] },
            { id: "projects", label: "Projects", pos: [-4.5, 0, 4] },
            { id: "achievements", label: "Achievements", pos: [4.5, 0, -10] },
            { id: "certifications", label: "Certifications", pos: [4.5, 0, 2] },
            { id: "teaArt", label: "🍵 Tea & Art", pos: [4.5, 0, 13] }
          ].map((wp) => (
            <button
              key={wp.id}
              onClick={() => onTeleport(wp.pos)}
              style={{
                background: visitedIds.includes(wp.id)
                  ? "rgba(220, 38, 38, 0.25)"
                  : "rgba(12, 10, 9, 0.78)",
                border: "1px solid rgba(255,255,255,0.18)",
                color: "#f5f5f4",
                padding: "7px 12px",
                borderRadius: "4px",
                fontSize: "12px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "5px"
              }}
            >
              <Compass size={13} color="#f87171" />
              <span>{wp.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}