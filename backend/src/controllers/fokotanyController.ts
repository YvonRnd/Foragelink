import { Request, Response } from "express";
import { pool } from "../config/database";

export const getAllFokotany = async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`
      SELECT
        id_fokotany,
        nom_fokotany,
        surface,
        nb_forage,
        nom_commun
      FROM fokotany
      ORDER BY nom_fokotany
    `);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
  }
};

export const getFokotanyById = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const result = await pool.query(`
      SELECT
        id_fokotany,
        nom_fokotany,
        surface,
        nb_forage,
        nom_commun
      FROM fokotany
      WHERE id_fokotany = $1
    `, [id]);

    if (result.rows.length === 0)
      return res.status(404).json({ message: "Fokotany introuvable" });

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
  }
};

export const createFokotany = async (req: Request, res: Response) => {
  const { nom_fokotany, surface, nb_forage, nom_commun } = req.body;
  try {
    const result = await pool.query(`
      INSERT INTO fokotany (nom_fokotany, surface, nb_forage, nom_commun)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `, [nom_fokotany, surface, nb_forage, nom_commun]);

    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
  }
};

export const updateFokotany = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { nom_fokotany, surface, nb_forage, nom_commun } = req.body;
  try {
    const result = await pool.query(`
      UPDATE fokotany SET
        nom_fokotany = $1,
        surface      = $2,
        nb_forage    = $3,
        nom_commun   = $4
      WHERE id_fokotany = $5
      RETURNING *
    `, [nom_fokotany, surface, nb_forage, nom_commun, id]);

    if (result.rows.length === 0)
      return res.status(404).json({ message: "Fokotany introuvable" });

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
  }
};

export const deleteFokotany = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await pool.query(`DELETE FROM fokotany WHERE id_fokotany = $1`, [id]);
    res.json({ message: "Fokotany supprimé" });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
  }
};