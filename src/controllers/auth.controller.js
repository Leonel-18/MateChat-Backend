import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { Usuario, RefreshToken } from "../../database/models/index.js";
import { generarAccessToken, generarRefreshToken } from "../utils/jwt.js";

// ---------- REGISTER ----------
export const register = async (req, res) => {
  try {
    const { emailUser, passwordUser, repeatPassword, username } = req.body;

    if (passwordUser !== repeatPassword) {
      return res.status(400).json({ error: "Las contraseñas no coinciden" });
    }

    const existe = await Usuario.findOne({ where: { email: emailUser } });
    if (existe) {
      return res.status(400).json({ error: "Un usuario con ese email ya existe." });
    }

    const hashedPassword = await bcrypt.hash(passwordUser, 10);

    const nuevoUser = await Usuario.create({
      username,
      email: emailUser,
      password: hashedPassword,
    });

    res.status(201).json({ message: "Usuario registrado", id: nuevoUser.id });
  } catch (error) {
    console.error("Error al crear usuario: ", error);
    res.status(500).json({ error: "Error al crear el usuario" });
  }
};

// ---------- LOGIN ----------
export const login = async (req, res) => {
  try {
    const { emailUser, passwordUser } = req.body;

    const usuario = await Usuario.findOne({ where: { email: emailUser } });
    if (!usuario) return res.status(400).json({ error: "Email incorrecto" });

    const valido = await bcrypt.compare(passwordUser, usuario.password);
    if (!valido) return res.status(400).json({ error: "Contraseña incorrecta" });

    const accessToken = generarAccessToken(usuario);
    const refreshToken = generarRefreshToken(usuario);

    // Guardar refresh en DB
    await RefreshToken.create({
      token: refreshToken,
      userId: usuario.id,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    // Cookies seguras
    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // en prod solo HTTPS
      sameSite: "strict",
      maxAge: 1000 * 60 * 60 * 2, // 2h
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 1000 * 60 * 60 * 24 * 7, // 7 días
    });

    res.json({
      user: {
        id: usuario.id,
        username: usuario.username,
        email: usuario.email,
      },
    });
  } catch (error) {
    console.error("Error en login:", error);
    res.status(500).json({ error: "Error en el servidor" });
  }
};

// ---------- LOGOUT ----------
export const logout = async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (refreshToken) {
      await RefreshToken.destroy({ where: { token: refreshToken } });
    }

    // limpiar cookies
    res.clearCookie("accessToken");
    res.clearCookie("refreshToken");

    res.json({ message: "Sesión cerrada" });
  } catch (error) {
    console.error("Error en logout:", error);
    res.status(500).json({ error: "Error al cerrar sesión" });
  }
};

// ---------- REFRESH ----------
export const refresh = async (req, res) => {
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken) return res.status(401).json({ error: "No hay refresh token" });

  try {
    const tokenDB = await RefreshToken.findOne({ where: { token: refreshToken } });
    if (!tokenDB) return res.status(403).json({ error: "Refresh token inválido" });

    if (tokenDB.expiresAt < new Date()) {
      await tokenDB.destroy();
      return res.status(403).json({ error: "Refresh token expirado" });
    }

    const payload = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    const usuario = await Usuario.findByPk(payload.id);
    if (!usuario) return res.status(404).json({ error: "Usuario no encontrado" });

    const newAccessToken = generarAccessToken(usuario);

    // actualizar cookie
    res.cookie("accessToken", newAccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 1000 * 60 * 60 * 2, // 2h
    });

    return res.json({ message: "Token renovado" });
  } catch (err) {
    console.error("Error en refresh:", err);
    return res.status(403).json({ error: "Token inválido" });
  }
};

// ---------- PROFILE ----------
export const profile = async (req, res) => {
  try {
    const token = req.cookies.accessToken;
    if (!token) return res.status(401).json({ error: "No autenticado" });

    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const usuario = await Usuario.findByPk(payload.id);

    if (!usuario) return res.status(404).json({ error: "Usuario no encontrado" });

    res.json({
      id: usuario.id,
      username: usuario.username,
      email: usuario.email,
    });
  } catch (error) {
    console.error("Error en profile:", error);
    res.status(401).json({ error: "Token inválido o expirado" });
  }
};
