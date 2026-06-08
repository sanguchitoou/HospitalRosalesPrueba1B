//Importamos mongoose
import mongoose from "mongoose";
//Importamos la configuración
import { config } from "./config.js";

//Creamos la conexión
mongoose.connect(config.db.URI);

//Enlazamos la conexión
const connection = mongoose.connection;

//Por si esta SI se conecto
connection.once("open", () => {
  console.log("Conexión exitosa a la DB");
});

//Por si NO
connection.on("disconnected", (error) => {
  console.log("Error al establecer conexión: " + error);
});

//Error
connection.on("error", (error) => {
  console.log("No se pudo establecer conexión a la base de datos: " + error);
});
