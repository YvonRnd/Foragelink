import { Request, Response } from "express";
import { pool } from "../config/database";

export const getAllStatuts = async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`
      SELECT id_statut, valeur
      FROM statut
      ORDER BY valeur
    `);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
  }
};