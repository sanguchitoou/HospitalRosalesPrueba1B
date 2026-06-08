//Importamos mongoose
import { model, Schema } from "mongoose";

//Creamos el SCHEMA
const medicalSpecialitySchema = new Schema(
  {
    specialityName: {
      type: String,
    },
    description: {
      type: String,
    },
    isAvailable: {
      type: String,
    },
  },
  {
    //Valores predefinidos
    timestamps: true,
    strict: false,
  },
);

export default model(
  "MedicalSpeciality",
  medicalSpecialitySchema);
