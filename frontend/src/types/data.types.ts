export interface Forage {
  id_forage:      number;
  nom_forage:     string;
  profondeur:     number;
  debit:          number;
  statut:         string;
  date_insertion: string;
  id_village:     number;
  nom_village:    string;
  id_statut:      number;
  id_ahp:         number;
  ahp_valeur:     number;
  ahp_classe:     string;
  lat:            number;
  lng:            number;
}

export interface Village {
  id_village:   number;
  nom_village:  string;
  nb_habitant:  number;
  id_fokotany:  number;
  nom_fokotany: string;
  lat:          number;   // ← ajouté
  lng:          number;   // ← ajouté
}

export interface Fokotany {
  id_fokotany:  number;
  nom_fokotany: string;
  surface:      number;
  nb_forage:    number;
  nom_commun:   string;
}

export interface Ahp {
  id_ahp: number;
  valeur: number;
  classe: string;
}

export interface Statut {
  id_statut: number;
  valeur:    string;
}