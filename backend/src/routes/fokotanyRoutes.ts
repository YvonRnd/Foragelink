import { Router } from "express";
import { getAllFokotany, getFokotanyById, createFokotany, updateFokotany, deleteFokotany } from "../controllers/fokotanyController";
import { verifyToken } from "../middleware/authMiddleware";

const router = Router();

router.get("/",       verifyToken, getAllFokotany);
router.get("/:id",    verifyToken, getFokotanyById);
router.post("/",      verifyToken, createFokotany);
router.put("/:id",    verifyToken, updateFokotany);
router.delete("/:id", verifyToken, deleteFokotany);

export default router;