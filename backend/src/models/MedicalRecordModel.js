//Importamos mongoose
import mongoose, { model, Schema } from "mongoose";

//Creamos el SCHEMA
const medicalRecordSchema = new Schema(
  {
    patient_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
    },
    diagnosis: {
      type: String,
    },
    medications: [
      {
        medicineName: {
          type: String,
        },
      },
    ],
    medicalNotes: {
      type: String,
    },
  },
  {
    //Valores predefinidos
    timestamps: true,
    strict: false,
  },
);

export default model("MedicalRecord", medicalRecordSchema);
