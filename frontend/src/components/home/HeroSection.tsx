import DrillCanvas from "./DrillCanvas";

interface HeroSectionProps {
  authUser: any;
}

export default function HeroSection({
  authUser,
}: HeroSectionProps) {
  return (
    <section style={{
        minHeight: "100vh",
        display: "flex", alignItems: "center",
        padding: "80px 40px 40px",
        position: "relative", zIndex: 1,
        maxWidth: 1300, margin: "0 auto",
        gap: 48,
      }}>
        {/* Left */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Eyebrow */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(124,58,237,0.1)",
            border: "1px solid rgba(167,139,250,0.25)",
            borderRadius: 50, padding: "5px 16px",
            fontSize: "0.72rem", fontWeight: 700,
            letterSpacing: "0.1em", textTransform: "uppercase",
            color: "#a78bfa", marginBottom: 28,
          }}>
            <span className="live-pip" style={{
              width: 6, height: 6, borderRadius: "50%", background: "#06b6d4",
            }} />
            Plateforme de forage géologique
          </div>

          {/* H1 */}
          <h1 style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: "clamp(2.4rem,5vw,4.2rem)",
            fontWeight: 900, lineHeight: 1.06,
            letterSpacing: "-0.03em",
            color: "#f8fafc",
            marginBottom: 24,
          }}>
            Données de forage{" "}
            <span style={{
              background: "linear-gradient(135deg,#a78bfa 0%,#06b6d4 100%)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>souterrain</span>
            <br />— clarté instantanée.
          </h1>

          <p style={{
            fontSize: "1.05rem", color: "rgba(148,163,184,0.9)",
            lineHeight: 1.75, maxWidth: 480, marginBottom: 36,
          }}>
            Visualisez et planifiez vos sites de forage avec des modèles 3D géologiques précis,
            même sans expertise technique.
          </p>

          {/* Bienvenue card */}
          {authUser && (
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 12,
              background: "rgba(124,58,237,0.08)",
              border: "1px solid rgba(124,58,237,0.22)",
              borderRadius: 14, padding: "12px 20px",
              marginBottom: 32,
            }}>
              <div style={{
                width: 38, height: 38, borderRadius: "50%",
                background: "linear-gradient(135deg,#7c3aed,#06b6d4)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontWeight: 800, fontSize: "0.85rem", color: "white",
              }}>
                {authUser.nom[0].toUpperCase()}
              </div>
              <div>
                <div style={{ fontSize: "0.95rem", fontWeight: 700, color: "#f1f5f9" }}>
                  Bienvenue, {authUser.nom} 👋
                </div>
                <div style={{ fontSize: "0.75rem", color: "rgba(148,163,184,0.8)" }}>
                  ID #{authUser.id} · Rôle {authUser.role === 1 ? "Administrateur" : authUser.role === 2 ? "Géologue" : "Opérateur"}
                </div>
              </div>
            </div>
          )}

          {/* CTAs */}
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <button className="cta-main" style={{
              display: "flex", alignItems: "center", gap: 10,
              padding: "14px 28px", borderRadius: 12,
              background: "linear-gradient(135deg,#7c3aed,#1d4ed8)",
              color: "white", border: "none", cursor: "pointer",
              fontFamily: "'Plus Jakarta Sans',sans-serif",
              fontSize: "0.95rem", fontWeight: 700,
            }}>
              Créer mon premier site
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            </button>

            <button style={{
              display: "flex", alignItems: "center", gap: 8,
              padding: "13px 26px", borderRadius: 12,
              background: "transparent",
              border: "1.5px solid rgba(148,163,184,0.25)",
              color: "#cbd5e1", cursor: "pointer",
              fontFamily: "'Space Grotesk',sans-serif",
              fontSize: "0.92rem", fontWeight: 600,
              transition: "border-color 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(167,139,250,0.5)"}
            onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(148,163,184,0.25)"}
            >
              Voir la démo →
            </button>
          </div>

          {/* Partners */}
          <div style={{ marginTop: 48, display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
            <span style={{ fontSize: "0.72rem", color: "rgba(100,116,139,0.8)",
              textTransform: "uppercase", letterSpacing: "0.08em" }}>Utilisé par</span>
            {["Schlumberger","TotalEnergies","SNCF","EDF","BRGM"].map(p => (
              <span key={p} style={{
                fontSize: "0.8rem", fontWeight: 700,
                color: "rgba(148,163,184,0.45)",
                letterSpacing: "0.04em", transition: "color 0.2s", cursor: "default",
              }}
              onMouseEnter={e => e.currentTarget.style.color = "rgba(167,139,250,0.8)"}
              onMouseLeave={e => e.currentTarget.style.color = "rgba(148,163,184,0.45)"}
              >{p}</span>
            ))}
          </div>
        </div>

        {/* Right — 3D drill */}
        <div className="drill-wrap" style={{
          flex: "0 0 auto", width: "min(560px,50vw)",
          height: 460, position: "relative",
        }}>
          {/* Glow behind */}
          <div style={{
            position: "absolute", inset: "-20%",
            background: "radial-gradient(ellipse,rgba(124,58,237,0.18) 0%,transparent 70%)",
            pointerEvents: "none", zIndex: 0,
          }} />

          <div style={{
            position: "relative", zIndex: 1,
            width: "100%", height: "100%",
            background: "rgba(255,255,255,0.025)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 28,
            overflow: "hidden",
            backdropFilter: "blur(4px)",
          }}>
          <DrillCanvas />

            {/* Data badge */}
            <div style={{
              position: "absolute", top: 16, left: 16,
              background: "rgba(6,5,20,0.82)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(167,139,250,0.22)",
              borderRadius: 12, padding: "10px 14px",
              fontSize: "0.72rem", lineHeight: 1.9,
            }}>
              <strong style={{ color: "#a78bfa" }}>Mahajanga N-04</strong><br />
              <span style={{ color: "rgba(148,163,184,0.8)" }}>Profondeur :</span>{" "}
              <span style={{ color: "#67e8f9", fontWeight: 600 }}>47.3 m</span><br />
              <span style={{ color: "rgba(148,163,184,0.8)" }}>Rotation :</span>{" "}
              <span style={{ color: "#67e8f9", fontWeight: 600 }}>142 RPM</span><br />
              <span style={{ color: "rgba(148,163,184,0.8)" }}>Sol :</span>{" "}
              <span style={{ color: "#e2e8f0", fontWeight: 600 }}>Grès poreux</span>
            </div>

            {/* Live badge */}
            <div style={{
              position: "absolute", top: 16, right: 16,
              display: "flex", alignItems: "center", gap: 6,
              background: "rgba(6,5,20,0.82)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(16,185,129,0.3)",
              borderRadius: 50, padding: "5px 12px",
              fontSize: "0.72rem", fontWeight: 600, color: "#34d399",
            }}>
              <span className="live-pip" style={{
                width: 7, height: 7, borderRadius: "50%", background: "#10b981",
              }} />
              Forage en direct
            </div>
          </div>
        </div>
      </section>
  );
}