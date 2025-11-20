// modules/monitor.js
const os = require("os");

module.exports = () => {
    console.log("🖥 Iniciando monitor (Ctrl+C para detener)");

    setInterval(() => {
        console.clear();
        console.table({
            Plataforma: os.platform(),
            Arquitectura: os.arch(),
            CPUs: os.cpus().length,
            RAM_Libre_MB: (os.freemem() / 1024 / 1024).toFixed(2),
            RAM_Total_MB: (os.totalmem() / 1024 / 1024).toFixed(2)
        });
    }, 2000);
};
