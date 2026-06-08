//Importamos lo necesario
import express from "express";
import patientController from "../controllers/PatientController.js";
import uploadImage from "../utils/CloudinaryConfig.js";

//Creamos la constante
const router = express.Router();

//Rutas
router.route("/").get(patientController.getPatient);

router
  .route("/:id")
  .put(uploadImage.single("profileImage"), patientController.updatePatient)
  .delete(patientController.deletePatient);

export default router;
