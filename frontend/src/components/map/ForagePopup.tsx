import type { Forage } from "../../types/forage.types";
import {
  normalizeStatus,
  STATUS_COLORS,
  STATUS_LABELS,
} from "../../types/forage.types";

export function popupHtml(f: Forage): string {
  const status = normalizeStatus(f.statut);

  return `
    <div>
      <h3>${f.nom_forage}</h3>

      <p><strong>Village :</strong> ${f.nom_village}</p>

      <p><strong>Profondeur :</strong> ${f.profondeur} m</p>

      <p><strong>Débit :</strong> ${f.debit} m³/h</p>

      <p>
        <strong>Statut :</strong>
        <span style="
          background:${STATUS_COLORS[status]};
          color:white;
          padding:4px 8px;
          border-radius:8px;
        ">
          ${STATUS_LABELS[status]}
        </span>
      </p>

      <p>
        <strong>AHP :</strong>
        ${f.ahp_classe ?? "-"}
      </p>
    </div>
  `;
}