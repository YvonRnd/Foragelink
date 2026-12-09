import L from "leaflet";
import {
  normalizeStatus,
  STATUS_COLORS,
} from "../../types/forage.types";

export function buildIcon(statut: string): L.DivIcon {
  const status = normalizeStatus(statut);

  return L.divIcon({
    className: "",
    html: `
      <div
        style="
          width:14px;
          height:14px;
          border-radius:50%;
          background:${STATUS_COLORS[status]};
          border:2px solid white;
        "
      ></div>
    `,
    iconSize: [14, 14],
    iconAnchor: [7, 7],
  });
}