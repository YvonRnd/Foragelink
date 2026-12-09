import LayerBadge from "./LayerBadge";

export default function LayersSection() {
  return (
    <section style={{
        position: "relative", zIndex: 1,
        padding: "80px 40px",
        maxWidth: 1300, margin: "0 auto",
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56,
        alignItems: "center",
      }}>
        <div>
          <div style={{
            fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.1em",
            textTransform: "uppercase", color: "#a78bfa", marginBottom: 12,
          }}>Couches géologiques</div>
          <h2 style={{
            fontFamily: "'Plus Jakarta Sans',sans-serif",
            fontSize: "clamp(1.6rem,3vw,2.5rem)", fontWeight: 800,
            lineHeight: 1.15, letterSpacing: "-0.025em",
            color: "#f8fafc", marginBottom: 16,
          }}>
            5 couches,<br />une précision chirurgicale.
          </h2>
          <p style={{ fontSize: "0.95rem", color: "rgba(148,163,184,0.85)", lineHeight: 1.7, maxWidth: 420 }}>
            Chaque forage révèle la stratigraphie exacte du terrain. ForageLink cartographie
            automatiquement chaque couche à mesure que la mèche avance.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[
            { color: "#6dbf5a", label: "Surface végétale", depth: "0 – 4 m" },
            { color: "#c8a87a", label: "Argile compacte",  depth: "4 – 18 m" },
            { color: "#a07850", label: "Grès poreux",       depth: "18 – 52 m" },
            { color: "#5a3c28", label: "Roche de fond",     depth: "52 – 75 m" },
            { color: "#3a7ab4", label: "Nappe phréatique",  depth: "75 – 80 m" },
          ].map(l => <LayerBadge key={l.label} {...l} />)}
        </div>
      </section>
  );
}