import { useState, useEffect } from "react";
import { statutService } from "../../../services/statutService";
import type { Statut } from "../../../types/data.types";

function StatutPill({ valeur }: { valeur: string }) {
  const color = valeur === "Apte" ? "#10b981" : valeur === "Inapte" ? "#ef4444" : "#f59e0b";
  return (
    <span style={{
      padding: "4px 14px", borderRadius: 20, fontSize: "0.78rem", fontWeight: 600,
      background: `${color}20`, color, border: `1px solid ${color}40`,
    }}>
      {valeur}
    </span>
  );
}

export default function StatutTable({ onCountChange }: { onCountChange: (n: number) => void }) {
  const [statuts,  setStatuts]  = useState<Statut[]>([]);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    statutService.getAll().then(data => {
      setStatuts(data);
      onCountChange(data.length);
      setLoading(false);
    });
  }, []);

  const COL = { color: "rgba(236,72,153,0.7)", fontSize: "0.72rem", fontWeight: 700,
    textTransform: "uppercase" as const, letterSpacing: "0.08em", padding: "12px 16px" };
  const CELL = { padding: "14px 16px", fontSize: "0.85rem", color: "#e2e8f0",
    borderBottom: "1px solid rgba(255,255,255,0.05)" };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{
        padding: "14px 18px", borderRadius: 10,
        background: "rgba(236,72,153,0.08)", border: "1px solid rgba(236,72,153,0.2)",
        fontSize: "0.83rem", color: "rgba(236,72,153,0.8)",
      }}>
        ℹ️ La table Statuts est une table de référence — lecture seule.
      </div>

      <div style={{
        background: "rgba(13,12,30,0.8)", borderRadius: 14,
        border: "1px solid rgba(236,72,153,0.15)", overflow: "hidden",
      }}>
        {loading ? (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center",
            height: 200, color: "rgba(236,72,153,0.6)", fontSize: "0.9rem" }}>
            Chargement…
          </div>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(236,72,153,0.2)" }}>
                {["#", "ID", "Valeur"].map(h => (
                  <th key={h} style={COL}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {statuts.map((s, i) => (
                <tr key={s.id_statut}
                  onMouseEnter={e => (e.currentTarget.style.background = "rgba(236,72,153,0.05)")}
                  onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                  style={{ transition: "background 0.15s" }}
                >
                  <td style={{ ...CELL, color: "rgba(255,255,255,0.3)", fontSize: "0.78rem" }}>{i + 1}</td>
                  <td style={{ ...CELL, color: "rgba(255,255,255,0.4)" }}>{s.id_statut}</td>
                  <td style={CELL}><StatutPill valeur={s.valeur} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}