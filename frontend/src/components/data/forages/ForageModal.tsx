import { useState } from "react";
import type { Forage, Ahp, Statut, Village } from "../../../types/data.types";
import CoordinatePickerModal from "./CoordinatePickerModal";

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

// ── Sortis du composant : stables entre les renders ────────────────────────
function Row({ children }: { children: React.ReactNode }) {
  return <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>{children}</div>;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label style={LABEL_STYLE}>{label}</label>
      {children}
    </div>
  );
}

interface Props {
  initial?: Forage;
  ahps: Ahp[];
  statuts: Statut[];
  villages: Village[];
  onSave: (data: any) => void;
  onCancel: () => void;
}

export default function ForageModal({ initial, ahps, statuts, villages, onSave, onCancel }: Props) {
  const [form, setForm] = useState({
    nom_forage:     initial?.nom_forage     ?? "",
    profondeur:     initial?.profondeur     ?? "",
    debit:          initial?.debit          ?? "",
    date_insertion: initial?.date_insertion
      ? new Date(initial.date_insertion).toISOString().split("T")[0]
      : new Date().toISOString().split("T")[0],
    id_village:     initial?.id_village     ?? "",
    id_statut:      initial?.id_statut      ?? "",
    id_ahp:         initial?.id_ahp         ?? "",
    statut:         initial?.statut         ?? "",
    lat:            initial?.lat            ?? "",
    lng:            initial?.lng            ?? "",
  });

  const [showPicker, setShowPicker] = useState(false);

  const set = (k: string, v: any) => setForm(p => ({ ...p, [k]: v }));

  const handlePickCoords = (lat: number, lng: number) => {
    set("lat", lat.toFixed(6));
    set("lng", lng.toFixed(6));
    setShowPicker(false);
  };

  const handleSubmit = () => {
    if (!form.nom_forage || !form.profondeur || !form.debit || !form.id_village) {
      alert("Remplis les champs obligatoires");
      return;
    }
    onSave({
      ...form,
      profondeur: Number(form.profondeur),
      debit:      Number(form.debit),
      id_village: Number(form.id_village),
      id_statut:  Number(form.id_statut),
      id_ahp:     Number(form.id_ahp),
      lat:        Number(form.lat),
      lng:        Number(form.lng),
    });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <Field label="Nom du forage *">
        <input style={INPUT_STYLE} value={form.nom_forage}
          onChange={e => set("nom_forage", e.target.value)} placeholder="Ex: Forage Ambohipo" />
      </Field>

      <Row>
        <Field label="Profondeur (m) *">
          <input style={INPUT_STYLE} type="number" value={form.profondeur}
            onChange={e => set("profondeur", e.target.value)} />
        </Field>
        <Field label="Débit (m³/h) *">
          <input style={INPUT_STYLE} type="number" value={form.debit}
            onChange={e => set("debit", e.target.value)} />
        </Field>
      </Row>

      <Row>
        <Field label="Village *">
          <select style={INPUT_STYLE} value={form.id_village}
            onChange={e => set("id_village", e.target.value)}>
            <option value="">-- Choisir --</option>
            {villages.map(v => (
              <option key={v.id_village} value={v.id_village}>{v.nom_village}</option>
            ))}
          </select>
        </Field>
        <Field label="Date insertion">
          <input style={INPUT_STYLE} type="date" value={form.date_insertion}
            onChange={e => set("date_insertion", e.target.value)} />
        </Field>
      </Row>

      <Row>
        <Field label="Statut">
          <select style={INPUT_STYLE} value={form.id_statut}
            onChange={e => {
              const s = statuts.find(s => s.id_statut === Number(e.target.value));
              set("id_statut", e.target.value);
              set("statut", s?.valeur ?? "");
            }}>
            <option value="">-- Choisir --</option>
            {statuts.map(s => (
              <option key={s.id_statut} value={s.id_statut}>{s.valeur}</option>
            ))}
          </select>
        </Field>
        <Field label="AHP">
          <select style={INPUT_STYLE} value={form.id_ahp}
            onChange={e => set("id_ahp", e.target.value)}>
            <option value="">-- Choisir --</option>
            {ahps.map(a => (
              <option key={a.id_ahp} value={a.id_ahp}>{a.classe} — {a.valeur}</option>
            ))}
          </select>
        </Field>
      </Row>

      <div>
        <label style={LABEL_STYLE}>Position géographique</label>
        <button
          type="button"
          onClick={() => setShowPicker(true)}
          style={{
            width: "100%", padding: "10px 14px", borderRadius: 9,
            background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.3)",
            color: "#a78bfa", fontSize: "0.85rem", fontWeight: 600,
            cursor: "pointer", display: "flex", alignItems: "center",
            justifyContent: "center", gap: 8,
            fontFamily: "'Space Grotesk', sans-serif",
          }}
        >
          📍 Choisir sur la carte
        </button>
      </div>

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
          background: "linear-gradient(135deg,#7c3aed,#06b6d4)",
          border: "none", color: "#fff", fontWeight: 700, fontSize: "0.88rem",
          fontFamily: "'Space Grotesk', sans-serif",
          boxShadow: "0 4px 20px rgba(124,58,237,0.35)",
        }}>
          {initial ? "Enregistrer" : "Créer"}
        </button>
      </div>

      {showPicker && (
        <CoordinatePickerModal
          initialLat={form.lat ? Number(form.lat) : undefined}
          initialLng={form.lng ? Number(form.lng) : undefined}
          onConfirm={handlePickCoords}
          onClose={() => setShowPicker(false)}
        />
      )}
    </div>
  );
}