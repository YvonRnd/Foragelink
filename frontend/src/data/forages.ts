import type { Forage } from "../types/forage.types";


export const FORAGES: Forage[] = [
  {
    id_forage: 1, nom_forage: "Forage Andoharano-1", nom_village: "Andoharano",
    profondeur: 42, debit: 3.2, statut: "Fonctionnel",
    date_insertion: "2024-01-15", id_village: 1, id_ahp: 2,
    ahp_valeur: 3.2, ahp_classe: "B", lat: -17.62, lng: 46.62,
  },
  {
    id_forage: 2, nom_forage: "Forage Beherijiky", nom_village: "Beherijiky",
    profondeur: 38, debit: 2.8, statut: "Fonctionnel",
    date_insertion: "2024-02-10", id_village: 2, id_ahp: 1,
    ahp_valeur: 4.1, ahp_classe: "A", lat: -17.58, lng: 46.58,
  },
  {
    id_forage: 3, nom_forage: "Forage Sakaravy", nom_village: "Sakaravy",
    profondeur: 55, debit: 1.9, statut: "En construction",
    date_insertion: "2024-03-20", id_village: 3, id_ahp: 3,
    ahp_valeur: 1.8, ahp_classe: "C", lat: -17.78, lng: 46.70,
  },
  {
    id_forage: 4, nom_forage: "Forage Mangona-2", nom_village: "Mangona",
    profondeur: 30, debit: 4.1, statut: "Fonctionnel",
    date_insertion: "2024-01-28", id_village: 4, id_ahp: 1,
    ahp_valeur: 4.1, ahp_classe: "A", lat: -17.45, lng: 46.75,
  },
  {
    id_forage: 5, nom_forage: "Forage Ankiliarivo", nom_village: "Ankiliarivo",
    profondeur: 60, debit: 0, statut: "En panne",
    date_insertion: "2023-11-05", id_village: 5, id_ahp: 4,
    ahp_valeur: 0.9, ahp_classe: "D", lat: -17.72, lng: 46.55,
  },
  {
    id_forage: 6, nom_forage: "Forage Centre", nom_village: "Beherijiky",
    profondeur: 35, debit: 3.5, statut: "Fonctionnel",
    date_insertion: "2024-04-01", id_village: 2, id_ahp: 2,
    ahp_valeur: 3.2, ahp_classe: "B", lat: -17.60, lng: 46.60,
  },
  {
    id_forage: 7, nom_forage: "Forage Sud", nom_village: "Andoharano",
    profondeur: 48, debit: 2.1, statut: "Fonctionnel",
    date_insertion: "2024-02-25", id_village: 1, id_ahp: 2,
    ahp_valeur: 3.0, ahp_classe: "B", lat: -17.66, lng: 46.64,
  },
  {
    id_forage: 8, nom_forage: "Forage Nord-Est", nom_village: "Mangona",
    profondeur: 28, debit: 3.8, statut: "Fonctionnel",
    date_insertion: "2024-03-08", id_village: 4, id_ahp: 1,
    ahp_valeur: 4.5, ahp_classe: "A", lat: -17.43, lng: 46.80,
  },
];