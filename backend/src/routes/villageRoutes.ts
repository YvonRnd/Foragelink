import { Router } from "express";
import { getAllVillages, getVillageById, createVillage, updateVillage, deleteVillage } from "../controllers/villageController";
import { verifyToken } from "../middleware/authMiddleware";

const router = Router();

router.get("/",       verifyToken, getAllVillages);
router.get("/:id",    verifyToken, getVillageById);
router.post("/",      verifyToken, createVillage);
router.put("/:id",    verifyToken, updateVillage);
router.delete("/:id", verifyToken, deleteVillage);

export default router;