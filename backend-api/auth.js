import jwt from "jsonwebtoken";

const tokenSecret = process.env.JWT_SECRET;

if (!tokenSecret) {
    throw new Error(
        "Falta la variable de entorno JWT_SECRET. " +
        "Definila en backend-api/.env (y en las variables del servicio en Render) con una cadena larga y aleatoria."
    );
}

// Middleware: verifica el token de autenticación y deja pasar si es válido
function authenticateJWT(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({ message: "No autorizado" });
    }

    const [esquema, token] = authHeader.split(" ");

    if (esquema !== "Bearer" || !token) {
        return res.status(401).json({ message: "No autorizado" });
    }

    jwt.verify(token, tokenSecret, (err, user) => {
        if (err) {
            return res.status(403).json({ message: "Token no válido" });
        }
        res.locals.user = user;
        next();
    });
}

// Genera el token
function generateToken(usuario, rol) {
    return jwt.sign({ usuario, rol }, tokenSecret, { expiresIn: "1h" });
}

export { authenticateJWT, generateToken };
