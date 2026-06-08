//Importamos lo necesario
import patientModel from "../models/PatientModel.js";
import { v2 as cloudinary } from "cloudinary";

//Creamos el arreglo de funciones
const patientController = {};

//GET
patientController.getPatient = async (request, response) => {
  //Entidad constante
  const foundPatient = await patientModel.find();

  //Retornamos la respuesta
  return response.status(200).json(foundPatient);
};

//UPDATE
patientController.updatePatient = async (request, response) => {
  //Variables
  const {
    name,
    lastName,
    email,
    password,
    birthDate,
    phone,
    address,
    bloodType,
    phoneEmergencyContacts,
    isVerified,
    loginAttemps,
    timeOut,
  } = request.body;

  try {
    //Verificamos la existencia del paciente
    const patientFound = new patientModel.findOne(request.params.id);

    //Constante que AYUDA a la verificación de la información
    const updateData = {
      name,
      lastName,
      email,
      password,
      birthDate,
      phone,
      address,
      bloodType,
      phoneEmergencyContacts,
      isVerified,
      loginAttemps,
      timeOut,
    };

    if (request.file) {
      //Si existe imagen, se elimina
      await cloudinary.uploader.destroy(patientFound.public_id);

      //Actualizamos la información de las imágenes
      updateData.images = [request.file.path];
      updateData.public_id = [request.file.filename];
    }

    //Guardamos las variables
    await patientModel.findByIdAndUpdate(request.params.id, updateData, {
      new: true,
    });

    //Retornamos la respuesta
    return response
      .status(200)
      .json({ message: "Paciente actualizado correctamente" });
  } catch (error) {
    return response
      .status(500)
      .json({ message: "Internal Server Error 500 " + error });
  }
};

//DELETE
patientController.deletePatient = async (request, response) => {
  try {
    //Constante del paciente
    const patientFind = await patientModel.findById(request.params.id);

    if (!patientFind) {
      return response
        .status(400)
        .json({ message: "Error al encontrar el paciente" });
    }

    //Eliminamos la imagen del cloudinary
    await cloudinary.uploader.destroy(patientFind.public_id);

    //Eliminamos el registro del modelo
    await patientModel.findByIdAndDelete(request.params.id);

    //Respuesta
    return response
      .status(200)
      .json({ message: "Paciente eliminado correctamente" });
  } catch (error) {
    return response
      .status(500)
      .json({ message: "Internal Server Error 500 " + error });
  }
};

export default patientController;
