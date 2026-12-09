import { Router } from "express";
import { getAllStatuts } from "../controllers/statutController";
import { verifyToken } from "../middleware/authMiddleware";

const router = Router();

router.get("/", verifyToken, getAllStatuts);

export default router;