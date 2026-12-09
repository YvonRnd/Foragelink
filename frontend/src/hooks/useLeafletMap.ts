import { useEffect, useRef, useCallback } from "react";
import type { RefObject } from "react";
import L from "leaflet";

import type { Forage, Village } from "../types/data.types";
import type { BasemapKey, LayerKey, LayerVisibility } from "../types/forage.types";
import { makeTiles, buildForageIcon, buildVillageIcon, foragePopup, villagePopup } from "../../utils/mapUtils";
import { WMS_URL, AHP_WMS_URL, LAYER_NAMES } from "../services/geoserver";

export function useLeafletMap(containerRef: RefObject<HTMLDivElement | null>) {
  const mapRef        = useRef<L.Map | null>(null);
  const forageLayer   = useRef<L.LayerGroup | null>(null);
  const villageLayer  = useRef<L.LayerGroup | null>(null);
  const tileRef       = useRef<L.TileLayer | null>(null);
  const wmsRefs       = useRef<Partial<Record<LayerKey, L.TileLayer.WMS>>>({});

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      zoomControl: false,
      preferCanvas: true,
    }).setView([-23.2908, 44.6026], 11);

    // ── Panes ─────────────────────────────────────────────────────────────
    const panes: [string, string][] = [
      ["communePane",   "410"],
      ["fokontanyPane", "420"],
      ["ahpPane",       "430"],
      ["villagePane",   "450"],
      ["foragePane",    "470"],
    ];
    panes.forEach(([name, z]) => {
      map.createPane(name);
      map.getPane(name)!.style.zIndex = z;
    });

    // ── Fond de carte ──────────────────────────────────────────────────────
    const tile = makeTiles("dark");
    tile.addTo(map);
    tileRef.current = tile;

    // ── LayerGroups Leaflet (points API) ───────────────────────────────────
    forageLayer.current  = L.layerGroup().addTo(map);
    villageLayer.current = L.layerGroup().addTo(map);

    // ── WMS GeoServer ──────────────────────────────────────────────────────
    const wmsConfig: {
      key:     LayerKey;
      pane:    string;
      opacity: number;
      url:     string;
      visible: boolean; // visible par défaut ?
    }[] = [
      {
        key: "commune", pane: "communePane", opacity: 0.45,
        url: WMS_URL, visible: true,
      },
      {
        key: "fokontany", pane: "fokontanyPane", opacity: 0.72,
        url: WMS_URL, visible: true,
      },
      {
        // Raster GeoTiff AHP — store "AHP" workspace "topo"
        key: "ahp", pane: "ahpPane", opacity: 0.65,
        url: AHP_WMS_URL, visible: false, // désactivé par défaut
      },
    ];

    wmsConfig.forEach(({ key, pane, opacity, url, visible }) => {
      const wms = L.tileLayer.wms(url, {
        layers:      LAYER_NAMES[key],
        format:      "image/png",
        transparent: true,
        version:     "1.1.0",
        opacity,
        pane,
      });
      wmsRefs.current[key] = wms;
      if (visible) wms.addTo(map);
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current       = null;
      forageLayer.current  = null;
      villageLayer.current = null;
      tileRef.current      = null;
      wmsRefs.current      = {};
    };
  }, [containerRef]);

  // ── Rendu forages ──────────────────────────────────────────────────────────
  const renderForages = useCallback((forages: Forage[], visible: boolean) => {
    const layer = forageLayer.current;
    const map   = mapRef.current;
    if (!layer || !map) return;

    layer.clearLayers();
    if (!visible) {
      if (map.hasLayer(layer)) map.removeLayer(layer);
      return;
    }
    if (!map.hasLayer(layer)) layer.addTo(map);

    forages.forEach((f) => {
      if (f.lat == null || f.lng == null) return;
      L.marker([f.lat, f.lng], {
        icon: buildForageIcon(f.statut),
        pane: "foragePane",
      })
        .bindPopup(foragePopup(f), { maxWidth: 280, className: "forage-popup" })
        .addTo(layer);
    });
  }, []);

  // ── Rendu villages ─────────────────────────────────────────────────────────
  const renderVillages = useCallback((villages: Village[], visible: boolean) => {
    const layer = villageLayer.current;
    const map   = mapRef.current;
    if (!layer || !map) return;

    layer.clearLayers();
    if (!visible) {
      if (map.hasLayer(layer)) map.removeLayer(layer);
      return;
    }
    if (!map.hasLayer(layer)) layer.addTo(map);

    villages.forEach((v) => {
      if (v.lat == null || v.lng == null) return;
      L.marker([v.lat, v.lng], {
        icon: buildVillageIcon(),
        pane: "villagePane",
      })
        .bindPopup(villagePopup(v), { maxWidth: 260, className: "village-popup" })
        .addTo(layer);
    });
  }, []);

  // ── Visibilité couches WMS + markers ──────────────────────────────────────
  const updateGeoServerLayers = useCallback((visibility: LayerVisibility) => {
    const map = mapRef.current;
    if (!map) return;

    // WMS (commune, fokontany, ahp)
    (Object.keys(wmsRefs.current) as LayerKey[]).forEach((key) => {
      const wms = wmsRefs.current[key];
      if (!wms) return;
      if (visibility[key]) {
        if (!map.hasLayer(wms)) wms.addTo(map);
      } else {
        if (map.hasLayer(wms)) map.removeLayer(wms);
      }
    });

    // Markers Leaflet (village)
    const vLayer = villageLayer.current;
    if (vLayer) {
      if (visibility.village) {
        if (!map.hasLayer(vLayer)) vLayer.addTo(map);
      } else {
        if (map.hasLayer(vLayer)) map.removeLayer(vLayer);
      }
    }

    // Markers Leaflet (forage) — géré par renderForages
    // mais on s'assure de la visibilité ici aussi
    const fLayer = forageLayer.current;
    if (fLayer) {
      if (visibility.forage) {
        if (!map.hasLayer(fLayer)) fLayer.addTo(map);
      } else {
        if (map.hasLayer(fLayer)) map.removeLayer(fLayer);
      }
    }
  }, []);

  // ── Changement fond de carte ───────────────────────────────────────────────
  const switchBasemap = useCallback((key: BasemapKey) => {
    const map = mapRef.current;
    if (!map) return;
    tileRef.current?.remove();
    const tile = makeTiles(key);
    tile.addTo(map);
    tileRef.current = tile;
  }, []);

  return { mapRef, renderForages, renderVillages, switchBasemap, updateGeoServerLayers };
}