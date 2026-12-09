import { Request, Response } from "express";
import { pool } from "../config/database";

export const getAllVillages = async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`
      SELECT
        v.id_village,
        v.nom_village,
        v.nb_habitant,
        v.id_fokotany,
        f.nom_fokotany,
        ST_Y(v.geom) AS lat,
        ST_X(v.geom) AS lng
      FROM village v
      LEFT JOIN fokotany f ON v.id_fokotany = f.id_fokotany
      ORDER BY v.nom_village
    `);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
  }
};

export const getVillageById = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const result = await pool.query(`
      SELECT
        v.id_village,
        v.nom_village,
        v.nb_habitant,
        v.id_fokotany,
        f.nom_fokotany,
        ST_Y(v.geom) AS lat,
        ST_X(v.geom) AS lng
      FROM village v
      LEFT JOIN fokotany f ON v.id_fokotany = f.id_fokotany
      WHERE v.id_village = $1
    `, [id]);

    if (result.rows.length === 0)
      return res.status(404).json({ message: "Village introuvable" });

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
  }
};

export const createVillage = async (req: Request, res: Response) => {
  const { nom_village, nb_habitant, id_fokotany, lat, lng } = req.body;
  try {
    const result = await pool.query(`
      INSERT INTO village (nom_village, nb_habitant, id_fokotany, geom)
      VALUES ($1, $2, $3, ST_SetSRID(ST_MakePoint($4, $5), 4326))
      RETURNING *
    `, [nom_village, nb_habitant, id_fokotany, lng, lat]);

    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
  }
};

export const updateVillage = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { nom_village, nb_habitant, id_fokotany, lat, lng } = req.body;
  try {
    const result = await pool.query(`
      UPDATE village SET
        nom_village  = $1,
        nb_habitant  = $2,
        id_fokotany  = $3,
        geom         = ST_SetSRID(ST_MakePoint($4, $5), 4326)
      WHERE id_village = $6
      RETURNING *
    `, [nom_village, nb_habitant, id_fokotany, lng, lat, id]);

    if (result.rows.length === 0)
      return res.status(404).json({ message: "Village introuvable" });

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
  }
};

export const deleteVillage = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await pool.query(`DELETE FROM village WHERE id_village = $1`, [id]);
    res.json({ message: "Village supprimé" });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
  }
};