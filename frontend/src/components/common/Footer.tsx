export default function Footer() {
  return (
    <footer style={{
        position: "relative", zIndex: 1,
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "28px 40px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        flexWrap: "wrap", gap: 16,
        fontSize: "0.8rem", color: "rgba(100,116,139,0.7)",
      }}>
        <span style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700,
          color: "rgba(167,139,250,0.6)" }}>
          Forage<span style={{ color: "#06b6d4" }}>Link</span>
        </span>
        <div style={{ display: "flex", gap: 24 }}>
          {["Projets","Données","Tableau de Bord","Support"].map(l => (
            <a key={l} href="#" style={{ color: "rgba(100,116,139,0.7)", textDecoration: "none",
              transition: "color 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.color = "#a78bfa"}
            onMouseLeave={e => e.currentTarget.style.color = "rgba(100,116,139,0.7)"}
            >{l}</a>
          ))}
        </div>
        <span>© 2026 ForageLink — Marie L.</span>
      </footer>
  );
}