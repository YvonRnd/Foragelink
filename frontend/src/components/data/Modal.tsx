import { useEffect } from "react";

interface ModalProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

export default function Modal({ title, onClose, children }: ModalProps) {
  // Fermer avec Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 9999,
      display: "flex", alignItems: "center", justifyContent: "center",
      background: "rgba(0,0,0,0.7)", backdropFilter: "blur(6px)",
    }}
      onClick={onClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: "linear-gradient(145deg, #0f0e24, #13122a)",
          border: "1px solid rgba(139,92,246,0.25)",
          borderRadius: 16,
          padding: "32px 36px",
          width: "100%", maxWidth: 540,
          maxHeight: "85vh", overflowY: "auto",
          boxShadow: "0 25px 60px rgba(0,0,0,0.6), 0 0 40px rgba(124,58,237,0.1)",
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
          <h2 style={{
            margin: 0, fontSize: "1.15rem", fontWeight: 700,
            color: "#e2e8f0", fontFamily: "'Plus Jakarta Sans', sans-serif",
          }}>
            {title}
          </h2>
          <button onClick={onClose} style={{
            background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.25)",
            borderRadius: 8, color: "#f87171", width: 32, height: 32,
            cursor: "pointer", fontSize: "1rem", display: "flex",
            alignItems: "center", justifyContent: "center",
          }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}