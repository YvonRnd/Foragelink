import { Router } from "express";
import {
  getAllForages,
  getForageById,
  createForage,
  updateForage,
  deleteForage
} from "../controllers/forageController";
import { verifyToken } from "../middleware/authMiddleware";

const router = Router();

router.get("/",      verifyToken, getAllForages);
router.get("/:id",   verifyToken, getForageById);
router.post("/",     verifyToken, createForage);
router.put("/:id",   verifyToken, updateForage);
router.delete("/:id",verifyToken, deleteForage);

export default router;