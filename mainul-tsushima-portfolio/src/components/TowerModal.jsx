import React, { useState, useRef, useEffect } from "react";
import { X, Coffee, Palette, RotateCcw, Sparkles } from "lucide-react";

function TeaAndArtCorner() {
  const [teaSips, setTeaSips] = useState(0);
  const [teaMessage, setTeaMessage] = useState("A steaming clay cup of Bangladeshi Cha awaits you...");
  const [brushColor, setBrushColor] = useState("#dc2626");
  const canvasRef = useRef(null);
  const isDrawing = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#1c1917";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, []);

  const handleDrinkTea = () => {
    const next = teaSips + 1;
    setTeaSips(next);
    const messages = [
      "Warm & refreshing! +25 Warrior Spirit restored.",
      "Cardamom & ginger notes hit just right! +50 Focus.",
      "Master of Cha! You are ready to conquer any code battle."
    ];
    setTeaMessage(messages[Math.min(next - 1, messages.length - 1)]);
  };

  const getCoords = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const startDraw = (e) => {
    isDrawing.current = true;
    const { x, y } = getCoords(e);
    const ctx = canvasRef.current.getContext("2d");
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e) => {
    if (!isDrawing.current) return;
    const { x, y } = getCoords(e);
    const ctx = canvasRef.current.getContext("2d");
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.strokeStyle = brushColor;
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const endDraw = () => {
    isDrawing.current = false;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#1c1917";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1.3fr", gap: "20px", marginTop: "12px" }}>
      {/* Tea Stall Section */}
      <div
        style={{
          background: "rgba(28, 25, 23, 0.85)",
          border: "1px solid rgba(251, 113, 133, 0.35)",
          borderRadius: "8px",
          padding: "18px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between"
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#fda4af", fontWeight: 600 }}>
            <Coffee size={18} />
            <span>Saionara TEA STALL</span>
          </div>
          <p style={{ fontSize: "13px", color: "#d6d3d1", marginTop: "10px", lineHeight: 1.5 }}>
            {teaMessage}
          </p>
          <div style={{ marginTop: "12px", fontSize: "12px", color: "#fbbf24" }}>
            Cups Enjoyed: <strong>{teaSips}</strong> 🍵
          </div>
        </div>

        <button
          onClick={handleDrinkTea}
          style={{
            marginTop: "16px",
            background: "linear-gradient(135deg, #e11d48, #be123c)",
            border: "none",
            color: "#fff",
            padding: "10px 14px",
            borderRadius: "6px",
            fontWeight: 600,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px"
          }}
        >
          <Sparkles size={15} />
          <span>Drink Hot Cha</span>
        </button>
      </div>

      {/* Art Canvas Section */}
      <div
        style={{
          background: "rgba(28, 25, 23, 0.85)",
          border: "1px solid rgba(255,255,255,0.12)",
          borderRadius: "8px",
          padding: "14px"
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "#fde68a" }}>
            <Palette size={16} />
            <span>Samurai Art Scroll (Draw Here)</span>
          </div>
          <button
            onClick={clearCanvas}
            style={{
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.2)",
              color: "#d6d3d1",
              padding: "3px 8px",
              borderRadius: "4px",
              fontSize: "11px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "4px"
            }}
          >
            <RotateCcw size={12} /> Clear
          </button>
        </div>

        <canvas
          ref={canvasRef}
          width={310}
          height={170}
          onMouseDown={startDraw}
          onMouseMove={draw}
          onMouseUp={endDraw}
          onMouseLeave={endDraw}
          onTouchStart={startDraw}
          onTouchMove={draw}
          onTouchEnd={endDraw}
          style={{
            borderRadius: "6px",
            border: "1px solid rgba(255,255,255,0.15)",
            cursor: "crosshair",
            display: "block",
            width: "100%"
          }}
        />

        {/* Color Palette */}
        <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
          {["#dc2626", "#fbbf24", "#38bdf8", "#34d399", "#f5f5f4"].map((color) => (
            <button
              key={color}
              onClick={() => setBrushColor(color)}
              style={{
                width: "22px",
                height: "22px",
                borderRadius: "50%",
                background: color,
                border: brushColor === color ? "2px solid #fff" : "1px solid #000",
                cursor: "pointer"
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function TowerModal({ tower, onClose }) {
  if (!tower) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(9, 8, 7, 0.78)",
        backdropFilter: "blur(6px)",
        zIndex: 30,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px"
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "720px",
          maxHeight: "84vh",
          overflowY: "auto",
          background: "linear-gradient(180deg, #1c1917 0%, #0c0a09 100%)",
          border: `1px solid ${tower.accentColor}`,
          borderRadius: "10px",
          padding: "28px",
          boxShadow: `0 20px 60px rgba(0,0,0,0.85), 0 0 30px ${tower.accentColor}33`
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontSize: "12px", letterSpacing: "0.2em", color: tower.accentColor, textTransform: "uppercase" }}>
              {tower.subtitle}
            </div>
            <h2 className="cinematic-font" style={{ fontSize: "24px", color: "#fef3c7", marginTop: "4px" }}>
              {tower.name}
            </h2>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.15)",
              color: "#e7e5e4",
              borderRadius: "6px",
              padding: "6px",
              cursor: "pointer"
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Lore / Story Banner */}
        <p
          style={{
            marginTop: "14px",
            padding: "12px 14px",
            background: "rgba(255,255,255,0.04)",
            borderLeft: `3px solid ${tower.accentColor}`,
            fontSize: "14px",
            color: "#d6d3d1",
            fontStyle: "italic"
          }}
        >
          "{tower.story}"
        </p>

        {/* Content: Either Tea & Art Hobby Zone OR Portfolio Items */}
        {tower.isHobbyZone ? (
          <TeaAndArtCorner />
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginTop: "18px" }}>
            {tower.items.map((item, idx) => (
              <div
                key={idx}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.09)",
                  borderRadius: "8px",
                  padding: "16px"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px" }}>
                  <h3 style={{ fontSize: "16px", fontWeight: 600, color: "#f5f5f4" }}>{item.title}</h3>
                  <span
                    style={{
                      fontSize: "11px",
                      padding: "3px 9px",
                      borderRadius: "999px",
                      background: `${tower.accentColor}22`,
                      color: tower.accentColor,
                      border: `1px solid ${tower.accentColor}55`,
                      whiteSpace: "nowrap"
                    }}
                  >
                    {item.tag}
                  </span>
                </div>
                <div style={{ fontSize: "13px", color: "#fbbf24", marginTop: "4px" }}>{item.org}</div>
                <p style={{ fontSize: "13.5px", color: "#a8a29e", marginTop: "8px", lineHeight: 1.55 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Footer Hint */}
        <div style={{ marginTop: "20px", textAlign: "right", fontSize: "12px", color: "#78716c" }}>
          Press <strong>ESC</strong> or click outside to return to the Battleground
        </div>
      </div>
    </div>
  );
}