import Usuario from "../models/usuariosModel.js";

// Obtener todos los usuarios, con autenticación y autorización

async function getAllUsers(req, res, next) {
    try {
        // Si llegó hasta acá, el token es válido y está autenticado.
        // Ahora se controla la autorización según el rol.
        const user = res.locals.user;
        if (user.rol !== "jefe") {
            return res.status(403).json({ message: "usuario no autorizado! Necesita ser jefe" });
        }

        // Nunca se devuelve la columna Clave, ni siquiera hasheada
        const items = await Usuario.findAll({ attributes: { exclude: ["Clave"] } });
        res.json(items);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al obtener los usuarios" });
    }
}

export { getAllUsers };
