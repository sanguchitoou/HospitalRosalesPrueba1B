//Importamos lo necesario
import express from "express";
import patientRegisterController from "../controllers/PatientRegisterController.js";
import uploadImage from "../utils/CloudinaryConfig.js";

//Creamos la constante
const router = express.Router();

//Rutas
router
  .route("/")
  .post(
    uploadImage.single("profilePhoto"),
    patientRegisterController.registerPatient,
  );

//Verificación de correo
router.route("/verifyCode").post(patientRegisterController.verifyCode);

export default router;
