//Importamos lo necesario
import equipmentModel from "../models/MedicalEquipmentModel.js";
import { v2 as cloudinary } from "cloudinary";

//Creamos el arreglo de funciones
const medicalEquipmentController = {};

//GET
medicalEquipmentController.getEquipment = async (request, response) => {
  //Entidad constante
  const getEquipmentModel = equipmentModel.find();

  //Retornamos la respuesta
  return response.status(200).json({ getEquipmentModel });
};

//INSERT
medicalEquipmentController.insertEquipment = async (request, response) => {
  //Variables
  const {
    equipmentName,
    description,
    brand,
    model,
    purchaseDate,
    maintenanceDate,
    location,
    status,
    isAvailable,
  } = request.body;

  try {
    //Guardamos las variables
    const newEquipment = new equipmentModel({
      equipmentName,
      description,
      brand,
      model,
      purchaseDate,
      maintenanceDate,
      location,
      image: request.file.path,
      public_id: request.file.filename,
      status,
      isAvailable,
    });

    //Guardamos
    await newEquipment.save();

    //Respuesta
    return response
      .status(200)
      .json({ message: "Especialidad guardada existosamente" });
  } catch (error) {
    return response
      .status(500)
      .json({ message: "Internal Server Error 500 " + error });
  }
};

//UPDATE
medicalEquipmentController.updateEquipment = async (request, response) => {
  //Variables
  const {
    equipmentName,
    description,
    brand,
    model,
    purchaseDate,
    maintenanceDate,
    location,
    status,
    isAvailable,
  } = request.body;

  try {
    //Update DATA
    const updateData = {
      equipmentName,
      description,
      brand,
      model,
      purchaseDate,
      maintenanceDate,
      location,
      status,
      isAvailable,
    };

    const equipmentFound = await equipmentModel.findById(request.params.id);

    if (request.file) {
      //Si existe imagen, se elimina
      await cloudinary.uploader.destroy(equipmentFound.public_id);

      //Actualizamos la información de las imágenes
      updateData.images = [request.file.path];
      updateData.public_id = [request.file.filename];
    }

    //Guardamos las variables
    await equipmentModel.findByIdAndUpdate(request.params.id, updateData, {
      new: true,
    });

    //Retornamos la respuesta
    return response
      .status(200)
      .json({ message: "Especialidad actualizada correctamente" });
  } catch (error) {
    return response
      .status(500)
      .json({ message: "Internal Server Error 500 " + error });
  }
};

//DELETE
medicalEquipmentController.deleteEquipment = async (request, response) => {
  try {
    //Constante del equipo
    const equipmentFind = await equipmentModel.findById(request.params.id);

    if (!equipmentFind) {
      return response
        .status(400)
        .json({ message: "Error al encontrar el equipo" });
    }

    //Eliminamos la imagen del cloudinary
    await cloudinary.uploader.destroy(equipmentFind.public_id);

    //Eliminamos el registro del modelo
    await equipmentModel.findByIdAndDelete(request.params.id);

    //Respuesta
    return response
      .status(200)
      .json({ message: "Equipo eliminado correctamente" });
  } catch (error) {
    return response
      .status(500)
      .json({ message: "Internal Server Error 500 " + error });
  }
};

export default medicalEquipmentController;
