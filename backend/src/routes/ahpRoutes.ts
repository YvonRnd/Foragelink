import { Router } from "express";
import { getAllAhp, getAhpById } from "../controllers/ahpController";
import { verifyToken } from "../middleware/authMiddleware";

const router = Router();

router.get("/",    verifyToken, getAllAhp);
router.get("/:id", verifyToken, getAhpById);

export default router;