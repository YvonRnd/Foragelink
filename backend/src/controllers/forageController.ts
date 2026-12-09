import { Request, Response } from "express";
import { pool } from "../config/database";

export const getAllForages = async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`
      SELECT 
        f.id_forage,
        f.nom_forage,
        f.profondeur,
        f.debit,
        f.statut,
        f.date_insertion,
        f.id_village,
        f.id_ahp,
        v.nom_village,
        a.valeur  AS ahp_valeur,
        a.classe  AS ahp_classe,
        ST_Y(f.geom) AS lat,
        ST_X(f.geom) AS lng
      FROM forage f
      LEFT JOIN village  v ON f.id_village = v.id_village
      LEFT JOIN ahp      a ON f.id_ahp     = a.id_ahp
    `);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
  }
};

export const getForageById = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const result = await pool.query(`
      SELECT 
        f.id_forage,
        f.nom_forage,
        f.profondeur,
        f.debit,
        f.statut,
        f.date_insertion,
        v.nom_village,
        fk.nom_fokontany,
        fk.surface,
        a.valeur  AS ahp_valeur,
        a.classe  AS ahp_classe,
        ST_Y(f.geom) AS lat,
        ST_X(f.geom) AS lng
      FROM forage f
      LEFT JOIN village   v  ON f.id_village   = v.id_village
      LEFT JOIN fokontany fk ON v.id_fokontany  = fk.id_fokontany
      LEFT JOIN ahp       a  ON f.id_ahp        = a.id_ahp
      WHERE f.id_forage = $1
    `, [id]);

    if (result.rows.length === 0)
      return res.status(404).json({ message: "Forage introuvable" });

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
  }
};

export const createForage = async (req: Request, res: Response) => {
  const { nom_forage, profondeur, debit, statut, date_insertion, lat, lng, id_village, id_statut, id_ahp } = req.body;
  try {
    const result = await pool.query(`
      INSERT INTO forage 
        (nom_forage, profondeur, debit, statut, date_insertion, geom, id_village, id_statut, id_ahp)
      VALUES 
        ($1, $2, $3, $4, $5, ST_SetSRID(ST_MakePoint($7, $6), 4326), $8, $9, $10)
      RETURNING *
    `, [nom_forage, profondeur, debit, statut, date_insertion, lat, lng, id_village, id_statut, id_ahp]);

    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
  }
};

export const updateForage = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { nom_forage, profondeur, debit, statut, id_village, id_statut, id_ahp } = req.body;
  try {
    const result = await pool.query(`
      UPDATE forage SET
        nom_forage  = $1,
        profondeur  = $2,
        debit       = $3,
        statut      = $4,
        id_village  = $5,
        id_statut   = $6,
        id_ahp      = $7
      WHERE id_forage = $8
      RETURNING *
    `, [nom_forage, profondeur, debit, statut, id_village, id_statut, id_ahp, id]);

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
  }
};

export const deleteForage = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await pool.query(`DELETE FROM forage WHERE id_forage = $1`, [id]);
    res.json({ message: "Forage supprimé" });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
  }
};