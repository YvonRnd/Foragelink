import { useState, useEffect } from "react";
import { ahpService } from "../../../services/ahpService";
import type { Ahp } from "../../../types/data.types";

function ClasseBadge({ classe }: { classe: string }) {
  const colors: Record<string, string> = {
    A: "#10b981", B: "#06b6d4", C: "#f59e0b", D: "#ef4444",
  };
  const color = colors[classe] ?? "#a78bfa";
  return (
    <span style={{
      padding: "3px 12px", borderRadius: 20, fontSize: "0.78rem", fontWeight: 700,
      background: `${color}20`, color, border: `1px solid ${color}40`,
    }}>
      Classe {classe}
    </span>
  );
}

export default function AhpTable({ onCountChange }: { onCountChange: (n: number) => void }) {
  const [ahps,    setAhps]    = useState<Ahp[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    ahpService.getAll().then(data => {
      setAhps(data);
      onCountChange(data.length);
      setLoading(false);
    });
  }, []);

  const COL = { color: "rgba(245,158,11,0.7)", fontSize: "0.72rem", fontWeight: 700,
    textTransform: "uppercase" as const, letterSpacing: "0.08em", padding: "12px 16px" };
  const CELL = { padding: "14px 16px", fontSize: "0.85rem", color: "#e2e8f0",
    borderBottom: "1px solid rgba(255,255,255,0.05)" };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{
        padding: "14px 18px", borderRadius: 10,
        background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.2)",
        fontSize: "0.83rem", color: "rgba(245,158,11,0.8)",
      }}>
        ℹ️ La table AHP est une table de référence — lecture seule. Modifiez-la directement dans PostgreSQL.
      </div>

      <div style={{
        background: "rgba(13,12,30,0.8)", borderRadius: 14,
        border: "1px solid rgba(245,158,11,0.15)", overflow: "hidden",
      }}>
        {loading ? (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center",
            height: 200, color: "rgba(245,158,11,0.6)", fontSize: "0.9rem" }}>
            Chargement…
          </div>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(245,158,11,0.2)" }}>
                {["#", "ID", "Valeur", "Classe"].map(h => (
                  <th key={h} style={COL}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ahps.map((a, i) => (
                <tr key={a.id_ahp}
                  onMouseEnter={e => (e.currentTarget.style.background = "rgba(245,158,11,0.05)")}
                  onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                  style={{ transition: "background 0.15s" }}
                >
                  <td style={{ ...CELL, color: "rgba(255,255,255,0.3)", fontSize: "0.78rem" }}>{i + 1}</td>
                  <td style={{ ...CELL, color: "rgba(255,255,255,0.4)" }}>{a.id_ahp}</td>
                  <td style={{ ...CELL, fontWeight: 600 }}>{a.valeur}</td>
                  <td style={CELL}><ClasseBadge classe={a.classe} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}