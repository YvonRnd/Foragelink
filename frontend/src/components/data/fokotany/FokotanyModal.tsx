import { useState } from "react";
import type { Fokotany } from "../../../types/data.types";

const INPUT_STYLE = {
  width: "100%", padding: "10px 14px", borderRadius: 9, boxSizing: "border-box" as const,
  background: "rgba(255,255,255,0.05)", border: "1px solid rgba(139,92,246,0.2)",
  color: "#e2e8f0", fontSize: "0.88rem", outline: "none",
  fontFamily: "'Space Grotesk', sans-serif",
};
const LABEL_STYLE = {
  fontSize: "0.75rem", fontWeight: 600, color: "rgba(167,139,250,0.8)",
  textTransform: "uppercase" as const, letterSpacing: "0.07em", marginBottom: 6, display: "block",
};

interface Props {
  initial?: Fokotany;
  onSave: (data: any) => void;
  onCancel: () => void;
}

export default function FokotanyModal({ initial, onSave, onCancel }: Props) {
  const [form, setForm] = useState({
    nom_fokotany: initial?.nom_fokotany ?? "",
    surface:      initial?.surface      ?? "",
    nb_forage:    initial?.nb_forage    ?? "",
    nom_commun:   initial?.nom_commun   ?? "",
  });

  const set = (k: string, v: any) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = () => {
    if (!form.nom_fokotany || !form.nom_commun) {
      alert("Remplis les champs obligatoires");
      return;
    }
    onSave({
      ...form,
      surface:   Number(form.surface),
      nb_forage: Number(form.nb_forage),
    });
  };

  const Row = ({ children }: { children: React.ReactNode }) => (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>{children}</div>
  );
  const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div><label style={LABEL_STYLE}>{label}</label>{children}</div>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <Field label="Nom du fokotany *">
        <input style={INPUT_STYLE} value={form.nom_fokotany}
          onChange={e => set("nom_fokotany", e.target.value)}
          placeholder="Ex: Fokotany Ambohipo" />
      </Field>

      <Field label="Commune *">
        <input style={INPUT_STYLE} value={form.nom_commun}
          onChange={e => set("nom_commun", e.target.value)}
          placeholder="Ex: Commune Rurale Ambohipo" />
      </Field>

      <Row>
        <Field label="Surface (km²)">
          <input style={INPUT_STYLE} type="number" step="any" value={form.surface}
            onChange={e => set("surface", e.target.value)} />
        </Field>
        <Field label="Nb forages">
          <input style={INPUT_STYLE} type="number" value={form.nb_forage}
            onChange={e => set("nb_forage", e.target.value)} />
        </Field>
      </Row>

      <div style={{ display: "flex", gap: 12, justifyContent: "flex-end", marginTop: 8 }}>
        <button onClick={onCancel} style={{
          padding: "10px 22px", borderRadius: 9, cursor: "pointer",
          background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)",
          color: "#e2e8f0", fontWeight: 600, fontSize: "0.88rem",
          fontFamily: "'Space Grotesk', sans-serif",
        }}>Annuler</button>
        <button onClick={handleSubmit} style={{
          padding: "10px 22px", borderRadius: 9, cursor: "pointer",
          background: "linear-gradient(135deg,#10b981,#06b6d4)",
          border: "none", color: "#fff", fontWeight: 700, fontSize: "0.88rem",
          fontFamily: "'Space Grotesk', sans-serif",
          boxShadow: "0 4px 20px rgba(16,185,129,0.3)",
        }}>
          {initial ? "Enregistrer" : "Créer"}
        </button>
      </div>
    </div>
  );
}