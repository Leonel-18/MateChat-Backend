import { Router } from "express";
import userRoutes from "./users.routes.js";
import authRoutes from "./auth.routes.js";
// import otras rutas si tenés

const router = Router();

router.use(userRoutes);
router.use(authRoutes);

export default router;
