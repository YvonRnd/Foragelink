import { Request, Response } from "express";
import { pool } from "../config/database";
import jwt from "jsonwebtoken";

export const login = async (
  req: Request,
  res: Response
) => {
  try {

    const { user, password } = req.body;

    // Vérifier que les champs sont remplis
    if (!user || !password) {
      return res.status(400).json({
        success: false,
        message: "Veuillez remplir tous les champs"
      });
    }

    // Recherche dans PostgreSQL
    const result = await pool.query(
      `
      SELECT *
      FROM _utilisateur
      WHERE nom_utilisateur = $1
      `,
      [user]
    );

    // Utilisateur inexistant
    if (result.rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Utilisateur introuvable"
      });
    }

    const utilisateur = result.rows[0];

    // Vérification mot de passe
    if (utilisateur.mdp !== password) {
      return res.status(401).json({
        success: false,
        message: "Mot de passe incorrect"
      });
    }

    // Connexion réussie
     const token = jwt.sign(
      {
        id: utilisateur.id_utilisasteur,
        nom: utilisateur.nom_utilisateur,
        role: utilisateur.role
      },
      process.env.JWT_SECRET as string,
      {
        expiresIn: "24h"
      }
    );

    return res.status(200).json({
      success: true,
      token,
      user: {
        id: utilisateur.id_utilisasteur,
        nom: utilisateur.nom_utilisateur,
        role: utilisateur.role
      }
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: "Erreur serveur"
    });

  }
};