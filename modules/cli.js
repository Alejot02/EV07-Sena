// modules/cli.js
module.exports = () => {
    console.log("🔧 CLI iniciada (escribe 'salir' para terminar)");

    process.stdin.resume();
    process.stdin.setEncoding('utf8');

    const onData = (data) => {
        const cmd = data.toString().trim();

        if (cmd === "salir") {
            console.log("👋 Cerrando CLI...");
            process.exit();
        } else {
            console.log(`Comando recibido: ${cmd}`);
        }
    };

    process.stdin.on("data", onData);
};
