import { useEffect, useRef, useState } from "react";
function ProjectCard({ name, loc, pct, status, statusColor, icon }: {
  name: string; loc: string; pct: number;
  status: string; statusColor: string; icon: string;
}) {
  const [hover, setHover] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      if (barRef.current) barRef.current.style.width = pct + "%";
    }, 400);
    return () => clearTimeout(t);
  }, [pct]);

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: hover ? "rgba(124,58,237,0.10)" : "rgba(255,255,255,0.03)",
        border: `1px solid ${hover ? "rgba(167,139,250,0.35)" : "rgba(255,255,255,0.07)"}`,
        borderRadius: 18, padding: 20,
        cursor: "default",
        transition: "all 0.25s",
        transform: hover ? "translateY(-4px)" : "none",
        boxShadow: hover ? "0 16px 48px rgba(124,58,237,0.15)" : "none",
        position: "relative", overflow: "hidden",
      }}
    >
      {/* Top accent */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 2,
        background: "linear-gradient(90deg,#7c3aed,#06b6d4)",
        transform: hover ? "scaleX(1)" : "scaleX(0)",
        transformOrigin: "left", transition: "transform 0.3s",
      }} />

      <div style={{ display: "flex", alignItems: "flex-start",
        justifyContent: "space-between", marginBottom: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            fontSize: "1.2rem", width: 38, height: 38,
            display: "flex", alignItems: "center", justifyContent: "center",
            background: "rgba(124,58,237,0.12)", borderRadius: 10,
          }}>{icon}</div>
          <div>
            <div style={{ fontSize: "0.88rem", fontWeight: 700, color: "#f1f5f9" }}>{name}</div>
            <div style={{ fontSize: "0.72rem", color: "rgba(100,116,139,0.8)" }}>📍 {loc}</div>
          </div>
        </div>
        <span style={{
          fontSize: "0.68rem", fontWeight: 700,
          color: statusColor,
          background: statusColor + "18",
          padding: "2px 9px", borderRadius: 50,
        }}>{status}</span>
      </div>

      <div style={{ fontSize: "0.7rem", color: "rgba(100,116,139,0.7)",
        display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <span>Progression</span>
        <span style={{ color: "#a78bfa", fontWeight: 600 }}>{pct}%</span>
      </div>
      <div style={{ height: 5, borderRadius: 50, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
        <div ref={barRef} style={{
          width: "0%", height: "100%", borderRadius: 50,
          background: "linear-gradient(90deg,#7c3aed,#06b6d4)",
          transition: "width 1.2s cubic-bezier(0.34,1,0.64,1)",
        }} />
      </div>
    </div>
  );
}

export default ProjectCard;