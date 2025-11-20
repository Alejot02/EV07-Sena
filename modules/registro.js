// modules/registro.js
module.exports = () => {
    console.log("📘 Ejecutando registro del sistema...\n");

    console.count("Intento de acceso");
    console.warn("⚠ Actividad sospechosa");
    console.error("❌ Error simulado del sistema");

    console.time("Proceso");
    for (let i = 0; i < 1e7; i++) {}
    console.timeEnd("Proceso");

    console.log("✔ Registro finalizado");
};
