import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import GeoBg from "../components/common/GeoBg";
import MiniDrill from "../components/login/MiniDrill";
import "../assets/css/login.css";


/* ─── Types ─── */


/* ─── Main Login ─── */
function Login() {
  const [user, setUser]         = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [focusedField, setFocusedField] = useState<"user"|"pass"|null>(null);

  const { setAuthUser } = useAuth() as any;
  const navigate = useNavigate();



  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            user,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        setError(data.message || "Identifiants incorrects");
        return;
      }

      // Sauvegarde du JWT
      localStorage.setItem("token", data.token);

      // Sauvegarde des informations utilisateur
      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      // Mise à jour du contexte React
      setAuthUser(data.user);

      console.log("JWT :", data.token);

      navigate("/home");

    } catch (error) {
      console.error(error);

      setError("Impossible de contacter le serveur");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Geo background */}
      <GeoBg fullPage={false} />

      {/* ── LAYOUT ── */}
      <div style={{
        position: "relative", zIndex: 1,
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
      }}>

        {/* ── LEFT: 3D panel ── */}
        <div style={{
          display: "flex", flexDirection: "column",
          justifyContent: "center", alignItems: "center",
          padding: "48px 40px",
          borderRight: "1px solid rgba(255,255,255,0.06)",
          position: "relative", overflow: "hidden",
        }}>
          {/* Purple radial glow */}
          <div style={{
            position: "absolute", top: "30%", left: "50%",
            transform: "translate(-50%,-50%)",
            width: 500, height: 500,
            background: "radial-gradient(ellipse,rgba(124,58,237,0.18) 0%,transparent 70%)",
            pointerEvents: "none",
          }} />

          {/* Logo */}
          <div style={{
            position: "absolute", top: 32, left: 40,
            display: "flex", alignItems: "center", gap: 10,
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: "linear-gradient(135deg,#7c3aed,#06b6d4)",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 0 20px rgba(124,58,237,0.5)",
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                <path d="M12 2L3 7v10l9 5 9-5V7L12 2zm0 2.3l6.7 3.7-6.7 3.7L5.3 8 12 4.3zM4 9.3l7 3.9v7.8L4 17V9.3zm9 11.7V13.2l7-3.9V17l-7 4z"/>
              </svg>
            </div>
            <span style={{
              fontFamily: "'Plus Jakarta Sans',sans-serif",
              fontWeight: 800, fontSize: "1.18rem", color: "#fff",
            }}>
              Forage<span style={{ color: "#a78bfa" }}>Link</span>
            </span>
          </div>

          {/* 3D canvas */}
          <div style={{
            width: "min(440px,90%)", height: 460,
            background: "rgba(255,255,255,0.025)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 28, overflow: "hidden",
            boxShadow: "0 24px 64px rgba(0,0,0,0.4), 0 0 0 1px rgba(124,58,237,0.1)",
            position: "relative", zIndex: 1,
          }}>
            <MiniDrill />

            {/* Live badge */}
            <div style={{
              position: "absolute", top: 14, right: 14,
              display: "flex", alignItems: "center", gap: 6,
              background: "rgba(6,5,20,0.85)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(16,185,129,0.3)",
              borderRadius: 50, padding: "5px 12px",
              fontSize: "0.7rem", fontWeight: 700, color: "#34d399",
            }}>
              <span style={{
                width: 7, height: 7, borderRadius: "50%", background: "#10b981",
                animation: "blink 1.5s ease-in-out infinite",
                display: "inline-block",
              }} />
              Forage en direct
            </div>

            {/* Data badge */}
            <div style={{
              position: "absolute", bottom: 14, left: 14,
              background: "rgba(6,5,20,0.85)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(167,139,250,0.22)",
              borderRadius: 12, padding: "10px 14px",
              fontSize: "0.7rem", lineHeight: 1.9,
            }}>
              <span style={{ color: "#a78bfa", fontWeight: 700 }}>Mahajanga N-04</span><br/>
              <span style={{ color: "rgba(148,163,184,0.7)" }}>Profondeur :</span>{" "}
              <span style={{ color: "#67e8f9", fontWeight: 600 }}>47.3 m</span><br/>
              <span style={{ color: "rgba(148,163,184,0.7)" }}>Sol :</span>{" "}
              <span style={{ color: "#e2e8f0", fontWeight: 600 }}>Grès poreux</span>
            </div>
          </div>

          {/* Caption */}
          <div style={{
            marginTop: 32, textAlign: "center",
            animation: "floatUp 0.7s 0.4s both",
          }}>
            <p style={{
              fontFamily: "'Plus Jakarta Sans',sans-serif",
              fontSize: "1.15rem", fontWeight: 700,
              color: "#f1f5f9", marginBottom: 8,
            }}>
              Données de forage souterrain
            </p>
            <p style={{ fontSize: "0.82rem", color: "rgba(148,163,184,0.65)", maxWidth: 320 }}>
              Visualisez, analysez et exportez vos données géologiques en temps réel.
            </p>
          </div>
        </div>

        {/* ── RIGHT: Login form ── */}
        <div style={{
          display: "flex", flexDirection: "column",
          justifyContent: "center", alignItems: "center",
          padding: "48px 40px",
          position: "relative",
        }}>
          {/* Cyan glow top right */}
          <div style={{
            position: "absolute", top: 0, right: 0,
            width: 300, height: 300,
            background: "radial-gradient(ellipse,rgba(6,182,212,0.10) 0%,transparent 70%)",
            pointerEvents: "none",
          }} />

          <div className="login-card" style={{
            width: "100%", maxWidth: 400,
            position: "relative", zIndex: 1,
          }}>
            {/* Header */}
            <div style={{ marginBottom: 36 }}>
              {/* Eyebrow */}
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 7,
                background: "rgba(124,58,237,0.1)",
                border: "1px solid rgba(167,139,250,0.22)",
                borderRadius: 50, padding: "4px 14px",
                fontSize: "0.68rem", fontWeight: 700,
                letterSpacing: "0.1em", textTransform: "uppercase" as const,
                color: "#a78bfa", marginBottom: 20,
              }}>
                <span style={{
                  width: 6, height: 6, borderRadius: "50%", background: "#06b6d4",
                  display: "inline-block", animation: "blink 2s ease-in-out infinite",
                }} />
                Accès sécurisé
              </div>

              <h1 style={{
                fontFamily: "'Plus Jakarta Sans',sans-serif",
                fontSize: "2.2rem", fontWeight: 900,
                lineHeight: 1.1, letterSpacing: "-0.03em",
                color: "#f8fafc", marginBottom: 10,
              }}>
                Bienvenu 👋
              </h1>
              <p style={{ fontSize: "0.88rem", color: "rgba(148,163,184,0.75)", lineHeight: 1.6 }}>
                Connectez-vous pour accéder à votre espace de forage.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>

              {/* USER field */}
              <div style={{ position: "relative" }}>
                <label style={{
                  display: "block",
                  fontSize: "0.75rem", fontWeight: 600,
                  letterSpacing: "0.06em", textTransform: "uppercase" as const,
                  color: focusedField === "user" ? "#a78bfa" : "rgba(148,163,184,0.7)",
                  marginBottom: 8, transition: "color 0.2s",
                }}>
                  Utilisateur
                </label>
                <div style={{ position: "relative" }}>
                  <span style={{
                    position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)",
                    color: focusedField === "user" ? "#a78bfa" : "rgba(100,116,139,0.6)",
                    fontSize: "1rem", transition: "color 0.2s", pointerEvents: "none",
                  }}>
                    <i className="ri-user-fill" />
                  </span>
                  <input
                    className="field-input"
                    type="text"
                    required
                    placeholder="Votre identifiant"
                    value={user}
                    onChange={e => setUser(e.target.value)}
                    onFocus={() => setFocusedField("user")}
                    onBlur={() => setFocusedField(null)}
                    autoComplete="username"
                  />
                </div>
              </div>

              {/* PASSWORD field */}
              <div style={{ position: "relative" }}>
                <label style={{
                  display: "block",
                  fontSize: "0.75rem", fontWeight: 600,
                  letterSpacing: "0.06em", textTransform: "uppercase" as const,
                  color: focusedField === "pass" ? "#a78bfa" : "rgba(148,163,184,0.7)",
                  marginBottom: 8, transition: "color 0.2s",
                }}>
                  Mot de passe
                </label>
                <div style={{ position: "relative" }}>
                  <span style={{
                    position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)",
                    color: focusedField === "pass" ? "#a78bfa" : "rgba(100,116,139,0.6)",
                    fontSize: "1rem", transition: "color 0.2s", pointerEvents: "none",
                  }}>
                    <i className="ri-lock-2-fill" />
                  </span>
                  <input
                    className="field-input"
                    type={showPass ? "text" : "password"}
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    onFocus={() => setFocusedField("pass")}
                    onBlur={() => setFocusedField(null)}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(v => !v)}
                    style={{
                      position: "absolute", right: 14, top: "50%",
                      transform: "translateY(-50%)",
                      background: "none", border: "none", cursor: "pointer",
                      color: "rgba(100,116,139,0.6)", fontSize: "1rem",
                      transition: "color 0.2s", padding: 0,
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = "#a78bfa"}
                    onMouseLeave={e => e.currentTarget.style.color = "rgba(100,116,139,0.6)"}
                  >
                    <i className={showPass ? "ri-eye-off-fill" : "ri-eye-fill"} />
                  </button>
                </div>
              </div>

              {/* Forgot */}
              <div style={{ textAlign: "right", marginTop: -8 }}>
                <a href="#" className="link-style" style={{ fontSize: "0.8rem" }}>
                  Mot de passe oublié ?
                </a>
              </div>

              {/* Error */}
              {error && (
                <div className="shake" style={{
                  display: "flex", alignItems: "center", gap: 8,
                  background: "rgba(239,68,68,0.1)",
                  border: "1px solid rgba(239,68,68,0.3)",
                  borderRadius: 10, padding: "10px 14px",
                  fontSize: "0.82rem", color: "#f87171",
                  animation: "slideIn 0.3s ease",
                }}>
                  <i className="ri-error-warning-fill" style={{ flexShrink: 0 }} />
                  {error}
                </div>
              )}

              {/* Submit */}
              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? (
                  <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                      stroke="white" strokeWidth="2.5"
                      style={{ animation: "spinSlow 0.8s linear infinite" }}>
                      <circle cx="12" cy="12" r="10" strokeOpacity="0.25"/>
                      <path d="M12 2a10 10 0 0 1 10 10" />
                    </svg>
                    Connexion en cours…
                  </span>
                ) : (
                  <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                    Se connecter
                    <i className="ri-send-plane-2-fill" />
                  </span>
                )}
              </button>

              {/* Sign up */}
              <p style={{
                textAlign: "center", fontSize: "0.83rem",
                color: "rgba(148,163,184,0.65)", marginTop: 4,
              }}>
                Vous n'avez pas de compte ?{" "}
                <a href="#" className="link-style">S'inscrire</a>
              </p>
            </form>

            {/* Divider */}
            <div style={{
              display: "flex", alignItems: "center", gap: 14,
              margin: "28px 0",
            }}>
              <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.07)" }} />
              <span style={{ fontSize: "0.72rem", color: "rgba(100,116,139,0.5)",
                letterSpacing: "0.06em", textTransform: "uppercase" as const }}>
                Partenaires
              </span>
              <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.07)" }} />
            </div>

            {/* Partners */}
            <div style={{
              display: "flex", alignItems: "center",
              justifyContent: "center", gap: 20, flexWrap: "wrap" as const,
            }}>
              {["Schlumberger","TotalEnergies","BRGM","EDF"].map(p => (
                <span key={p} style={{
                  fontSize: "0.72rem", fontWeight: 700,
                  color: "rgba(100,116,139,0.4)",
                  letterSpacing: "0.04em",
                  transition: "color 0.2s", cursor: "default",
                }}
                onMouseEnter={e => e.currentTarget.style.color = "rgba(167,139,250,0.7)"}
                onMouseLeave={e => e.currentTarget.style.color = "rgba(100,116,139,0.4)"}
                >{p}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;