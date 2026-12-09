import KpiCard from "./KpiCard";

export default function KpiSection() {
  return (
   <div style={{
        position: "relative", zIndex: 1,
        borderTop: "1px solid rgba(255,255,255,0.06)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(255,255,255,0.02)",
        padding: "32px 40px",
      }}>
        <div style={{
          maxWidth: 1300, margin: "0 auto",
          display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 16,
        }}>
          <KpiCard label="Profondeur" value="47.3" unit="m"
            accent="linear-gradient(135deg,#a78bfa,#06b6d4)" />
          <KpiCard label="Rotation" value="142" unit="RPM"
            accent="linear-gradient(135deg,#06b6d4,#6366f1)" />
          <KpiCard label="Type de sol" value="Grès" unit="poreux"
            accent="linear-gradient(135deg,#a78bfa,#ec4899)" />
          <KpiCard label="Coordonnées" value="-15.72" unit="/ 46.31"
            accent="linear-gradient(135deg,#34d399,#06b6d4)" />
          <KpiCard label="Densité" value="1.84" unit="g/cm³"
            accent="linear-gradient(135deg,#fbbf24,#f97316)" />
        </div>
      </div>
  );
}

