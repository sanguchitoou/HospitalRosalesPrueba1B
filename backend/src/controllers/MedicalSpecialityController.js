//Importamos lo necesario
import specialityModel from "../models/MedicalSpecialityModel.js";

//Creamos el arreglo de funciones
const medicalSpecialityController = {};

//GET
medicalSpecialityController.getSpeciality = async (request, response) => {
  //Entidad constante
  const getSpecialityModel = specialityModel.find();

  //Retornamos la respuesta
  return response.status(200).json({ getSpecialityModel });
};

//INSERT
medicalSpecialityController.insertSpeciality = async (request, response) => {
  //Variables
  const { specialityName, description, isAvailable } = request.body;

  try {
    //Guardamos las variables
    const newSpeciality = new specialityModel({
      specialityName,
      description,
      isAvailable,
    });

    //Guardamos
    await newSpeciality.save();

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
medicalSpecialityController.updateSpeciality = async (request, response) => {
  //Variables
  const { specialityName, description, isAvailable } = request.body;

  try {
    //Guardamos las variables
    await patientModel.findByIdAndUpdate(
      request.params.id,
      {
        specialityName,
        description,
        isAvailable,
      },
      { new: true },
    );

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
medicalSpecialityController.deleteSpeciality = async (request, response) => {
  try {
    //Eliminamos
    await specialityModel.findByIdAndDelete(request.params.id);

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

export default medicalSpecialityController;
