import L from "leaflet";
import {
  STATUS_COLORS,
  STATUS_LABELS,
  normalizeStatus,
} from "../src/types/forage.types";
import type { BasemapKey } from "../src/types/forage.types";
import type { Forage, Village } from "../src/types/data.types";

// ── Tile factory ──────────────────────────────────────────────────────────────

export function makeTiles(key: BasemapKey): L.TileLayer {
  if (key === "dark") {
    return L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
      { attribution: "&copy; OpenStreetMap &copy; CARTO", subdomains: "abcd", maxZoom: 19 }
    );
  }
  return L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 19,
  });
}

// ── Icône forage (cercle coloré par statut + pulse si fonctionnel) ────────────

export function buildForageIcon(statut: string): L.DivIcon {
  const s   = normalizeStatus(statut);
  const col = STATUS_COLORS[s];

  const pulse = s === "ok" ? `
    <div style="
      position:absolute;inset:0;border-radius:50%;
      background:${col};opacity:.55;
      animation:fp 2s ease-out infinite;
    "></div>` : "";

  return L.divIcon({
    className: "",
    html: `
      <style>
        @keyframes fp {
          0%   { transform:scale(1);   opacity:.6; }
          70%  { transform:scale(2.8); opacity:0;  }
          100% { transform:scale(1);   opacity:0;  }
        }
        @media (prefers-reduced-motion:reduce) { .fpr{animation:none!important} }
      </style>
      <div style="position:relative;width:16px;height:16px;">
        ${pulse}
        <div style="
          position:absolute;inset:0;border-radius:50%;
          background:${col};
          border:2.5px solid rgba(255,255,255,.9);
          box-shadow:0 0 0 1px ${col}40, 0 0 10px ${col}60, 0 2px 5px rgba(0,0,0,.5);
        "></div>
      </div>`,
    iconSize:    [16, 16],
    iconAnchor:  [8, 8],
    popupAnchor: [0, -14],
  });
}

// ── Icône village (carré arrondi cyan) ────────────────────────────────────────

export function buildVillageIcon(): L.DivIcon {
  const col = "#06b6d4";

  return L.divIcon({
    className: "",
    html: `
      <div style="position:relative;width:12px;height:12px;">
        <div style="
          position:absolute;inset:0;border-radius:3px;
          background:${col};
          border:2px solid rgba(255,255,255,.85);
          box-shadow:0 0 8px ${col}60, 0 2px 4px rgba(0,0,0,.4);
          transform:rotate(45deg);
        "></div>
      </div>`,
    iconSize:    [12, 12],
    iconAnchor:  [6, 6],
    popupAnchor: [0, -12],
  });
}

// ── Popup forage ──────────────────────────────────────────────────────────────

export function foragePopup(f: Forage): string {
  const s   = normalizeStatus(f.statut);
  const col = STATUS_COLORS[s];
  const lbl = STATUS_LABELS[s];

  const ahp  = f.ahp_classe ? `${f.ahp_classe} — ${f.ahp_valeur ?? "—"}` : "—";
  const date = f.date_insertion
    ? new Date(f.date_insertion).toLocaleDateString("fr-FR")
    : "—";

  const row = (icon: string, label: string, value: string, last = false) => `
    <div style="
      display:flex;align-items:center;justify-content:space-between;
      padding:6px 0;font-size:.8rem;gap:8px;
      ${last ? "" : "border-bottom:1px solid rgba(139,92,246,.1);"}
    ">
      <span style="display:flex;align-items:center;gap:5px;color:rgba(226,232,240,.45);white-space:nowrap;">
        ${icon}&nbsp;${label}
      </span>
      <span style="color:#e2e8f0;font-weight:500;text-align:right;">${value}</span>
    </div>`;

  return `
    <div style="font-family:'Space Grotesk',sans-serif;min-width:215px;">

      <div style="
        display:flex;align-items:center;gap:10px;
        margin-bottom:12px;padding-bottom:10px;
        border-bottom:1px solid rgba(139,92,246,.15);
      ">
        <div style="
          width:36px;height:36px;border-radius:50%;flex-shrink:0;
          background:${col}15;border:2px solid ${col}70;
          display:flex;align-items:center;justify-content:center;font-size:1.1rem;
        ">💧</div>
        <div>
          <div style="
            font-family:'Plus Jakarta Sans',sans-serif;
            font-weight:700;font-size:.95rem;color:#fff;line-height:1.2;
          ">${f.nom_forage}</div>
          <div style="font-size:.73rem;color:rgba(226,232,240,.38);margin-top:2px;">
            ${f.nom_village ?? "—"}
          </div>
        </div>
      </div>

      <div style="display:flex;justify-content:center;margin-bottom:12px;">
        <span style="
          display:inline-flex;align-items:center;gap:6px;
          padding:4px 14px;border-radius:20px;
          font-size:.72rem;font-weight:700;letter-spacing:.05em;
          background:${col}15;border:1px solid ${col}50;color:${col};
        ">
          <span style="width:6px;height:6px;border-radius:50%;background:${col};display:inline-block;"></span>
          ${lbl}
        </span>
      </div>

      ${row("📏", "Profondeur", `${f.profondeur} m`)}
      ${row("💦", "Débit",      `${f.debit} m³/h`)}
      ${row("📊", "AHP",        ahp)}
      ${row("📅", "Date",       date, true)}

      <div style="
        margin-top:10px;padding-top:8px;
        border-top:1px solid rgba(139,92,246,.08);
        font-size:.68rem;color:rgba(226,232,240,.2);
        text-align:center;letter-spacing:.03em;
        font-family:'JetBrains Mono',monospace;
      ">
        ${f.lat?.toFixed(5)}, ${f.lng?.toFixed(5)}
      </div>
    </div>`;
}

// ── Popup village ─────────────────────────────────────────────────────────────

export function villagePopup(v: Village): string {
  const col = "#06b6d4";

  const row = (icon: string, label: string, value: string, last = false) => `
    <div style="
      display:flex;align-items:center;justify-content:space-between;
      padding:6px 0;font-size:.8rem;gap:8px;
      ${last ? "" : "border-bottom:1px solid rgba(6,182,212,.1);"}
    ">
      <span style="
        display:flex;align-items:center;gap:5px;
        color:rgba(226,232,240,.45);white-space:nowrap;
      ">
        ${icon}&nbsp;${label}
      </span>
      <span style="color:#e2e8f0;font-weight:500;text-align:right;">${value}</span>
    </div>`;

  // Taille du village selon nb habitants
  const size = v.nb_habitant > 500 ? "Grand village"
             : v.nb_habitant > 200 ? "Village moyen"
             : "Petit village";

  const sizeColor = v.nb_habitant > 500 ? "#10b981"
                  : v.nb_habitant > 200 ? "#f59e0b"
                  : "#6b7280";

  return `
    <div style="font-family:'Space Grotesk',sans-serif;min-width:215px;">

      <!-- En-tête -->
      <div style="
        display:flex;align-items:center;gap:10px;
        margin-bottom:12px;padding-bottom:10px;
        border-bottom:1px solid rgba(6,182,212,.15);
      ">
        <div style="
          width:36px;height:36px;border-radius:8px;flex-shrink:0;
          background:${col}15;border:2px solid ${col}70;
          display:flex;align-items:center;justify-content:center;font-size:1.1rem;
        ">🏘️</div>
        <div>
          <div style="
            font-family:'Plus Jakarta Sans',sans-serif;
            font-weight:700;font-size:.95rem;color:#fff;line-height:1.2;
          ">${v.nom_village}</div>
          <div style="font-size:.73rem;color:rgba(226,232,240,.38);margin-top:2px;">
            ${v.nom_fokotany ?? "—"}
          </div>
        </div>
      </div>

      <!-- Badge taille -->
      <div style="display:flex;justify-content:center;margin-bottom:12px;">
        <span style="
          display:inline-flex;align-items:center;gap:6px;
          padding:4px 14px;border-radius:20px;
          font-size:.72rem;font-weight:700;letter-spacing:.05em;
          background:${sizeColor}15;border:1px solid ${sizeColor}50;color:${sizeColor};
        ">
          <span style="
            width:6px;height:6px;border-radius:50%;
            background:${sizeColor};display:inline-block;
          "></span>
          ${size}
        </span>
      </div>

      <!-- Données -->
      ${row("👥", "Habitants",  v.nb_habitant?.toLocaleString("fr-FR") ?? "—")}
      ${row("🗺️", "Fokotany",  v.nom_fokotany ?? "—")}
      ${row("🔢", "ID Fokotany", String(v.id_fokotany ?? "—"), true)}

      <!-- Coordonnées -->
      <div style="
        margin-top:10px;padding-top:8px;
        border-top:1px solid rgba(6,182,212,.08);
        font-size:.68rem;color:rgba(226,232,240,.2);
        text-align:center;letter-spacing:.03em;
        font-family:'JetBrains Mono',monospace;
      ">
        ${v.lat?.toFixed(5)}, ${v.lng?.toFixed(5)}
      </div>
    </div>`;
}