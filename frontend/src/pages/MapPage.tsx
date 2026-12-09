import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import "../assets/css/map.css";

import { useLeafletMap } from "../hooks/useLeafletMap";
import type { BasemapKey, LayerKey, LayerVisibility } from "../types/forage.types";
import type { Forage, Village } from "../types/data.types";

import { forageService }  from "../services/forageService";
import { villageService } from "../services/villageService";

import Navbar       from "../components/common/Navbar";
import GeoBg        from "../components/common/GeoBg";
import { MapSidebar } from "../components/map/MapSidebar";
import { useAuth }  from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function MapPage() {
  const mapDivRef = useRef<HTMLDivElement>(null);
  const { mapRef, renderForages, renderVillages, switchBasemap, updateGeoServerLayers } =
    useLeafletMap(mapDivRef);

  const { authUser, setAuthUser } = useAuth();
  const navigate = useNavigate();

  // ── Données depuis API ──────────────────────────────────────────────────
  const [forages,  setForages]  = useState<Forage[]>([]);
  const [villages, setVillages] = useState<Village[]>([]);
  const [loading,  setLoading]  = useState(true);

  // ── UI state ────────────────────────────────────────────────────────────
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [basemap,     setBasemap]     = useState<BasemapKey>("dark");
  const [search,      setSearch]      = useState("");
  const [layers,      setLayers]      = useState<LayerVisibility>({
    commune:   true,
    fokontany: true,
    village:   true,
    forage:    true,
    ahp:       false,
  });

  // ── Chargement initial depuis l'API ────────────────────────────────────
  useEffect(() => {
    Promise.all([
      forageService.getAll(),
      villageService.getAll(),
    ]).then(([f, v]) => {
      setForages(f);
      setVillages(v);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  // ── Rendu forages quand données ou filtre changent ─────────────────────
  useEffect(() => {
    if (loading) return;
    const q = search.toLowerCase();
    const filtered = q
      ? forages.filter(f =>
          f.nom_forage?.toLowerCase().includes(q) ||
          f.nom_village?.toLowerCase().includes(q)
        )
      : forages;
    renderForages(filtered, layers.forage);
  }, [forages, search, layers.forage, loading, renderForages]);

  // ── Rendu villages quand données ou visibilité changent ────────────────
  useEffect(() => {
    if (loading) return;
    renderVillages(villages, layers.village);
  }, [villages, layers.village, loading, renderVillages]);

  // ── Couches WMS (commune, fokontany, ahp) ──────────────────────────────
  useEffect(() => {
    updateGeoServerLayers(layers);
  }, [layers, updateGeoServerLayers]);

  const handleBasemapChange = (key: BasemapKey) => {
    switchBasemap(key);
    setBasemap(key);
  };

  const handleLayerToggle = (key: LayerKey, value: boolean) => {
    setLayers(prev => ({ ...prev, [key]: value }));
  };

  const handleLogout = () => {
    setAuthUser(null);
    navigate("/login");
  };

  return (
    <div style={{
      margin: 0, background: "#060514", color: "#e2e8f0",
      fontFamily: "'Space Grotesk', sans-serif",
      overflow: "hidden", height: "100vh",
    }}>
      <GeoBg />
      <Navbar activeLink="Carte" nom={authUser?.nom} onLogout={handleLogout} />

      <div style={{
        position: "fixed", top: 62, left: 0, right: 0, bottom: 0,
        display: "flex", zIndex: 10,
      }}>
        <MapSidebar
          open={sidebarOpen}
          forages={forages}
          search={search}
          onSearch={setSearch}
          layerVisibility={layers}
          onLayerToggle={handleLayerToggle}
          basemap={basemap}
          onBasemapChange={handleBasemapChange}
        />

        {/* Toggle sidebar */}
        <div onClick={() => setSidebarOpen(o => !o)} style={{
          position: "absolute", top: 18,
          left: sidebarOpen ? 320 : 0, zIndex: 450,
          width: 26, height: 46,
          background: "rgba(13,12,30,0.88)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(139,92,246,0.18)",
          borderLeft: "none", borderRadius: "0 10px 10px 0",
          display: "flex", alignItems: "center", justifyContent: "center",
          cursor: "pointer", color: "rgba(226,232,240,0.55)",
          transition: "left .35s cubic-bezier(.4,0,.2,1)",
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="2.5"
            style={{
              transform: sidebarOpen ? "none" : "rotate(180deg)",
              transition: "transform .35s",
            }}>
            <path d="m15 18-6-6 6-6" />
          </svg>
        </div>

        {/* Carte */}
        <div ref={mapDivRef} style={{
          flex: 1, height: "100%", background: "transparent", zIndex: 20,
        }} />

        {/* Indicateur chargement */}
        {loading && (
          <div style={{
            position: "absolute", top: 16, left: "50%",
            transform: "translateX(-50%)", zIndex: 500,
            background: "rgba(13,12,30,0.88)",
            border: "1px solid rgba(139,92,246,0.25)",
            borderRadius: 10, padding: "8px 18px",
            fontSize: ".82rem", color: "rgba(167,139,250,.8)",
            backdropFilter: "blur(12px)",
          }}>
            Chargement des données…
          </div>
        )}

        {/* Zoom */}
        <div style={{
          position: "absolute", bottom: 28, right: 20, zIndex: 400,
          display: "flex", flexDirection: "column", gap: 1,
          background: "rgba(13,12,30,0.88)",
          border: "1px solid rgba(139,92,246,0.18)",
          borderRadius: 10, overflow: "hidden",
          backdropFilter: "blur(20px)",
        }}>
          {[
            { label: "+", fn: () => mapRef.current?.zoomIn()  },
            { label: "−", fn: () => mapRef.current?.zoomOut() },
          ].map(({ label, fn }) => (
            <button key={label} onClick={fn} style={{
              width: 38, height: 36,
              background: "transparent", border: "none",
              borderBottom: label === "+" ? "1px solid rgba(139,92,246,0.18)" : "none",
              color: "#e2e8f0", fontSize: "1.1rem", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>{label}</button>
          ))}
        </div>
      </div>
    </div>
  );
}