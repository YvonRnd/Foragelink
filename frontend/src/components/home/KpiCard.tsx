import { useState } from "react";
function KpiCard({ label, value, unit, accent }: {
  label: string; value: string; unit?: string; accent: string;
}) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: hover
          ? "rgba(124,58,237,0.12)"
          : "rgba(255,255,255,0.04)",
        border: `1px solid ${hover ? "rgba(167,139,250,0.4)" : "rgba(255,255,255,0.08)"}`,
        borderRadius: 14, padding: "16px 20px",
        transition: "all 0.25s",
        cursor: "default",
        transform: hover ? "translateY(-3px)" : "none",
        boxShadow: hover ? `0 8px 28px rgba(124,58,237,0.18)` : "none",
      }}
    >
      <div style={{ fontSize: "0.68rem", fontWeight: 600, letterSpacing: "0.09em",
        textTransform: "uppercase", color: "rgba(148,163,184,0.8)", marginBottom: 6 }}>
        {label}
      </div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
        <span style={{
          fontFamily: "'Plus Jakarta Sans',sans-serif",
          fontSize: "1.45rem", fontWeight: 800,
          background: accent,
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}>{value}</span>
        {unit && <span style={{ fontSize: "0.75rem", color: "rgba(148,163,184,0.7)" }}>{unit}</span>}
      </div>
    </div>
  );
}

export default KpiCard;
