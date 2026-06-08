//Importamos lo necesario
import express from "express";
import patientLoginController from "../controllers/PatientLoginController.js";

//Creamos la constante
const router = express.Router();

//Rutas
router.route("/").post(patientLoginController.login);

export default router;
