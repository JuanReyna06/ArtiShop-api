import express from "express";
import bcrypt from "bcrypt";
import { generateToken } from "../auth.js";
import Usuario from "../models/usuariosModel.js";

const router = express.Router();

router.post("/login", async (req, res) => {
    const { Nombre, Clave } = req.body;

    if (!Nombre || !Clave) {
        return res.status(400).json({ message: "Faltan el usuario o la clave" });
    }

    try {
        // Se busca SOLO por nombre: la clave nunca viaja a la consulta SQL
        const user = await Usuario.findOne({ where: { Nombre } });

        // Mismo mensaje para usuario inexistente y clave incorrecta,
        // para no revelar qué usuarios existen
        if (!user) {
            return res.status(401).json({ message: "Usuario o clave incorrecta" });
        }

        const claveValida = await bcrypt.compare(Clave, user.Clave);

        if (!claveValida) {
            return res.status(401).json({ message: "Usuario o clave incorrecta" });
        }

        const accessToken = generateToken(user.Nombre, user.Rol);

        res.json({
            accessToken,
            message: `Bienvenido ${user.Nombre} (rol: ${user.Rol})`
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error en el login" });
    }
});

export default router;
