import bcrypt from "bcrypt";
import Usuario from "../models/usuariosModel.js";

const RONDAS_BCRYPT = 10;

export async function inicializarUsuarios() {
    const cantidad = await Usuario.count();
    if (cantidad > 0) {
        console.log("No se pueden insertar usuarios, ya existen");
        return;
    }

    // Las claves de ejemplo salen de variables de entorno.
    // Si no están definidas, se genera una al azar y se muestra una sola vez por consola:
    // así el repositorio nunca contiene una clave real.
    const claves = {
        admin: process.env.SEED_CLAVE_ADMIN,
        juan: process.env.SEED_CLAVE_JUAN,
        ana: process.env.SEED_CLAVE_ANA,
    };

    for (const nombre of Object.keys(claves)) {
        if (!claves[nombre]) {
            claves[nombre] = Math.random().toString(36).slice(-12);
            console.log(`⚠️  Clave generada para "${nombre}": ${claves[nombre]} (guardala, no se vuelve a mostrar)`);
        }
    }

    console.log(" 🔴 ---- Inicializando Usuarios ---- ");

    await Usuario.bulkCreate([
        { UsuarioId: 1, Nombre: "admin", Clave: await bcrypt.hash(claves.admin, RONDAS_BCRYPT), Rol: "jefe" },
        { UsuarioId: 2, Nombre: "juan",  Clave: await bcrypt.hash(claves.juan,  RONDAS_BCRYPT), Rol: "empleado" },
        { UsuarioId: 3, Nombre: "ana",   Clave: await bcrypt.hash(claves.ana,   RONDAS_BCRYPT), Rol: "empleado" },
    ]);

    console.log(" 🟢 ---- Usuarios Inicializados ---- \n");
}
