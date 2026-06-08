//Importamos el APP JS
import app from "./app.js";
//Importamos la base
import "./database.js";

//Función MAIN de ejecución del puerto
async function main() {
  app.listen(3000);
  console.log("Puerto encendido en el 3000");
}

main();
