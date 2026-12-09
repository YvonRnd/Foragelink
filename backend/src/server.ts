import app from "./app";
import { pool } from "./config/database";
import dotenv from "dotenv";

const PORT = Number(process.env.PORT) || 5000;

pool.connect()
  .then(() => {
    console.log("✅ PostgreSQL connecté");
  })
  .catch((err) => {
    console.error("❌ Erreur PostgreSQL :", err);
  });

app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur le port ${PORT}`);
});


dotenv.config();