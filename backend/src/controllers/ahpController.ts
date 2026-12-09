import { Request, Response } from "express";
import { pool } from "../config/database";

// AHP = table de référence, lecture seule suffit pour les selects
// mais on garde le CRUD complet pour l'admin

export const getAllAhp = async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`
      SELECT id_ahp, valeur, classe
      FROM ahp
      ORDER BY classe
    `);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
  }
};

export const getAhpById = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const result = await pool.query(
      `SELECT id_ahp, valeur, classe FROM ahp WHERE id_ahp = $1`,
      [id]
    );

    if (result.rows.length === 0)
      return res.status(404).json({ message: "AHP introuvable" });

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
  }
};