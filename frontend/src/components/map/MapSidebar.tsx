import  {
  STATUS_COLORS,
  STATUS_LABELS,
  normalizeStatus,
} from "../../types/forage.types";
import type {
  Forage,
  BasemapKey,
  LayerKey,
  LayerVisibility,
  ForageStatus,
} from "../../types/forage.types";

// ─── Sub-components ───────────────────────────────────────────────────────────

function Toggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label
      style={{
        position: "relative", width: 34, height: 19,
        flexShrink: 0, display: "inline-block",
      }}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        style={{ opacity: 0, width: 0, height: 0 }}
      />
      <span
        style={{
          position: "absolute", inset: 0, borderRadius: 20, cursor: "pointer",
          transition: ".25s",
          background: checked
            ? "linear-gradient(135deg,#7c3aed,#06b6d4)"
            : "rgba(255,255,255,0.12)",
        }}
      >
        <span
          style={{
            position: "absolute",
            width: 13, height: 13,
            left: checked ? 18 : 3, top: 3,
            background: "#fff", borderRadius: "50%", transition: ".25s",
          }}
        />
      </span>
    </label>
  );
}

function SectionLabel({ children }: { children: string }) {
  return (
    <p
      style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: ".65rem", letterSpacing: ".1em",
        textTransform: "uppercase",
        color: "rgba(226,232,240,0.55)",
        margin: "0 0 12px",
      }}
    >
      {children}
    </p>
  );
}

function LayerRow({
  icon, label, background, children,
}: {
  icon: string;
  label: string;
  background: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      style={{
        display: "flex", alignItems: "center", gap: 11,
        padding: "9px 10px", borderRadius: 10, marginBottom: 4,
        cursor: "pointer", transition: "background .15s",
      }}
      onMouseEnter={(e) =>
        ((e.currentTarget as HTMLDivElement).style.background =
          "rgba(255,255,255,0.04)")
      }
      onMouseLeave={(e) =>
        ((e.currentTarget as HTMLDivElement).style.background = "transparent")
      }
    >
      <div
        style={{
          width: 30, height: 30, borderRadius: 8, flexShrink: 0,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 14, background,
        }}
      >
        {icon}
      </div>
      <span style={{ fontSize: ".86rem", fontWeight: 500, flex: 1, color: "#e2e8f0" }}>
        {label}
      </span>
      {children}
    </div>
  );
}

// ─── Props ────────────────────────────────────────────────────────────────────

interface MapSidebarProps {
  open: boolean;
  forages: Forage[];
  search: string;
  onSearch: (q: string) => void;
  layerVisibility: LayerVisibility;
  onLayerToggle: (key: LayerKey, value: boolean) => void;
  basemap: BasemapKey;
  onBasemapChange: (key: BasemapKey) => void;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function MapSidebar({
  open,
  forages,
  search,
  onSearch,
  layerVisibility,
  onLayerToggle,
  basemap,
  onBasemapChange,
}: MapSidebarProps) {
  const totalOk = forages.filter((f) => normalizeStatus(f.statut) === "ok").length;

  const basemapOptions: { key: BasemapKey; icon: string; label: string; bg: string }[] = [
    { key: "dark", icon: "🌑", label: "Sombre (CARTO)", bg: "rgba(124,58,237,0.15)" },
    { key: "osm",  icon: "🌍", label: "OpenStreetMap",  bg: "rgba(6,182,212,0.15)"  },
  ];

  const layerConfig: {
    key: LayerKey; icon: string; label: string; bg: string;
  }[] = [
    { key: "commune",    icon: "🗺️", label: "Commune",   bg: "rgba(167,139,250,0.15)" },
    { key: "fokontany",  icon: "📍", label: "Fokontany", bg: "rgba(6,182,212,0.15)"   },
    { key: "village",    icon: "🏘️", label: "Village",   bg: "rgba(124,58,237,0.15)"  },
    { key: "forage",     icon: "💧", label: "Forage",    bg: "rgba(34,197,94,0.15)"   },
    { key: "ahp",        icon: "📊", label: "AHP",       bg: "rgba(245,158,11,0.15)"  },
  ];

  return (
    <aside
      style={{
        width: open ? 320 : 0, height: "100%",
        zIndex: 400, position: "relative",
        background: "rgba(13,12,30,0.88)", backdropFilter: "blur(22px)",
        borderRight: open ? "1px solid rgba(139,92,246,0.18)" : "none",
        display: "flex", flexDirection: "column",
        transition: "width 0.35s cubic-bezier(.4,0,.2,1)",
        overflow: "hidden", flexShrink: 0,
      }}
    >
      {/* Inner wrapper keeps 320 px so content doesn't compress while closing */}
      <div
        style={{
          width: 320, height: "100%",
          display: "flex", flexDirection: "column", flexShrink: 0,
        }}
      >
        {/* Head */}
        <div
          style={{
            padding: "22px 22px 16px",
            borderBottom: "1px solid rgba(139,92,246,0.18)",
          }}
        >
          <p
            style={{
              fontFamily: "'JetBrains Mono',monospace",
              fontSize: ".68rem", letterSpacing: ".12em",
              textTransform: "uppercase", color: "#06b6d4", margin: "0 0 6px",
            }}
          >
            // Cartographie
          </p>
          <h2
            style={{
              fontFamily: "'Plus Jakarta Sans',sans-serif",
              fontWeight: 800, fontSize: "1.15rem",
              margin: 0, color: "#fff",
            }}
          >
            Réseau de forages
          </h2>
        </div>

        {/* Search */}
        <div style={{ padding: "16px 22px 4px" }}>
          <div
            style={{
              display: "flex", alignItems: "center", gap: 8,
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(139,92,246,0.18)",
              borderRadius: 10, padding: "9px 12px",
            }}
          >
            <svg
              width="15" height="15" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2"
              style={{ opacity: 0.45, flexShrink: 0 }}
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Rechercher un forage, village…"
              style={{
                background: "transparent", border: "none", outline: "none",
                color: "#e2e8f0",
                fontFamily: "'Space Grotesk',sans-serif",
                fontSize: ".85rem", width: "100%",
              }}
            />
          </div>
        </div>

        {/* Layers */}
        <div style={{ padding: "18px 22px 10px", overflowY: "auto", flex: 1 }}>
          <SectionLabel>Couches</SectionLabel>

          {layerConfig.map(({ key, icon, label, bg }) => (
            <LayerRow key={key} icon={icon} label={label} background={bg}>
              {key === "forage" && (
                <span
                  style={{
                    fontFamily: "'JetBrains Mono',monospace",
                    fontSize: ".68rem",
                    color: "rgba(226,232,240,0.55)",
                  }}
                >
                  {forages.length}
                </span>
              )}
              <Toggle
                checked={layerVisibility[key]}
                onChange={(v) => onLayerToggle(key, v)}
              />
            </LayerRow>
          ))}

          <hr
            style={{
              border: "none",
              borderTop: "1px solid rgba(139,92,246,0.18)",
              margin: "14px 0",
            }}
          />
          <SectionLabel>Fond de carte</SectionLabel>

          {basemapOptions.map(({ key, icon, label, bg }) => (
            <div
              key={key}
              onClick={() => onBasemapChange(key)}
              style={{
                display: "flex", alignItems: "center", gap: 11,
                padding: "9px 10px", borderRadius: 10, marginBottom: 4,
                cursor: "pointer",
                background:
                  basemap === key ? "rgba(255,255,255,0.04)" : "transparent",
              }}
            >
              <div
                style={{
                  width: 30, height: 30, borderRadius: 8, flexShrink: 0,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 14, background: bg,
                }}
              >
                {icon}
              </div>
              <span
                style={{
                  fontSize: ".86rem", fontWeight: 500,
                  flex: 1, color: "#e2e8f0",
                }}
              >
                {label}
              </span>
              <svg
                width="14" height="14" viewBox="0 0 24 24"
                fill="none" stroke="#a78bfa" strokeWidth="3"
                style={{ opacity: basemap === key ? 1 : 0, transition: "opacity .2s" }}
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
          ))}
        </div>

        <hr
          style={{
            border: "none",
            borderTop: "1px solid rgba(139,92,246,0.18)",
            margin: "0 22px",
          }}
        />

        {/* Legend */}
        <div style={{ padding: "14px 22px" }}>
          <SectionLabel>Statut des forages</SectionLabel>
          {(Object.entries(STATUS_LABELS) as [ForageStatus, string][]).map(
            ([key, label]) => (
              <div
                key={key}
                style={{
                  display: "flex", alignItems: "center", gap: 10,
                  fontSize: ".8rem",
                  color: "rgba(226,232,240,0.55)",
                  marginBottom: 9,
                }}
              >
                <span
                  style={{
                    width: 9, height: 9, borderRadius: "50%",
                    background: STATUS_COLORS[key],
                    flexShrink: 0, display: "inline-block",
                  }}
                />
                {label}
              </div>
            )
          )}
        </div>

        {/* Stats */}
        <div
          style={{
            padding: "18px 22px",
            borderTop: "1px solid rgba(139,92,246,0.18)",
            background: "rgba(124,58,237,0.06)",
          }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[
              { n: forages.length, label: "Forages totaux", color: "#fff"     },
              { n: totalOk,        label: "Fonctionnels",   color: "#22c55e"  },
            ].map(({ n, label, color }) => (
              <div
                key={label}
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(139,92,246,0.18)",
                  borderRadius: 10, padding: "10px 12px",
                }}
              >
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans',sans-serif",
                    fontWeight: 800, fontSize: "1.3rem",
                    color, lineHeight: 1,
                  }}
                >
                  {n}
                </div>
                <div
                  style={{
                    fontSize: ".68rem",
                    color: "rgba(226,232,240,0.55)",
                    marginTop: 4,
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
