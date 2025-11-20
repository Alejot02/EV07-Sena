// index.js - system-analitics
const registro = require("./modules/registro");
const cli = require("./modules/cli");
const monitor = require("./modules/monitor");

console.log(`
====== SYSTEM ANALITICS ======
1. Registro del sistema
2. CLI interactiva
3. Monitor del sistema
Escribe el número de la opción y presiona Enter.
==============================
`);

process.stdin.resume();
process.stdin.setEncoding('utf8');

process.stdin.on("data", data => {
    const opcion = data.toString().trim();

    switch (opcion) {
        case "1":
            registro();
            break;
        case "2":
            cli();
            break;
        case "3":
            monitor();
            break;
        default:
            console.log("❓ Opción no válida. Usa 1, 2 o 3.");
    }
});
