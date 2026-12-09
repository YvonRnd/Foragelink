import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

interface NavbarProps {
  activeLink?: string;
  nom?: string;
  onLogout?: () => void;
}

export default function Navbar({
  activeLink,
  nom,
  onLogout,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  const links = [
    {
      label: "Projets",
      path: "/home",
    },
    {
      label: "Données",
      path: "/data",
    },
    {
      label: "Carte",
      path: "/map",
    },
    {
      label: "Tableau de Bord",
      path: "/dashboard",
    },
  ];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        padding: "0 40px",
        height: 62,
        background: scrolled
          ? "rgba(6,5,20,0.95)"
          : "rgba(6,5,20,0.7)",
        backdropFilter: "blur(18px)",
        borderBottom:
          "1px solid rgba(139,92,246,0.18)",
        transition: "background 0.4s",
        fontFamily:
          "'Space Grotesk', sans-serif",
      }}
    >
      {/* Logo */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            background:
              "linear-gradient(135deg,#7c3aed,#06b6d4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow:
              "0 0 20px rgba(124,58,237,0.5)",
          }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="white"
          >
            <path d="M12 2L3 7v10l9 5 9-5V7L12 2zm0 2.3l6.7 3.7-6.7 3.7L5.3 8 12 4.3zM4 9.3l7 3.9v7.8L4 17V9.3zm9 11.7V13.2l7-3.9V17l-7 4z" />
          </svg>
        </div>

        <span
          style={{
            fontFamily:
              "'Plus Jakarta Sans', sans-serif",
            fontWeight: 800,
            fontSize: "1.2rem",
            color: "#fff",
            letterSpacing: "-0.02em",
          }}
        >
          Forage
          <span style={{ color: "#a78bfa" }}>
            Link
          </span>
        </span>
      </div>

      {/* Navigation */}
      <div
        style={{
          display: "flex",
          gap: 32,
          marginLeft: 48,
        }}
      >
        {links.map((link) => {
          const isActive = activeLink
            ? activeLink === link.label
            : location.pathname ===
              link.path;

          return (
            <Link
              key={link.label}
              to={link.path}
              style={{
                textDecoration: "none",
                fontSize: "0.9rem",
                fontWeight: 500,
                transition: "0.2s",
                color: isActive
                  ? "#a78bfa"
                  : "rgba(255,255,255,0.65)",
              }}
            >
              {link.label}
            </Link>
          );
        })}
      </div>

      {/* Partie droite */}
      <div
        style={{
          marginLeft: "auto",
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        {nom && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 9,
              background:
                "rgba(139,92,246,0.12)",
              border:
                "1px solid rgba(139,92,246,0.3)",
              borderRadius: 50,
              padding:
                "5px 14px 5px 5px",
            }}
          >
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: "50%",
                background:
                  "linear-gradient(135deg,#7c3aed,#06b6d4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: "0.72rem",
                color: "#fff",
              }}
            >
              {nom[0].toUpperCase()}
            </div>

            <span
              style={{
                fontSize: "0.85rem",
                fontWeight: 600,
                color: "#e2e8f0",
              }}
            >
              {nom}
            </span>
          </div>
        )}

        {onLogout && (
          <button
            onClick={onLogout}
            style={{
              padding: "8px 18px",
              borderRadius: 8,
              background:
                "rgba(239,68,68,0.12)",
              border:
                "1px solid rgba(239,68,68,0.3)",
              color: "#f87171",
              fontFamily:
                "'Space Grotesk', sans-serif",
              fontSize: "0.82rem",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Déconnexion
          </button>
        )}
      </div>
    </nav>
  );
}