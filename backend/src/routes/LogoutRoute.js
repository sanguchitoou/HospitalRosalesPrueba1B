//Importamos lo necesario
import express from "express";
import logoutController from "../controllers/LogoutController.js";

//Creamos la constante
const router = express.Router();

//Rutas
router.route("/").post(logoutController.logout);

export default router;
