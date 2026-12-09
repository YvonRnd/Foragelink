import { useState, useEffect } from "react";
import { villageService } from "../../../services/villageService";
import { fokotanyService } from "../../../services/fokotanyService";
import type { Village, Fokotany } from "../../../types/data.types";
import Modal from "../Modal";
import VillageModal from "./VillageModal";
import { useIsAdmin } from "../../../hooks/useIsAdmin";

export default function VillageTable({ onCountChange }: { onCountChange: (n: number) => void }) {
  const [villages,  setVillages]  = useState<Village[]>([]);
  const [fokotanys, setFokotanys] = useState<Fokotany[]>([]);
  const [loading,   setLoading]   = useState(true);
  const [search,    setSearch]    = useState("");
  const [modal,     setModal]     = useState<{ mode: "create" | "edit"; data?: Village } | null>(null);
  const [deleteId,  setDeleteId]  = useState<number | null>(null);
  const [toast,     setToast]     = useState<{ msg: string; type: "success" | "error" } | null>(null);
  const isAdmin = useIsAdmin();

  const showToast = (msg: string, type: "success" | "error" = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const load = async () => {
    setLoading(true);
    try {
      const [v, f] = await Promise.all([villageService.getAll(), fokotanyService.getAll()]);
      setVillages(v); setFokotanys(f);
      onCountChange(v.length);
    } catch { showToast("Erreur chargement", "error"); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const handleSave = async (data: any) => {
    try {
      if (modal?.mode === "create") { await villageService.create(data); showToast("Village créé ✓"); }
      else { await villageService.update(modal!.data!.id_village, data); showToast("Village modifié ✓"); }
      setModal(null); load();
    } catch { showToast("Erreur sauvegarde", "error"); }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await villageService.delete(deleteId);
      showToast("Village supprimé ✓");
      setDeleteId(null); load();
    } catch { showToast("Erreur suppression", "error"); }
  };

  const filtered = villages.filter(v =>
    v.nom_village?.toLowerCase().includes(search.toLowerCase()) ||
    v.nom_fokotany?.toLowerCase().includes(search.toLowerCase())
  );

  const COL = (align: "left" | "center" | "right" = "left") => ({
    color: "rgba(6,182,212,0.7)", fontSize: "0.72rem", fontWeight: 700,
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

      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Rechercher un village ou fokotany…"
          style={{
            flex: 1, padding: "10px 16px", borderRadius: 10,
            background: "rgba(255,255,255,0.05)", border: "1px solid rgba(6,182,212,0.2)",
            color: "#e2e8f0", fontSize: "0.88rem", outline: "none",
            fontFamily: "'Space Grotesk', sans-serif",
          }} />
        {isAdmin && (
          <button onClick={() => setModal({ mode: "create" })} style={{
            padding: "10px 20px", borderRadius: 10, cursor: "pointer", fontWeight: 600,
            fontSize: "0.88rem", fontFamily: "'Space Grotesk', sans-serif",
            background: "linear-gradient(135deg,#06b6d4,#7c3aed)",
            border: "none", color: "#fff", whiteSpace: "nowrap",
            boxShadow: "0 4px 20px rgba(6,182,212,0.3)",
          }}>+ Nouveau village</button>
        )}
      </div>

      <div style={{
        background: "rgba(13,12,30,0.8)", borderRadius: 14,
        border: "1px solid rgba(6,182,212,0.15)", overflow: "hidden", flex: 1,
      }}>
        {loading ? (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center",
            height: 200, color: "rgba(6,182,212,0.6)", fontSize: "0.9rem" }}>
            Chargement…
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(6,182,212,0.2)" }}>
                  <th style={COL("center")}>#</th>
                  <th style={COL("left")}>Nom village</th>
                  <th style={COL("left")}>Fokotany</th>
                  <th style={COL("right")}>Habitants</th>
                  <th style={COL("center")}>Latitude</th>
                  <th style={COL("center")}>Longitude</th>
                  {isAdmin && <th style={COL("center")}>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={isAdmin ? 7 : 6} style={{
                    ...CELL("center"), color: "rgba(255,255,255,0.3)", padding: "40px"
                  }}>Aucun résultat</td></tr>
                ) : filtered.map((v, i) => (
                  <tr key={v.id_village}
                    style={{ transition: "background 0.15s" }}
                    onMouseEnter={e => (e.currentTarget.style.background = "rgba(6,182,212,0.06)")}
                    onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                  >
                    <td style={{ ...CELL("center"), color: "rgba(255,255,255,0.3)", fontSize: "0.78rem" }}>{i + 1}</td>
                    <td style={{ ...CELL("left"), fontWeight: 600 }}>{v.nom_village}</td>
                    <td style={{ ...CELL("left"), color: "#06b6d4" }}>{v.nom_fokotany}</td>
                    <td style={CELL("right")}>{v.nb_habitant?.toLocaleString("fr-FR")}</td>
                    <td style={{ ...CELL("center"), color: "rgba(255,255,255,0.4)", fontSize: "0.78rem" }}>
                      {v.lat ? Number(v.lat).toFixed(5) : "—"}
                    </td>
                    <td style={{ ...CELL("center"), color: "rgba(255,255,255,0.4)", fontSize: "0.78rem" }}>
                      {v.lng ? Number(v.lng).toFixed(5) : "—"}
                    </td>
                    {isAdmin && (
                      <td style={CELL("center")}>
                        <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
                          <button onClick={() => setModal({ mode: "edit", data: v })} style={{
                            padding: "5px 12px", borderRadius: 7, cursor: "pointer",
                            background: "rgba(6,182,212,0.15)", border: "1px solid rgba(6,182,212,0.3)",
                            color: "#06b6d4", fontSize: "0.78rem", fontWeight: 600,
                          }}>Éditer</button>
                          <button onClick={() => setDeleteId(v.id_village)} style={{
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
        <Modal title={modal.mode === "create" ? "Nouveau village" : "Modifier le village"} onClose={() => setModal(null)}>
          <VillageModal initial={modal.data} fokotanys={fokotanys} onSave={handleSave} onCancel={() => setModal(null)} />
        </Modal>
      )}

      {deleteId && (
        <Modal title="Confirmer la suppression" onClose={() => setDeleteId(null)}>
          <p style={{ color: "rgba(226,232,240,0.7)", marginBottom: 28, lineHeight: 1.6 }}>
            Cette action est <strong style={{ color: "#f87171" }}>irréversible</strong>. Le village sera définitivement supprimé.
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