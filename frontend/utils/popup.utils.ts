import {
  Forage,
  STATUS_COLORS,
  STATUS_LABELS,
  normalizeStatus,
} from "../src/types/forage.types";

export function popupHtml(f: Forage): string {
  const status = normalizeStatus(f.statut);

  return `
    <div>
      <h4>${f.nom_forage}</h4>

      <p>Village : ${f.nom_village}</p>

      <p>Profondeur : ${f.profondeur} m</p>

      <p>Débit : ${f.debit} m³/h</p>

      <p>
        <span
          style="
            background:${STATUS_COLORS[status]};
            padding:4px 10px;
            border-radius:20px;
            color:white;
          "
        >
          ${STATUS_LABELS[status]}
        </span>
      </p>

      <p>AHP : ${f.ahp_classe ?? "-"}</p>
    </div>
  `;
}