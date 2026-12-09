// mapPage.tsx — ForageLink
// Dépendances : react-leaflet leaflet @types/leaflet
// npm install react-leaflet leaflet @types/leaflet

import { useEffect, useRef, useState, useCallback } from "react";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// ─── Types ───────────────────────────────────────────────────────────────────

type StatusKey = "ok" | "warn" | "bad" | "idle";
type BasemapKey = "dark" | "osm";

interface Forage {
  id: number;
  nom: string;
  village: string;
  profondeur: number;
  debit: number;
  statut: string;
  ahp: string;
  lat: number;
  lng: number;
}

// ─── Data ────────────────────────────────────────────────────────────────────

const FORAGES: Forage[] = [
  { id: 1, nom: "Forage Andoharano-1", village: "Andoharano",  profondeur: 42, debit: 3.2, statut: "Fonctionnel",     ahp: "B (3.2)", lat: -17.62, lng: 46.62 },
  { id: 2, nom: "Forage Beherijiky",   village: "Beherijiky",  profondeur: 38, debit: 2.8, statut: "Fonctionnel",     ahp: "A (4.1)", lat: -17.58, lng: 46.58 },
  { id: 3, nom: "Forage Sakaravy",     village: "Sakaravy",    profondeur: 55, debit: 1.9, statut: "En construction", ahp: "C (1.8)", lat: -17.78, lng: 46.70 },
  { id: 4, nom: "Forage Mangona-2",    village: "Mangona",     profondeur: 30, debit: 4.1, statut: "Fonctionnel",     ahp: "A (4.1)", lat: -17.45, lng: 46.75 },
  { id: 5, nom: "Forage Ankiliarivo",  village: "Ankiliarivo", profondeur: 60, debit: 0,   statut: "En panne",        ahp: "D (0.9)", lat: -17.72, lng: 46.55 },
  { id: 6, nom: "Forage Centre",       village: "Beherijiky",  profondeur: 35, debit: 3.5, statut: "Fonctionnel",     ahp: "B (3.2)", lat: -17.60, lng: 46.60 },
  { id: 7, nom: "Forage Sud",          village: "Andoharano",  profondeur: 48, debit: 2.1, statut: "Fonctionnel",     ahp: "B (3.0)", lat: -17.66, lng: 46.64 },
  { id: 8, nom: "Forage Nord-Est",     village: "Mangona",     profondeur: 28, debit: 3.8, statut: "Fonctionnel",     ahp: "A (4.5)", lat: -17.43, lng: 46.80 },
];

const STATUS_COLOR: Record<StatusKey, string> = {
  ok:   "#22c55e",
  warn: "#f59e0b",
  bad:  "#ef4444",
  idle: "#6b7280",
};

const STATUS_LABEL: Record<StatusKey, string> = {
  ok:   "Fonctionnel",
  warn: "En construction",
  bad:  "En panne",
  idle: "Indéterminé",
};

function normStatus(s: string): StatusKey {
  const v = (s || "").toLowerCase();
  if (v.includes("fonction")) return "ok";
  if (v.includes("construct")) return "warn";
  if (v.includes("panne") || v.includes("hs")) return "bad";
  return "idle";
}

// ─── Tile layers ─────────────────────────────────────────────────────────────

function makeTiles(key: BasemapKey) {
  if (key === "dark") {
    return L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
      attribution: "&copy; OpenStreetMap &copy; CARTO",
      subdomains: "abcd",
      maxZoom: 19,
    });
  }
  return L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 19,
  });
}

// ─── Marker icon ─────────────────────────────────────────────────────────────

function buildIcon(statut: string): L.DivIcon {
  const s = normStatus(statut);
  const col = STATUS_COLOR[s];
  const pulse =
    s === "ok"
      ? `<style>
          @keyframes fp{0%{box-shadow:0 0 0 0 rgba(34,197,94,.5)}70%{box-shadow:0 0 0 10px rgba(34,197,94,0)}100%{box-shadow:0 0 0 0 rgba(34,197,94,0)}}
          @media(prefers-reduced-motion:reduce){.fpd{animation:none}}
        </style>
        <div class="fpd" style="position:absolute;inset:-6px;border-radius:50%;animation:fp 2s infinite;"></div>`
      : "";
  return L.divIcon({
    className: "",
    html: `<div style="position:relative;width:14px;height:14px;">
             ${pulse}
             <div style="width:14px;height:14px;border-radius:50%;background:${col};border:2px solid rgba(255,255,255,.9);box-shadow:0 0 8px ${col}88;"></div>
           </div>`,
    iconSize: [14, 14],
    iconAnchor: [7, 7],
  });
}

// ─── Popup HTML ───────────────────────────────────────────────────────────────

function popupHtml(f: Forage): string {
  const s = normStatus(f.statut);
  const col = STATUS_COLOR[s];
  const lbl = STATUS_LABEL[s];
  return `
    <div style="font-family:'Space Grotesk',sans-serif;">
      <div style="font-family:'Plus Jakarta Sans',sans-serif;font-weight:700;font-size:.95rem;color:#fff;margin:0 0 10px;display:flex;align-items:center;gap:8px;">
        💧 ${f.nom}
      </div>
      ${[
        ["Village",     f.village],
        ["Profondeur",  `${f.profondeur} m`],
        ["Débit",       `${f.debit} m³/h`],
      ]
        .map(
          ([k, v]) =>
            `<div style="display:flex;justify-content:space-between;font-size:.8rem;padding:5px 0;border-bottom:1px solid rgba(139,92,246,.18);">
               <span style="color:rgba(226,232,240,.55);">${k}</span><span>${v}</span>
             </div>`
        )
        .join("")}
      <div style="display:flex;justify-content:space-between;font-size:.8rem;padding:5px 0;border-bottom:1px solid rgba(139,92,246,.18);">
        <span style="color:rgba(226,232,240,.55);">Statut</span>
        <span style="display:inline-block;padding:2px 10px;border-radius:20px;font-size:.68rem;font-weight:700;color:#fff;background:${col};">${lbl}</span>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:.8rem;padding:5px 0;">
        <span style="color:rgba(226,232,240,.55);">AHP</span><span>${f.ahp}</span>
      </div>
    </div>`;
}

// ─── GeoBg canvas ────────────────────────────────────────────────────────────

function GeoBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    const palette = [
      "rgba(124,58,237,",
      "rgba(6,182,212,",
      "rgba(99,102,241,",
      "rgba(167,139,250,",
      "rgba(14,165,233,",
    ];
    const types = ["square", "circle", "x", "triangle", "ring"] as const;
    type ShapeType = typeof types[number];

    interface Shape {
      type: ShapeType; x: number; y: number; size: number;
      rot: number; rotSpeed: number; opacity: number;
      color: string; drift: number; driftPhase: number;
    }

    let shapes: Shape[] = [];
    let rafId: number;

    function spawn() {
      shapes = [];
      const n = Math.floor((c!.width * c!.height) / 7000);
      for (let i = 0; i < n; i++) {
        shapes.push({
          type:       types[Math.floor(Math.random() * types.length)],
          x:          Math.random() * c!.width,
          y:          Math.random() * c!.height,
          size:       4 + Math.random() * 10,
          rot:        Math.random() * Math.PI * 2,
          rotSpeed:   (Math.random() - 0.5) * 0.008,
          opacity:    0.04 + Math.random() * 0.1,
          color:      palette[Math.floor(Math.random() * palette.length)],
          drift:      8 + Math.random() * 20,
          driftPhase: Math.random() * Math.PI * 2,
        });
      }
    }

    function resize() {
      c!.width  = window.innerWidth;
      c!.height = window.innerHeight;
      spawn();
    }

    function drawShape(s: Shape, now: number) {
      const fy = s.y + Math.sin(now * 0.0004 + s.driftPhase) * s.drift;
      const fx = s.x + Math.cos(now * 0.0003 + s.driftPhase) * s.drift * 0.4;
      ctx.save();
      ctx.translate(fx, fy);
      ctx.rotate(s.rot + now * s.rotSpeed);
      ctx.strokeStyle = s.color + s.opacity + ")";
      ctx.fillStyle   = s.color + s.opacity * 0.25 + ")";
      ctx.lineWidth = 1.2;
      const z = s.size;
      switch (s.type) {
        case "square":
          ctx.beginPath(); ctx.rect(-z, -z, z * 2, z * 2); ctx.fill(); ctx.stroke(); break;
        case "circle":
          ctx.beginPath(); ctx.arc(0, 0, z, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); break;
        case "ring":
          ctx.beginPath(); ctx.arc(0, 0, z, 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.arc(0, 0, z * 0.5, 0, Math.PI * 2); ctx.stroke(); break;
        case "x":
          ctx.beginPath();
          ctx.moveTo(-z, -z); ctx.lineTo(z, z);
          ctx.moveTo(z, -z);  ctx.lineTo(-z, z);
          ctx.stroke(); break;
        case "triangle":
          ctx.beginPath();
          ctx.moveTo(0, -z); ctx.lineTo(z * 0.866, z * 0.5); ctx.lineTo(-z * 0.866, z * 0.5);
          ctx.closePath(); ctx.fill(); ctx.stroke(); break;
      }
      ctx.restore();
    }

    function frame(now: number) {
      ctx.clearRect(0, 0, c!.width, c!.height);
      shapes.forEach((s) => drawShape(s, now));
      rafId = requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener("resize", resize);
    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed", inset: 0, width: "100%", height: "100%",
        pointerEvents: "none", zIndex: 0,
      }}
    />
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function MapPage() {
  const mapRef       = useRef<L.Map | null>(null);
  const mapDivRef    = useRef<HTMLDivElement>(null);
  const layerRef     = useRef<L.LayerGroup | null>(null);
  const tileRef      = useRef<L.TileLayer | null>(null);

  const [sidebarOpen,  setSidebarOpen]  = useState(true);
  const [basemap,      setBasemapState] = useState<BasemapKey>("dark");
  const [search,       setSearch]       = useState("");
  const [foragesOn,    setForagesOn]    = useState(true);

  // ── Init map ──────────────────────────────────────────────────────────────
  useEffect(() => {
    if (!mapDivRef.current || mapRef.current) return;

    const map = L.map(mapDivRef.current, { zoomControl: false, preferCanvas: true })
                  .setView([-17.5, 46.6], 9);

    const tile = makeTiles("dark");
    tile.addTo(map);
    tile.getContainer && (tile.getContainer()!.style.opacity = "0.82");
    tileRef.current = tile;

    const layer = L.layerGroup().addTo(map);
    layerRef.current = layer;

    mapRef.current = map;

    // Custom attribution style
    const attrEl = map.getContainer().querySelector(".leaflet-control-attribution") as HTMLElement | null;
    if (attrEl) {
      attrEl.style.cssText +=
        "background:rgba(6,5,20,.75)!important;color:rgba(226,232,240,.55)!important;" +
        "backdrop-filter:blur(8px);border-radius:6px 0 0 0!important;font-size:.7rem!important;";
    }

    return () => { map.remove(); mapRef.current = null; };
  }, []);

  // ── Render forages ────────────────────────────────────────────────────────
  const renderForages = useCallback((list: Forage[]) => {
    const layer = layerRef.current;
    if (!layer) return;
    layer.clearLayers();
    if (!foragesOn) return;
    list.forEach((f) => {
      L.marker([f.lat, f.lng], { icon: buildIcon(f.statut) })
        .bindPopup(popupHtml(f), { maxWidth: 260 })
        .addTo(layer);
    });
  }, [foragesOn]);

  useEffect(() => {
    const q = search.toLowerCase();
    const filtered = q
      ? FORAGES.filter((f) => f.nom.toLowerCase().includes(q) || f.village.toLowerCase().includes(q))
      : FORAGES;
    renderForages(filtered);
  }, [search, renderForages]);

  // ── Basemap switch ────────────────────────────────────────────────────────
  const switchBasemap = useCallback((key: BasemapKey) => {
    const map = mapRef.current;
    if (!map) return;
    tileRef.current?.remove();
    const t = makeTiles(key);
    t.addTo(map);
    tileRef.current = t;
    setBasemapState(key);
  }, []);

  // ── Forage layer toggle ───────────────────────────────────────────────────
  const handleForageToggle = (checked: boolean) => {
    setForagesOn(checked);
    const layer = layerRef.current;
    const map   = mapRef.current;
    if (!layer || !map) return;
    checked ? map.addLayer(layer) : map.removeLayer(layer);
  };

  const totalOk = FORAGES.filter((f) => normStatus(f.statut) === "ok").length;

  // ── Styles ────────────────────────────────────────────────────────────────
  // Inline style objects to keep single-file
  const S = {
    root: {
      margin: 0, background: "#060514", color: "#e2e8f0",
      fontFamily: "'Space Grotesk', sans-serif", overflow: "hidden", height: "100vh",
    } as React.CSSProperties,

    nav: {
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 9999,
      display: "flex", alignItems: "center",
      padding: "0 40px", height: 62,
      background: "rgba(6,5,20,0.95)", backdropFilter: "blur(18px)",
      borderBottom: "1px solid rgba(139,92,246,0.18)",
    } as React.CSSProperties,

    brandIcon: {
      width: 36, height: 36, borderRadius: 10,
      background: "linear-gradient(135deg,#7c3aed,#06b6d4)",
      display: "flex", alignItems: "center", justifyContent: "center",
      boxShadow: "0 0 20px rgba(124,58,237,0.5)",
    } as React.CSSProperties,

    mapShell: {
      position: "fixed", top: 62, left: 0, right: 0, bottom: 0,
      display: "flex", zIndex: 10,
    } as React.CSSProperties,

    sidebar: (open: boolean) => ({
      width: open ? 320 : 0, height: "100%",
      zIndex: 400, position: "relative",
      background: "rgba(13,12,30,0.88)", backdropFilter: "blur(22px)",
      borderRight: open ? "1px solid rgba(139,92,246,0.18)" : "none",
      display: "flex", flexDirection: "column",
      transition: "width 0.35s cubic-bezier(.4,0,.2,1)",
      overflow: "hidden", flexShrink: 0,
    } as React.CSSProperties),

    sidebarInner: {
      width: 320, height: "100%",
      display: "flex", flexDirection: "column", flexShrink: 0,
    } as React.CSSProperties,

    collapseTab: (open: boolean) => ({
      position: "absolute", top: 18, left: open ? 320 : 0,
      zIndex: 450, width: 26, height: 46,
      background: "rgba(13,12,30,0.88)", backdropFilter: "blur(20px)",
      border: "1px solid rgba(139,92,246,0.18)", borderLeft: "none",
      borderRadius: "0 10px 10px 0",
      display: "flex", alignItems: "center", justifyContent: "center",
      cursor: "pointer", color: "rgba(226,232,240,0.55)",
      transition: "left .35s",
    } as React.CSSProperties),

    map: {
      flex: 1, height: "100%", background: "transparent", zIndex: 20,
    } as React.CSSProperties,

    zoomCtrl: {
      position: "absolute", bottom: 28, right: 20, zIndex: 400,
      display: "flex", flexDirection: "column", gap: 1,
      background: "rgba(13,12,30,0.88)",
      border: "1px solid rgba(139,92,246,0.18)",
      borderRadius: 10, overflow: "hidden", backdropFilter: "blur(20px)",
    } as React.CSSProperties,
  };

  const sw = (checked: boolean, onChange: (v: boolean) => void) => (
    <label style={{ position: "relative", width: 34, height: 19, flexShrink: 0, display: "inline-block" }}>
      <input
        type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)}
        style={{ opacity: 0, width: 0, height: 0 }}
      />
      <span style={{
        position: "absolute", inset: 0,
        background: checked ? "linear-gradient(135deg,#7c3aed,#06b6d4)" : "rgba(255,255,255,0.12)",
        borderRadius: 20, cursor: "pointer", transition: ".25s",
      }}>
        <span style={{
          position: "absolute", width: 13, height: 13,
          left: checked ? 18 : 3, top: 3,
          background: "#fff", borderRadius: "50%", transition: ".25s",
        }} />
      </span>
    </label>
  );

  const sectionLbl = (text: string) => (
    <p style={{
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: ".65rem", letterSpacing: ".1em",
      textTransform: "uppercase", color: "rgba(226,232,240,0.55)",
      margin: "0 0 12px",
    }}>{text}</p>
  );

  const layerRow = (ico: string, name: string, bg: string, extra?: React.ReactNode) => (
    <div style={{
      display: "flex", alignItems: "center", gap: 11,
      padding: "9px 10px", borderRadius: 10, marginBottom: 4, cursor: "pointer",
    }}
      onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.04)")}
      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
    >
      <div style={{
        width: 30, height: 30, borderRadius: 8, flexShrink: 0,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 14, background: bg,
      }}>{ico}</div>
      <span style={{ fontSize: ".86rem", fontWeight: 500, flex: 1, color: "#e2e8f0" }}>{name}</span>
      {extra}
    </div>
  );

  const bmRow = (key: BasemapKey, ico: string, label: string, bg: string) => (
    <div
      onClick={() => switchBasemap(key)}
      style={{
        display: "flex", alignItems: "center", gap: 11,
        padding: "9px 10px", borderRadius: 10, marginBottom: 4, cursor: "pointer",
        background: basemap === key ? "rgba(255,255,255,0.04)" : "transparent",
      }}
    >
      <div style={{ width: 30, height: 30, borderRadius: 8, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, background: bg }}>{ico}</div>
      <span style={{ fontSize: ".86rem", fontWeight: 500, flex: 1, color: "#e2e8f0" }}>{label}</span>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="3" style={{ opacity: basemap === key ? 1 : 0 }}>
        <polyline points="20 6 9 17 4 12" />
      </svg>
    </div>
  );

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <>
      {/* Google fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />

      {/* Leaflet popup theming + scrollbar */}
      <style>{`
        *,*::before,*::after{box-sizing:border-box}
        body{margin:0;overflow:hidden}
        ::-webkit-scrollbar{width:5px}
        ::-webkit-scrollbar-track{background:transparent}
        ::-webkit-scrollbar-thumb{background:rgba(124,58,237,.4);border-radius:50px}
        .leaflet-container{z-index:20}
        .leaflet-pane,.leaflet-top,.leaflet-bottom{z-index:20}
        .leaflet-popup-pane{z-index:30}
        .leaflet-tile-pane{opacity:.82}
        .leaflet-control-zoom{display:none}
        .leaflet-control-attribution{
          background:rgba(6,5,20,.75)!important;
          color:rgba(226,232,240,.55)!important;
          backdrop-filter:blur(8px);
          border-radius:6px 0 0 0!important;
          font-size:.7rem!important;
        }
        .leaflet-control-attribution a{color:#06b6d4!important}
        .leaflet-popup-content-wrapper{
          background:rgba(13,12,30,.88)!important;
          color:#e2e8f0!important;
          border:1px solid rgba(139,92,246,.35)!important;
          border-radius:14px!important;
          backdrop-filter:blur(20px);
          box-shadow:0 12px 40px rgba(0,0,0,.5)!important;
        }
        .leaflet-popup-tip-container{display:none}
        .leaflet-popup-close-button{color:rgba(226,232,240,.55)!important;top:10px!important;right:12px!important}
        .leaflet-popup-content{margin:16px 18px!important;font-family:'Space Grotesk',sans-serif}
      `}</style>

      <div style={S.root}>
        <GeoBg />

        {/* ── NAVBAR ── */}
        <nav style={S.nav}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={S.brandIcon}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                <path d="M12 2L3 7v10l9 5 9-5V7L12 2zm0 2.3l6.7 3.7-6.7 3.7L5.3 8 12 4.3zM4 9.3l7 3.9v7.8L4 17V9.3zm9 11.7V13.2l7-3.9V17l-7 4z" />
              </svg>
            </div>
            <span style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: "1.2rem", color: "#fff", letterSpacing: "-.02em" }}>
              Forage<span style={{ color: "#a78bfa" }}>Link</span>
            </span>
          </div>

          <div style={{ display: "flex", gap: 32, marginLeft: 48 }}>
            {["Projets", "Données", "Carte", "Tableau de Bord"].map((lnk) => (
              <a key={lnk} href="#" style={{
                color: lnk === "Carte" ? "#a78bfa" : "rgba(255,255,255,0.65)",
                textDecoration: "none", fontSize: ".9rem", fontWeight: 500,
              }}>{lnk}</a>
            ))}
          </div>

          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 9,
              background: "rgba(139,92,246,0.12)",
              border: "1px solid rgba(139,92,246,0.3)",
              borderRadius: 50, padding: "5px 14px 5px 5px",
            }}>
              <div style={{
                width: 30, height: 30, borderRadius: "50%",
                background: "linear-gradient(135deg,#7c3aed,#06b6d4)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontWeight: 700, fontSize: ".72rem", color: "#fff",
              }}>A</div>
              <span style={{ fontSize: ".85rem", fontWeight: 600 }}>Admin</span>
            </div>
            <button style={{
              padding: "8px 18px", borderRadius: 8,
              background: "rgba(239,68,68,0.12)",
              border: "1px solid rgba(239,68,68,0.3)",
              color: "#f87171", fontFamily: "'Space Grotesk',sans-serif",
              fontSize: ".82rem", fontWeight: 600, cursor: "pointer",
            }}>Déconnexion</button>
          </div>
        </nav>

        {/* ── MAP SHELL ── */}
        <div style={S.mapShell}>

          {/* ── SIDEBAR ── */}
          <aside style={S.sidebar(sidebarOpen)}>
            <div style={S.sidebarInner}>

              {/* Head */}
              <div style={{ padding: "22px 22px 16px", borderBottom: "1px solid rgba(139,92,246,0.18)" }}>
                <p style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: ".68rem", letterSpacing: ".12em", textTransform: "uppercase", color: "#06b6d4", margin: "0 0 6px" }}>// Cartographie</p>
                <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: "1.15rem", margin: 0, color: "#fff" }}>Réseau de forages</h2>
              </div>

              {/* Search */}
              <div style={{ padding: "16px 22px 4px" }}>
                <div style={{
                  display: "flex", alignItems: "center", gap: 8,
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(139,92,246,0.18)",
                  borderRadius: 10, padding: "9px 12px",
                }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ opacity: .45, flexShrink: 0 }}>
                    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
                  </svg>
                  <input
                    type="text" value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Rechercher un forage, village…"
                    style={{
                      background: "transparent", border: "none", outline: "none",
                      color: "#e2e8f0", fontFamily: "'Space Grotesk',sans-serif",
                      fontSize: ".85rem", width: "100%",
                    }}
                  />
                </div>
              </div>

              {/* Layers */}
              <div style={{ padding: "18px 22px 10px", overflowY: "auto", flex: 1 }}>
                {sectionLbl("Couches")}
                {layerRow("🗺️", "Commune",    "rgba(167,139,250,0.15)", sw(true,  () => {}))}
                {layerRow("📍", "Fokontany",  "rgba(6,182,212,0.15)",   sw(true,  () => {}))}
                {layerRow("🏘️", "Village",    "rgba(124,58,237,0.15)",  sw(true,  () => {}))}
                {layerRow("💧", "Forage",     "rgba(34,197,94,0.15)",
                  <>
                    <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: ".68rem", color: "rgba(226,232,240,0.55)" }}>{FORAGES.length}</span>
                    {sw(foragesOn, handleForageToggle)}
                  </>
                )}
                {layerRow("📊", "AHP",        "rgba(245,158,11,0.15)",  sw(true,  () => {}))}

                <hr style={{ border: "none", borderTop: "1px solid rgba(139,92,246,0.18)", margin: "14px 0" }} />
                {sectionLbl("Fond de carte")}
                {bmRow("dark", "🌑", "Sombre (CARTO)", "rgba(124,58,237,0.15)")}
                {bmRow("osm",  "🌍", "OpenStreetMap",  "rgba(6,182,212,0.15)")}
              </div>

              <hr style={{ border: "none", borderTop: "1px solid rgba(139,92,246,0.18)", margin: "0 22px" }} />

              {/* Legend */}
              <div style={{ padding: "14px 22px" }}>
                {sectionLbl("Statut des forages")}
                {(Object.entries(STATUS_LABEL) as [StatusKey, string][]).map(([k, lbl]) => (
                  <div key={k} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: ".8rem", color: "rgba(226,232,240,0.55)", marginBottom: 9 }}>
                    <span style={{ width: 9, height: 9, borderRadius: "50%", background: STATUS_COLOR[k], flexShrink: 0, display: "inline-block" }} />
                    {lbl}
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div style={{ padding: "18px 22px", borderTop: "1px solid rgba(139,92,246,0.18)", background: "rgba(124,58,237,0.06)" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  {[
                    { n: FORAGES.length, l: "Forages totaux", color: "#fff" },
                    { n: totalOk,        l: "Fonctionnels",   color: "#22c55e" },
                  ].map(({ n, l, color }) => (
                    <div key={l} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(139,92,246,0.18)", borderRadius: 10, padding: "10px 12px" }}>
                      <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: "1.3rem", color, lineHeight: 1 }}>{n}</div>
                      <div style={{ fontSize: ".68rem", color: "rgba(226,232,240,0.55)", marginTop: 4 }}>{l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* ── COLLAPSE TAB ── */}
          <div
            style={S.collapseTab(sidebarOpen)}
            onClick={() => setSidebarOpen((o) => !o)}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
              style={{ transform: sidebarOpen ? "none" : "rotate(180deg)", transition: "transform .35s" }}>
              <path d="m15 18-6-6 6-6" />
            </svg>
          </div>

          {/* ── MAP ── */}
          <div ref={mapDivRef} style={S.map} />

          {/* ── ZOOM ── */}
          <div style={S.zoomCtrl}>
            <button
              onClick={() => mapRef.current?.zoomIn()}
              style={{ width: 38, height: 36, background: "transparent", border: "none", color: "#e2e8f0", fontSize: "1.1rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", borderBottom: "1px solid rgba(139,92,246,0.18)" }}
            >+</button>
            <button
              onClick={() => mapRef.current?.zoomOut()}
              style={{ width: 38, height: 36, background: "transparent", border: "none", color: "#e2e8f0", fontSize: "1.1rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
            >−</button>
          </div>
        </div>
      </div>
    </>
  );
}
