//Importamos lo necesario
import recordModel from "../models/MedicalRecordModel.js";

//Creamos el arreglo de funciones
const medicalRecordController = {};

//GET
medicalRecordController.getRecord = async (request, response) => {
  //Entidad constante
  const getRecordModel = recordModel.find();

  //Retornamos la respuesta
  return response.status(200).json({ getRecordModel });
};

//INSERT
medicalRecordController.insertRecord = async (request, response) => {
  //Variables
  const { patient_id, diagnosis, medications, medicalNotes } = request.body;

  try {
    //Guardamos las variables
    const newRecord = new recordModel({
      patient_id,
      diagnosis,
      medications,
      medicalNotes,
    });

    //Guardamos
    await newRecord.save();

    //Respuesta
    return response
      .status(200)
      .json({ message: "Historial guardado existosamente" });
  } catch (error) {
    return response
      .status(500)
      .json({ message: "Internal Server Error 500 " + error });
  }
};

//UPDATE
medicalRecordController.updateRecord = async (request, response) => {
  //Variables
  const { patient_id, diagnosis, medications, medicalNotes } = request.body;

  try {
    //Guardamos las variables
    await recordModel.findByIdAndUpdate(
      request.params.id,
      {
        patient_id,
        diagnosis,
        medications,
        medicalNotes,
      },
      { new: true },
    );

    //Retornamos la respuesta
    return response
      .status(200)
      .json({ message: "Historial actualizado correctamente" });
  } catch (error) {
    return response
      .status(500)
      .json({ message: "Internal Server Error 500 " + error });
  }
};

//DELETE
medicalRecordController.deleteRecord = async (request, response) => {
  try {
    //Eliminamos
    await recordModel.findByIdAndDelete(request.params.id);

    //Respuesta
    return response
      .status(200)
      .json({ message: "Historial eliminado correctamente" });
  } catch (error) {
    return response
      .status(500)
      .json({ message: "Internal Server Error 500 " + error });
  }
};

export default medicalRecordController;
