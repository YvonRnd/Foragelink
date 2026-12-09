import L from "leaflet";
import  {
  STATUS_COLORS,
  normalizeStatus,
} from "../src/types/forage.types";

export type BasemapKey = "dark" | "osm";

export function makeTiles(key: BasemapKey) {
  if (key === "dark") {
    return L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
      {
        attribution: "&copy; OpenStreetMap &copy; CARTO",
        subdomains: "abcd",
        maxZoom: 19,
      }
    );
  }

  return L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19,
    }
  );
}

export function buildIcon(statut: string): L.DivIcon {
  const s = normalizeStatus(statut);
  const col = STATUS_COLORS[s];

  return L.divIcon({
    className: "",
    html: `
      <div
        style="
          width:14px;
          height:14px;
          border-radius:50%;
          background:${col};
          border:2px solid white;
        "
      ></div>
    `,
    iconSize: [14, 14],
    iconAnchor: [7, 7],
  });
}