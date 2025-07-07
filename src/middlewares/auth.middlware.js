import jwt from "jsonwebtoken";

export const verificarToken = (req, res, next) => {
  // Buscar token en cookies primero, luego en headers
  const token =
    req.cookies.accessToken || req.headers["authorization"]?.split(" ")[1];

  if (!token) return res.status(401).json({ error: "Token requerido" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Token inválido o expirado" });
  }
};
