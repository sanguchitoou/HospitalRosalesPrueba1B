//Importamos lo necesario
import meetModel from "../models/MedicalMeetModel.js";

//Creamos el arreglo de funciones
const medicalMeetController = {};

//GET
medicalMeetController.getMeet = async (request, response) => {
  //Entidad constante
  const getMeetModel = meetModel.find();

  //Retornamos la respuesta
  return response.status(200).json({ getMeetModel });
};

//INSERT
medicalMeetController.insertMeet = async (request, response) => {
  //Variables
  const {
    patient_id,
    speciality_id,
    appointmentDate,
    reason,
    status,
    observations,
  } = request.body;

  try {
    //Guardamos las variables
    const newMeet = new meetModel({
      patient_id,
      speciality_id,
      appointmentDate,
      reason,
      status,
      observations,
    });

    //Guardamos
    await newMeet.save();

    //Respuesta
    return response
      .status(200)
      .json({ message: "Cita guardada existosamente" });
  } catch (error) {
    return response
      .status(500)
      .json({ message: "Internal Server Error 500 " + error });
  }
};

//UPDATE
medicalMeetController.updateMeet = async (request, response) => {
  //Variables
  const {
    patient_id,
    speciality_id,
    appointmentDate,
    reason,
    status,
    observations,
  } = request.body;

  try {
    //Guardamos las variables
    await meetModel.findByIdAndUpdate(
      request.params.id,
      {
        patient_id,
        speciality_id,
        appointmentDate,
        reason,
        status,
        observations,
      },
      { new: true },
    );

    //Retornamos la respuesta
    return response
      .status(200)
      .json({ message: "Cita actualizada correctamente" });
  } catch (error) {
    return response
      .status(500)
      .json({ message: "Internal Server Error 500 " + error });
  }
};

//DELETE
medicalMeetController.deleteMeet = async (request, response) => {
  try {
    //Eliminamos
    await meetModel.findByIdAndDelete(request.params.id);

    //Respuesta
    return response
      .status(200)
      .json({ message: "Cita eliminada correctamente" });
  } catch (error) {
    return response
      .status(500)
      .json({ message: "Internal Server Error 500 " + error });
  }
};

export default medicalMeetController;
