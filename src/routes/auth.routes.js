import { Router } from "express";
import { refrescarToken } from "../controllers/auth.controller.js";
import { login, register } from "../controllers/users.controller.js";
import { verificarToken } from "../middlewares/auth.middlware.js";

const router = Router();

router.post("/login", login)
router.post("/register", register)
router.post("/refresh-token", verificarToken, refrescarToken);

export default router;
