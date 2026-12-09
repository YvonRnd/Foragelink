import type { LayerKey } from "../types/forage.types";

const GEOSERVER_URL =
  import.meta.env.VITE_GEOSERVER_URL || "http://localhost:8085/geoserver";

const WORKSPACE =
  import.meta.env.VITE_GEOSERVER_WORKSPACE || "topo";

// WMS principal (vecteurs PostGIS)
export const WMS_URL = `${GEOSERVER_URL}/${WORKSPACE}/wms`;

// WMS séparé pour le raster AHP (store GeoTiff → workspace topo)
export const AHP_WMS_URL = `${GEOSERVER_URL}/topo/wms`;

export const LAYER_NAMES: Record<LayerKey, string> = {
  commune:   `${WORKSPACE}:commune`,
  fokontany: `${WORKSPACE}:fokotany`,
  village:   `${WORKSPACE}:village`,
  forage:    `${WORKSPACE}:forage`,

  // Raster GeoTiff publié depuis le store "AHP" dans workspace "topo"
  // Si ça ne s'affiche pas essaie : "topo:AHP" ou "topo:ahp"
  ahp: `topo:AHP`,
};