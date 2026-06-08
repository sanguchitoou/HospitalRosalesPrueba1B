//Importamos lo necesario
import express from "express";
import medicalEquipmentController from "../controllers/MedicalEquipmentController.js";

//Creamos la constante
const router = express.Router();

//Rutas
router
  .route("/")
  .get(medicalEquipmentController.getEquipment)
  .post(medicalEquipmentController.insertEquipment);

router
  .route("/:id")
  .put(medicalEquipmentController.updateEquipment)
  .delete(medicalEquipmentController.deleteEquipment);

export default router;
