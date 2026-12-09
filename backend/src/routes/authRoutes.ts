import { Router, Request, Response } from "express";
import { pool } from "../config/database";
import jwt from "jsonwebtoken";

const router = Router();

router.post("/login", async (req: Request, res: Response) => {
  const { user, password } = req.body;

  try {
    const result = await pool.query(
      `
      SELECT
        id_utilisasteur,
        nom_utilisateur,
        role
      FROM _utilisateur
      WHERE nom_utilisateur = $1
      AND mdp = $2
      `,
      [user, password]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Identifiants incorrects",
      });
    }

    const utilisateur = result.rows[0];

    const token = jwt.sign(
      {
        id: utilisateur.id_utilisasteur,
        nom: utilisateur.nom_utilisateur,
        role: utilisateur.role,
      },
      process.env.JWT_SECRET as string,
      {
        expiresIn: "1d",
      }
    );

    return res.status(200).json({
      success: true,
      token,
      user: {
        id: utilisateur.id_utilisasteur,
        nom: utilisateur.nom_utilisateur,
        role: utilisateur.role,
      },
    });

  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: "Erreur serveur",
    });
  }
});

export default router;