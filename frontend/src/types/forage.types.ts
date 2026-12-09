export interface Forage {
  id_forage: number;
  nom_forage: string;
  profondeur: number;
  debit: number;
  statut: string;
  date_insertion: string;
  id_village: number;
  id_ahp: number;
  nom_village: string;
  ahp_valeur?: number;
  ahp_classe?: string;
  lat: number;
  lng: number;
}

export interface Village {
  id_village: number;
  nom_village: string;
  nb_habitant: number;
  id_fokontany: number;
}

export interface Fokontany {
  id_fokontany: number;
  nom_fokontany: string;
  surface: number;
  nb_forage: number;
  nom_commun: string;
}

export interface AHP {
  id_ahp: number;
  valeur: number;
  classe: string;
}

export type LayerKey = "commune" | "fokontany" | "village" | "forage" | "ahp";

export interface LayerVisibility {
  commune: boolean;
  fokontany: boolean;
  village: boolean;
  forage: boolean;
  ahp: boolean;
}

export type ForageStatus = "ok" | "warn" | "bad" | "idle";

export const STATUS_COLORS: Record<ForageStatus, string> = {
  ok: "#22c55e",
  warn: "#f59e0b",
  bad: "#ef4444",
  idle: "#6b7280",
};

export const STATUS_LABELS: Record<ForageStatus, string> = {
  ok: "Fonctionnel",
  warn: "En construction",
  bad: "En panne",
  idle: "Indéterminé",
};

// Mappe la valeur texte stockée dans forage.statut vers une clé de couleur
export function normalizeStatus(statut: string): ForageStatus {
  const s = (statut || "").toLowerCase();
  if (s.includes("fonction")) return "ok";
  if (s.includes("construct")) return "warn";
  if (s.includes("panne") || s.includes("hs")) return "bad";
  return "idle";
}

export type BasemapKey =
  | "dark"
  | "osm";