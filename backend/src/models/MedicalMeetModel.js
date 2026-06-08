//Importamos mongoose
import mongoose, { Schema, model } from "mongoose";

//Creamos el SCHEMA
const medicalMeetSchema = new Schema(
  {
    patient_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
    },
    speciality_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MedicalSpeciality",
    },
    appointmentDate: {
      type: Date,
    },
    reason: {
      type: String,
    },
    status: {
      type: Boolean,
    },
    observations: {
      type: String,
    },
  },
  {
    //Valores predefinidos
    timestamps: true,
    strict: false,
  },
);

export default model("MedicalMeet", medicalMeetSchema);
