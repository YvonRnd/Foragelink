import ProjectCard from "./ProjectCard";

export default function ProjectSection() {
  return (
    <section style={{
        position: "relative", zIndex: 1,
        padding: "0 40px 80px",
        maxWidth: 1300, margin: "0 auto",
      }}>
        <div style={{ marginBottom: 36 }}>
          <div style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.1em",
            textTransform: "uppercase", color: "#a78bfa", marginBottom: 10 }}>
            Projets récents
          </div>
          <h2 style={{
            fontFamily: "'Plus Jakarta Sans',sans-serif",
            fontSize: "clamp(1.5rem,2.5vw,2rem)", fontWeight: 800,
            color: "#f8fafc", letterSpacing: "-0.02em",
          }}>Vos derniers forages</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
          {[
            { name: "Mahajanga N-04", loc: "Mahajanga", pct: 59, status: "Actif",    statusColor: "#10b981", icon: "🗻" },
            { name: "Toliara Sud-12", loc: "Toliara",   pct: 52, status: "En pause", statusColor: "#f59e0b", icon: "🌊" },
            { name: "Tana C-07",      loc: "Antananarivo", pct: 100, status: "Terminé", statusColor: "#a78bfa", icon: "⛰️" },
            { name: "Morondava E-02", loc: "Morondava", pct: 18, status: "Actif",    statusColor: "#10b981", icon: "🏜️" },
          ].map((proj, i) => (
            <ProjectCard key={i} {...proj} />
          ))}
        </div>
      </section>
  );
}