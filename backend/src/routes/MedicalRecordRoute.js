//Importamos lo necesario
import express from "express";
import medicalRecordController from "../controllers/MedicalRecordController.js";

//Creamos la constante
const router = express.Router();

//Rutas
router
  .route("/")
  .get(medicalRecordController.getRecord)
  .post(medicalRecordController.insertRecord);

router
  .route("/:id")
  .put(medicalRecordController.updateRecord)
  .delete(medicalRecordController.deleteRecord);

export default router;
