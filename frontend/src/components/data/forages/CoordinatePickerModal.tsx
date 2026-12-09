import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import Modal from "../Modal";
import { WMS_URL, AHP_WMS_URL, LAYER_NAMES } from "../../../services/geoserver";
import { forageService }  from "../../../services/forageService";
import { villageService } from "../../../services/villageService";

interface Props {
  initialLat?: number;
  initialLng?: number;
  onConfirm: (lat: number, lng: number) => void;
  onClose: () => void;
}

export default function CoordinatePickerModal({ initialLat, initialLng, onConfirm, onClose }: Props) {
  const mapDivRef = useRef<HTMLDivElement>(null);
  const mapRef    = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);

  const startLat = initialLat ?? -23.2908;
  const startLng = initialLng ?? 44.6026;

  useEffect(() => {
    if (!mapDivRef.current || mapRef.current) return;

    const map = L.map(mapDivRef.current).setView([startLat, startLng], 11);
    mapRef.current = map;

    // ── Fond de carte clair ──────────────────────────────────────────────
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap",
      maxZoom: 18,
    }).addTo(map);

    // ── Raster AHP (potentiel hydrogéologique) ─────────────────────────────
    L.tileLayer.wms(AHP_WMS_URL, {
      layers: LAYER_NAMES.ahp,
      format: "image/png",
      transparent: true,
      version: "1.1.0",
      opacity: 0.55,
      styles: "ahp_couleur",
    }).addTo(map);

    // ── Couches WMS contexte (commune + fokotany) ────────────────────────
    L.tileLayer.wms(WMS_URL, {
      layers: LAYER_NAMES.commune,
      format: "image/png",
      transparent: true,
      version: "1.1.0",
      opacity: 0.25,
    }).addTo(map);

    L.tileLayer.wms(WMS_URL, {
      layers: LAYER_NAMES.fokontany,
      format: "image/png",
      transparent: true,
      version: "1.1.0",
      opacity: 0.4,
    }).addTo(map);

    // ── Icônes pour points de contexte (non interactifs) ──────────────────
    const forageContextIcon = L.divIcon({
      className: "",
      html: `<div style="
        width:10px;height:10px;border-radius:50%;
        background:#06b6d4;border:2px solid white;
        box-shadow:0 0 6px rgba(6,182,212,.5);
      "></div>`,
      iconSize: [10, 10], iconAnchor: [5, 5],
    });

    const villageContextIcon = L.divIcon({
      className: "",
      html: `<div style="
        width:10px;height:10px;border-radius:3px;
        background:#10b981;border:2px solid white;
        box-shadow:0 0 6px rgba(16,185,129,.5);
        transform:rotate(45deg);
      "></div>`,
      iconSize: [10, 10], iconAnchor: [5, 5],
    });

    // ── Charger forages et villages existants comme repères ───────────────
    Promise.all([forageService.getAll(), villageService.getAll()])
      .then(([forages, villages]) => {
        forages.forEach((f: any) => {
          if (f.lat == null || f.lng == null) return;
          L.marker([f.lat, f.lng], { icon: forageContextIcon, interactive: false })
            .bindTooltip(f.nom_forage, { direction: "top", offset: [0, -6] })
            .addTo(map);
        });
        villages.forEach((v: any) => {
          if (v.lat == null || v.lng == null) return;
          L.marker([v.lat, v.lng], { icon: villageContextIcon, interactive: false })
            .bindTooltip(v.nom_village, { direction: "top", offset: [0, -6] })
            .addTo(map);
        });
      })
      .catch(() => {});

    // ── Marqueur de sélection (au-dessus de tout) ──────────────────────────
    const pickIcon = L.divIcon({
      className: "",
      html: `<div style="
        width:18px;height:18px;border-radius:50%;
        background:#7c3aed;border:3px solid white;
        box-shadow:0 0 0 1px #7c3aed60, 0 2px 8px rgba(0,0,0,.4);
      "></div>`,
      iconSize: [18, 18], iconAnchor: [9, 9],
    });

    const marker = L.marker([startLat, startLng], {
      draggable: true, icon: pickIcon, zIndexOffset: 1000,
    }).addTo(map);
    markerRef.current = marker;

    map.on("click", (e: L.LeafletMouseEvent) => {
      marker.setLatLng(e.latlng);
    });

    setTimeout(() => map.invalidateSize(), 100);

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  const handleConfirm = () => {
    const pos = markerRef.current?.getLatLng();
    if (pos) onConfirm(pos.lat, pos.lng);
  };

  return (
    <Modal title="Choisir un point sur la carte" onClose={onClose}>
      <p style={{
        fontSize: ".82rem", color: "rgba(226,232,240,.5)", margin: "0 0 10px",
      }}>
        Clique n'importe où sur la carte ou fais glisser le marqueur violet.
      </p>

      {/* Légende */}
      <div style={{
        display: "flex", flexWrap: "wrap", gap: 14, marginBottom: 12, fontSize: ".72rem",
        color: "rgba(226,232,240,.55)",
      }}>
        <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <span style={{
            width: 8, height: 8, borderRadius: "50%", background: "#06b6d4",
            display: "inline-block",
          }} /> Forages
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <span style={{
            width: 8, height: 8, borderRadius: 2, background: "#10b981",
            display: "inline-block", transform: "rotate(45deg)",
          }} /> Villages
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <span style={{
            width: 8, height: 8, borderRadius: "50%", background: "#7c3aed",
            display: "inline-block",
          }} /> Nouvelle position
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <span style={{
            width: 22, height: 8, borderRadius: 2,
            background: "linear-gradient(90deg,#d7263d,#f4a582,#fee08b,#abdda4,#2b83ba)",
            display: "inline-block",
          }} /> Potentiel AHP
        </span>
      </div>

      <div
        ref={mapDivRef}
        style={{
          width: "100%", height: 340, borderRadius: 12,
          border: "1px solid rgba(139,92,246,0.25)", overflow: "hidden",
        }}
      />

      <div style={{
        display: "flex", justifyContent: "flex-end", gap: 12, marginTop: 18,
      }}>
        <button onClick={onClose} style={{
          padding: "9px 20px", borderRadius: 9, cursor: "pointer",
          background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)",
          color: "#e2e8f0", fontWeight: 600, fontSize: "0.88rem",
        }}>Annuler</button>
        <button onClick={handleConfirm} style={{
          padding: "9px 20px", borderRadius: 9, cursor: "pointer",
          background: "linear-gradient(135deg,#7c3aed,#06b6d4)",
          border: "none", color: "#fff", fontWeight: 700, fontSize: "0.88rem",
          boxShadow: "0 4px 20px rgba(124,58,237,0.35)",
        }}>Valider la position</button>
      </div>
    </Modal>
  );
}