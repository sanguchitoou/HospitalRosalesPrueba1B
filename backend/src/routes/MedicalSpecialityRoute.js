//Importamos lo necesario
import express from "express";
import medicalSpecialityController from "../controllers/MedicalSpecialityController.js";
import uploadImage from "../utils/CloudinaryConfig.js";

//Creamos la constante
const router = express.Router();

//Rutas
router
  .route("/")
  .get(medicalSpecialityController.getSpeciality)
  .post(
    uploadImage.single("image"),
    medicalSpecialityController.insertSpeciality,
  );

router
  .route("/:id")
  .put(
    uploadImage.single("image"),
    medicalSpecialityController.updateSpeciality,
  )
  .delete(medicalSpecialityController.deleteSpeciality);

export default router;
