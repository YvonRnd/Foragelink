export interface Forage {
  id_forage: number;
  nom_forage: string;
  profondeur: number;
  debit: number;
  statut: string;
  date_insertion: Date;
  id_village: number;
  id_statut: number;
  id_ahp: number;
  lat: number;
  lng: number;
  nom_village?: string;
}