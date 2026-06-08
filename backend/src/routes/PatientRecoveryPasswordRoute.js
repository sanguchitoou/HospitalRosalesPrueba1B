//Importamos lo necesario
import express from "express";
import patientRecoveryPasswordController from "../controllers/PatientRecoveryPasswordController.js";

//Creamos la constante
const router = express.Router();

//Ruta para la solicitud de código
router
  .route("/requestCode")
  .post(patientRecoveryPasswordController.requestCode);

//Verificar código
router.route("/verifyCode").post(patientRecoveryPasswordController.verifyCode);

//Actualizar la contraseña
router
  .route("/newPassword")
  .post(patientRecoveryPasswordController.newPassword);

export default router;
