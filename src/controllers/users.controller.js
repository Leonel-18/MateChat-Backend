import { Usuario, RefreshToken } from "../../database/models/index.js";
import { generarAccessToken, generarRefreshToken } from "../utils/jwt.js";
import bcrypt from "bcryptjs";

export const register = async (req, res) => {
  try {
    const { emailUser, passwordUser, repeatPassword, username } = req.body;
    console.log("Req body: ", req.body)
    const existe = await Usuario.findOne({ where: { email: emailUser } });
    if (existe)
      return res
        .status(400)
        .json({ error: "Un usuario con ese email ya existe." });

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


export const login = async(req, res) => {
    const { email, password } = req.body

    const usuario = await Usuario.findOne({where: {email}});
    if(!usuario) return res.status(400).json({error: "Email incorrecto"})

    const valido = await bcrypt.compare(password, usuario.password);
    if(!valido) return res.status(400).json({error: "Contraseña incorrecta"})  

    const accessToken = generarAccessToken(usuario);
    const refreshToken = generarRefreshToken(usuario);

    await RefreshToken.create({
        token: refreshToken,
        userId: usuario.id,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    })

    res.json({
        accessToken,
        refreshToken,
        user: {
            id: usuario.id,
            username: usuario.username,
            email: usuario.email
        }
    })
}