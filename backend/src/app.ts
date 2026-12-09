import express from "express";
import cors from "cors";
import authRoutes    from "./routes/authRoutes";
import forageRoutes  from "./routes/forageRoutes";
import villageRoutes from "./routes/villageRoutes";
import fokotanyRoutes from "./routes/fokotanyRoutes";
import ahpRoutes     from "./routes/ahpRoutes";
import statutRoutes  from "./routes/statutRoutes";

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));
app.use(express.json());

app.get("/", (req, res) => { res.send("API TOPO fonctionne"); });

app.use("/api",          authRoutes);
app.use("/api/forages",  forageRoutes);
app.use("/api/villages", villageRoutes);
app.use("/api/fokotany", fokotanyRoutes);
app.use("/api/ahp",      ahpRoutes);
app.use("/api/statuts",  statutRoutes);

export default app;