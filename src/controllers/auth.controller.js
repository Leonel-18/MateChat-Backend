import jwt from "jsonwebtoken";
import { Usuario, RefreshToken } from "../../database/models/index.js";
import { generarAccessToken } from "../utils/jwt.js";

export const refrescarToken = async (req, res) => {
  const { refreshToken } = req.body;

  if (!refreshToken) return res.status(400).json({ error: "Token requerido" });

  const tokenDB = await RefreshToken.findOne({ where: { token: refreshToken } });
  if (!tokenDB) return res.status(403).json({ error: "Refresh token inválido" });

  try {
    const payload = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    const usuario = await Usuario.findByPk(payload.id);
    const newAccessToken = generarAccessToken(usuario);

    res.json({ accessToken: newAccessToken });
  } catch (err) {
    return res.status(403).json({ error: "Token expirado o inválido" });
  }
};
