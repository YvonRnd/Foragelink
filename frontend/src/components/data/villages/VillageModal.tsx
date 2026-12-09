import { useState } from "react";
import type { Village, Fokotany } from "../../../types/data.types";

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
  initial?: Village;
  fokotanys: Fokotany[];
  onSave: (data: any) => void;
  onCancel: () => void;
}

export default function VillageModal({ initial, fokotanys, onSave, onCancel }: Props) {
  const [form, setForm] = useState({
    nom_village:  initial?.nom_village  ?? "",
    nb_habitant:  initial?.nb_habitant  ?? "",
    id_fokotany:  initial?.id_fokotany  ?? "",
    lat:          initial?.lat          ?? "",
    lng:          initial?.lng          ?? "",
  });

  const set = (k: string, v: any) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = () => {
    if (!form.nom_village || !form.nb_habitant || !form.id_fokotany) {
      alert("Remplis les champs obligatoires");
      return;
    }
    onSave({
      ...form,
      nb_habitant: Number(form.nb_habitant),
      id_fokotany: Number(form.id_fokotany),
      lat: Number(form.lat),
      lng: Number(form.lng),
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
      <Field label="Nom du village *">
        <input style={INPUT_STYLE} value={form.nom_village}
          onChange={e => set("nom_village", e.target.value)}
          placeholder="Ex: Ambohipo" />
      </Field>

      <Row>
        <Field label="Nombre d'habitants *">
          <input style={INPUT_STYLE} type="number" value={form.nb_habitant}
            onChange={e => set("nb_habitant", e.target.value)} />
        </Field>
        <Field label="Fokotany *">
          <select style={INPUT_STYLE} value={form.id_fokotany}
            onChange={e => set("id_fokotany", e.target.value)}>
            <option value="">-- Choisir --</option>
            {fokotanys.map(f => (
              <option key={f.id_fokotany} value={f.id_fokotany}>{f.nom_fokotany}</option>
            ))}
          </select>
        </Field>
      </Row>

      <Row>
        <Field label="Latitude">
          <input style={INPUT_STYLE} type="number" step="any" value={form.lat}
            onChange={e => set("lat", e.target.value)} placeholder="-23.21" />
        </Field>
        <Field label="Longitude">
          <input style={INPUT_STYLE} type="number" step="any" value={form.lng}
            onChange={e => set("lng", e.target.value)} placeholder="44.50" />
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
          background: "linear-gradient(135deg,#06b6d4,#7c3aed)",
          border: "none", color: "#fff", fontWeight: 700, fontSize: "0.88rem",
          fontFamily: "'Space Grotesk', sans-serif",
          boxShadow: "0 4px 20px rgba(6,182,212,0.3)",
        }}>
          {initial ? "Enregistrer" : "Créer"}
        </button>
      </div>
    </div>
  );
}