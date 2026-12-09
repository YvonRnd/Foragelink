import { useState, useEffect } from "react";
import { forageService } from "../../../services/forageService";
import { ahpService } from "../../../services/ahpService";
import { statutService } from "../../../services/statutService";
import { villageService } from "../../../services/villageService";
import type { Forage, Ahp, Statut, Village } from "../../../types/data.types";
import Modal from "../Modal";
import ForageModal from "./ForageModal";
import { useIsAdmin } from "../../../hooks/useIsAdmin";

function StatutPill({ valeur }: { valeur: string }) {
  const color = valeur === "Apte" ? "#10b981" : valeur === "Inapte" ? "#ef4444" : "#f59e0b";
  return (
    <span style={{
      padding: "3px 10px", borderRadius: 20, fontSize: "0.75rem", fontWeight: 600,
      background: `${color}20`, color, border: `1px solid ${color}40`,
    }}>{valeur}</span>
  );
}

export default function ForageTable({ onCountChange }: { onCountChange: (n: number) => void }) {
  const [forages,  setForages]  = useState<Forage[]>([]);
  const [ahps,     setAhps]     = useState<Ahp[]>([]);
  const [statuts,  setStatuts]  = useState<Statut[]>([]);
  const [villages, setVillages] = useState<Village[]>([]);
  const [loading,  setLoading]  = useState(true);
  const [search,   setSearch]   = useState("");
  const [modal,    setModal]    = useState<{ mode: "create" | "edit"; data?: Forage } | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [toast,    setToast]    = useState<{ msg: string; type: "success" | "error" } | null>(null);
  const isAdmin = useIsAdmin();

  const showToast = (msg: string, type: "success" | "error" = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const load = async () => {
    setLoading(true);
    try {
      const [f, a, s, v] = await Promise.all([
        forageService.getAll(), ahpService.getAll(),
        statutService.getAll(), villageService.getAll(),
      ]);
      setForages(f); setAhps(a); setStatuts(s); setVillages(v);
      onCountChange(f.length);
    } catch { showToast("Erreur chargement", "error"); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const handleSave = async (data: any) => {
    try {
      if (modal?.mode === "create") { await forageService.create(data); showToast("Forage créé ✓"); }
      else { await forageService.update(modal!.data!.id_forage, data); showToast("Forage modifié ✓"); }
      setModal(null); load();
    } catch { showToast("Erreur sauvegarde", "error"); }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await forageService.delete(deleteId);
      showToast("Forage supprimé ✓");
      setDeleteId(null); load();
    } catch { showToast("Erreur suppression", "error"); }
  };

  const filtered = forages.filter(f =>
    f.nom_forage?.toLowerCase().includes(search.toLowerCase()) ||
    f.nom_village?.toLowerCase().includes(search.toLowerCase())
  );

  // ── Styles alignés ────────────────────────────────────────────────────────
  const COL = (align: "left" | "center" | "right" = "left") => ({
    color: "rgba(167,139,250,0.7)", fontSize: "0.72rem", fontWeight: 700,
    textTransform: "uppercase" as const, letterSpacing: "0.08em",
    padding: "12px 16px", textAlign: align,
  });
  const CELL = (align: "left" | "center" | "right" = "left") => ({
    padding: "14px 16px", fontSize: "0.85rem", color: "#e2e8f0",
    borderBottom: "1px solid rgba(255,255,255,0.05)", textAlign: align,
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, height: "100%" }}>

      {toast && (
        <div style={{
          position: "fixed", top: 80, right: 24, zIndex: 9999,
          padding: "12px 20px", borderRadius: 10, fontWeight: 600, fontSize: "0.85rem",
          background: toast.type === "success" ? "rgba(16,185,129,0.15)" : "rgba(239,68,68,0.15)",
          border: `1px solid ${toast.type === "success" ? "rgba(16,185,129,0.4)" : "rgba(239,68,68,0.4)"}`,
          color: toast.type === "success" ? "#10b981" : "#f87171",
          boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
        }}>{toast.msg}</div>
      )}

      {/* Toolbar */}
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Rechercher un forage ou village…"
          style={{
            flex: 1, padding: "10px 16px", borderRadius: 10,
            background: "rgba(255,255,255,0.05)", border: "1px solid rgba(139,92,246,0.2)",
            color: "#e2e8f0", fontSize: "0.88rem", outline: "none",
            fontFamily: "'Space Grotesk', sans-serif",
          }} />
        {isAdmin && (
          <button onClick={() => setModal({ mode: "create" })} style={{
            padding: "10px 20px", borderRadius: 10, cursor: "pointer", fontWeight: 600,
            fontSize: "0.88rem", fontFamily: "'Space Grotesk', sans-serif",
            background: "linear-gradient(135deg,#7c3aed,#06b6d4)",
            border: "none", color: "#fff", whiteSpace: "nowrap",
            boxShadow: "0 4px 20px rgba(124,58,237,0.35)",
          }}>+ Nouveau forage</button>
        )}
      </div>

      {/* Table */}
      <div style={{
        background: "rgba(13,12,30,0.8)", borderRadius: 14,
        border: "1px solid rgba(139,92,246,0.15)", overflow: "hidden", flex: 1,
      }}>
        {loading ? (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center",
            height: 200, color: "rgba(167,139,250,0.6)", fontSize: "0.9rem" }}>
            Chargement…
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(139,92,246,0.2)" }}>
                  <th style={COL("center")}>#</th>
                  <th style={COL("left")}>Nom forage</th>
                  <th style={COL("left")}>Village</th>
                  <th style={COL("right")}>Prof. (m)</th>
                  <th style={COL("right")}>Débit</th>
                  <th style={COL("center")}>Statut</th>
                  <th style={COL("center")}>AHP</th>
                  <th style={COL("center")}>Date</th>
                  {isAdmin && <th style={COL("center")}>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={isAdmin ? 9 : 8} style={{
                    ...CELL("center"), color: "rgba(255,255,255,0.3)", padding: "40px"
                  }}>Aucun résultat</td></tr>
                ) : filtered.map((f, i) => (
                  <tr key={f.id_forage}
                    style={{ transition: "background 0.15s" }}
                    onMouseEnter={e => (e.currentTarget.style.background = "rgba(124,58,237,0.06)")}
                    onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                  >
                    <td style={{ ...CELL("center"), color: "rgba(255,255,255,0.3)", fontSize: "0.78rem" }}>{i + 1}</td>
                    <td style={{ ...CELL("left"), fontWeight: 600 }}>{f.nom_forage}</td>
                    <td style={{ ...CELL("left"), color: "#06b6d4" }}>{f.nom_village}</td>
                    <td style={CELL("right")}>{f.profondeur}</td>
                    <td style={CELL("right")}>{f.debit}</td>
                    <td style={CELL("center")}><StatutPill valeur={f.statut} /></td>
                    <td style={{ ...CELL("center"), fontSize: "0.78rem" }}>{f.ahp_classe ?? "—"}</td>
                    <td style={{ ...CELL("center"), color: "rgba(255,255,255,0.4)", fontSize: "0.78rem" }}>
                      {f.date_insertion ? new Date(f.date_insertion).toLocaleDateString("fr-FR") : "—"}
                    </td>
                    {isAdmin && (
                      <td style={CELL("center")}>
                        <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
                          <button onClick={() => setModal({ mode: "edit", data: f })} style={{
                            padding: "5px 12px", borderRadius: 7, cursor: "pointer",
                            background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.3)",
                            color: "#a78bfa", fontSize: "0.78rem", fontWeight: 600,
                          }}>Éditer</button>
                          <button onClick={() => setDeleteId(f.id_forage)} style={{
                            padding: "5px 12px", borderRadius: 7, cursor: "pointer",
                            background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.25)",
                            color: "#f87171", fontSize: "0.78rem", fontWeight: 600,
                          }}>Suppr.</button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modal && (
        <Modal title={modal.mode === "create" ? "Nouveau forage" : "Modifier le forage"} onClose={() => setModal(null)}>
          <ForageModal initial={modal.data} ahps={ahps} statuts={statuts} villages={villages}
            onSave={handleSave} onCancel={() => setModal(null)} />
        </Modal>
      )}

      {deleteId && (
        <Modal title="Confirmer la suppression" onClose={() => setDeleteId(null)}>
          <p style={{ color: "rgba(226,232,240,0.7)", marginBottom: 28, lineHeight: 1.6 }}>
            Cette action est <strong style={{ color: "#f87171" }}>irréversible</strong>. Le forage sera définitivement supprimé.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
            <button onClick={() => setDeleteId(null)} style={{
              padding: "9px 20px", borderRadius: 9, cursor: "pointer",
              background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)",
              color: "#e2e8f0", fontWeight: 600, fontSize: "0.88rem",
            }}>Annuler</button>
            <button onClick={handleDelete} style={{
              padding: "9px 20px", borderRadius: 9, cursor: "pointer",
              background: "rgba(239,68,68,0.2)", border: "1px solid rgba(239,68,68,0.4)",
              color: "#f87171", fontWeight: 600, fontSize: "0.88rem",
            }}>Supprimer</button>
          </div>
        </Modal>
      )}
    </div>
  );
}