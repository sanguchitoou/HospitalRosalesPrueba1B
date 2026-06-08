//Importamos mongoose
import { model, Schema } from "mongoose";

//Creamos el SCHEMA
const patientSchema = new Schema(
  {
    name: {
      type: String,
    },
    lastName: {
      type: String,
    },
    email: {
      type: String,
    },
    password: {
      type: String,
    },
    birthDate: {
      type: Date,
    },
    phone: {
      type: String,
    },
    address: {
      type: String,
    },
    bloodType: {
      type: String,
    },
    phoneEmergencyContacts: [
      {
        phone: {
          type: String,
        },
        nameEmergencyContact: {
          type: String,
        },
      },
    ],
    profilePhoto: {
      type: String,
    },
    //CLAVE por lo de Cloudinary
    public_id: {
      type: String,
    },
    isVerified: {
      type: Boolean,
    },
    loginAttemps: {
      type: Number,
    },
    timeOut: {
      type: Date,
    },
  },
  {
    //Valores predefinidos
    timestamps: true,
    strict: false,
  },
);

export default model("Patient", patientSchema);
