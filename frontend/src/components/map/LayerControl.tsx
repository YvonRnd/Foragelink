import type { LayerKey, LayerVisibility } from "../../types/forage.types";

const LAYER_LABELS: Record<LayerKey, string> = {
  commune:   "🗺️ Commune",
  fokontany: "📍 Fokontany",
  village:   "🏘️ Village",
  forage:    "💧 Forage",
  ahp:       "📊 AHP",
};

interface Props {
  layers: LayerVisibility;
  onToggle: (key: LayerKey) => void;
}

export default function LayerControl({ layers, onToggle }: Props) {
  return (
    <div className="layer-control">
      <h3>Couches</h3>
      {(Object.keys(layers) as LayerKey[]).map((key) => (
        <label key={key} className="layer-item">
          <input
            type="checkbox"
            checked={layers[key]}
            onChange={() => onToggle(key)}
          />
          <span>{LAYER_LABELS[key]}</span>
        </label>
      ))}
    </div>
  );
}