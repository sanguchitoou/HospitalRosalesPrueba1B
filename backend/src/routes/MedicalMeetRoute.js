//Importamos lo necesario
import express from "express";
import medicalMeetController from "../controllers/MedicalMeetController.js";

//Creamos la constante
const router = express.Router();

//Rutas
router
  .route("/")
  .get(medicalMeetController.getMeet)
  .post(medicalMeetController.insertMeet);

router
  .route("/:id")
  .put(medicalMeetController.updateMeet)
  .delete(medicalMeetController.deleteMeet);

export default router;
